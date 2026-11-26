---
name: Slate
description: Local-first caseload and capacity tool for solo practitioners. One system shared by the app (app/src) and the marketing site (site/).
colors:
  ink: "#111111"
  body: "#33332f"
  muted: "#5a5a55"
  faint: "#8a8a83"
  paper: "#f6f6f2"
  hover: "#ecece5"
  rule-soft: "#d9d9d1"
  track: "#e4e4dd"
  white: "#ffffff"
  vermilion: "#d0391c"
  vermilion-text: "#b0301a"
  saffron: "#f0b000"
  saffron-bright: "#ffbf1a"
  saffron-text: "#8a6200"
  saffron-wash: "#fdf0c8"
  ledger-green: "#2e8540"
  ledger-green-text: "#24703a"
  parked-grey: "#dcdcd4"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(48px, 9vw, 120px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(38px, 6vw, 68px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.045em"
  figure:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(40px, 5vw, 56px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  none: "0px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "46px"
  button-secondary-hover:
    backgroundColor: "{colors.hover}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "#2a2a27"
  button-accent:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "46px"
  button-accent-hover:
    backgroundColor: "{colors.saffron-bright}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 12px"
    height: "46px"
  tag:
    backgroundColor: "{colors.parked-grey}"
    textColor: "{colors.body}"
    rounded: "{rounded.none}"
    padding: "0 9px"
    height: "28px"
  nav-item-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 10px"
    height: "42px"
---

# Design System: Slate

## Overview

**Creative North Star: "The Slate"**

**The Glance Rule.** The defining job of this design is to be read and understood at a glance. If a user is confused on first look, the design has failed, however good it looks. Every other rule in this file serves this one, and it wins any conflict.

A writing slate: a plain, ruled surface where only what matters gets marked. Everything starts as ink on warm paper, divided by firm black rules, and colour appears only when a client's status needs the practitioner. The calm comes from what's left out; the confidence comes from heavy type and hard lines.

The system is dense but never crowded. Screens read as ruled lists and big numbers, not cards and dashboards: a row per client, a 4px coloured top rule over each figure, a bold section head sitting on a 2px ink line. One typeface does all the work through weight and size alone. Corners are square everywhere, and depth is drawn with lines rather than shadows.

The same world runs the app and the marketing site, so a screenshot on the site and the live app are visibly the same object. The site turns the volume up (bigger display type, one full-bleed ink band) but adds no new vocabulary.

**Key Characteristics:**
- Understood at a glance: what needs attention, and the answer to the screen's question, are clear on first look.
- Warm off-white paper, near-black ink, one grotesk at heavy weights.
- Square corners (0px) on every element; no radius anywhere.
- 2px ink rules for structure, 1px soft rules between rows.
- Colour is status, and status is colour: red, amber, green, grey, nothing else.
- Big, tightly tracked numerals carry the meaning of a screen.
- Flat: no shadows, no gradients, no blur.

## Colors

A near-monochrome paper-and-ink palette with three status colours held in reserve.

### Primary
- **Vermilion** (`--red`): act now. Tag fill for "block ended" and "decide now", the highlight on the This week headline, badges that need attention. **Vermilion text** (`--red-text`) is its readable-on-paper partner for coloured figures, danger buttons, danger panel borders and link hover.
- **Saffron** (`--amber`): coming up or waiting on a reply. It is also the brand colour: the "S" in the mark, the focus ring, the active nav number, the accent (buy / unlock) button. **Saffron text** (`--amber-text`) is for amber figures on paper; **Saffron wash** (`--amber-wash`) backs in-panel notices; **Saffron bright** is the accent button's hover.
- **Ledger Green** (`--green`): fine, on track, all clear. **Ledger Green text** (`--green-text`) for green figures and the "all clear" line.

### Neutral
- **Ink** (#111111): text, every structural rule, primary button fill, active nav fill, the mark's tile.
- **Body** (#33332f): long-form copy and descriptions on the site and in panels.
- **Muted** (#5a5a55): kickers, sub-lines, hints, units, secondary labels.
- **Faint** (#8a8a83): list numbers, version strings, dash bullets.
- **Paper** (#f6f6f2): the page and every panel background.
- **Hover** (#ecece5): hover fill for outlined buttons and nav items.
- **Rule soft** (#d9d9d1): 1px dividers between rows.
- **Track** (#e4e4dd): empty part of forecast bars.
- **Parked Grey** (`--grey`): the fourth status, parked or inactive; empty stat tracks.
- **White**: field backgrounds, screenshot frames, text on ink and on vermilion/green fills.

### Named Rules
**The Status Only Rule.** Red, amber and green mean act now, soon/waiting and fine. They are never decoration, never category colours, never chart series. If a new element is coloured, it must be because of a status.

**The Tone Variable Rule.** Status colour is applied with `data-tone="red|amber|green|grey"`, which sets `--tone`, `--tone-ink` and `--tone-text`. Components read those variables; they never hard-code a status hex.

**The Saffron Exception.** Saffron is the only status colour with a second job: brand mark, focus ring and the single accent action. Keep that accent to one button per view.

## Typography

**Display Font:** Schibsted Grotesk (with system-ui, -apple-system, sans-serif)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** none; labels are the same face at weight 700.

**Character:** One self-hosted variable grotesk (400–800) does everything. Hierarchy comes from weight jumps and negative tracking at large sizes, not from a second family.

### Hierarchy
- **Display** (800, clamp(48px, 9vw, 120px), 0.95, -0.05em, max 11ch): the site hero only. The site's price figure goes further (clamp(64px, 10vw, 128px), -0.06em).
- **Headline** (800, clamp(38px, 6vw, 68px), 1, -0.045em): the app's screen title, with balanced wrapping. Site section heads sit at clamp(32px, 4.5vw, 52px), -0.04em.
- **Figure** (800, clamp(40px, 5vw, 56px), 1, -0.04em): stat values, the forecast target, site figures. Coloured with the tone's text colour.
- **Title** (800, 22px, -0.02em): section heads in the app, sitting on a 2px ink rule. Panel titles step up to 28px, -0.03em.
- **Body** (400, 16px, 1.5): app copy. Site long-form runs 16.5–19px at 1.55, max 640px. Fields use 16px so iOS doesn't zoom.
- **Label** (700, 13.5–14px): field labels, stat labels, tags (800, 13px). Kickers are 600, 15–16px, muted. No uppercase labels anywhere.

### Named Rules
**The One Face Rule.** Schibsted Grotesk only. Hierarchy is weight and size, never a second family, italics or all caps.

**The Heavy Number Rule.** The number that answers the screen's question (slots used, earliest start, the price) is the largest, heaviest thing near it, tracked tight at -0.04em or tighter.

## Layout

The app shell is a sticky left navigation plus a fluid content column. Three modes by width: **phone** under 700px (sticky top bar, fixed bottom tab bar, full-screen "More" sheet), **rail** from 700px (78px slim rail with numbered items), **full** from 1100px (228px sidebar with wordmark, numbered items and footer). The user can pin rail or full above 700px. Content padding is fluid: clamp(20px, 3vw, 40px) top, clamp(16px, 3vw, 44px) sides, 120px bottom for the tab bar. Safe-area insets are respected on all fixed bars.

Screens are built from flex-wrap columns with flex bases (main 2 1 520px, side 1 1 300px) and auto-fit grids (`minmax(min(100%, 140–320px), 1fr)`), so layouts reflow without many media queries. The one CSS breakpoint is 699px, where row tag cells go full width.

The site is a single 1240px centred column with a fluid gutter of clamp(18px, 4vw, 48px) and section padding of clamp(40px, 6vw, 72px). Sections split into a heading side (max 460px) and a content main, stacking on small screens.

Rhythm: row padding 14px top and bottom, gaps of 6/10/16/24/32px. Density is high but every row has one clear line of hierarchy (bold name, muted detail).

## Elevation & Depth

Completely flat. There are no shadows, gradients or blur in the system. Depth is drawn: a 2px ink border separates the sidebar, top bar, tab bar and panel edges from content, and the slide-in panel sits over a 45% ink scrim. The only `box-shadow` is a solid 3px saffron ring used as a focus indicator on fields.

### Named Rules
**The Drawn Depth Rule.** If something needs to sit above something else, give it a 2px ink edge or a scrim. Never a drop shadow.

## Shapes

Square everything: 0px radius on buttons, fields, tags, badges, panels, screenshots, swatches and the brand mark. Borders come in three weights with fixed jobs: **2px ink** for structure and interactive outlines, **4px tone** as a top rule over a status figure, **1px rule-soft** between rows. Bars (forecast tracks, stat tracks) are plain rectangles; the forecast target is a 3px ink tick crossing the bar.

### Named Rules
**The Three Rules Rule.** Every line is 1px soft, 2px ink or 4px tone. A new border picks one of the three.

## Components

Calm and firm: steady, legible, unhurried, but never soft or rounded.

### Buttons
- **Shape:** square (0px), 2px ink outline, bold 700 label, no wrapping. Sizes 40 / 46 / 52px high (sm / md / lg); the site uses 44px and a 56px large.
- **Secondary (default):** transparent with ink outline and text; hover fills Hover.
- **Primary:** ink fill, white text; hover lightens to #2a2a27.
- **Accent:** saffron fill and border, ink text, for the one money/unlock action (Buy, Unlock); hover goes to Saffron bright.
- **Danger:** vermilion-text label and outline.
- **Inverse:** white outline and text on ink bands; hover is a 12% white wash.
- **Link:** no border, underlined; hover turns vermilion-text.
- **Focus:** 3px saffron outline, 2px offset (global `:focus-visible`). Disabled drops to 45% opacity.

### Tags
- **Style:** solid tone fill, tone-ink text, 800 weight, 13px, 28px high, 0 9px padding, square. One tag per row, in a fixed 150px column on wide screens.
- **State:** the tone is the state. Vermilion = act now, saffron = soon/waiting, green = on track, grey = parked.

### Inputs / Fields
- **Style:** white fill, 2px ink border, square, 46px high, 16px text. Label above at 13.5px/700; optional marker in muted 500; hint below in 13px muted.
- **Focus:** a solid 3px saffron ring (box-shadow), no colour change on the border.
- **Layout:** fields sit in an auto-fit grid with a 180px minimum.

### Navigation
- **Sidebar / rail:** items are 42px (rail 58px) rows with a small faint number, 15.5px/600 label and a tone badge for counts. Hover fills Hover; the current page is solid ink with white text and a saffron number.
- **Phone:** sticky top bar with screen title (18px/800) and a fixed bottom tab bar of 56px tabs; current tab is solid ink. "More" opens a full-screen sheet of 22px/800 rows.
- **Badges:** square tone-filled counts, 800 weight, 18–22px high.

### Panels
- **Style:** a right-hand sheet up to 560px wide, paper background, 2px ink left edge, over a 45% ink scrim. Head and foot are separated by 2px ink rules; title 28px/800. Danger panels swap the edge and title to vermilion-text. Notices inside use Saffron wash.
- **Motion:** slides in 32px from the right with a fade (0.22s ease); scrim fades (0.2s). Reduced motion removes all animation.

### Stat (signature)
The core reading unit. A 4px tone rule on top, a 14px/700 label, a Figure-sized value in tone-text (ink when grey), an optional muted unit, an optional 8px bar filled in tone, and a muted 13.5px sub-line. The forecast's earliest-start cells and the site's headline figures and promises use the same top-rule pattern.

### Action Row (signature)
A client or waitlist row: tag column, bold 17px name with muted 14px detail, and outlined buttons on the right, separated by 1px soft rules. Wraps to stacked on phones.

### Brand Mark
A solid ink square with a saffron "S" at 800 weight, sized by a variable (24–32px), beside the 23–24px/800 "Slate" wordmark tracked at -0.035em.

## Do's and Don'ts

### Do:
- **Do** test every screen with a first look: can someone say what needs them and what the main number means within a few seconds? If not, fix the design before anything else.
- **Do** use `data-tone` and the `--tone` variables for every status colour.
- **Do** keep every corner at 0px and every border at 1px soft, 2px ink or 4px tone.
- **Do** let the answer to a screen's question be the biggest Figure-sized number on it.
- **Do** separate rows with 1px rule-soft lines and sections with a 2px ink rule under a 22px/800 head.
- **Do** keep fields at 16px text and interactive targets at 40px high or more (56px tabs on phone).
- **Do** use Saffron for focus and for at most one accent action per view.

### Don't:
- **Don't** use red, amber or green for decoration, categories, charts or branding (Saffron's mark/focus/accent roles excepted).
- **Don't** add drop shadows, gradients, blur or rounded corners.
- **Don't** introduce a second typeface, italics or uppercase labels.
- **Don't** wrap content in floating cards; use ruled lists, stats and sections.
- **Don't** let the site and the app drift apart: the site copies the app's tokens (`site/style.css`), so a token change lands in both.
