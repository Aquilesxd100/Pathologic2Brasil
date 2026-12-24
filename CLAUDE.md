# Pathologic 2 Brasil

Bilingual (PT-BR / EN) static site about the game Pathologic 2. Plain HTML/CSS/JS, no build
step, no framework. Every page exists twice: the PT version at the repo root and the EN
version under `en/`, both served by the same CSS and JS files.

## Project status: refactor complete

The large refactoring effort is finished: every page in the repo, PT and EN, now uses the
current structure and style, and all of them can serve as a reference for new code. The
old-style pages and their `_js/` scripts are gone from this branch (they live on only on
`master`).

**Pages and their files:**

- `index.html` / `en/index.html` — `assets/pages/index/index.css`, `assets/pages/index/index.js`
- `resultados.html` / `en/results.html` and `tudo.html` / `en/all.html` — `assets/shared/css/guide-card-listing.css`, `assets/shared/js/guide-card-listing.js`
- `mapa.html` / `en/map.html` — `assets/pages/map/map.css`, `assets/pages/map/map.js`
- `dinheiro.html` / `en/money.html` — `assets/pages/money/money.css`, no page JS *(the
  reference for the shared content components below)*
- `podinzins.html` / `en/shmowders.html` — `assets/pages/shmowders/shmowders.css`, no page JS
  *(the reference for `table.npc-trade-table` and for section headers with a day box)*
- `comida.html` / `en/food.html` — `assets/pages/food/food.css`, no page JS
- `combate.html` / `en/combat.html` — `assets/pages/combat/combat.css`, no page JS *(the
  reference for `ol.step-list` with videos and for section headers without a day box)*
- `receitas.html` / `en/recipes.html` — `assets/pages/recipes/recipes.css`,
  `assets/pages/recipes/recipes.js`
- `trocas.html` / `en/trading.html` — `assets/pages/trading/trading.css`,
  `assets/pages/trading/trading.js` *(the trade app; most recent)*

All of them use the shared `assets/shared/css/main.css`, `assets/shared/js/globalVariables.js`,
`assets/shared/js/utils.js` and the template component in `assets/shared/P2B-Template/`, which
also holds the site-wide page reveal and video code (see "Page loading, security and media").

**Page structure:** each content block is an `<article>` (with its `<header>`, and an optional
`<footer>`) that holds one or more `<section>`s — never the other way round. `main.css` styles
`article` as the bordered card with the numbered header background and `section` as the inner
content area. Ids follow the element: `#quick-access-article`, `#night-merchant-section`.

Commit `32185b6` (`git show 32185b6`, the index refactor) is the **primary** template for
file organization, section ordering, banner comment style and naming. If a reference page
disagrees with that commit, the commit wins.

Do **not** copy patterns from the old-style code still on `master` (old pages, `_js/`,
`_css/estrutura.css`) — it predates the refactor.

`.claude/commands/refactor-page.md` holds the step-by-step procedure that was used to
migrate each page — still useful for a new page; this file holds the conventions that
apply to all work in the repo.

---

## Hard rules

1. **English everywhere** — function names, variable names, CSS class names, comments and
   file names (kebab-case). The only Portuguese file names left are the PT pages at the repo
   root (`comida.html`) and the PT guide cards in `assets/shared/img/guide-cards/`.
2. **Quotes:** `'single quotes'` for strings in CSS, JS and HTML attributes alike. Use
   `"double quotes"` only when the string content itself contains a single quote — e.g.
   `"click('option2')"`. Never touch double quotes inside visible page text.
3. **The site must run on an old TV browser.** Everything listed under "Old browser
   rules" in `README.md` is off-limits:
   - **JS** — no `let`, template literals, `class`, arrow functions, `replaceAll`,
     `contains`, `async`/`await`, `fetch`, `["…"]` property names, `!!`, `?.`, `.find()`.
     `const`, `var`, `function`, `switch`, `querySelectorAll`, `classList` are fine.
   - **CSS** — no `display: flex` and no `:has()`. `filter` is the one allowed exception, and only with a
     `-webkit-filter` copy **directly below** the standard declaration. Same for
     `transform` / `-webkit-transform`.
4. **Shared files change only on request:** `assets/shared/css/main.css`,
   `assets/shared/js/utils.js`, `assets/shared/js/globalVariables.js`. Reuse them; edit them
   only when the user asks — for example to add or adjust a shared component (see "Shared
   content components" below). If something you wrote on your own initiative belongs in
   one of them, leave it in the page file and say so in the final report.
5. **Never edit the already-refactored reference pages** or their CSS/JS. Read only — except
   the path updates for files moved to `assets/shared/`: item images (see "Item images")
   and any file used by more than one page (see `.claude/commands/refactor-page.md`,
   section 6).
6. **Line endings.** Repo blobs are LF and `core.autocrlf=true`, so the working copies are
   CRLF and git converts them on commit. After a `sed -i` or a script edit, check with
   `file <path>` that the file still has CRLF endings like the rest of the working copy, with
   no mixed endings, and that `git diff --stat` counts only the lines you changed.
7. **Mobile support goes down to 320px.** 320px is a supported target, not an edge case.
   Nothing may overflow or break there; check 320 as well as 360/375/414/800.
8. **Always use relative paths in the HTML.** Every local `src`, `href` and `srcset` in a
   PT-BR page (repo root) starts with `./` — `./assets/shared/css/main.css` — and every one
   in an EN page (`en/`) starts with `../`. Never root-relative `/assets/...`: the site is
   served under `/Pathologic2Brasil/` on GitHub Pages, where those paths 404.
9. **Inline `<svg>` closes with `</ svg>`** — with a space, on **every** svg, because the
    live server bugs out on a plain `</svg>`. An svg written directly in the HTML follows the
    close button in `mapa.html` (`#map-fullscreen-wrapper-mobile`): one child per line, each
    nesting level indented one tab deeper, and an explicit closing tag on every child
    (`></path>`, `></g>`), never a self-closing `/>`:

    ```html
    <svg viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
    	<g stroke-width='0'></g>
    	<g stroke-linecap='round' stroke-linejoin='round'></g>
    	<g>
    		<path d='M18 6L6 18' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'></path>
    		<path d='M6 6L18 18' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'></path>
    	</g>
    </ svg>
    ```
10. **An `<img>` inside another element goes on its own line**, indented one tab deeper than
    its parent, with the parent's opening and closing tags on their own lines — table cells
    included. Never `<td><img …></td>` on a single line:

    ```html
    <td>
    	<img src='./assets/shared/img/items/bell.jpg' alt='Sino'>
    </td>
    ```
11. **No accented characters in `batukapur` text.** The `batukapur` font has no accented
    glyphs, so any text rendered in it — the article `h1`, the section header `h2`s, or any
    other component that sets `font-family: batukapur` — is written with the unaccented
    letter instead: `Atuacao sobre Fome`, not `Atuação sobre Fome`; `Mecanicas`, not
    `Mecânicas`. This applies to the visible text only; `alt`, `title` and text in other
    fonts keep their accents.

---

## CSS conventions

### Organization

Two top-level blocks, in this order, with the banner art copied verbatim from
`assets/pages/index/index.css` or `assets/pages/map/map.css` and only the label swapped:

```
/* ========================================================================================================
   | 📑 Page Content [DESKTOP] | ==========================================================================
   ========================================================================================================  */

/* |-----------------------------| 🗺️ Section Name 🗺️ |------------------------------|💻|  */
```

…then the same for `[MOBILE]`, with `📱` instead of `💻` and each section wrapped in its own
`@media screen and (max-width: 800px) { … }`. Mobile sections mirror the desktop sections in
the same order, plus any mobile-only sections (fullscreen views, landscape variants) at the
end. Rules are indented one level under their banner.

### Comments

**Section banners only.** No explanatory comments on individual rules or declarations — no
"this replaces the old image", no notes about why a technique was chosen. That goes in the
report to the user, not in the file.

### Units — no `vw`, ever

`main.css` sets `html { font-size: 0.05vw }`, so **1rem = 0.05vw** and everything scales with
the viewport.

| Old value | New value |
|---|---|
| Desktop `Xvw` | `X * 20` rem |
| Desktop `Xpx` | `X * 1.042` rem (1920px reference) |
| Mobile `Npx` (fonts, spacing) | `calc(0.7N px + 1.8N rem)` (N = old px size at a ~400px viewport) |
| Mobile sizes that were proportional | plain rem (e.g. `1700rem` = 85vw) |
| Mobile borders, shadows, small offsets | plain `px` |
| Viewport-height-relative sizing | `vh` is allowed and useful for fullscreen overlays |
| `%` margins and paddings | rem (`1%` of a full-width container ≈ `20rem`) |

No `%` in `margin` or `padding`. A percentage there resolves against the containing block's
width, not the viewport, so the same value spaces differently depending on how deeply the
element is nested. Use rem — or the mobile `calc()` / `px` forms above — instead.

**At most one decimal digit in any value.** The conversions above produce long decimals
(`24 * 1.042 = 25.008rem`, `1.8 * 12.5 = 22.5rem` is fine, `0.7 * 12.5 = 8.75px` is not); round every number in a property value — inside a
`calc()` too — to one decimal digit, up or down as appropriate: `25.39rem` → `25.4rem`,
`25.34rem` → `25.3rem`.

**Desktop font sizes are `calc()` of px + rem.** Every `font-size` in the desktop block is a
`calc()` combining a `px` part and a `rem` part (`font-size: calc(12px + 22rem);`), never a
plain rem or px value, matching the `calc()` form already used for mobile fonts.

### Selectors

The first time an element is styled inside the desktop block, and again the first time
inside the mobile block, prefix the selector with its element type — `div#foodCard`,
`article#map-main-article`, `div.tip-div`. Immediately following rules for that same element
may omit the type (`#foodCard p`, `.tip-div p b`).

**Ids for unique elements, classes for repeated ones.** An element that can only appear once
on the page gets an `id`, never a class — a screen title, a panel, a counter, a single table
cell the JS fills in. A class is only for elements that can appear more than once (a list
item, an item button, a title repeated in two panels), for shared components from `main.css`,
and for state or variant classes that JS adds and removes (`showing`, `selected-…`,
`…-click-animation`). This applies to HTML written in the page and to HTML built in JS alike;
the JS reaches a unique element with `getElementById`. An id selector outweighs a class, so
when a state class has to override a rule written on an id, scope it to that id
(`#trade-counter-div.positive-trade-counter h2`).

One CSS file serves both the PT and the EN version of a page, and Portuguese strings usually
run longer than their English ones. When a rule should apply to one language only, scope it
with the root `lang` attribute — `html[lang='pt-br'] …` / `html[lang='en'] …` — instead of
duplicating the stylesheet.

**Text styles go on the text element, not on its container.** When text sits inside a
container — a `p`, `h2`, `li` or `span` inside a `div` — put colour, font, size, letter
spacing and text shadow on the text element itself (`.subtitle-div h2 { color: … }`), never
on the container (`div.subtitle-div { color: … }`). The container keeps only box styles:
border, background, padding, width. When a colour utility class has to beat a
component's text rule, add the component-scoped selector to the utility rule
(`.<colour-class>, .subtitle-div .<colour-class> { … }`) instead of moving the colour back to
the container.

**Spacing around a lone text element is padding on its container.** When a container holds
only a text element — a `div` around a single `h2` or `p` — give the container `padding`
(`div.subtitle-div { padding: … }`) instead of a `margin` on the text. Margins on the text
stay for containers that hold several elements, where they space the elements apart.

### Old per-element rules

Before dropping a narrow rule from the old CSS — a smaller font on one label, a margin fix
for a single element — work out what constraint it was solving. They routinely look cosmetic
and are not: a per-label font size may be the only thing keeping that label from overflowing
its container. If the new HTML has no hook to reproduce it, say so explicitly rather than
dropping it quietly and meeting it again later as a bug.

### Techniques that replace banned features

- **`display: flex`** → `display: inline-block` + `vertical-align: middle`;
  `text-align: center` on the parent to center-and-wrap a row; `font-size: 0` on the parent
  to kill inline whitespace gaps; `white-space: nowrap` to keep two blocks side by side
  (reset to `normal` on the children).
  `font-size: 0` is only for gaps that come from whitespace between the inline-blocks in
  hand-written HTML (the line breaks and indentation between tags). Elements built in JS with
  `createElement` + `appendChild` have no whitespace text nodes between them, so there is no
  gap to kill: leave `font-size: 0` off their parent.
- **Icon beside text inside a `<button>`** → `position: absolute` on the icon plus a matching
  `padding-left` on the button. **Never `float`** — a float inside a button is ignored by
  shrink-to-fit width, so the button comes out too narrow and the label overflows the plaque.
- **`::before` / `::after` on an `<img>`** → does not render; `<img>` is a replaced element.
  Put the pseudo-element on the **parent** and position it absolutely.
- **Decorative `<img>`s the new HTML dropped** (border strips) → recreate as
  `::before` / `::after` with `background-image` + `background-size: 100% 100%`.
- **YouTube `<iframe>` embeds** → replaced by a local video inside a wrapper:
  `<div class='video-wrapper'><video data-src='./assets/pages/<page>/videos/<name>.mp4' title='…' preload='metadata' controls></video></div>`.
  Always `data-src`, never `src` (see "Videos" below). `main.css` already styles `div.video-wrapper` and its `<video>`; page CSS adds layout only.
  No `<iframe>` in page content (the throwaway mobile-test harness is the one exception).
- **`flecha_texto*.png` arrow bullets** → the inline arrow `<svg>` from `mapa.html` (header of
  `#selected-marker-summary-article`). Its first `<path>` `fill` is the arrow colour and must
  match the old PNG it replaces (`flecha_texto_verde` → `#00D900`; sample the rest from the
  image); the second path is the black outline. Inside `ol.step-list` plaques there is no arrow in the HTML at all: `main.css` draws it on
  `li::before` from `assets/shared/img/step-arrow.svg`, so the old `<img>` is just dropped.
  A white arrow before a `p` or `li` is the shared `.arrow-prefix` class, with no `<svg>`.
- **`<ol>` / `<ul>` markers** → not styleable on the TV. Use `list-style: none` +
  `counter-reset` on the list and `content: counter(name) '.'; counter-increment: name` on
  `li::before`.
- **`flex-direction: column-reverse`** → impossible without flex. Keep DOM order, flag the
  ordering change, and offer to swap the elements in the HTML.
- **Show + fade a hidden block** → you cannot transition out of `display: none`: both class
  changes land in the same style recalculation, so the browser never sees a starting state.
  Use two classes — one setting `display: block`, one setting `opacity: 1` — and call
  `forceElementStylesUpdate(element)` between them:

  ```js
  section.classList.add('selected-marker-summary');   // display: block

  forceElementStylesUpdate(section);

  section.classList.add('showing-marker-summary');    // opacity: 1 — transition runs
  ```

  Never reach for a `setTimeout` here, and do not fall back to `@keyframes` because the
  transition "does not fire" — that is this bug, and this is its fix. `assets/shared/P2B-Template/Script.js`
  uses the same helper the other way round, paired with `.disable-transition`, to change
  state *without* animating.

### Fractional sizes

`rem` and `calc()` sizes are rarely whole pixels, and browsers round them differently: old
ones round table columns up but not the image inside, so a 1–2px strip of the background
shows through. When an image must cover its cell or box:

- let the image fill the container (`width: 100%`, plus a `min-width` when the image is what
  sizes the column) instead of repeating the container's size on both;
- cover what is left with a `box-shadow` in the border colour, and give the image a
  `background-color` that matches its artwork; reset both on mobile if they are not needed;
- leave slack around text that shares a column with an image. Safari on iPad appears to draw
  the synthetic bold of `frizquadrata` (it has no bold file) wider than Chrome does, about
  1/24 of the font size per letter.

Check a sweep of widths, not only 1280 and 1920: the strip comes and goes with the rounding.

### Transitions vs. animations

Use a `transition` for anything that moves between two states — fades, reveals, slides,
hovers, a panel opening. Reserve `@keyframes` / `animation` for **button click feedback**, a
one-shot effect with no resting state. Keyframes for something that is not a click is almost
certainly a transition instead.

Click animations are defined in the page's own CSS file, following commit `32185b6`:

```css
    .<thing>-click-animation {
        animation: <thing>-click-animation 0.20s none;
    }

    @keyframes <thing>-click-animation {
        0% { transform:scale(1); }
        50% { transform:scale(0.95); }
        100% { transform:scale(1); }
    }
```

### Reuse from `main.css`

Check before writing anything new: `.hide`, `.hide-on-desktop`, `.hide-on-mobile`,
`.padded-container`, `.border-top`, `.border-bottom`, `.margin-bottom`, `.underlined`,
`.font-bug-fix`, `.disable-transition`, `.arrow-prefix`, and the shared `section` / `article`
/ `header` / `h1` / `h2` base styles.

### Shared content components (`main.css`)

Use these for any page that has the matching content; do not restyle them in page CSS
beyond page-specific layout.

- **Tip — `div.tip-div > p > b`.** Replaces `div.dica-padrao`. A light-blue tip bar with
  black top/bottom borders; the `b` is the underlined `DICA:` / `TIP:` label. Consecutive
  tips share one border, and a tip that ends a `section` drops its bottom border.

- **Warning — `div.beware-div > p > span`.** Replaces `div.atencao-padrao`. A centred,
  justified paragraph; the `span` is the yellow `ATENÇÃO:` / `BEWARE:` label.

- **Observation — `p.observation`.** Replaces `p.observacao`. A small light-blue footnote;
  right after a `table.items-table` it sits close to the table.

- **Video — `div.video-wrapper > video`.** The local video that replaces a YouTube embed
  (see "Techniques that replace banned features" above), loaded through `data-src` (see
  "Videos" below); page CSS adds layout only.

- **Section images — `section picture` / `section figure`.** An image placed in a section
  goes inside a `<picture>` (with a `<source>` for the mobile version, when there is one),
  or inside a `<figure>` when it has a `<figcaption>`. `main.css` gives the `img` a black
  border and a drop shadow and spaces consecutive pictures and figures apart (no space
  above the first child of the section or below the last). Page CSS sets only the image
  width, through the wrapper's id — see `#organ-merchant-location-wrapper` in
  `assets/pages/money/money.css`. The `figcaption` is styled on mobile only so far.

  ```html
  <div id='<name>-wrapper' class='padded-container'>
  	<picture>
  		<source media='(max-width: 800px)' srcset='./assets/pages/<page>/img/<image>-mobile.jpg'>
  		<img src='./assets/pages/<page>/img/<image>.jpg'>
  	</picture>
  </div>
  ```

- **Subtitle — `div.subtitle-div > h2`.** A dark-textured bar with black top/bottom
  borders, the `h2` in green `frizquadrata`. It replaces the old `div.sub-titulo` /
  `div.sub-titulo2`. Sits directly inside a `section`, before the content it titles.

  ```html
  <div class='subtitle-div'>
  	<h2>Itens Necessários</h2>
  </div>
  ```

- **Step-by-step list — `ol.step-list`.** One `li` per step, holding a `header > h2` with
  the step title, a `ul` of tip plaques, and an optional `div.video-wrapper`. The step
  number is **not** in the HTML: a CSS counter draws it on `header::before` over the
  `assets/shared/img/numbers-background.png` plaque, and `h2::before` adds the ` - ` separator. Each inner `li` is
  a text plaque (`step-list-note-upper-part` / `-middle-part` / `-lower-part.png`) with the arrow icon on
  `li::before`. On desktop the plaques and the video sit side by side; on mobile they
  stack.

  ```html
  <ol class='step-list'>
  	<li>
  		<header>
  			<h2>Prepare-se!</h2>
  		</header>
  		<ul>
  			<li>Escolha um bom local de caça…</li>
  		</ul>
  		<div class='video-wrapper'>
  			<video data-src='./assets/pages/<page>/videos/step-1-prepare.mp4' title='Prepare-se' preload='metadata' controls></video>
  		</div>
  	</li>
  </ol>
  ```

- **Items table — `table.items-table`.** For item lists and item combinations. Rules:
  - `<td>` only — no `<th>`, no `<thead>`; each item icon is an `<img>` with `alt` set to
    the item's name.
  - Two cell classes only: `td.quantity-cell` (the `1x` / `2+` counter, larger text) and
    `td.equal-cell` (the `=` of a combination row). Icon and name cells take no class.
  - Item-list row: `quantity-cell` + icon + name. Combination row: icons + `equal-cell` +
    result icon.
  - The icons of an item-list row (the items a task requires) come from the page's
    `img/required-items/`; combination icons, and the ingredient rows of the recipes page,
    come from `assets/shared/img/items/display/` (see "Item images").
  - Never duplicate a table for desktop and mobile. When the desktop layout shows two
    tables side by side, write two `table.items-table`s; the shared CSS centres and
    stacks them, and the page CSS puts them side by side on desktop
    (`display: inline-block` in a `min-width: 801px` query) and, if wanted, merges them
    into one block on mobile — see `assets/pages/money/money.css`.
  - Vertical spacing between consecutive tables is in `main.css` (zeroed on the first and
    last child); a `p.observation` right after a table sits close to it.
  - On mobile the table is `table-layout: fixed`, full width up to `500px`, and icons
    are `width: 100%` of their cell, so they scale with the number of cells in the row.

  ```html
  <table class='items-table'>
  	<tr>
  		<td class='quantity-cell'>1x</td>
  		<td>
  			<img src='./assets/pages/money/img/required-items/revolver.jpg' alt='Arma de Fogo'>
  		</td>
  		<td>Arma de Fogo</td>
  	</tr>
  </table>
  <table class='items-table'>
  	<tr>
  		<td>
  			<img src='./assets/shared/img/items/display/twyre.jpg' alt='Twyre Marrom'>
  		</td>
  		<td>
  			<img src='./assets/shared/img/items/display/water-bottle.jpg' alt='Garrafa de Água'>
  		</td>
  		<td class='equal-cell'>=</td>
  		<td>
  			<img src='./assets/shared/img/items/display/yas.jpg' alt='Infusão "Yas"'>
  		</td>
  	</tr>
  </table>
  ```

- **NPC trade table — `table.npc-trade-table`.** Replaces the old nested
  `div.troca-resumida > table.tabela-primaria > … table.tabela-secundaria` NPC tables
  (now migrated in `podinzins.html` and `comida.html`). One table per NPC.
  Rules:
  - `thead` holds one row of three `th scope='col'`: the character title, the "interest in"
    title with `colspan='6'` and the "may have" title with `colspan='3'`.
  - One `tbody`. Its first row opens with `th scope='rowgroup' rowspan='N'` (N = number of
    body rows) holding the NPC portrait `<img>`, with `alt` set to the NPC's name.
  - Every body row has exactly **nine `<td>`s**: two "interest in" items, then one "may
    have" item, each as image + name + value. The CSS finds the cells by position
    (`nth-of-type(3n+…)`, `nth-last-child(-n+3)`), so a missing item is still written as
    three empty `<td></td>`s — never left out, never given a `colspan`.
  - No cell classes, except `td.item-value-range` on a value that is a range (`3-8`,
    `1-35`); it drops the padding and, on mobile, uses a smaller font so the range fits.
  - Item icons are `<img>`s with `alt` set to the item's name, on their own line (hard
    rule 10).
  - The desktop sizes are tuned so the table background never shows around an image: the
    item `img` fills its cell (`width: 100%` with a `min-width`), and its `box-shadow` and
    `background-color` cover the leftover fraction of a pixel. The header font and side
    padding keep "Personagem" narrower than the portrait; if it gets wider, gaps open beside
    the portrait. See "Fractional sizes" before changing any of them.
  - On desktop every cell has a fixed width, so all the NPC tables on a page share the same
    column widths; the portrait is as tall as two item rows. On mobile the table becomes a
    grid: the portrait sits on the left with up to three "may have" items beside it (from
    the fourth row on they are hidden, and empty ones are hidden from the third row on),
    and the "interest in" title and items follow below, two items per row.
  - Vertical spacing between consecutive tables is in `main.css` (zeroed on the first and
    last child).

  ```html
  <table class='npc-trade-table'>
  	<thead>
  		<tr>
  			<th scope='col'>Personagem</th>
  			<th scope='col' colspan='6'>Tem interesse em:</th>
  			<th scope='col' colspan='3'>Pode ter:</th>
  		</tr>
  	</thead>
  	<tbody>
  		<tr>
  			<th scope='rowgroup' rowspan='2'>
  				<img src='./assets/pages/food/img/portraits/guard.jpg' alt='Guarda'>
  			</th>
  			<td>
  				<img src='./assets/shared/img/items/lockpick.jpg' alt='Gazua'>
  			</td>
  			<td>Gazua</td>
  			<td class='item-value-range'>1-12</td>
  			<td>
  				<img src='./assets/shared/img/items/knife.jpg' alt='Faca'>
  			</td>
  			<td>Faca</td>
  			<td class='item-value-range'>1-24</td>
  			<td>
  				<img src='./assets/shared/img/items/toast.jpg' alt='Torrada'>
  			</td>
  			<td>Torrada</td>
  			<td>5</td>
  		</tr>
  		<tr>
  			<td>
  				<img src='./assets/shared/img/items/revolver.jpg' alt='Revólver'>
  			</td>
  			<td>Revólver</td>
  			<td class='item-value-range'>1-35</td>
  			<td>
  				<img src='./assets/shared/img/items/rifle.jpg' alt='Rifle'>
  			</td>
  			<td>Rifle</td>
  			<td class='item-value-range'>1-55</td>
  			<td></td>
  			<td></td>
  			<td></td>
  		</tr>
  	</tbody>
  </table>
  ```

- **Text beside an image — `div.text-with-image-wrapper`.** Replaces the old
  `div.texto-com-imagem`. The `<img>` comes **before** the `<p>`, so the text wraps around
  it. On desktop the first image floats left and a second one, if present, floats right;
  on mobile the image stacks above the text, centred. The image has a fixed width only,
  never a fixed height.

  ```html
  <div class='text-with-image-wrapper padded-container'>
  	<img src='./assets/pages/<page>/img/<image>.jpg'>
  	<p>…</p>
  </div>
  ```

**Links** are styled globally by the `a {}` rule in `main.css` (green `#00FF00`). Write a
plain `<a href='./<page>.html'>text</a>`: no inner `<span>` (inside a `beware-div` it would
turn yellow), no old `.link` class, and no link colour in the page CSS.

---

## JS conventions

### Organization

Banner comments in the same style, one per functional area:

```js
// |--------------------------| 🔍 Fullscreen Map Modal 🔍 |-------------------------|
```

Keep inline comments to a minimum — only where the code would otherwise read as a bug (e.g.
why a `setTimeout` exists). No narration.

### Rules

- **Handler names are settled when the page is refactored.** The page's HTML and script are
  written together in the first step of a refactor, where inline handlers get English names
  and every rename is approved at the checkpoint. After that, keep the names the HTML
  references: renaming one requires an HTML edit, so **ask first**.
- **The deprecated click-animation system is gone.** Do not reproduce the old
  `botaoTipo2Discreto('some-id')` → `_js/index.js` → `_css/estrutura.css` pattern (old files,
  only on `master`). Use `animateElementClick(element, 'animation-class-name')` from
  `assets/shared/js/utils.js`, as commit `32185b6` and `assets/pages/index/index.js` do. Visual result unchanged. The old prefix-handling function
  is obsolete — ignore it entirely.
- **Page state lives in DOM classes, not in JS variables.** Which item is open, selected or
  active is already recorded by the classes you toggle — read it back with
  `querySelector('… .the-class')` instead of mirroring it in a variable.
- **Never act on an element without naming it first.** Every element reached through a query
  — `getElementById`, `querySelector`, `querySelectorAll`, or an index into a collection —
  gets its own `const` before you read or change anything on it. Never chain off the query:

  ```js
  // Wrong
  document.getElementById('map-fullscreen-wrapper-mobile')
      .classList.remove('showing-fullscreen-map');

  // Right
  const mapFullscreenWrapper = document.getElementById('map-fullscreen-wrapper-mobile');

  mapFullscreenWrapper.classList.remove('showing-fullscreen-map');
  ```

  The only exceptions are `document` and `document.documentElement`, which are already named
  and may be used inline.
- **A call that takes a callback among several arguments puts each argument on its own
  line**, one level deeper than the call, with the closing `)` back on the call's
  indentation:

  ```js
  infectedButton.addEventListener(
      'click',
      function () {
          animateElementClick(infectedButton, 'app-button-click-animation');
      }
  );

  setTimeout(
      function () {
          tradeAppSection.removeChild(npcTypeSelectionScreenDiv);
      },
      500
  );
  ```
- **Avoid globals.** Wrap page scope in `(function () { … })()`. Functions invoked from inline
  `onclick` handlers, and enums those handlers reference, genuinely cannot be scoped — leave
  those global, as `assets/pages/index/index.js` does.
- **Enums** go next to the code that uses them, `PascalCase` keys, numeric values following
  the on-page order of the things they name. Only truly cross-page enums belong in
  `globalVariables.js`.
- **Bilingual text produced by JS** branches on
  `getCurrentPageLanguageCode() == LanguageEnum.PortugueseBR`.

### Shared helpers to reuse (`assets/shared/js/utils.js`)

- `getCurrentPageLanguageCode()`
- `getIsMobileScreen()` — `window.innerWidth <= 800`
- `animateElementClick(element, animationClassName)`
- `forceElementStylesUpdate(element)` — flushes pending styles so a transition can start from
  an element that was `display: none` (see the show + fade technique above)

`assets/shared/js/globalVariables.js` provides `LanguageEnum`, `PageTypeEnum`, `registeredGuidesList`,
`registeredPagesList`. These are top-level `const`s: they are **not** on `window`, but inline
`onclick` handlers still resolve them. An IDE warning about a helper being "not found" across
files is a false positive — that is how every refactored page works.

---

## Page loading, security and media

### Page reveal and skeleton screen

`main.css` keeps the page hidden until `<html>` gets the `page-loaded` class. `P2B-Template.js`
adds it once every `<img>` and CSS background image has loaded or failed, and shows
`#skeleton-loading-screen` (markup in `PTBR-Index.html` / `EN-Index.html`, styles at the end of
`main.css`) only while some image is still loading.

- A page that loads `main.css` without a working `<p2b-template>` stays blank. A blank page
  usually means the template failed to load or a script threw before the reveal.
- In automated tests, wait for `html.page-loaded` before measuring or taking screenshots.
- Images that a page script adds later are not waited for; the trade app has its own loader.

### Content Security Policy

Every page has a `Content-Security-Policy` `<meta>` right after `<meta charset>`, with
`default-src 'none'` and only same-origin sources allowed. Copy it from an existing page. Its
`content` uses double quotes because the value contains single quotes (hard rule 2).

- Pages **with** videos use `media-src 'self' blob:` (`combate.html`, `dinheiro.html`,
  `mapa.html` and their EN versions); the others use `media-src 'self'`.
- Anything external (CDN, font, embed, analytics) is blocked, and so are `data:` images. Do
  not loosen the policy without asking.

### Videos

The old TV (Samsung Tizen 2.4) cannot play media over HTTPS and freezes when several videos
load at once. `assets/shared/P2B-Template/Script.js` works around both, so every video needs:

1. **`data-src` instead of `src`** on the `<video>`. The script copies it into `src` after the
   template is in place. A `<video>` without `data-src` ends up with a broken source.
2. **Two split files for the fallback**, in an `mse/` folder beside the original:
   `videos/<name>.mp4` needs `videos/mse/<name>-video.mp4` and `videos/mse/<name>-audio.mp4`.
   When the browser fails with error code 4, the script streams these in 1MB chunks through
   Media Source Extensions. They are fragmented MP4s, H.264 High 4.0 (`avc1.640028`) and
   AAC-LC (`mp4a.40.2`), with the timescale at byte 60 and the duration at byte 64: the
   script reads those offsets and codecs directly.
3. **`blob:` in the page's `media-src`** (above).

The tool that made the split files is not in the repo. When a video is added or replaced
without them, say so in the report: it will play everywhere except on the TV.

The fallback was settled by testing on the real TV. Do not simplify it (the `wasPlayRequested`
branch, the per-video conversion, the order of the first chunks) without a new TV test.

### Sound effects

No `<audio>` elements, for the same HTTPS reason. The trade app downloads its MP3s with
`XMLHttpRequest` and plays them through the Web Audio API — see `loadSoundEffect` and
`playSoundEffect` in `assets/pages/trading/trading.js`. iPhones in silent mode mute these
sounds; that is a known limitation.

---

## Item images

`assets/shared/img/items/` is the single home for **every item image** on the site — the
icons in `table.npc-trade-table` cells and in `table.items-table` combination rows, and
the item images of the trade app (`trocas.html` / `en/trading.html`). Pages and the trade
app all read them from there; no page keeps item images in its own
`assets/pages/<page>/img/` folder, except for required items (below).

- **Two versions, by folder.** `items/` holds the 110×110 icons on a flat dark background,
  used by the NPC trade tables and the trade app. `items/display/` holds the 150×150 pictures
  on a smoky background, used by the recipes page. An item may exist in both.
- **No border in the image.** The grey frame comes from the CSS. An icon in `items/` is the
  bare item on a plain `#080808` background up to the edge; if a picture has a frame baked
  in, paint over it with that colour.
- **Naming.** English, kebab-case: `sucata_metalica.jpg` → `metal-scrap.jpg`. Move and rename
  with `git mv`.
- **One file per item in each folder.** If the item is already in `items/`, point at that file instead of
  adding a second copy. If two versions of the same item differ (size, crop, artwork),
  ask which one to keep.
- **Update every reference** to a moved or renamed image in the same step — in every page,
  PT and EN, and in CSS and JS. That includes path-only edits to the reference pages, which
  are otherwise read-only. The trade app builds item paths from the `items/` prefix in
  `assets/pages/trading/trading.js`.
- NPC portraits and map markers are not items. Portraits go in the page's `img/portraits/`,
  or in `assets/shared/img/portraits/` when more than one page uses the portrait. The
  page's `img/icons/` holds real icons only, like the map marker icons in `mapa.html`'s
  option buttons (`assets/pages/map/img/icons/`).
- **Required items go in the page's `img/required-items/`.** The icons of the items a task
  requires — the item-list rows of a `table.items-table` (`quantity-cell` + icon + name) —
  are not moved to `items/` (the recipes page is the exception: it uses `items/display/`). They go in the page's own `img/required-items/`, like
  `assets/pages/money/img/required-items/` (`revolver.jpg`, `ammo.jpg`, `scalpel.jpg`,
  `empty-bottle.jpg`). When more than one page uses the same required-item image, it goes
  in `assets/shared/img/required-items/` instead.
- The conclusion picture that closes the guides is shared too:
  `assets/shared/img/conclusion.jpg` and `conclusion-mobile.jpg`. Pages point at these files
  and never keep their own copy.
- **Format, for every image on the site:** JPG for opaque pictures, PNG only when the image
  needs transparency. Compress new images before adding them; the page stays hidden until
  they load.

---

## Bilingual pages

The EN page must use **the same ids and classes as the PT page**, so one CSS file and one JS
file serve both. It also gets `lang='en'`, an English `<title>` and meta content, a `../`
prefix on every asset/stylesheet/script/image path, and single quotes throughout. Reuse the
existing English copy from the old EN page verbatim — do not retranslate. Verify that every
`id` the JS looks up exists in both pages.

Filename map: `index`→`index`, `mapa`→`map`, `tudo`→`all`, `comida`→`food`,
`dinheiro`→`money`, `receitas`→`recipes`, `combate`→`combat`, `podinzins`→`shmowders`,
`trocas`→`trading`, `resultados`→`results`.

---

## Verifying a page

```bash
# Banned JS constructs — must return nothing
grep -nE '\blet\b|=>|`|\bclass\b|replaceAll|\.contains\(|\basync\b|\bawait\b|\bfetch\(|!!|\?\.|\.find\(' assets/pages/<page>/<page>.js
node --check assets/pages/<page>/<page>.js

# Banned CSS — must return nothing
grep -nE 'display:\s*flex|[0-9]vw' assets/pages/<page>/<page>.css

# filter always paired with -webkit-filter directly below
grep -n -A1 'filter:' assets/pages/<page>/<page>.css

# line endings
file <ptpage>.html assets/pages/<page>/<page>.css assets/pages/<page>/<page>.js en/<enpage>.html

# every referenced image and video actually exists (src also matches data-src)
grep -oE "url\('[^']+'\)|src='[^']+'" assets/pages/<page>/<page>.css <ptpage>.html

# every page has a CSP — must return nothing
grep -L 'Content-Security-Policy' *.html en/*.html

# no video with a plain src, no <audio> — must return nothing
grep -nE '<video[^>]* src=|<audio' *.html en/*.html

# pages with videos allow blob: — must return nothing
grep -l '<video' *.html en/*.html | xargs grep -L "media-src 'self' blob:"
```

`P2B-Template.js` XHRs its markup from `window.location.origin + '/assets/shared/P2B-Template'`
(with the repo name in between on GitHub Pages), so a page
**must be served from the repo root** — a `file://` open will not render the shell. Start a
small static server on a spare port and confirm: template shell loads, each interactive
control responds, the click animation fires, dynamic titles/text switch language correctly.

For mobile, resizing through the browser tools is unreliable here. Drop a throwaway HTML file
at the repo root with an `<iframe>` of the page — media queries respond to the iframe
viewport — and sweep the iframe's width across 320, 360, 375, 414 and 800. **Delete the
throwaway file and stop the server when done**, and confirm `git status --short` lists only
the intended files.
