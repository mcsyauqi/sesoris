# Sesoris Design System (redesign "Fuller Store", live 2026-12-23)

Source of truth for tokens: `src/app/globals.css` (`:root`). Strategy and audience: `PRODUCT.md`.

**The 2026-12-23 redesign changed the design only.** Copy, headings, URLs, links and structured data stay exactly as they were. Do not copy labels from old mockups into the site.

## Theme

A full, measured store front. Search is always visible, the 12 categories sit in a row under the header, and the home page shows many products early. White page, green-tinted panels, deep green bands.

Four recurring traits, used on every page and every brand asset:

1. **Tape ruler** (`--tape`, orange ticks: every 12px short, 24px medium, 96px long) on the lower edge of deep green bands, the footer top, the fit box and the nav dropdown.
2. **Folder tabs** (`.hero-tabs`, `.folder-tabs`): only the top corners are rounded and the tab sits on the panel it opens.
3. **Size cells** (`.pcard-dim`): product dimensions in small boxed cells with ticks on the top edge.
4. **Wide headings**: Archivo at 125% width, weight 700, on `--brand-deep` bands (`.page-band`) or mint article heads (`.article-head`).

## Color (OKLCH, tinted toward hue 157-160)

| Token | Use |
|---|---|
| `--brand` `#1B5E3B` | Primary actions, links, icons. Kept from the original brand. |
| `--brand-strong` | Hover for primary buttons |
| `--brand-deep` `#073421` | Hero, page bands, newsletter card, popup header, link preview image, emails |
| `--brand-ink` `#071D13` | Footer, announcement bar |
| `--brand-tint` / `--brand-line` | Soft panels (measure section, size & fit box, Also Read box) and their dividers |
| `--surface` / `--surface-2` / `--surface-3` | Page / product tiles / pressed states |
| `--ink` / `--ink-2` / `--ink-muted` | Headings / body / secondary text (muted still passes 4.5:1 on white) |
| `--ink-faint` | Decorative only, never text |
| `--line` / `--line-strong` | Dividers / form borders. Known gap (E2E 2026-12-16): `--line-strong` on white measures about 1.5:1, under the 3:1 WCAG 1.4.11 needs for input borders. Planned fix: a darker field-border token (about `oklch(0.62 0.012 160)`), pending a visual pass. |
| `--accent` `#DD7827` | Tape-measure orange for graphics only; text uses `--accent-ink` `#A94C09` |
| `--brand-on-dark` `#A7E1BA` | Light green for text, icons and the focus ring on `--brand-deep` / `--brand-ink` surfaces (the default `--brand` ring is under 3:1 there) |
| `--brand-tint-2` | Stronger tint for selected chips and hover on tint panels |
| `--success` | Confirmations (added to cart, message sent) |
| `--danger`, `--star` | Sale badge and errors / rating stars. Live drift: the filled wishlist heart also uses `--danger`; treat that as the one allowed non-error use or move it to a dedicated token. |

Product photos sit on `--surface-2` tiles with `mix-blend-mode: multiply`, so white JPG backgrounds disappear into the tile. When the blended element has its own stacking context (z-index), put the blend on that element, not on the image inside it.

## Typography

One family: **Archivo** (variable, `wdth` + `wght`) via `next/font`. Headings use the width axis (`font-stretch: 125%`) and weight 700 with -0.02 to -0.03em tracking; body stays at normal width. No serif, no mono.

- Hero: `clamp(2.25rem, …, 4rem)`; section titles `.section-title` `clamp(1.75rem, …, 2.625rem)`; article H1 `.article-title` up to 3.25rem.
- Article body 17px / 1.75, measure 760px.

## Components

- Buttons `.btn` + `.btn-primary | .btn-outline | .btn-light | .btn-ghost-light`, radius 10px, min-height 46px. No pill buttons.
- Text links `.text-link` (underline offset, thicker on hover).
- Product card `.pcard` (tile, name, imperial dimensions from `src/lib/product-dims.ts`, price). Add-to-cart and wishlist are always visible on touch devices, revealed on hover elsewhere.
- Chips `.chip` (blog categories, related collections), radius 6px.
- FAQ uses native `<details>`; answers stay in the HTML for search engines.
- Press feedback: `.btn` scales to 0.98 and card/icon buttons to 0.96 on `:active` (transform only, short, collapsed by reduced motion). Image hover zoom on `.pcard` only applies on hover-capable devices.
- Layout helpers: `.cart-layout` (one column under 960px, `1fr 380px` above). Never put a fixed-width side column in an inline grid without a breakpoint; `html` has `overflow-x: hidden`, so anything pushed past the viewport is unreachable, not scrollable.
- Scroll UX: thin reading-progress bar at the top and a back-to-top button (bottom right). The announcement bar (`.announce`) is dismissable.
- Forms: every input gets a `<label htmlFor>`; inputs are 16px on phones so iOS does not zoom. Status messages use `role="status"`, errors `role="alert"`.
- Dialogs and drawers (mobile menu, shop filters, newsletter popup): Escape closes, focus moves inside on open and back on close. The newsletter popup never shows on `/cart` or `/checkout`.
- Article products `.article-products` (2026-12-25): `--brand-tint` panel inside the article body with one reason and 2-4 `.pcard` cards on white tiles; three across on wide screens, one row per product on phones. Photos are contained, never cropped.
- Article contents `.article-toc` (2026-12-25): 232px sticky column + 48px gap + 760px text = the 1040px hero width, from 1100px up. The current section is a solid `--brand` row with white text. Below 1100px it is a `--surface-2` panel after the opening paragraph.
- Product demo tools (2026-12-22): `DemoPlayer` (problem, real photos in use, result; plays in view, stops at the end, no autoplay under reduced motion), `CompareSlider` (two real photos, native range input) and `FitChecker` (shopper's space vs product size, logic in `src/lib/fit.ts`). Content lives in `src/data/product-demos.json`; every new in-stock product needs an entry. Run `npx tsx scripts/check-product-demos.ts` after editing: it rejects numbers that are not in the product's own data. Real product photos only, never AI images.
- Header: phones get a sticky logo bar and the search row scrolls away; from 1024px one sticky row (logo, search, menu, icons) plus the category row. `body` uses `overflow-x: clip`, because `hidden` stops `position: sticky`.
- Listing grids: `.grid-products` (2 columns on phones, up to 5), modifiers `.is-five` and `.is-eight`.
- Radii: 8px small parts, 10px buttons and fields, 16px panels. No pills, no decorative gradients, no card shadows.
- Link preview image: `public/og-default.webp` (keep this name and address).
- Article covers: one full-bleed 16:9 photo without text. No green title cards. Body graphics: scenes from `scripts/grafis`, never lists (see CLAUDE.md, Article graphics).
- Email: `welcomeEmail()` in `src/app/api/newsletter/route.ts` draws the ruler from table cells.
- Article lists: a list stored as one string is split into items by `flattenContentBlocks()`.
- Header: server wrapper `Header.tsx` passes category data to `HeaderClient.tsx` (keeps the catalog out of the sitewide bundle). Dropdown opens on hover and keyboard focus.

## Rules

- Copy must match `src/lib/shipping.ts` / `checkout.ts` and the policy pages. No invented ratings, counts, or "24/7".
- No side-stripe borders, gradient text, glass cards, numbered eyebrows, cream backgrounds.
- `prefers-reduced-motion` collapses all transitions.
