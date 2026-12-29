# TGH Card Catalog: Design Handoff

## Typography

All sizes are CSS pixels. The interface uses Geist Sans for UI text and Geist Mono for card IDs and other code-like values.

| Element | Desktop | Mobile override | Weight | Line height | Letter spacing |
| --- | ---: | ---: | ---: | ---: | ---: |
| Browser/body default | 14px | 14px | 400 | Normal | 0 |
| TGH brand | 17px | Hidden at 1100px and below | 700 | Normal | -0.7px |
| Sidebar section label | 9px | Hidden at 1100px and below | 700 | Normal | 1.05px |
| Sidebar navigation | 12px | 11px at 720px and below | 500; active 600 | Normal | 0 |
| Sidebar item count | 10px | Hidden at 720px and below | 400 | Normal | 0 |
| Workspace avatar / title | 11px / 11px | Sidebar hidden at 1100px and below | 700 / 600 | Normal | 0 |
| Supporting sidebar text | 10px; tagline 9px | Hidden at 720px and below | 400 | Normal | 0 |
| Breadcrumbs | 11px | 10px at 440px and below | 400; current 600 | Normal | 0 |
| Top-bar badge / avatar | 10px / 10px | Badge 9px and avatar 10px at 440px and below | 500 / 700 | Normal | 0 |
| Eyebrow | 9px | 9px | 700 | Normal | 1.1px |
| Page title | clamp(29px, 3.1vw, 37px) | 30px at 440px and below | 600 | 1.16 | -1.65px |
| Intro description | 12px | 11px at 440px and below | 400 | 1.55 | 0 |
| Intro note / emphasized count | 10px / 11px | Note hidden at 440px and below | 400 / 600 | 1.55 / normal | 0 |
| Statistic label | 9px | 8px at 720px and below | 700 | Normal | 0.75px; mobile 0.5px |
| Statistic value / unit | 24px / 11px | Value 21px at 720px and below | 600 / 400 | 1.1 / normal | -0.7px / 0 |
| Statistic caption | 10px | 9px at 720px and below | 400 | Normal | 0 |
| Catalog section heading / count | 17px / 9px | Heading 16px at 440px and below | 600 | Normal | -0.35px / 0 |
| Catalog section description | 11px | 11px | 400 | Normal | 0 |
| Category filter / count | 10px / 9px | Filter 9px at 440px and below | 500; selected 600 | Normal | 0 |
| Search field | 11px | 11px | 400 | Normal | 0 |
| Sort label / select | 10px / 10px | 9px / 9px at 440px and below | 400 | Normal | 0 |
| Card finish badge | 9px | 8px at 440px and below | 600 | Normal | 0 |
| Card name / price | 11px / 11px | Name 10px from 441–720px and 11px at 440px and below; price 10px at 720px and below | 600 / 700 | 1.45 / normal | -0.12px / -0.2px |
| Card description | 9px | 8px at 440px and below | 400 | 1.45 | 0 |
| Card metadata / ID and quantity values | 9px | 8px at 720px and below | 400; values 500 in Geist Mono | Normal | 0 |
| Empty-state heading / description | 14px / 11px | Same | 600 / 400 | Normal | 0 |
| Empty-state action | 10px | 10px | 600 | Normal | 0 |
| Collection footer | 9px | 8px at 440px and below | 400; emphasized values 600 | Normal | 0 |
| Page footer | 9px | 9px | 400 | Normal | 0 |
| Connection error label / heading | 9px / 25px | Same | 700 / 600 | Normal | 1.1px / -1px |
| Connection error copy / code / action | 12px / 11px / 11px | Same | 400 / 400 / 600 | 1.65 / normal / normal | 0 |

Weights used: 400 (regular), 500 (medium), 600 (semibold), and 700 (bold). Where line height is listed as Normal, the component does not set a custom line height. Letter spacing 0 is normal tracking.

## Color And Theme

The default appearance is light. The header control switches between dark and light for the current page view; the selection resets on reload.

| Token / use | Light | Dark |
| --- | --- | --- |
| Page background | `#f5f7f5` | `#171e19` |
| Surface | `#ffffff` | `#222b25` |
| Primary text | `#202b23` | `#e7eee8` |
| Secondary text | `#748078` | `#c3cec5` |
| Border | `#e4eae5` | `#354139` |
| Brand/action green | `#35684b` | Existing green accents are muted to maintain contrast on dark surfaces |

## Layout And Controls

- Geist Sans is the UI typeface; Geist Mono is used for catalog identifiers.
- Responsive layout breakpoints are 1100px, 720px, and 440px. The card grid adds a four-column layout at 1480px.
- The desktop sidebar is 224px wide, compresses to 72px at 1100px, and becomes a bottom navigation at 720px.
- The top bar is 60px tall, reducing to 56px at 720px.
- The sun/moon control is a 34px square button with an 18px icon and an accessible name describing the mode it will switch to.
- Main content is capped at 1500px; horizontal gutters use `clamp(24px, 4vw, 58px)` on wider screens.