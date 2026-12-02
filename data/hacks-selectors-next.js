export const SELECTOR_HACKS = [
  {
    id: 'has-parent-selector',
    title: ':has() — Der Parent-Selektor',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.card:has(input:checked) { border-color: var(--accent); }',
    summary: 'Der größte CSS-Gamechanger seit Jahren: Style ein Elternelement basierend auf dem Zustand oder Inhalt seiner Kinder — ganz ohne JS-Klassen.',
    tip: 'Tipp: Klicke auf die Karten links! Sogar Geschwister-Zustände oder „Card mit Bild vs. ohne Bild“ lassen sich mit :has() lösen.',
    tags: [':has', 'parent selector', 'ohne js', 'checkbox', 'cards', 'selektoren'],
    css: `.options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.plan {
  display: grid;
  gap: 0.35rem;
  padding: 1rem;
  border-radius: 12px;
  border: 2px solid var(--border);
  background: var(--surface-2);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.plan:has(input:checked) {
  border-color: var(--accent);
  background: color-mix(in oklch, var(--accent) 16%, var(--surface-2));
  transform: translateY(-2px);
}`,
    html: `<div class="options">
  <label class="plan">
    <input type="radio" name="plan" checked>
    <strong>Starter</strong>
    <small>Kostenlos</small>
  </label>
  <label class="plan">
    <input type="radio" name="plan">
    <strong>Pro Studio</strong>
    <small>19 € / Monat</small>
  </label>
</div>`
  },
  {
    id: 'is-and-where',
    title: ':is() & :where() — Null Spezifität',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: ':where(h1, h2, h3) { color: var(--muted); }',
    summary: 'Bündelt lange Selektor-Listen lesbar. Der Clou: :where() hat IMMER Spezifität (0,0,0) — jede einfache Klasse überschreibt es mühelos.',
    tip: 'Tipp: Perfekt für wiederverwendbare Defaults & Basis-Styles ohne !important-Schlachten.',
    tags: [':is', ':where', 'spezifität', 'specificity', 'architektur', 'selektoren'],
    css: `/* Spezifität: (0,0,0) — super leicht überschreibbar! */
:where(.card h2, .card h3, .card p) {
  color: var(--muted);
  margin-block-end: 0.35rem;
}

/* Einfacher Klassen-Selektor gewinnt sofort */
.highlight {
  color: var(--accent);
  font-weight: 800;
}

.card {
  padding: 1.1rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}`,
    html: `<article class="card">
  <h2>Normaler Titel (:where)</h2>
  <h3 class="highlight">Überschriebener Untertitel (.highlight)</h3>
  <p>Kein !important, keine verschachtelten Ketten nötig.</p>
</article>`
  },
  {
    id: 'native-css-nesting',
    title: 'Natives CSS Nesting (ohne Sass!)',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.btn { &:hover { background: ...; } }',
    summary: 'Verschachtle Kinder, Pseudo-Klassen und sogar @media-Queries direkt im Komponenten-Block — komplett nativ ohne Build-Step.',
    tip: 'Tipp: Halte Nesting maximal 2–3 Ebenen tief, damit die Spezifität sauber und der Code lesbar bleibt.',
    tags: ['nesting', 'sass ersatz', '&', 'modern css', 'architektur'],
    css: `.cta-card {
  padding: 1.25rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  transition: border-color 0.2s ease;

  & h3 {
    margin-block-end: 0.35rem;
  }

  & button {
    margin-block-start: 0.75rem;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    border: none;
    background: var(--accent);
    color: white;
    font-weight: 700;
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  }

  &:hover {
    border-color: var(--accent);
  }
}`,
    html: `<div class="cta-card">
  <h3>Natives CSS Nesting</h3>
  <p>Kein Sass, kein PostCSS, läuft direkt im Browser.</p>
  <button>Hover mich</button>
</div>`
  },
  {
    id: 'cascade-layers',
    title: '@layer — Kontrollierte Kaskade',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '@layer reset, base, components, utilities;',
    summary: 'Legt einmal am Anfang der Datei die Prioritäts-Reihenfolge fest. Spätere Layer gewinnen IMMER — selbst gegen hochspezifische Selektoren früherer Layer!',
    tip: 'Tipp: Tausche oben im CSS einfach "components, utilities" zu "utilities, components" und sieh sofort den Effekt!',
    tags: ['@layer', 'cascade layers', 'kaskade', 'spezifität', 'architektur'],
    css: `@layer base, components, utilities;

@layer utilities {
  .is-accent {
    background: #10b981;
    color: white;
  }
}

@layer components {
  /* Trotz #id-Spezifität verliert dieser frühere Layer gegen utilities! */
  #hero-btn.btn {
    padding: 0.75rem 1.25rem;
    border-radius: 10px;
    border: none;
    font-weight: 700;
    background: #ef4444;
    color: white;
  }
}`,
    html: `<button id="hero-btn" class="btn is-accent">
  @layer utilities gewinnt gegen #hero-btn.btn!
</button>`
  },
  {
    id: 'at-scope-donut',
    title: '@scope — Donut-Scoping für Komponenten',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'newly',
    supportLabel: 'Chrome / Edge / Safari / FF 146',
    oneliner: '@scope (.card) to (.slot) { p { color: var(--accent); } }',
    summary: 'Begrenzt Styles exakt auf eine Komponente und stoppt automatisch an einer unteren Grenze („Donut Scope“), ohne verschachtelte Fremd-Inhalte zu überschreiben.',
    tip: 'Tipp: @scope berücksichtigt außerdem Baum-Nähe (Proximity) — ideal für verschachtelte Light/Dark-Inseln.',
    tags: ['@scope', 'donut scope', 'scoping', 'komponenten', 'architektur'],
    css: `@scope (.card) to (.nested-slot) {
  p {
    color: var(--accent);
    font-weight: 700;
  }
}

.card {
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  display: grid;
  gap: 0.65rem;
}

.nested-slot {
  padding: 0.75rem;
  border-radius: 8px;
  background: var(--surface);
  border: 1px dashed var(--border);
}`,
    html: `<div class="card">
  <p>Ich bin im @scope (.card) → gefärbt!</p>
  <div class="nested-slot">
    <p>Ich bin im .nested-slot → @scope stoppt genau hier!</p>
  </div>
</div>`
  },
  {
    id: 'content-visibility-auto',
    title: 'content-visibility: auto — Speed-Boost',
    category: 'selectors',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'content-visibility: auto; contain-intrinsic-size: auto 300px;',
    summary: 'Überspringt Layout & Rendering für alle Sektionen außerhalb des Viewports — dramatisch schnelleres Initial-Rendering bei langen Seiten.',
    tip: 'Tipp: Immer zusammen mit contain-intrinsic-size nutzen, damit der Scrollbalken beim Scrollen nicht springt!',
    tags: ['performance', 'content-visibility', 'cwv', 'rendering', 'speed'],
    css: `.feed {
  block-size: 220px;
  overflow-y: auto;
  display: grid;
  gap: 0.65rem;
  padding-inline-end: 0.25rem;
}

.feed-item {
  content-visibility: auto;
  contain-intrinsic-size: auto 72px;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}`,
    html: `<div class="feed">
  <article class="feed-item"><strong>Item 1</strong> — Sofort sichtbar gerendert</article>
  <article class="feed-item"><strong>Item 2</strong> — Sofort sichtbar gerendert</article>
  <article class="feed-item"><strong>Item 3</strong> — Wird erst beim Scrollen gelayoutet</article>
  <article class="feed-item"><strong>Item 4</strong> — Spart CPU &amp; Render-Zeit</article>
  <article class="feed-item"><strong>Item 5</strong> — Spart CPU &amp; Render-Zeit</article>
</div>`
  }
];

export const NEXT_HACKS = [
  {
    id: 'corner-shape-scoop',
    title: 'corner-shape: squircle, scoop & bevel',
    category: 'next',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Chrome 139+ / Experimental',
    oneliner: 'border-radius: 24px; corner-shape: scoop;',
    summary: 'Aus dem CSS2-Video: Verwandelt border-radius in Apple-artige Squircles, Ticket-Ausschnitte (scoop), abgeschrägte Ecken (bevel) oder animiert sie bei Hover!',
    tip: 'Tipp: Funktioniert als Progressive Enhancement — ältere Browser zeigen einfach das normale border-radius.',
    tags: ['corner-shape', 'squircle', 'scoop', 'bevel', 'ticket', 'border-radius', 'css2'],
    css: `.shapes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.85rem;
}

.box {
  padding: 1.4rem 0.75rem;
  text-align: center;
  font-weight: 800;
  color: white;
  border-radius: 26px;
  transition: corner-shape 0.35s ease, transform 0.25s ease;
}

.squircle { background: #4f46e5; corner-shape: squircle; }
.scoop    { background: #ec4899; corner-shape: scoop; }
.bevel    { background: #0891b2; corner-shape: bevel; }
.notch    { background: #f59e0b; corner-shape: notch; }

.box:hover {
  corner-shape: round;
  transform: scale(1.03);
}`,
    html: `<div class="shapes">
  <div class="box squircle">squircle</div>
  <div class="box scoop">scoop</div>
  <div class="box bevel">bevel</div>
  <div class="box notch">notch</div>
</div>`
  },
  {
    id: 'css-shape-function',
    title: 'clip-path: shape() — Responsive CSS-Pfade',
    category: 'next',
    source: 'css2',
    support: 'newly',
    supportLabel: 'Chrome 135+ / Safari 18.4+',
    oneliner: 'clip-path: shape(from 0% 0%, line to 85% 0%, line to 100% 50%, ...);',
    summary: 'Aus dem CSS2-Video: Ersetzt starre SVG-Pixelpfade durch responsive CSS-Syntax mit %, px, calc() und CSS-Variablen — ideal für Pfeile, Wellen & Sprechblasen!',
    tip: 'Tipp: Im Gegensatz zu path() versteht shape() echte CSS-Einheiten wie calc(100% - 24px).',
    tags: ['shape()', 'clip-path', 'svg', 'pfeil', 'wave', 'css2'],
    css: `.arrow-btn {
  --tip: 24px;
  padding: 1rem 2.5rem 1rem 1.5rem;
  border: none;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  color: white;
  font-weight: 800;
  font-size: 1rem;
  cursor: pointer;
  /* Fallback polygon + modernes shape() */
  clip-path: polygon(0 0, calc(100% - var(--tip)) 0, 100% 50%, calc(100% - var(--tip)) 100%, 0 100%);
  clip-path: shape(
    from 0 0,
    line to calc(100% - var(--tip)) 0,
    line to 100% 50%,
    line to calc(100% - var(--tip)) 100%,
    line to 0 100%,
    close
  );
  transition: transform 0.2s ease;
}

.arrow-btn:hover {
  transform: translateX(6px);
}`,
    html: `<button class="arrow-btn">
  Weiter mit CSS shape()
</button>`
  },
  {
    id: 'gap-decorations',
    title: 'Gap Decorations — Trennlinien im Grid',
    category: 'next',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Chrome Experimental / Next',
    oneliner: 'row-rule: 2px solid var(--border); column-rule: 2px solid var(--border);',
    summary: 'Aus dem CSS2-Video: Zeichnet saubere Trennlinien exakt in die Lücken (gap) von Grid- und Flex-Containern — ohne doppelte Border-Hacks!',
    tip: 'Tipp: Bis row-rule überall landet, funktioniert der klassische 1px-Grid-Gap-Trick (background als Rahmenfarbe) als universeller Fallback.',
    tags: ['gap decorations', 'row-rule', 'column-rule', 'grid lines', 'trennlinien', 'css2'],
    css: `.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  /* Universeller 1px-Gap-Fallback + modernes row-rule/column-rule */
  gap: 1px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  row-rule: 2px solid var(--accent);
  column-rule: 2px solid var(--accent);
}

.cell {
  padding: 1.25rem 0.75rem;
  background: var(--surface);
  text-align: center;
  font-weight: 700;
}`,
    html: `<div class="feature-grid">
  <div class="cell">A1</div>
  <div class="cell">A2</div>
  <div class="cell">A3</div>
  <div class="cell">B1</div>
  <div class="cell">B2</div>
  <div class="cell">B3</div>
</div>`
  },
  {
    id: 'scroll-snap-cards',
    title: 'Scroll-Snap Karussell (x mandatory / pair)',
    category: 'next',
    source: 'css2',
    support: 'widely',
    supportLabel: 'x/y Widely · pair Next',
    oneliner: 'scroll-snap-type: x mandatory; scroll-snap-align: center;',
    summary: 'Aus dem CSS2-Video: Einrastendes Touch- & Maus-Karussell in 2 Zeilen CSS — und mit dem neuen scroll-snap-type: pair rasten 2D-Karten exakt an Wegpunkten ein.',
    tip: 'Tipp: Scrolle horizontal in der Box links — jede Karte rastet sauber in der Mitte ein!',
    tags: ['scroll-snap', 'carousel', 'karussell', 'pair', 'mandatory', 'css2'],
    css: `.carousel {
  display: flex;
  gap: 0.85rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 0.5rem 0.25rem 1rem;
}

.slide {
  flex: 0 0 78%;
  scroll-snap-align: center;
  padding: 2rem 1.25rem;
  border-radius: 14px;
  color: white;
  font-weight: 800;
  font-size: 1.1rem;
  text-align: center;
}

.s1 { background: linear-gradient(135deg, #4f46e5, #7c3aed); }
.s2 { background: linear-gradient(135deg, #0891b2, #10b981); }
.s3 { background: linear-gradient(135deg, #ec4899, #f59e0b); }`,
    html: `<div class="carousel">
  <div class="slide s1">Slide 1 — Wisch / Scroll →</div>
  <div class="slide s2">Slide 2 — Rastet exakt ein!</div>
  <div class="slide s3">Slide 3 — 0 Zeilen JS</div>
</div>`
  },
  {
    id: 'css-progress-random',
    title: 'progress() & random() — Mathe in CSS',
    category: 'next',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Chrome / Safari Experimental',
    oneliner: 'transform: rotate(random(-8deg, 8deg));',
    summary: 'Aus dem CSS2-Video: progress() rechnet Container-Breiten in einen 0–1-Faktor um; random() erzeugt echte Zufallswerte (Farbe, Drehung, Größe) direkt in CSS!',
    tip: 'Tipp: Perfekt für Sticky-Note-Boards, Konfetti oder organische UI-Details — ganz ohne Math.random() in JavaScript.',
    tags: ['random()', 'progress()', 'math', 'sticky notes', 'css2'],
    css: `.board {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
}

.note {
  flex: 1 1 110px;
  padding: 1rem;
  border-radius: 8px;
  color: #0f172a;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
  /* Fallback + natives CSS random() */
  background: hsl(var(--fallback-h, 48) 95% 75%);
  background: hsl(random(0, 360, 45) 90% 78%);
  rotate: var(--fallback-r, -2deg);
  rotate: random(-7deg, 7deg);
}`,
    html: `<div class="board">
  <div class="note" style="--fallback-h: 48; --fallback-r: -3deg">Notiz A</div>
  <div class="note" style="--fallback-h: 160; --fallback-r: 2.5deg">Notiz B</div>
  <div class="note" style="--fallback-h: 330; --fallback-r: -2deg">Notiz C</div>
</div>`
  }
];
