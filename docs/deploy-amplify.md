# Deploying to AWS Amplify (static) + the lead gateway

The site is deployed as plain files (the static export, `npm run build:static`)
on AWS Amplify Hosting. The enquiry form posts to the **lead gateway**, a
small service on an EC2 instance (`../lead-gateway`) that holds the CRM
tokens, stores every lead in Postgres the moment it arrives, and forwards it
to DigitalCaampus (or a branch webhook) with retries. The pages themselves
hold no secret: the only values baked into them are the gateway URL and the
Turnstile site key, both public.

```
parent's browser ── pages from Amplify CDN
       │
       └─ POST https://leads.<domain>/sites/pallavi/enquiry ──▶ gateway (EC2) ──▶ Postgres ──▶ CRM
```

Why this split: a static site survives any amount of page traffic without a
server, and the gateway makes lead delivery independent of the CRM's speed
or uptime. A burst of hundreds of submissions is hundreds of database
inserts; the CRM receives them at its own pace, and nothing is lost if it is
down. The gateway's README explains the retry, alerting and admin side.

## 1. The gateway first

Follow `../lead-gateway/README.md` ("Deploy on EC2"). You end up with
`https://leads.<domain>/healthz` answering `{"ok":true,...}`. In its `.env`:

| Setting | Value |
| --- | --- |
| `PALLAVI_ALLOWED_ORIGINS` | the site's origins, comma-separated: the custom domain(s) and, for previews, `https://*.amplifyapp.com` |
| `PALLAVI_TURNSTILE_SECRET_KEY` | the Turnstile widget's secret key |
| `PALLAVI_LEAD_API_URL`, `PALLAVI_LEAD_API_AUTH_TOKEN` (+ per-branch tokens) | the DigitalCaampus lead API |
| `PALLAVI_LEAD_WEBHOOK_URL_BODUPPAL`, `PALLAVI_LEAD_WEBHOOK_URL_KEESARA` | those branches' own lead webhooks |

The same gateway serves the other landing-page projects later, each under
its own `/sites/<slug>/enquiry`.

## 2. Cloudflare Turnstile

In the Cloudflare dashboard, open the widget (or create a Managed one) and
add every hostname the pages will be served from: the custom domain and
`*.amplifyapp.com` for previews. Keep the site key for step 3 and the secret
key for the gateway.

## 3. Create the Amplify app

AWS console → Amplify → Create new app → GitHub → this repository, branch `dev`
(or whichever is the release branch).

**Platform must be static.** Amplify detects Next.js and wants to create a
"WEB_COMPUTE" (server-rendered) app. `amplify.yml` in the repo builds the
static export into `out/`, which needs the plain "WEB" platform. If the app
was created as WEB_COMPUTE, change it once with the CLI:

```bash
aws amplify update-app --app-id <app-id> --platform WEB --region <region>
```

Then in **App settings → Environment variables** add:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | `https://leads.<domain>/sites/pallavi/enquiry` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | the widget's site key |

The build fails on purpose if the endpoint is missing (see `amplify.yml`),
so a page can never ship with a form that posts nowhere.

**Build settings**: Amplify reads `amplify.yml` from the repo; nothing to
paste. It installs Node 22 via nvm, runs `npm ci` and `npm run build:static`,
and publishes `out/`.

## 4. Redirects and the 404 page

App settings → Rewrites and redirects:

| Source | Target | Type |
| --- | --- | --- |
| `/<*>` | `/404.html` | 404 (Rewrite) |

Amplify serves `/alwal/cbse` and `/alwal/cbse/` from `out/alwal/cbse/index.html`
without a rule. `/alwal` (a bare school URL) is handled by the
`out/alwal/index.html` the static build writes, which forwards to the
branch's first programme. The site root `/` serves `out/index.html`.

## 5. Custom domain

App settings → Custom domains → add the domain. Amplify issues the
certificate and gives you the DNS records (CNAME) to add. Once it is live,
make sure the exact origin (`https://admissions.pallavigroupofschools.org`,
no trailing slash) is in the gateway's `PALLAVI_ALLOWED_ORIGINS`.

## 6. Check it works

1. Open a page from the Amplify URL, fill the form, submit. The browser's
   Network tab shows a `POST` to the gateway answering `{"ok":true}` (or
   `{"ok":true,"queued":true}` if the CRM was slow: the lead is stored and
   will be delivered).
2. On the gateway: `curl -H "Authorization: Bearer $ADMIN_TOKEN" https://leads.<domain>/admin/stats`
   shows the lead as `sent` (or `duplicate` if that number is already in the CRM).
3. A submit answered with 403 "Origin not allowed" means the Amplify origin is
   not in `PALLAVI_ALLOWED_ORIGINS`; "We could not verify your browser" means
   the Turnstile hostname list or the secret is wrong.

## Previews and branches

Every push to the connected branch redeploys. Pull-request previews (App
settings → Previews) get `https://pr-<n>.<app-id>.amplifyapp.com`; the
`*.amplifyapp.com` entries in the Turnstile widget and in
`PALLAVI_ALLOWED_ORIGINS` make their forms work too, posting real leads, so
test with obviously fake data or point a preview at a staging gateway.

## What about the old EC2 (pm2) deployment?

`.github/workflows/deploy.yml` and `docs/deploy-ec2.md` describe running the
Next.js server build on EC2 with the enquiry route inside the app. That still
works and is the fallback if Amplify is not wanted. With Amplify + the
gateway, the server build is not deployed anywhere and `/api/enquiry` is
unused; the workflow can be left in place or deleted.
