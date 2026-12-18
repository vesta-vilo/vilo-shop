# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is pnpm (see `pnpm-lock.yaml` / `pnpm-workspace.yaml`; CI installs with `pnpm install --frozen-lockfile`).

- `pnpm dev` — start the Vite dev server
- `pnpm build` — build to `dist/`
- `pnpm preview` — preview the production build
- `pnpm deploy` — build and publish `dist/` to GitHub Pages via `gh-pages`

There is no test suite, linter, or type checker configured in this repo.

## Architecture

Vilo is a static marketing site (product landing pages, blog, FAQ, team bios) built with **Vite in multi-page mode** — there is no client-side framework or router. Every route is a physical `index.html` file under `src/`, and Vite discovers them automatically.

### Page discovery and routing

`vite.config.js` walks `src/` recursively at config-load time (`getHtmlEntries`) and registers every `index.html` it finds as a Rollup build input, skipping `_page-components` and other ignored dirs. This means **adding a new page is just adding a new `src/<route>/index.html` file** — no manual registration needed. A dev-server middleware in the same config 301-redirects extensionless URLs to their `/index.html`-backed directory form.

### HTML partials (`<load src="...">`)

Shared markup is not templated via JS includes but via `vite-plugin-html-inject`, which processes a custom `<load src="/path/to/partial.html" />` tag at build time and inlines the referenced file's contents. Partials live in `src/_page-components/` (page sections: menus, footer, FAQ, product content, person-page bios) and `src/_icons/` (inline SVG icon fragments). Pages compose themselves almost entirely out of these `<load>` tags plus page-specific markup — read a page's `index.html` top-to-bottom to see which partials it pulls in.

Some reusable components have their own guides under `src/_page-components/` — check these before editing:

| Doc | Scope |
|-----|--------|
| `SECTIONS.md` | Section layout (145rem max width, gutters) + index of section guides |
| `MENU.md` | Site nav (desktop/mobile entry files, shop menu, Experience menu rows) |
| `EXPERIENCE-GRID.md` | Why Vilo image-tile grid (menu + page section partials, styles, accessibility) |
| `COLLAGE.md` | Homepage collage (two media + copy rows; stack + cover layouts) |
| `VIDEO-SECTION.md` | Homepage video (scroll-driven full-bleed grow, visibility-driven play/pause) |
| `COLOR-SWITCH.md` | Homepage color switch (synced sliders, swatch gradient colors set in HTML) |
| `FEATURE-SHOWCASE.md` | App feature showcase (pill tabs switching per-tab sliders, cover image as first slide) |
| `MULTIPLE-IMAGE-DISPLAY.md` | Freeform photo collage (single-area grid stack, per-tile `--x`/`--y`/`--w` % offsets) |
| `GLASS-SWIPER-NAV.md` | Shared frosted carousel prev/next (style classes vs section JS hooks) |
| `FAQ.md` | FAQ tabs, active PNG background, accordion plus/minus icons |
| `STICKY-BAR.md` | Product sticky buy bar (partial inside `<product-form>`, visibility rules) |
| `PAYMENT-PLAN.md` | Compact payment plan cards + perks row under the buy button (and the legacy marquee) |
| `SHIPPING-WAVES.md` | Shipping Waves rollout card (current wave, subgrid rows, arrow-tip SVGs) |

**Menu:** desktop/mobile menus are driven from `desktop-menu.html`, `mobile-menu.html`, and `header-content.html`, with header `data-dropdown-id` / mobile `data-child-links-list-id` needing to match each row's `data-menu-id` / `data-parent-link-id`. The "shop" menu has an active (`-extended`) variant and a legacy variant kept only for reference — see `MENU.md` before touching menu content.

**Experience grid (Why Vilo):** six linked image tiles used in the Experience menu and as a page section. Menu and section have **separate partials** (`components/experience-grid-menu.html`, `components/experience-grid-section.html`) in `_page-components/components/` so content can diverge; styles are shared in `experience-grid.css`. Menu mobile layout is scoped via `.second-level-menus`; section-only layout via `section.why-vilo` (do not put `why-vilo` on menu rows). Menu row visibility: `desktop-menu.css`. Full details: `EXPERIENCE-GRID.md`. Homepage: separate `heading-section` above `<load src="/_page-components/why-vilo-section.html" />` — heading is not inside the section partial.

**Collage:** two homepage rows of lifestyle media + copy (`collage.html` / `collage.css`). Row 1 stacks two 75% images in a 1:1 block (media left); row 2 is a single cover image (media right). Mobile stacks media above text. Uses the 145rem section width pattern. Full details: `COLLAGE.md`.

**Video section:** homepage heading + muted looping video (`video-section.html` / `video-section.css`, island `video-section.js` gated on `.video-section`). The section uses the 145rem width pattern, but on scroll the script drives `--video-grow` (0 → 1) and `--video-bleed-width` so the media widens to full viewport width and its radius goes to 0. Playback is visibility-driven (plays when in view, pauses when out), skipped under `prefers-reduced-motion` or after the user pauses via the button. No `autoplay` attribute — the script owns playback. Full details: `VIDEO-SECTION.md`.

**Color switch:** homepage ring color section (`color-switch.html` / `color-switch.css` / `color-switch.js`). Three sliders and the swatches sync by index, so keep them in the same order. Each swatch's dot gradient is set in HTML via inline `--swatch-color-1` (dark), `--swatch-color-2` (base) and `--swatch-color-3` (highlight) on the button. Full details: `COLOR-SWITCH.md`.
**Feature showcase:** pill tabs + one slider per tab (`feature-showcase.html` / `feature-showcase.css`, island `feature-showcase.js` gated on `.feature-showcase`). Slider mirrors alter-gallery but the large image is the first slide (`--cover`, hidden on mobile) and swipes with the cards; no loop. Each tab keeps its slide position; the incoming slider fades in. Slide overrides are scoped under `.feature-showcase` (not `!important`) because `swiper/css` loads later. Tab icon file names are inconsistent (cycle is swapped) — pick by color. Full details: `FEATURE-SHOWCASE.md`.
**Multiple image display:** freeform collage of nine overlapping photos around a heading (`multiple-image-display.html` / `multiple-image-display.css`, no JS). All children share one grid area (`stack`) and are placed with percentage margins (`--x`, `--y`, `--w` per modifier class; vertical % margins resolve against width, so the composition scales and the section height follows the lowest tile). DOM order is paint order. Mobile is full-bleed (tiles clip at the viewport edges); desktop positions apply from 768px. Full details: `MULTIPLE-IMAGE-DISPLAY.md`.
**Glass Swiper navigation:** frosted circular prev/next shared across carousels. Styles use `.glass-swiper-navigation` / `.glass-swiper-navigation-btn` in `base.css`; each section keeps its own `*-button-prev` / `*-button-next` for JS. Do not use Swiper’s default `.swiper-button-prev` / `.swiper-button-next` on these controls. Full details: `GLASS-SWIPER-NAV.md`.

Shop extended labels in `menu-shop-extended-links.html` use `data-text` on `.shop-extended__menu-text` so CSS can reserve bold-hover width via `attr(data-text)`. **`data-text` must exactly match the text inside that span** — if they diverge, hover weight will shift badges/layout.

**HTML conventions:** keep at most one consecutive blank line between blocks. Images default to `loading="lazy"` + `decoding="async"` (hero/critical images may use `fetchpriority="high"`); add `skip-img-fadein` to icons that must show immediately (excluded from the global fade-in in `script.js`).

### JavaScript

Plain ES modules, no framework or centralized state management.

**Entry:** `src/scripts/index.js` imports `core.js` (always loaded) and `islands/boot.js` (lazy-loads page-specific modules). All pages still reference `index.js`; no per-page script entry files needed.

**Islands architecture** (`src/scripts/islands/`):

- `core.js` — site chrome on every page: fade-in (`script.js`), tracking, header scroll behavior, mobile/desktop menus, announcement bar.
- `registry.js` — maps a DOM selector to a dynamic `import()`. Vite emits one chunk per island; only islands whose selector matches the current page are downloaded.
- `boot.js` — on `DOMContentLoaded`, scans the registry and loads matching islands in parallel.
- `on-ready.js` — `onReady(fn)` helper for island modules that may load after `DOMContentLoaded` (use instead of a raw `DOMContentLoaded` listener).

To add a new island: create the script module (if new), add an entry to `registry.js` with the selector that gates loading, and use `onReady` for any init that queries the DOM. Don't add flat side-effect imports to `index.js`. Put code in `core.js` only if it serves shared chrome on every page (menus, announcement bar, global fade-in, tracking); everything else is an island. Don't use JS for layout that CSS can handle unless asked.

**JS hook classes:** every class that JS/TS uses to find elements (`querySelector`, `closest`, `matches`, etc.) must have a `js-` prefix, e.g. `js-product-payment-perks-row`. Add it next to the styling class (`class="product-payment-perks-row js-product-payment-perks-row"`) and never style `js-` classes in CSS. State classes that JS toggles for CSS to style (`is-active`, `is-current`) don't need the prefix. Older scripts still query unprefixed classes; switch them to `js-` when you touch that code.

Two initialization patterns are used throughout `src/scripts/`:
- **Custom elements** (`customElements.define(...)`) for components with lifecycle needs — e.g. `AnnouncementBar.js`, `DesktopMenu.js`, `MobileMenu.js`, `ModalDialog.js`, `ProductMedia.js`. These hook `connectedCallback`/`disconnectedCallback`.
- **Plain query-and-bind functions** for simpler behavior (parallax, swipers, fade-in-on-scroll in `script.js`, event tracking). Island-bound scripts should wrap init in `onReady` from `islands/on-ready.js`.

Swiper (`swiper` npm package) powers the various carousels/sliders (galleries, product media, menus); GSAP (`gsap`) powers scroll/parallax animation. Overlay prev/next on most carousels use the shared glass nav pattern — see `GLASS-SWIPER-NAV.md`. `EventTracking.js` wires up Facebook Pixel tracking generically via a `data-fb-event="EventName"` attribute on any clickable element — prefer adding that attribute over writing bespoke tracking code.

**Mobile menu:** `MobileMenu.js` uses shadow DOM; drawer/overlay styles are in `MobileMenu.styles.js` (not `header.css`). Overlay color/blur reads `--backdrop-color-rgb`, `--backdrop-opacity`, and `--backdrop-blur` from `variables.css`. The announcement bar is not rendered inside the mobile drawer.

### Product pages (`product-media`, variant media JSON)

PDP galleries use the `ProductMedia` custom element (`ProductMedia.js`) — main fade swiper, thumb strip, pagination, and a desktop-only `.product-media-video` block (image in markup; styled in `product-section.css`).

Each PDP ends with a JSON script tag (kept at the bottom of `<body>` so it does not block render):

```html
<script type="application/json" data-product-variant-media>{ ... }</script>
```

Parsed by `media-utils.js`; consumed by `ProductMedia` on `variant:changed` (`detail.variant`), which `ProductForm` emits on color swatch change and once on connect (checked color, or `data-default-variant` when there is no color picker).

**Schema per variant key** (key = color radio `value`, or a single key like `"Default"` when there is no color picker):

```json
"Glass Jade": {
  "images": ["...", "..."],
  "video": { "src": "...", "alt": "VILO Ring - Glass Jade" }
}
```

- `images` — 7–9 gallery URLs (markup has 9 slides; slides 7–9 usually duplicate 4–6). Updates main + thumb swipers on variant change.
- `video` — updates `.product-media-video img` (`src` + `alt`). `video` may be a src string; if omitted, the first gallery image is used.
- Legacy array-only values (`"Glass Jade": ["url", ...]`) still work.

When editing the default variant, also update the visible gallery `<img>` srcs, `.product-media-video` defaults, and `<link rel="preload">` entries in `<head>`.

**Sticky buy bar:** load `components/product-sticky-bar.html` inside `<product-form>` right after `.js-preorder-button`, passing `title`, `label`, and `note` args (all required; `note=""` hides the text next to the price). It shows at the bottom on mobile and at the top on desktop (≥768px, only while the nav is hidden) once the buy button scrolls off the top. Full details: `STICKY-BAR.md`.

**Payment plan perks — two similar components:** both show a row of perks under the buy button and switch content on `payment-plan:changed` (from `ProductForm`), one block per plan keyed by `data-variant` (`"Full Payment"` / `"Deposit"`).
- `<product-payment-perks>` (`ProductPaymentPerks.js`, `components/product-payment-perks.html`, `product-payment-perks.css`) — newer: icon + label per perk in an always-on infinite marquee (no swiping). Used by `product-section-content.html` (`/`, `/product/`).
- `<product-payment-variant-marquee>` (`ProductPaymentVariantMarquee.js`, styles in `product-section.css`) — older: text-only, auto-scrolls when it overflows. Markup is inline (not a partial) and still used by `person-pages/product-section-content-vilo-ring.html` (`/vilo-ring/`) and `earring-product-section-content.html` (`/vilo-earring/`), each with its own perk text.

When changing perk copy, check which component the page uses. The marquee can be removed (JS, registry entry, CSS) once those two pages move to the perks component. The plan cards themselves use `.buy-option-visual--compact` (custom image radio via `::before`, so the card must directly follow its `input`); radio `value` must match the perks row `data-variant`. Full details: `PAYMENT-PLAN.md`.

**Shipping Waves:** static rollout card loaded inside `<product-form>` after the perks row (`components/product-shipping-waves.html` / `product-shipping-waves.css`, no JS). Mark the current wave with `.is-current`; the last card's arrow tip is drawn by two fixed-width inline SVGs (mobile / desktop proportions, `.shipping-waves__wave--next`) so its corners don't stretch. Full details: `SHIPPING-WAVES.md`.

**Notify form partial:** `components/product-notify-form.html` is the email "Get Notified" form (`.js-contact-us-form.get-notify-form`, handled by `Subscription.js`), extracted from the old PDP markup. It isn't loaded anywhere yet — other PDP partials still inline their own copy. It has a fixed `id="product-notify-email"`, so load it at most once per page.

### Styles

Plain CSS, no preprocessor. `src/styles/index.css` is the entry point pulling in `reset.css`, `variables.css`, `fonts.css`, `flex.css`, and everything under `src/styles/components/` — one file per component/section, generally mirroring the `_page-components` partial it styles.

**Design units:** specs are usually in px; in CSS use `rem` with **1rem = 10px** (e.g. 18px → `1.8rem`, 1450px → `145rem`). Shared layout tokens live in `variables.css` — e.g. `--page-padding-inline`, `--layout-menubar-max` (1450px), `--layout-product-section-max`.

**Glass effect:** the frosted surface used by the header, product sticky bar, and customer-voice cards is the `--glass-backdrop-filter` token in `variables.css` (`blur(1rem) saturate(103%) brightness(90%)`). Use it for both `backdrop-filter` and `-webkit-backdrop-filter` instead of repeating the value; change the token to restyle all of them at once. Other surfaces (glass swiper nav, product media, parallax) still use their own filter values.

**Heading sections:** optional mobile text alignment via `heading-section--text-left-mobile` or `heading-section--text-right-mobile` on `heading-section` (centered again from 768px up); see `heading-section.css`.

#### Section layout baseline

Apply horizontal sizing on the **section root** (not inner rows/containers). This keeps side gutters on narrow viewports and caps content at **145rem** (`--layout-menubar-max`) on wide screens — no extra `padding-inline` needed when using the width `calc`.

**Mobile (default):**

```css
.my-section {
  width: calc(100% - 2 * var(--page-padding-inline));
  max-width: 145rem;
  margin-inline: auto;
}
```

**Desktop (`min-width: 1024px`):**

```css
@media (min-width: 1024px) {
  .my-section {
    width: calc(100% - 2 * var(--layout-gutter-desktop));
  }
}
```

Reference: `src/styles/components/media-icons.css`, `src/_page-components/SECTIONS.md`.

### Blog (`src/blog/`)

`src/blog/AGENT.md` is the playbook for planning, researching, writing and publishing blog articles (Vilo GEO & Content Growth System). Read it before touching an article. Drafts live in `src/blog/_drafts/<slug>/` and the page template in `src/blog/_template/article.html`; neither is built because no file there is named `index.html` — keep it that way. An article becomes public only as `src/blog/<slug>/index.html`, which `tools/blog-sync.mjs` generates from the draft once the article is approved and its `scheduled_for` date has arrived; edit the draft, not the generated page. `src/blog/registry.json` lists every article and its status. The index (`src/blog/index.html`) has a featured card, a "Latest articles" grid that stays hidden until it holds a `.blog-post-card`, and a topic filter (`blog-filter.js`, gated on `.js-blog-filter`) keyed by `data-pillar`.

### Assets

Static assets referenced with root-relative paths (e.g. `/images/...`) live in `public/` (served as-is by Vite, copied verbatim into `dist/`). Font files and a few build-processed assets live under `src/assets/`.

### Firmware hosting (`public/app/`)

`public/app/` hosts MRing OTA firmware `.bin` files plus `versions.json`, the manifest the Vilo app reads to discover builds and pre-select the latest (newest `date` first; `file` paths resolve relative to the manifest). Entries are `file` + `date` (upload time, ISO 8601 to the minute with offset, e.g. `2026-08-21T00:55-07:00`) + optional free-text `note`; builds are identified by file name alone (no version/channel fields) and the app lists file name, time, and note. **When adding a `.bin`, add a matching entry to `versions.json`** — the app won't see a binary that isn't listed.

### Deployment

`.github/workflows/ci.yml` builds on push to `main` and deploys `dist/` to GitHub Pages (custom domain via `CNAME`). `pnpm deploy` is the manual equivalent for local use.

### Git workflow

Branches are named `vilo-<ticket-number>` (or `fix/vilo-<ticket-number>`) against a Linear/Jira-style issue tracker; `staging` and `main` are the long-lived integration/production branches.

- New work branches off of `main`.
- Open a PR into `staging` first. Merging it deploys to the staging store for preview/approval.
- Once approved on staging, `staging` is merged into `main` — by that point the PR should be ready as-is (final gate, not a place to make further changes).
- `staging` is not guaranteed to be in sync with `main` — it can drift ahead or behind, so don't assume `staging` reflects the latest `main`, or vice versa. Diff against the branch you actually care about rather than assuming equivalence.
