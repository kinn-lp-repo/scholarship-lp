# Deploying to the landing-pages EC2

The site is the static export (`npm run build:static` → `out/`), served by
nginx on the shared landing-pages EC2 (t4g.small, Ubuntu 24.04 arm64, Mumbai)
for `pallavigroupofschools.org`. The same server runs the **lead gateway**
(`proxy-server` repo: Fastify + Postgres in Docker, `127.0.0.1:8787`), which
holds the CRM tokens and delivers every enquiry.

```
browser ── https://pallavigroupofschools.org/alwal/cbse/ ──▶ Cloudflare ──▶ nginx ── /var/www/pallavi
        └─ POST /api/enquiry ─────────────────────────────▶ Cloudflare ──▶ nginx ──▶ gateway :8787
                                                                                      └─▶ DigitalCaampus / branch webhook
```

`.github/workflows/deploy.yml` builds the export on every push to `dev` and
rsyncs it to `/var/www/pallavi`. This guide covers the one-time server pieces
for this site; the server itself (Docker, nginx, swap) and the gateway are set
up from the `proxy-server` repo.

## 1. HTTPS certificate (Certbot, Cloudflare DNS challenge)

The DNS challenge works whatever the domain currently points at, so the
certificate can be issued before DNS moves to the server. Once, on the server:

```bash
sudo apt install -y python3-certbot-dns-cloudflare
sudo mkdir -p /root/.secrets
sudo nano /root/.secrets/cloudflare.ini   # dns_cloudflare_api_token = <token with "Edit zone DNS" on the zone>
sudo chmod 600 /root/.secrets/cloudflare.ini

sudo certbot certonly \
  --dns-cloudflare \
  --dns-cloudflare-credentials /root/.secrets/cloudflare.ini \
  --dns-cloudflare-propagation-seconds 30 \
  -d pallavigroupofschools.org -d www.pallavigroupofschools.org \
  --deploy-hook "systemctl reload nginx" \
  -m <email> --agree-tos --no-eff-email
sudo certbot renew --dry-run
```

Certbot's timer renews it; the deploy hook reloads nginx afterwards.

## 2. nginx

Shared settings (once per server, used by every site): the visitor's real IP
behind Cloudflare, and the rate-limit zone for the enquiry endpoint.

```bash
{ curl -s https://www.cloudflare.com/ips-v4; echo; curl -s https://www.cloudflare.com/ips-v6; } \
  | sed '/^$/d; s/.*/set_real_ip_from &;/' | sudo tee /etc/nginx/conf.d/cloudflare-realip.conf
echo 'real_ip_header CF-Connecting-IP;' | sudo tee -a /etc/nginx/conf.d/cloudflare-realip.conf
echo 'limit_req_zone $binary_remote_addr zone=leads:10m rate=60r/m;' | sudo tee /etc/nginx/conf.d/lead-ratelimit.conf
```

`/etc/nginx/sites-available/pallavigroupofschools.org`, symlinked into
`sites-enabled`:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name pallavigroupofschools.org www.pallavigroupofschools.org;
    return 301 https://pallavigroupofschools.org$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name www.pallavigroupofschools.org;
    ssl_certificate     /etc/letsencrypt/live/pallavigroupofschools.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pallavigroupofschools.org/privkey.pem;
    return 301 https://pallavigroupofschools.org$request_uri;
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name pallavigroupofschools.org;
    ssl_certificate     /etc/letsencrypt/live/pallavigroupofschools.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/pallavigroupofschools.org/privkey.pem;

    root /var/www/pallavi;
    index index.html;
    absolute_redirect off;
    error_page 404 /404.html;

    location / {
        try_files $uri $uri/ $uri.html =404;
    }

    location /_next/static/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
        try_files $uri =404;
    }

    location /images/ {
        expires 30d;
        try_files $uri =404;
    }

    # Enquiry form → lead gateway
    location = /api/enquiry {
        limit_req zone=leads burst=30 nodelay;
        limit_req_status 429;
        client_max_body_size 64k;
        proxy_pass http://127.0.0.1:8787/sites/pallavi/enquiry;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto https;
        proxy_connect_timeout 5s;
        proxy_read_timeout 30s;
    }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

Check nginx reaches the gateway and the gateway accepts the origin (a CORS
preflight, no lead is sent; expect 204):

```bash
curl -s --resolve pallavigroupofschools.org:443:127.0.0.1 \
  -X OPTIONS -H "Origin: https://pallavigroupofschools.org" \
  -H "Access-Control-Request-Method: POST" \
  -o /dev/null -w "%{http_code}\n" https://pallavigroupofschools.org/api/enquiry
```

## 3. Gateway settings for this site

In the `proxy-server` repository's secrets, then re-run its Deploy workflow:

| Secret | Value |
| --- | --- |
| `PALLAVI_ALLOWED_ORIGINS` | `https://pallavigroupofschools.org,https://www.pallavigroupofschools.org` |
| `DC_LEAD_API_URL` | the DigitalCaampus lead endpoint (shared by every site) |
| `DC_LEAD_API_AUTH_TOKEN` | the DigitalCaampus token (shared by every site) |
| `PALLAVI_LEAD_WEBHOOK_URL_BODUPPAL`, `PALLAVI_LEAD_WEBHOOK_URL_KEESARA` | those branches' lead webhooks |
| `PALLAVI_LEAD_API_URL`, `PALLAVI_LEAD_API_AUTH_TOKEN` | optional: only if Pallavi ever needs values different from the shared ones |
| `PALLAVI_TURNSTILE_SECRET_KEY` | the Turnstile widget's secret key. Add it only after a deploy with `TURNSTILE_SITE_KEY` is live, or every lead is rejected |

## 4. This repo's secrets

| Secret | Value |
| --- | --- |
| `SSH_HOST` | the Elastic IP |
| `SSH_PORT` | `22` |
| `SSH_USERNAME` | `ubuntu` |
| `SSH_PRIVATE_KEY` | the whole `.pem`, including the BEGIN/END lines |
| `TURNSTILE_SITE_KEY` | the Turnstile widget's site key (public) |
| `EC2_TARGET_DIR` | optional; default `/var/www/pallavi` |

## 5. First deploy, then DNS

1. Push to `dev` (or Actions → "Build and deploy" → Run workflow). The deploy
   job ends by requesting `/alwal/cbse/`, `/pk-alwal/` and `/gandipet/cie/`
   through nginx on the server.
2. In Cloudflare (zone `pallavigroupofschools.org`): `A @ <elastic-ip>` and
   `A www <elastic-ip>`, both proxied; SSL/TLS mode **Full (strict)**.
3. Open `https://pallavigroupofschools.org/alwal/cbse/`.

## 6. Verify the forms end to end

Send one real test enquiry per destination and check it arrives:

| Page | Should land in |
| --- | --- |
| `/pk-alwal/` (or `/alwal/ey/`) | CRM branch "ALWAL- KIDS", class ids 216–221 |
| `/alwal/cbse/` | CRM branch "ALWAL" |
| `/gandipet/ey/` | CRM branch Gandipet |
| `/boduppal/ey/` | Boduppal's webhook |
| `/keesara/ey/` | Keesara's webhook |

The gateway records every lead and its delivery:

```bash
curl -s -H "Authorization: Bearer <ADMIN_TOKEN>" "http://127.0.0.1:8787/admin/leads?site=pallavi&limit=10"
cd /opt/lead-gateway && docker compose logs --tail=100 gateway
```

## Day-to-day

| Task | How |
| --- | --- |
| Deploy a change | push to `dev` |
| Roll back | Actions → the last good run → Re-run all jobs (artifact kept 3 days), or `git revert` and push |
| Change a CRM token or webhook | update the `PALLAVI_*` secret in `proxy-server`, re-run its Deploy (queued leads pick up the new value) |
| Class ids changed | update `src/content/classes/<school>.ts` here **and** `src/sites/pallavi/data.ts` in the gateway |
| nginx logs | `/var/log/nginx/access.log`, `error.log` |

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Form: "Origin not allowed" | the page's domain is not in `PALLAVI_ALLOWED_ORIGINS` | add it in `proxy-server` secrets, re-run its Deploy |
| Form: "This grade is not offered on this page" | class ids differ between this site and the gateway | sync `src/sites/pallavi/data.ts` with `src/content/classes/` |
| Form: "We could not reach the enquiry service" | nginx has no `/api/enquiry` location, or the gateway is down | `curl -s http://127.0.0.1:8787/healthz`; `docker compose ps` in `/opt/lead-gateway` |
| `/admin/leads` shows `dead` leads | the CRM refused them (bad token, unknown class) | see `lastError` on the lead; fix, then `POST /admin/leads/<id>/retry` |
| Deploy job: `Permission denied (publickey)` | wrong `SSH_PRIVATE_KEY` | paste the whole `.pem` again |
| Deploy job: rsync `Permission denied` | `/var/www/pallavi` owned by root | `sudo chown -R ubuntu:ubuntu /var/www/pallavi` |
