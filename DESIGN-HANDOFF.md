# TGH Card Catalog: Typography Report

## Scope And Units

This report lists the text sizes currently defined by the interface, including responsive overrides and the Google Sheets connection error state. Values are CSS pixels (px), not points. The active UI typeface is Geist Sans; IDs and inline code use Geist Mono. Font weights are 400 regular, 500 medium, 600 semibold, and 700 bold.

## Text Style Inventory

“Default” line height means the component does not set a custom value. Text sizes in the mobile column apply at the stated max-width breakpoint and below, unless a narrower breakpoint is also specified.

| Screen area | Text element | Desktop size | Responsive size | Weight | Line height | Letter spacing |
| --- | --- | ---: | --- | ---: | ---: | ---: |
| Global | Body default | 14px | No override | 400 | Default | 0 |
| Sidebar | Brand name | 17px | Hidden at 1100px and below | 700 | Default | -0.7px |
| Sidebar | Section label | 9px | Hidden at 1100px and below | 700 | Default | 1.05px |
| Sidebar | Navigation labels | 12px | 11px at 720px and below | 500; active item 600 | Default | 0 |
| Sidebar | Catalog count | 10px | Hidden at 720px and below | 400 | Default | 0 |
| Sidebar | Workspace avatar initial | 11px | Hidden at 1100px and below | 700 | Default | 0 |
| Sidebar | Workspace title | 11px | Hidden at 1100px and below | 600 | Default | 0 |
| Sidebar | “Personal workspace” supporting text | 10px | Hidden at 1100px and below | 400 | Default | 0 |
| Sidebar | Collection tagline | 9px | Hidden at 1100px and below | 400 | Default | 0 |
| Sidebar | More-options glyph (`···`) | 18px | Hidden at 1100px and below | Inherited | 1 | 0 |
| Top bar | Breadcrumb labels | 11px | 10px at 440px and below | 400; current page 600 | Default | 0 |
| Top bar | User avatar initial | 10px | Same size at all widths | 700 | Default | 0 |
| Intro | Eyebrow label | 9px | Same size at all widths | 700 | Default | 1.1px |
| Intro | Main page heading | `clamp(29px, 3.1vw, 37px)` | 30px at 440px and below | 600 | 1.16 | -1.65px |
| Intro | Description | 12px | 11px at 440px and below | 400 | 1.55 | 0 |
| Intro | Collection note | 10px | Hidden at 440px and below | 400 | 1.55 | 0 |
| Intro | Emphasized collection count | 11px | Hidden with collection note at 440px and below | 600 | Default | 0 |
| Statistics | Statistic label | 9px | 8px at 720px and below | 700 | Default | 0.75px; 0.5px at 720px and below |
| Statistics | Statistic value | 24px | 21px at 720px and below | 600 | 1.1 | -0.7px |
| Statistics | Statistic unit (“cards”) | 11px | Same size at all widths | 400 | Default | 0 |
| Statistics | Statistic caption | 10px | 9px at 720px and below | 400 | Default | 0 |
| Catalog | Section heading | 17px | 16px at 440px and below | 600 | Default | -0.35px |
| Catalog | Result count beside heading | 9px | Same size at all widths | 600 | Default | 0 |
| Catalog | Section description | 11px | Same size at all widths | 400 | Default | 0 |
| Filters | Category names | 10px | 9px at 440px and below | 500; selected category 600 | Default | 0 |
| Filters | Category counts | 9px | Same size at all widths | 400 | Default | 0 |
| Search and sort | Search input and placeholder | 11px | Same size at all widths | 400 | Default | 0 |
| Search and sort | “Sort:” label | 10px | 9px at 440px and below | 400 | Default | 0 |
| Search and sort | Sort selection | 10px | 9px at 440px and below | 400 | Default | 0 |
| Card | Finish badge | 9px | 8px at 440px and below | 600 | Default | 0 |
| Card | Card name | 11px | 10px at 441–720px; 11px at 440px and below | 600 | 1.45 | -0.12px |
| Card | Price | 11px | 10px at 720px and below | 700 | Default | -0.2px |
| Card | Description / alternate name | 9px | 8px at 440px and below | 400 | 1.45 | 0 |
| Card | Footer labels and values | 9px | 8px at 720px and below | 400; values 500 | Default | 0 |
| Card | ID and quantity values | 9px, Geist Mono | 8px at 720px and below | 500 | Default | 0 |
| Empty state | Search glyph | 26px | Same size at all widths | Inherited | Default | 0 |
| Empty state | “No cards found” heading | 14px | Same size at all widths | 600 | Default | 0 |
| Empty state | Supporting message | 11px | Same size at all widths | 400 | Default | 0 |
| Empty state | “Clear filters” button | 10px | Same size at all widths | 600 | Default | 0 |
| Footer | Results summary and values note | 9px | 8px at 440px and below | 400; emphasized values 600 | Default | 0 |
| Footer | Page footer | 9px | Same size at all widths | 400 | Default | 0 |
| Connection error | Alert glyph (`!`) | 14px, inherited | Same size at all widths | 700 | Default | 0 |
| Connection error | Section label | 9px | Same size at all widths | 700 | Default | 1.1px |
| Connection error | Heading | 25px | Same size at all widths | 600 | Default | -1px |
| Connection error | Message and setup instructions | 12px | Same size at all widths | 400 | 1.65 | 0 |
| Connection error | Inline `README.md` code | 11px, Geist Mono | Same size at all widths | 400 | Default | 0 |
| Connection error | “Try again” button | 11px | Same size at all widths | 600 | Default | 0 |
| Loading state | Screen-reader-only loading message | 14px, inherited | Same size at all widths; visually hidden | 400 | Default | 0 |

## Complete Size Scale

The interface uses these text sizes: 8px, 9px, 10px, 11px, 12px, 14px, 15px, 16px, 17px, 18px, 21px, 24px, 25px, 26px, and 30px. The responsive main heading uses `clamp(29px, 3.1vw, 37px)` above 440px; its size is therefore fluid, bounded from 29px to 37px, and set to 30px at 440px and below.

## Literal Text And Exact Sizes

Use this index when matching the text in the design to its font size. Dynamic values such as card names and counts use the same size as the corresponding text role.

### Sidebar

- `TGH`: 17px, bold; hidden at 1100px and below.
- `WORKSPACE`: 9px, bold; hidden at 1100px and below.
- `Overview`, `Card catalog`: 12px, medium; 11px at 720px and below.
- Catalog count: 10px; hidden at 720px and below.
- `M`: 11px, bold; hidden at 1100px and below.
- `My collection`: 11px, semibold; hidden at 1100px and below.
- `Personal workspace`: 10px; hidden at 1100px and below.
- `···`: 18px; hidden at 1100px and below.
- `A little home for your cards.`: 9px; hidden at 1100px and below.

### Header And Intro

- `Workspace`, `/`, header `Card catalog`: 11px; 10px at 440px and below. Current-page text is semibold.
- Avatar initial `S`: 10px, bold.
- Theme control icons: 18px icons; these are not text.
- `YOUR COLLECTION`: 9px, bold, 1.1px letter spacing.
- Main `Card catalog` heading and its period: `clamp(29px, 3.1vw, 37px)`; 30px at 440px and below, semibold.
- `Every card, at a glance. Your collection, neatly in order.`: 12px; 11px at 440px and below.
- Intro glyph `✳`: 15px icon glyph.
- `Card collection`: 10px.
- Dynamic `{count} cards in collection`: 11px, semibold.

### Collection Summary And Catalog

- `CARDS IN CATALOG`, `FOIL FINISHES`: 9px, bold; 8px at 720px and below.
- Dynamic statistic numbers: 24px, semibold; 21px at 720px and below.
- Statistic unit `cards`: 11px.
- `Across your spreadsheet`, `Premium shine included`: 10px; 9px at 720px and below.
- `Cards`: 17px, semibold; 16px at 440px and below.
- Dynamic count beside `Cards`: 9px, semibold.
- `A closer look at what’s in your collection.`: 11px.
- Category labels, including `All categories`: 10px; 9px at 440px and below. Selected label is semibold; other labels are medium.
- Category counts: 9px.
- Search placeholder `Search cards...` and typed query: 11px.
- `Sort:` and selected sort option (`Featured`, `Name`, `Price: low to high`, `Price: high to low`): 10px; 9px at 440px and below.

### Card Text

- `Image unavailable`: 11px. The card symbol in the image fallback inherits 14px.
- Finish label (`Foil` or the supplied finish): 9px, semibold; 8px at 440px and below.
- Dynamic card name: 11px, semibold; 10px from 441px through 720px; 11px at 440px and below.
- Dynamic price, including `—` when missing: 11px, bold; 10px at 720px and below.
- Alternate name or card description: 9px; 8px at 440px and below.
- `ID`, `Qty`, and their dynamic values: 9px; 8px at 720px and below. Values are medium-weight Geist Mono.

### Empty, Footer, And Status Text

- Empty-state glyph `⌕`: 26px.
- `No cards found`: 14px, semibold.
- `Try a different search.`: 11px.
- `Clear filters`: 10px, semibold.
- `Showing`, `of`, `cards`, and `Values shown in USD`: 9px; 8px at 440px and below. Dynamic emphasized counts are semibold at the same size.
- `Made for collectors, one card at a time`: 9px. Trailing `✳` inherits 9px.
- Connection error `!`: 14px, bold (inherited body size).
- `GOOGLE SHEETS CONNECTION`: 9px, bold, 1.1px letter spacing.
- `We couldn’t load your catalog.`: 25px, semibold, -1px letter spacing.
- Connection error message and setup instructions: 12px, line height 1.65.
- Inline `README.md`: 11px, Geist Mono.
- `Try again`: 11px, semibold.
- Screen-reader-only `Loading your card catalog…`: 14px inherited; visually hidden.

## Non-Text Icon Sizes

These are icon dimensions, not font sizes: sun/moon theme icon 18px; sidebar navigation icons 19px, reducing to 18px at 720px and below; search icon 17px. The decorative intro glyph is 15px. The loading skeleton contains no visible text.

## Responsive Breakpoints

- 1100px and below: sidebar becomes compact; brand, section label, and workspace footer content are hidden.
- 720px and below: bottom navigation is used; statistic labels/values, card metadata, card footer, and navigation sizes change as listed above.
- 440px and below: compact title, description, breadcrumb, filter, sort, badge, card description, and footer sizes apply as listed above.

## Theme Reference

The default appearance is light. The header sun/moon control switches the current page view between themes; the selection resets on reload.

| Token / use | Light | Dark |
| --- | --- | --- |
| Page background | `#f5f7f5` | `#171e19` |
| Surface | `#ffffff` | `#222b25` |
| Primary text | `#202b23` | `#e7eee8` |
| Secondary text | `#748078` | `#c3cec5` |
| Border | `#e4eae5` | `#354139` |

## Layout Reference

- Typefaces: Geist Sans for interface text; Geist Mono for card identifiers and inline code.
- Main breakpoints: 1100px, 720px, and 440px. The card grid switches to four columns at 1480px.
- Desktop sidebar width: 224px; compact sidebar width: 72px; bottom navigation at 720px and below.
- Top bar height: 60px; 56px at 720px and below.
- Theme control: 34px square button with an 18px icon.
- Main content maximum width: 1500px; desktop horizontal gutter: `clamp(24px, 4vw, 58px)`.