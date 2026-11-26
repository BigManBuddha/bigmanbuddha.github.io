# Slate: launch plan

Everything left between today and selling Slate, in order. Each phase only needs
the phases above it. Tick boxes as you go, and fill in the table below as values
become known: later steps refer back to it by name, e.g. `{APP_URL}`.

Companion files: `README.md` (full setup commands), `HANDOFF.md` (architecture),
`PRODUCT.md` / `DESIGN.md` (product and design rules).

## At a glance

| # | Phase | Who | Time | Done |
|---|---|---|---|---|
| 0 | Name and domain | You | 1–3 days thinking, 15 min buying | ☐ |
| 1 | Housekeeping and a private repo | You | 25 min | ☐ |
| 2 | First real build | You (+ Claude for type errors) | 30–90 min | ☐ |
| 3 | Cloudflare hosting and domain | You | 30 min | ☐ |
| 4 | Licence server | You | 30 min | ☐ |
| 5 | Stripe, test mode | You | 15 min | ☐ |
| 6 | Wire up the app and deploy | You | 10 min | ☐ |
| 7 | End-to-end test | You | 30 min | ☐ |
| 8 | Move the tester | You + tester | 15 min | ☐ |
| 9 | Stripe, live mode | You | 30 min | ☐ |
| 10 | Marketing site live | You (+ Claude for rename) | 1 hour | ☐ |
| 11 | Legal and compliance | You | 1–2 hours | ☐ |
| 12 | Marketing | You | ongoing | ☐ |

## Fill-ins

| Name | What it is | Used in | Value |
|---|---|---|---|
| `{NAME}` | Product name (one word) | App, site, Stripe product, emails | Slate (may change) |
| `{DOMAIN}` | Marketing site domain | Cloudflare, site links | |
| `{APP_URL}` | Where the app lives, e.g. `https://app.{DOMAIN}` | `APP_ORIGIN`, Stripe redirect, site "Try" links | |
| `{WORKER_URL}` | Licence server URL (phase 4) | `VITE_LICENCE_API` | |
| `{BUY_URL}` | Stripe **live** Payment Link (phase 9) | `VITE_BUY_URL`, site "Buy" buttons | |
| `{SUPPORT_EMAIL}` | Public contact address, ideally `hello@{DOMAIN}` | Site footer, privacy notice, `wrangler.toml` | |
| `{EMAIL_FROM}` | Sender for licence-key emails, e.g. `{NAME} <licences@{DOMAIN}>` | `wrangler.toml` | |
| `{LEGAL_NAME}` | Your name, trading as `{NAME}`, and town | `site/privacy.html` | |

---

## 0. Name and domain

The name decides the domain, the Stripe product, the email sender and the app copy,
so settle it before anything public goes up.

- [ ] Shortlist 5–10 one-word names. Good tests:
  - Easy to say and spell after hearing it once (you'll say it out loud to tutors and therapists).
  - Says something about capacity, caseload or the weekly rhythm, or is a neutral real word.
  - Not tied to one profession: SLTs, tutors, OTs, physios, coaches and music teachers are equal audiences.
- [ ] For each, check:
  - Domain: `.com`, then `.co.uk` or `.app`. A short prefix (`get`, `use`, `try`) is fine if the bare name is taken.
  - UK trade marks: search the UK IPO register, classes 9 and 42 (software).
  - Search results: does an established product in a nearby field already own the word?
  - Social handles you'd use for marketing.
- [ ] Buy the domain. Cloudflare Registrar is at cost and keeps DNS next to the hosting.
- [ ] Fill `{NAME}`, `{DOMAIN}`, `{APP_URL}` above.
- [ ] If the name changes, ask Claude to rename in one pass. "Slate" appears about 90 times
      across ~25 files in `app/src`, `app/public` (manifest, icons) and `site/`, plus the
      "S" mark in the logo, `wrangler.toml` and the Stripe product.

## 1. Housekeeping and a private repo

- [ ] **This repo is public**, so the full app and licence-server source is readable by anyone.
      Make it private, or move the code to a new private repo:
      `gh repo create <you>/<name> --private`, then
      `git remote add private git@github.com:<you>/<name>.git && git push private main`.
- [ ] `git config user.email <personal email>` here, so commits stop using the work address.
- [ ] Delete `~/Projects/Slate/archive/zips/` once you're happy nothing in it is needed.
- [ ] Leave `bigmanbuddha.github.io` alone: its `gh-pages` branch serves the tester until phase 8.
- Note: CI, secrets and Cloudflare (phases 2–6) all go on the **private** repo.

## 2. First real build

- [ ] `nvm use`, then `npm install && npm run check && npm run build`.
- [ ] `cd licence-server && npm install && npm test && npm run typecheck`.
- [ ] Fix any strict-type errors, then commit both `package-lock.json` files and push.

## 3. Cloudflare hosting and domain

- [ ] Free Cloudflare account, then `npx wrangler login`.
- [ ] `npx wrangler pages project create <name>` for the app.
- [ ] A second Pages project for the marketing site (`site/` folder).
- [ ] Custom domains: the site on `{DOMAIN}` (and `www`), the app on `{APP_URL}`.
- [ ] API token with **Workers Scripts: Edit**, **Workers KV Storage: Edit**, **Cloudflare Pages: Edit**.
- [ ] Private repo → Settings → Secrets → Actions: add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

## 4. Licence server (README → "Licensing & payments" → 1)

- [ ] `cd licence-server`, `npx wrangler kv namespace create LICENCES`, paste the id into
      `wrangler.toml` in place of `REPLACE_WITH_KV_NAMESPACE_ID`.
- [ ] `npm run keys`. Save the output in a password manager.
- [ ] `npx wrangler secret put` each of `SIGNING_KEY`, `KEY_SECRET`, `ADMIN_TOKEN`.
- [ ] Stripe **test mode**: restricted key with **Checkout Sessions: Read**, then
      `npx wrangler secret put STRIPE_SECRET_KEY`.
- [ ] Optional: Resend account, verify `{DOMAIN}` in it, then `npx wrangler secret put RESEND_API_KEY`.
- [ ] In `wrangler.toml`: `APP_ORIGIN = {APP_URL}`, `SUPPORT_EMAIL = {SUPPORT_EMAIL}`, `EMAIL_FROM = {EMAIL_FROM}`.
- [ ] `npm run deploy`. Fill `{WORKER_URL}`.

## 5. Stripe, test mode

- [ ] Products → `{NAME}`, one-off price **£70**.
- [ ] Payment Link → After payment → "Don't show confirmation page" → redirect to
      `{APP_URL}/?session_id={CHECKOUT_SESSION_ID}`.
- [ ] Settings → Emails → turn on successful-payment receipts.

How the pieces connect: the site's **Buy** buttons open the Payment Link; Stripe sends
the buyer back to the app with a session ID; the app asks the licence server to check
it and unlocks. The domain itself never "links" to Stripe.

## 6. Wire up the app and deploy

- [ ] `.env`: `VITE_LICENCE_API={WORKER_URL}`, `VITE_BUY_URL=` (test Payment Link),
      `VITE_LICENCE_PUBLIC_KEY=` (from `npm run keys`, in single quotes).
- [ ] Commit and push `main`. Check the Actions tab is green.

## 7. End-to-end test (test mode)

- [ ] `{APP_URL}` in a fresh browser profile runs as a trial, with no PIN screen.
- [ ] Sample clients open read-only; "Add client" opens the unlock panel.
- [ ] Buy with card `4242 4242 4242 4242`. You land back in the app, unlocked, and the key is emailed (if Resend is set up).
- [ ] First run after unlocking offers the PIN choice. Try both "No PIN" and "Use a PIN".
- [ ] Add a client, go offline, reload: still unlocked, data still there.
- [ ] Activate the same key in a second browser to test the transfer limit.
- [ ] Each admin command (`issue`, `find`, `reset`, `revoke`) from the README.
- [ ] Install it as an app and check it opens offline.

## 8. Move the tester

- [ ] Issue a free key: `POST /admin/issue` with their email.
- [ ] Tester: **Backup → Export** on https://bigmanbuddha.github.io/, then open `{APP_URL}`,
      activate the key and **Import** the backup.
- [ ] Confirm all their clients appear. Only then retire the `gh-pages` build.

## 9. Stripe, live mode

- [ ] Activate the Stripe account (business details, bank account).
- [ ] Tax: below the UK VAT threshold you aren't VAT-registered, so leave automatic tax off unless you register.
- [ ] Recreate the £70 product and Payment Link in **live** mode, same redirect. Fill `{BUY_URL}`.
- [ ] Live restricted key → `npx wrangler secret put STRIPE_SECRET_KEY`.
- [ ] `VITE_BUY_URL={BUY_URL}`, commit and push.
- [ ] Buy once with a real card, check the whole flow, then refund and `revoke` that key.

## 10. Marketing site live

The site is `site/` in this repo (`index.html`, `privacy.html`, `style.css`).
Links are plain text, so use find and replace across both HTML files:

| Find | Replace with | Where |
|---|---|---|
| `https://buy.stripe.com/REPLACE_WITH_PAYMENT_LINK` | `{BUY_URL}` | Hero and pricing "Buy" buttons |
| `https://slate.pages.dev` | `{APP_URL}` | Header "Try free", hero "Try it free with sample data", pricing "Try it free" |
| `joel.thunderbolt@icloud.com` | `{SUPPORT_EMAIL}` | Footer of both pages, privacy notice |

- [ ] Do the replacements above. Every "Try" link goes to `{APP_URL}`: a fresh visit *is* the trial.
- [ ] Retake `site/img/week.png`, `forecast.png` and `phone.png` from the current app
      (the Week view now has 3 figures and neutral waitlist names).
- [ ] Add a "How to install" section (Chrome/Edge install icon; iPhone Safari → Share → Add to Home Screen).
- [ ] If the name changed, confirm the rename reached the title, meta description, logo and footer.
- [ ] Deploy the `site/` Pages project and click every link on the live page, on a phone too.

## 11. Legal and compliance

Your audience holds sensitive client data, so this is the part they'll scrutinise.

- [ ] Fill every `[BRACKETED]` part of `site/privacy.html` (`{LEGAL_NAME}`, date, retention years),
      and remove Resend from it if you don't use it.
- [ ] ICO: do the data protection fee self-assessment on ico.org.uk. You hold buyer data
      (email, licence key, device ID), so you may owe the fee.
- [ ] Have the privacy notice and the site's "Data protection questions" read by someone
      who knows UK GDPR, or at least checked against ICO guidance.
- [ ] Terms of sale: a short page covering the licence (one device), the 14-day refund and
      what happens to updates. Link it next to the privacy notice.
- [ ] Wording rule for all marketing: say "client data never reaches us" and "you stay the
      data controller; there's no processor". Never "Slate is GDPR compliant", and never
      "Slate doesn't hold client data" (it does, on the user's device).

## 12. Marketing

- [ ] Lead message: your caseload on one page, and your clients' data never leaves your device.
- [ ] Audiences, as equals: speech and language therapists, tutors, OTs, physios, coaches, music teachers.
- [ ] Ask the SLT tester for a quote you may publish, with their permission. There are no testimonials yet; don't imply any.
- [ ] Channels: professional Facebook groups and forums, professional bodies' newsletters, Instagram video ad.

## After launch

- [ ] An "Install" prompt inside the app.
- [ ] Release `1.0.0` with `npm version` and a `CHANGELOG.md` entry (README → "Releasing").
- [ ] File consolidation pass (HANDOFF → "Known feedback").
- [ ] Extra features, then the Instagram video ad.
- [ ] Tauri desktop wrapper, only if buyers ask.

---

## Log

### 26 Nov 2026
- Collated everything into `~/Projects/Slate/`: `app/` (this repo, now including the marketing site in `site/`), `docs/`, `archive/`.
- App: trial users never see the PIN screen; licensed users choose PIN or no PIN on first run;
  sample clients and waitlist entries are read-only in the trial; Week view cut from 5 figures
  to 3; "families" wording made profession-neutral.
- Site: removed template clutter (eyebrows, section numbers, stats strip, coloured cards);
  added "Where everything goes" data table, a data protection Q&A and a draft `privacy.html`.

### 7 Nov 2026
- Found the correct licensing version in `~/Projects/Developer/slate/` (licence server,
  `services/licence.ts`, workflows, 87 tests) and copied it in. Commit `fb30b6e`.
- Tester build is live at https://bigmanbuddha.github.io/ from `gh-pages` (`7cb4770`);
  the tester's data lives at that address.
- Open issues: the repo is public (see phase 1); commits use a work email (phase 1).
