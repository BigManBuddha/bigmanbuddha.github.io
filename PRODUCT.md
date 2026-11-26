# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Installable, offline-capable web app (PWA) used on computer, iPad and iPhone. Mobile is mobile web, not native.

## Users

Solo practitioners who see clients one-to-one in blocks of sessions against a fixed number of weekly slots, with a waitlist for when one frees up. Speech and language therapists, tutors, OTs, physios, coaches, music teachers and similar are **equal audiences**; no single profession is the design target.

Slate was first built for, and so far tested only with, speech and language therapists. That is history, not scope: copy and features must not assume an SLT, a child client or a clinical setting unless a surface is explicitly profession-specific.

Their situation: working alone (or in a small practice where everyone runs their own caseload), juggling many clients on different frequencies in their head, and holding sensitive client information. Many are not businesses in any formal sense; buying must feel as easy as a personal purchase.

Job: know who needs what from them this week, and whether they can say yes to the next client, and when.

## Product Purpose

Get the caseload out of the practitioner's head. Slate puts every client, every block that's ending and every free slot on one page, so staying on top of it becomes a short guided review once a week (about 30 minutes) instead of constant mental juggling.

Success: the practitioner stops thinking about their caseload between weekly reviews, trusts the numbers enough to act on them with a new enquiry, and is confident no one is forgotten.

## Positioning

Scheduling software tells you what's booked. Slate tells you whether you can say yes to the next client, and stops you carrying it all in your head.

- **Future, not past:** forecasts capacity weeks ahead rather than recording what's booked.
- **Scarcity, not growth:** helps manage a fixed ceiling and decide who to take, who waits and who doesn't, rather than chasing more clients.
- **Blocks-based workflow encoded:** fractional slots, block-end prediction and protected re-booking, none of which calendars or practice-management suites model.
- **Local-first:** no account, no server and no cloud ever hold client data.

It is the planning brain that sits alongside a practitioner's other tools, not a practice-management suite.

## Operating Context

- **Weekly review:** a short guided routine, once a week, covering whose block is ending, who hasn't replied, how full they are and which waitlist entries are due a check-in.
- **Quick checks between sessions**, often on a phone: "can I take this person?"
- **Messages go out through the practitioner's own email or text.** Slate drafts from their templates for them to copy; it does not send anything.
- Used alongside a diary/calendar and, for some, an existing practice-management or notes system.
- Delivery: the marketing site (`site/`, static HTML/CSS) is where people learn about Slate and buy it. Everything else happens in the React app (`app/`).

## Capabilities and Constraints

Screens: **This week**, **Caseload**, **Forecast** (up to 26 weeks), **Waitlist**, **Messages**, plus the guided weekly review, settings, backup, PIN lock, onboarding and licence/unlock.

Terminology (keep consistent across app and site):
- **Slots, not clients.** Weekly = 1 slot, fortnightly = ½, monthly = ¼.
- **Block:** a run of sessions with a calculated end date.
- **Holding:** a finishing client's slot is ring-fenced while they decide whether to re-book, so it is never given away by accident.
- **Safe to offer vs best case:** forecast capacity with and without re-book uncertainty.
- **Chase:** a reply is overdue.
- Status meaning is fixed: needs you now / coming up or waiting on a reply / fine. One meaning per status, everywhere.

Constraints:
- **Client data stays on the device.** Saved in the browser's localStorage under key `cmt_v1`; this key must never be renamed. Backups are user-controlled files. Only the licence key and a random device ID leave the device, once, at unlock. No analytics or tracking.
- **Trial = full app with sample data;** a licence is needed to add your own clients, waitlist entries or import.
- One device per licence, with limited self-serve transfers. Licence verifies offline after activation.
- **Not its job:** booking, clinical notes, billing, invoicing, telehealth. Never drift into practice management.
- Client data may be special-category (e.g. children's health data under UK GDPR); the local-first model is how Slate avoids being a data processor. The user remains the data controller.

Pricing (decided, not yet implemented): moving from £70 one-off to **£50 one-off or £5 a month**, to make buying easy for non-business customers. The site and app still say £70 until that change ships. Refund terms and how the subscription is enforced are undecided.

## Brand Commitments

- Name: **Slate**. Icon: `site/img/icon.svg` (also `app/public/icon.svg`).
- Voice (incumbent, from site and app copy): plain British English, second person, short direct sentences, honest about limits ("Slate isn't a diary, a notes system or an invoicing tool"), calm rather than salesy. Reassurance comes from facts, not superlatives.
- Privacy promises on the site are commitments, not marketing: "No account", "Your data never leaves your device", "I can't see it, even if I wanted to".

## Evidence on Hand

- Screenshots: `site/img/week.png`, `site/img/forecast.png`, `site/img/phone.png`.
- Sample caseload data built into the app (`app/src/domain/`), used for the free trial.
- One tester (a speech and language therapist) on the legacy build. **No testimonials, quotes, user counts, ratings or outcome figures exist.** Do not fabricate any, and do not imply a user base.
- No press, case studies or logos.

## Product Principles

1. **Understood at a glance.** Every screen must be readable and understood on first look. If the user is confused when they look, the design is not doing its job.
2. **Reduce mental load.** Every feature must let the practitioner think less. If it adds something to track, it must remove two.
3. **Capacity intelligence is the value.** Invest in forecasting and decision support, not in becoming a broader CRM or practice-management tool.
4. **Solve scarcity gracefully.** Help a caring professional say "yes", "wait" and "not now" without guilt or dropping anyone.
5. **Their data, their device.** Never introduce a feature that moves client data off the device or adds an account.
6. **Profession-neutral by default.** Serve any solo blocks-based practitioner equally; SLT origins must not narrow the product.
