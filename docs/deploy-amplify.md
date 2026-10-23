# Deploying to AWS Amplify (static)

> **Superseded.** The site now runs on the landing-pages EC2
> ([deploy-ec2.md](deploy-ec2.md)) and the enquiry form posts to
> `/api/enquiry`, which nginx there passes to the lead gateway. The
> direct-to-CRM setup below (CRM values inlined into the pages) no longer
> applies; kept for reference only.

The site is deployed as plain files (the static export, `npm run build:static`)
on AWS Amplify Hosting. There is no server and no proxy: the enquiry form
posts from the visitor's browser straight to the CRM (DigitalCaampus, or the
branch's own webhook for Boduppal and Keesara). Both answer CORS for any
origin.

```
parent's browser ── pages from Amplify CDN
       │
       ├─ POST LEAD_API_URL (DigitalCaampus) ── most branches
       └─ POST LEAD_WEBHOOK_URL_<SCHOOL> ────── Boduppal, Keesara
```

The CRM URL, tokens and webhook URLs are inlined into the pages' JavaScript
at build time (`next.config.ts` → `LEAD_CONFIG`), so anyone who reads the
page source can see them. This is the same trade-off as dpsnacharam.in.

## 1. Create the Amplify app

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
| `LEAD_API_URL` | the DigitalCaampus lead endpoint (required) |
| `LEAD_API_AUTH_TOKEN` | the shared CRM token (required) |
| `LEAD_API_AUTH_TOKEN_<SCHOOL>` | a branch's own token, when it has one (`ALWAL`, `GANDIPET`, …) |
| `LEAD_WEBHOOK_URL_BODUPPAL`, `LEAD_WEBHOOK_URL_KEESARA` | those branches' lead webhooks (their enquiries fail without them) |
| `LEAD_API_SOURCE`, `LEAD_CHANNEL_ID`, `LEAD_SOURCE_ID`, `LEAD_SOURCE_NAME` | only if the CRM wants values other than `Website`, `1`, `1`, `Website` |

The build stops on purpose if `LEAD_API_URL` or `LEAD_API_AUTH_TOKEN` is
missing (`scripts/build-static.mjs`), so a page can never ship with a form
that posts nowhere. Changing a value needs a redeploy, because it is baked in.

**Build settings**: Amplify reads `amplify.yml` from the repo; nothing to
paste. It installs Node 22 via nvm, runs `npm ci` and `npm run build:static`,
and publishes `out/`.

## 2. Redirects and the 404 page

App settings → Rewrites and redirects:

| Source | Target | Type |
| --- | --- | --- |
| `/<*>` | `/404.html` | 404 (Rewrite) |

Amplify serves `/alwal/cbse` and `/alwal/cbse/` from `out/alwal/cbse/index.html`
without a rule. `/alwal` (a bare school URL) is handled by the
`out/alwal/index.html` the static build writes, which forwards to the
branch's first programme. The site root `/` serves `out/index.html`.

## 3. Custom domain

App settings → Custom domains → add the domain. Amplify issues the
certificate and gives you the DNS records (CNAME) to add.

## 4. Check it works

1. Open a page from the Amplify URL, fill the form, submit. The browser's
   Network tab shows a `POST` to the CRM (or the branch webhook) answering
   2xx, or 409 when that number is already in the CRM (the form still shows
   success).
2. Confirm the lead in the CRM with the right branch and grade. Send one per
   destination: a DigitalCaampus branch, Boduppal, Keesara.
3. "The enquiry service is not configured" means a value was missing at build
   time; the browser console names it. Any other error: the console shows the
   CRM's status and reply.

## Previews and branches

Every push to the connected branch redeploys. Pull-request previews (App
settings → Previews) get `https://pr-<n>.<app-id>.amplifyapp.com`; their forms
post real leads to the CRM too, so test with obviously fake data.

## What about the EC2 (pm2) deployment?

`.github/workflows/deploy.yml` and `docs/deploy-ec2.md` describe running the
Next.js server build on EC2. That still works and is the fallback if Amplify
is not wanted; the form posts straight to the CRM there as well.
