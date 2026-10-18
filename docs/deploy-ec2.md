# Deploying to EC2, step by step

The site runs as a Node server (Next.js standalone build) behind nginx on one
EC2 instance. GitHub Actions (`.github/workflows/deploy.yml`) builds it on
every push to `dev` and copies it to the server over SSH. This guide takes an
empty AWS account to a live, HTTPS site. Allow about an hour the first time.

Replace these placeholders throughout:

| Placeholder | Meaning | Example |
| --- | --- | --- |
| `<domain>` | the public hostname of the site | `admissions.pallavigroupofschools.org` |
| `<elastic-ip>` | the instance's Elastic IP | `13.233.10.20` |
| `<key.pem>` | the EC2 key pair you download when launching | `pallavi-lps.pem` |

---

## 1. Launch the instance

In the AWS console, EC2 → Launch instance:

| Setting | Value |
| --- | --- |
| Name | `pallavi-landing-pages` |
| AMI | Ubuntu Server 24.04 LTS (64-bit x86) |
| Instance type | `t3.small` (2 GB RAM). `t3.micro` builds nothing (the build runs on GitHub), but 1 GB is tight for Node + nginx under load. |
| Key pair | create one, download `<key.pem>`, keep it safe |
| Security group | inbound: SSH 22 from your office IP only, HTTP 80 from anywhere, HTTPS 443 from anywhere |
| Storage | 20 GB gp3 |

After launch: EC2 → Elastic IPs → Allocate → Associate with the instance, so
the address survives a stop/start.

Connect:

```bash
chmod 400 <key.pem>
ssh -i <key.pem> ubuntu@<elastic-ip>
```

## 2. Install Node 22, pm2 and nginx

On the server, as `ubuntu`:

```bash
sudo apt update && sudo apt -y upgrade
sudo apt -y install nginx curl rsync unzip

# Node 22 LTS from NodeSource (system-wide, so GitHub's SSH session finds it)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt -y install nodejs
node -v      # v22.x
npm -v

# pm2 keeps the app running and restarts it on crash and reboot
sudo npm install -g pm2
pm2 -v

# The folder the workflow deploys into; owned by the deploy user
sudo mkdir -p /var/www/pallavi-group-lps
sudo chown -R ubuntu:ubuntu /var/www/pallavi-group-lps
```

Enable pm2 at boot (run the command it prints back):

```bash
pm2 startup systemd -u ubuntu --hp /home/ubuntu
# it prints a "sudo env PATH=... pm2 startup ..." line: copy and run it
```

## 3. Create the deploy key for GitHub

GitHub Actions needs its own SSH key. Generate it on your laptop, not on the
server, and never reuse `<key.pem>`.

```bash
ssh-keygen -t ed25519 -C "github-actions pallavi-lps" -f pallavi-deploy -N ""
# → pallavi-deploy (private)  pallavi-deploy.pub (public)
```

Put the public key on the server:

```bash
cat pallavi-deploy.pub | ssh -i <key.pem> ubuntu@<elastic-ip> 'mkdir -p ~/.ssh && chmod 700 ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys'
```

Record the server's host fingerprint (goes into a secret below):

```bash
ssh-keyscan -p 22 <elastic-ip>
```

Test the deploy key works without a password prompt:

```bash
ssh -i pallavi-deploy ubuntu@<elastic-ip> 'echo ok && node -v && pm2 -v'
```

## 4. DNS

At your DNS provider, add an `A` record:

```
<domain>   A   <elastic-ip>   TTL 300
```

Check it resolves before requesting a certificate:

```bash
nslookup <domain>
```

## 5. nginx

Create the site config on the server:

```bash
sudo nano /etc/nginx/sites-available/pallavi-lps
```

Paste this (change `<domain>`):

```nginx
# Pallavi landing pages: nginx in front of the Next.js standalone server on 127.0.0.1:3000.
# HTTPS is added by certbot in the next step; this file starts as plain HTTP.

# Upstream Node app (pm2 process "pallavi-lps", PORT from /var/www/pallavi-group-lps/.env)
upstream pallavi_app {
    server 127.0.0.1:3000;
    keepalive 32;
}

server {
    listen 80;
    listen [::]:80;
    server_name <domain>;

    # Logs
    access_log /var/log/nginx/pallavi-lps.access.log;
    error_log  /var/log/nginx/pallavi-lps.error.log;

    # Enquiry payloads are small JSON; keep uploads off the table.
    client_max_body_size 64k;

    # Compress text responses (HTML, CSS, JS, JSON, SVG)
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;

    # Hashed Next.js assets never change: cache for a year
    location /_next/static/ {
        proxy_pass http://pallavi_app;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # Optimised images from next/image: cache a day at the edge
    location /_next/image {
        proxy_pass http://pallavi_app;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        add_header Cache-Control "public, max-age=86400";
    }

    # Photos, logos, icons in /public: cache a week
    location ~* ^/(images/|favicon\.ico|icon\.png|apple-icon\.png) {
        proxy_pass http://pallavi_app;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        add_header Cache-Control "public, max-age=604800";
    }

    # Everything else: pages and /api/enquiry
    location / {
        proxy_pass http://pallavi_app;
        proxy_http_version 1.1;
        proxy_set_header Connection "";

        # The app reads these: X-Forwarded-For / X-Real-IP go to Turnstile as the visitor's IP
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_read_timeout 30s;
        proxy_connect_timeout 5s;
    }
}
```

Enable it and remove the default site:

```bash
sudo ln -s /etc/nginx/sites-available/pallavi-lps /etc/nginx/sites-enabled/pallavi-lps
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

At this point `http://<domain>/` shows nginx's 502 page, because the app is
not deployed yet. That is expected.

## 6. HTTPS with Let's Encrypt

```bash
sudo apt -y install certbot python3-certbot-nginx
sudo certbot --nginx -d <domain> --redirect -m you@example.com --agree-tos --no-eff-email
```

Certbot edits the nginx file above to add the 443 server block and an
HTTP → HTTPS redirect, and installs a timer that renews automatically.
Check the timer:

```bash
sudo systemctl status certbot.timer
sudo certbot renew --dry-run
```

## 7. Cloudflare Turnstile widget

Cloudflare dashboard → Turnstile → Add widget:

| Setting | Value |
| --- | --- |
| Widget name | Pallavi landing pages |
| Hostnames | `<domain>` (add `localhost` too if you test locally with the real key) |
| Widget mode | Managed (the pages run it invisibly) |

Copy the **Site key** (public) and **Secret key** (server only).

## 8. GitHub secrets

Repository → Settings → Secrets and variables → Actions → New repository secret.

Required:

| Secret | Value |
| --- | --- |
| `SSH_HOST` | `<elastic-ip>` (or `<domain>` once DNS is live) |
| `SSH_PORT` | `22` |
| `SSH_USERNAME` | `ubuntu` |
| `SSH_PRIVATE_KEY` | the whole contents of the `pallavi-deploy` file, including the BEGIN/END lines |
| `SSH_KNOWN_HOSTS` | the output of `ssh-keyscan -p 22 <elastic-ip>` (all lines) |
| `LEAD_API_URL` | the DigitalCaampus lead endpoint |
| `LEAD_API_AUTH_TOKEN` | the shared CRM token |
| `TURNSTILE_SITE_KEY` | Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key |
| `LEAD_WEBHOOK_URL_BODUPPAL` | Boduppal's lead webhook URL (its enquiries fail without it) |
| `LEAD_WEBHOOK_URL_KEESARA` | Keesara's lead webhook URL (its enquiries fail without it) |

Optional:

| Secret | When |
| --- | --- |
| `LEAD_API_AUTH_TOKEN_<SCHOOL>` | a branch has its own CRM token (`ALWAL`, `GANDIPET`, …). Note: Alwal's Early Years leads go to the CRM's "ALWAL- KIDS" branch with the Alwal token; confirm with the CRM team that it accepts them. |
| `LEAD_API_SOURCE`, `LEAD_CHANNEL_ID`, `LEAD_SOURCE_ID`, `LEAD_SOURCE_NAME` | the CRM asks for values other than the defaults (`Website`, `1`, `1`, `Website`) |
| `EC2_TARGET_DIR`, `PM2_APP_NAME`, `APP_PORT` | you changed the folder, process name or port from `/var/www/pallavi-group-lps`, `pallavi-lps`, `3000` |
| `ENQUIRY_ALLOWED_ORIGINS` | only for the static-export setup; not needed here |

## 9. First deploy

Push to `dev`, or Actions → "Build and deploy" → Run workflow. The run has
two jobs:

1. **Check and build**: type-check, lint, build, start the built server in
   the runner and request a few pages, scan the pages for leaked secrets.
2. **Deploy to server**: check Node and pm2 on the server, write `.env` from
   the secrets, rsync the build, restart pm2, request pages on the server.

A missing secret or server prerequisite fails with a message naming it.

Then on the server:

```bash
pm2 status                 # pallavi-lps online
pm2 logs pallavi-lps --lines 50
curl -I https://<domain>/pk-alwal
```

## 10. Verify the forms end to end

Send one real test enquiry from each lead destination and confirm it
arrives with the right branch and grade:

| Page | Should land in |
| --- | --- |
| `https://<domain>/pk-alwal` (or `/alwal/ey`) | CRM branch "ALWAL- KIDS", class ids 216–221 |
| `https://<domain>/alwal/cbse` | CRM branch "ALWAL" |
| `https://<domain>/gandipet/ey` | CRM branch Gandipet |
| `https://<domain>/boduppal/ey` | Boduppal's webhook |
| `https://<domain>/keesara/ey` | Keesara's webhook |

Each delivery is logged by pm2 as `[<school>/<program>] delivered` with the
class and curriculum ids; a duplicate mobile number logs `duplicate`.

Use a real phone number for one test: the CRM returns 409 for a number it
already has, which the form shows as "We already have your details".

## 11. Day-to-day

| Task | How |
| --- | --- |
| Deploy a change | push to `dev`; the workflow does the rest |
| See what the app is doing | `pm2 logs pallavi-lps` (add `--lines 200`), `pm2 monit` |
| Restart by hand | `cd /var/www/pallavi-group-lps && set -a && . ./.env && set +a && pm2 restart pallavi-lps --update-env` |
| Change a secret | update it in GitHub, re-run the workflow (it rewrites `.env` and restarts) |
| Roll back | Actions → the last good run → Re-run all jobs (the artifact is kept 3 days), or `git revert` and push |
| nginx logs | `/var/log/nginx/pallavi-lps.access.log`, `.error.log` |
| OS updates | `sudo apt update && sudo apt -y upgrade` monthly; reboot in a quiet hour, pm2 brings the app back |

## 12. Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Deploy job: "Node.js is not installed on the server" | Node installed via nvm only for interactive shells | install via NodeSource (step 2), or make sure `~/.nvm/nvm.sh` exists for the `ubuntu` user |
| Deploy job: `Permission denied (publickey)` | wrong key in `SSH_PRIVATE_KEY`, or public key not in `authorized_keys` | redo step 3; the secret must include the BEGIN/END lines |
| Deploy job: `Host key verification failed` | `SSH_KNOWN_HOSTS` missing or for another host | regenerate with `ssh-keyscan -p 22 <elastic-ip>` |
| Deploy job: rsync `Permission denied` on `/var/www/...` | folder owned by root | `sudo chown -R ubuntu:ubuntu /var/www/pallavi-group-lps` |
| Site shows nginx 502 | app not running or on another port | `pm2 status`; `grep PORT /var/www/pallavi-group-lps/.env`; match the nginx upstream |
| Form says "We could not verify your browser" | Turnstile secret wrong, or `<domain>` not in the widget's hostnames | check Cloudflare widget settings and `TURNSTILE_SECRET_KEY` |
| Form says "The enquiry service is not configured" | `LEAD_API_URL` or token missing on the server | check the secrets, re-run the workflow, `cat .env` on the server |
| Boduppal / Keesara form fails, others fine | webhook URL secret missing | add `LEAD_WEBHOOK_URL_BODUPPAL` / `_KEESARA`, re-run |
| Build job warns "TURNSTILE_SITE_KEY is a Cloudflare test key" | the `1x0000…` test key is set | replace with the real widget's site key |

## Costs

A `t3.small` in Mumbai is roughly USD 15–17 a month on-demand plus a few
dollars for the 20 GB disk and the Elastic IP while attached is free.
Traffic from ad campaigns at this page size costs cents.
