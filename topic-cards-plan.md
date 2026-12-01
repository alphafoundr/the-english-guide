# Topics section → 4 image cards (with an illustration/photo preview toggle)

## Context

The `#topics` section currently shows a tab rail (4 topic buttons) plus a single cross-fading
panel, so only one of the four curriculum themes is visible at a time. The section reads as
a flat block of text with no visual anchor, and it hides 75% of its own content behind an
interaction nobody is prompted to use.

The goal: surface all four topics at once as image cards, so the section has visual weight
and a visitor can scan the whole curriculum in one glance.

Because you want to see both a photographic and an illustrated treatment before committing,
this plan builds **both** and ships a temporary toggle to flip between them. Once you pick a
winner, the loser and the toggle get deleted (a ~10-minute cleanup, described at the end).

## Current state

| Concern | Location |
| --- | --- |
| Markup (tab rail + panel) | [index.html:271-315](index.html:271) |
| Topic copy, AR + EN | `topics` object, [app.js:358](app.js:358) |
| Single-panel render | `App.renderTopic()`, [app.js:474](app.js:474) |
| Tab click handler + cross-fade | [app.js:702-728](app.js:702) |
| Styles | `13. TOPICS`, [styles.css:963-1055](styles.css:963) + [styles.css:1629-1638](styles.css:1629) |

Existing conventions the new code must follow:
- Mobile-first, breakpoints at **640 / 768 / 1024** only.
- **Logical properties** everywhere (`padding-inline`, `border-inline-start`) so RTL mirrors
  for free — the site defaults to Arabic RTL.
- Design tokens only — `--sp-*`, `--r-*`, `--shadow-*`, `--brand-*`, `--gray-*`. No raw values.
- `.reveal` class on scroll-animated elements; the stagger at [app.js:524](app.js:524) handles
  delays automatically for revealing siblings.
- Remote Unsplash images are already an accepted pattern ([index.html:96](index.html:96)).
- No build step, no dark mode.

## Approach

### 1. Markup — replace tabs with a 4-card grid

In [index.html](index.html:271), delete `.topic-nav` and `.topic-panel` and emit four
`<article class="topic-card reveal">` elements inside `<div class="topic-grid">`, one per key
(`daily`, `tech`, `work`, `culture`). Each card:

```
<article class="topic-card reveal" data-topic="daily">
  <div class="topic-media">
    <img class="topic-photo"  src="<unsplash url>" alt="" loading="lazy" decoding="async">
    <img class="topic-illus"  src="images/topic-daily.svg" alt="" loading="lazy">
  </div>
  <div class="topic-content">
    <span class="chip topic-tag" data-i18n="topics.moduleTag">وحدة تفاعلية</span>
    <h3 data-topic-title>…</h3>
    <p  data-topic-desc>…</p>
    <dl class="topic-sample">
      <dt data-i18n="topics.sampleLabel">مثال على سؤال الحصة</dt>
      <dd data-topic-sample>…</dd>
    </dl>
  </div>
</article>
```

Both images are present in every card; CSS decides which one is shown. Cards are **not**
interactive (no link, no click target), so `<article>` is correct and both images take
`alt=""` — the heading already carries the meaning.

Keep the existing `.section-header` (kicker + title) untouched.

### 2. Illustrations — 4 new SVG files

Create `images/topic-daily.svg`, `topic-tech.svg`, `topic-work.svg`, `topic-culture.svg`.

- `viewBox="0 0 400 300"`, flat editorial style, no gradients or photographic shading.
- Palette drawn from the existing tokens: `hsl(0,100%,31%)` brand red as the single accent,
  `hsl(0,8%,97%)` / `hsl(0,6%,94%)` grays for the ground, `hsl(0,10%,11%)` ink for line work.
- 2px stroke weight to echo the `stroke-width="2"` icon language already in the page.
- Subjects: a conversation over tea (daily) · a phone with a chat/AI panel (tech) · a desk
  with a laptop and a presentation board (work) · a plane, map and landmark silhouettes
  (culture).
- Separate files rather than inline SVG: keeps `index.html` readable and lets them cache.

### 3. Photos — remote Unsplash, for now

Use `images.unsplash.com` URLs at `w=800&q=80&auto=format&fit=crop`, matching the hero's
existing pattern. Candidates get picked for **low colour saturation** so they don't fight the
brand red, and for people rather than objects where possible.

Deliberately not downloading them yet: if you pick the illustrations, the download was wasted
repo weight. If you pick photos, localizing them into `images/` is a 5-minute follow-up
(noted in cleanup below) — and I'd recommend doing it then, so the page isn't dependent on
a third-party CDN at runtime.

### 4. Styles — rewrite section 13 of styles.css

Replace [styles.css:963-1055](styles.css:963) wholesale, and the `.topics` rules in the 1024px
block at [styles.css:1629](styles.css:1629):

- `.topic-grid` — `display: grid; gap: var(--sp-6)`. 1 column mobile → **2 columns at 640px**
  → **4 columns at 1024px**.
- `.topic-card` — `--surface` background, `1px solid var(--border)`, `--r-xl` radius,
  `--shadow-sm`, `overflow: hidden`, `display: flex; flex-direction: column`. Hover lifts
  with `translateY(-4px)` + `--shadow-md`, guarded so it doesn't fire under
  `prefers-reduced-motion`.
- `.topic-media` — `aspect-ratio: 4 / 3`, `background: var(--surface-alt)` so there's no
  flash before load. Images `width:100%; height:100%; object-fit: cover; display:block`.
- `.topic-content` — `padding: var(--sp-6)`, `flex: 1`, column flex so the sample block can
  be pushed to the bottom with `margin-block-start: auto` and all four cards line up.
- `.topic-sample` keeps its current look (surface-alt, `border-inline-start: 3px solid
  var(--brand)`) but tightens to `--sp-4` padding and `--text-base` — at 4-across each card is
  roughly 260px wide, and the current `--sp-5`/`--text-md` treatment would overflow.
- Variant switching, driven by a class on `.topics`:
  `.topics.is-photo .topic-illus { display: none }` and
  `.topics.is-illustration .topic-photo { display: none }`.

**Risk I'll verify rather than guess:** 4-across at 1024px may feel cramped with the sample
quote in play. I'll check it in the browser preview at 1024/1280/1440 — if it's tight, I fall
back to a 2×2 grid at 768px+ (which gives each card ~540px and much larger imagery) and tell
you what I changed and why.

### 5. JavaScript — [app.js](app.js:358)

- **Keep** the `topics` data object at [app.js:358](app.js:358) exactly as is. No copy changes.
- Replace `renderTopic(key)` ([app.js:474](app.js:474)) with `renderTopics()`, which loops
  `document.querySelectorAll('.topic-card')` and writes `title` / `desc` / `sample` from
  `topics[card.dataset.topic][this.lang]`. This is what keeps the AR ⇄ EN switch working.
- Update the call site at [app.js:440](app.js:440) to `this.renderTopics()`.
- Delete `App.activeTopic` ([app.js:424](app.js:424)) — nothing references it once the tabs
  are gone.
- Delete the `[data-topic-label]` loop at [app.js:468-471](app.js:468); the buttons that used
  those labels no longer exist.
- Delete the tab click handler at [app.js:702-728](app.js:702).
- Leave the versus tabs at [app.js:680](app.js:680) alone — different feature, similar name.

### 6. The preview toggle (temporary)

A small fixed control, bottom-inline-start, above the sticky mobile CTA bar:

- Markup lives in `index.html` inside a clearly fenced
  `<!-- TEMP: preview toggle — delete after choosing a style -->` block.
- **Gated behind `?preview=1`.** The toggle stays `hidden` unless
  `new URLSearchParams(location.search).has('preview')`. This matters: the branch here is
  `gh-pages`, so anything committed is live — gating means a real visitor never sees the
  control even if we deploy mid-decision.
- Default variant when the flag is absent: **illustration** (`.topics.is-illustration` set in
  the HTML, so there is no flash of the wrong variant before JS runs).
- Your choice persists to `localStorage` under `teg:topic-style`, so a reload keeps the
  variant you were last looking at.
- JS goes in its own fenced block at the end of `app.js`, so removing it is one delete.

You preview at `http://localhost:4173/?preview=1`.

## Files touched

| File | Change |
| --- | --- |
| [index.html](index.html:271) | Replace `#topics` inner markup; add fenced toggle block |
| [styles.css](styles.css:963) | Rewrite section 13; update 640/1024 breakpoint rules; add toggle styles |
| [app.js](app.js:358) | `renderTopic` → `renderTopics`; remove tab handler + `activeTopic`; add fenced toggle block |
| `images/topic-{daily,tech,work,culture}.svg` | New — 4 illustrations |

## Verification

1. `preview_start` the existing `landing` config ([.claude/launch.json](.claude/launch.json)) —
   it serves on port 4173.
2. Load `/?preview=1`, flip the toggle both ways, screenshot each variant so you can compare
   them side by side without running anything yourself.
3. Switch AR ⇄ EN with the toggle in the header and confirm all four cards re-render their
   title, description and sample — this is the regression most likely to bite, since
   `renderTopic` is being rewritten.
4. Check RTL mirroring: the `border-inline-start` on the sample block must sit on the right in
   Arabic and the left in English.
5. Check 375 / 768 / 1024 / 1440 widths for the grid reflow and the cramping risk in §4.
6. `read_console_messages` clean, `read_network_requests` shows all 4 photos and all 4 SVGs
   returning 200.
7. Confirm the toggle is invisible at `/` without the `?preview=1` flag.

Nothing is committed — you review the two variants in the preview first.

## Cleanup once you choose

1. Delete the losing variant's `<img>` from all four cards, and its `display:none` rule.
2. Delete the fenced toggle block from `index.html` and `app.js`, plus its CSS.
3. Drop the `.is-photo` / `.is-illustration` classes from `.topics`.
4. **If photos win:** download the four chosen images into `images/` at ~800px wide and
   repoint the `src` attributes, so the page stops depending on the Unsplash CDN at runtime.
5. **If illustrations win:** nothing further — they're already local.
