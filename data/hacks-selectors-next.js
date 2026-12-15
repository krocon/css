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
    background: #00A82D;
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
    background: #e90364;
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
    oneliner: '@scope (.card) to (.slot) { p { color: #00A82D; } }',
    summary: 'Begrenzt Styles exakt auf eine Komponente und stoppt automatisch an einer unteren Grenze („Donut Scope“), ohne verschachtelte Fremd-Inhalte zu überschreiben.',
    tip: 'Tipp: @scope berücksichtigt außerdem Baum-Nähe (Proximity) — ideal für verschachtelte Light/Dark-Inseln.',
    tags: ['@scope', 'donut scope', 'scoping', 'komponenten', 'architektur'],
    css: `p {
  color: #e90364;
  font-weight: 700;
}

@scope (.card) to (.nested-slot) {
  p {
    color: #00A82D;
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
  },
  {
    id: 'media-playback-pseudo-classes',
    title: 'Media Pseudo-Classes (:playing, :paused, :seeking, :muted)',
    category: 'selectors',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=1971s'
    },
    support: 'experimental',
    supportLabel: 'Safari / Firefox · Chrome Next',
    oneliner: 'video:playing { border-color: #10b981; } .player:has(video:muted) .mute-pill { opacity: 1; }',
    summary: 'Die Media-Pseudo-Klassen :playing, :paused, :seeking, :buffering und :muted spiegeln den Live-Wiedergabestatus von <video> und <audio> direkt als CSS-Selektoren wider. In Kombination mit :has() passt sich die gesamte Player-UI dynamisch an — komplett ohne JavaScript-Event-Listener.',
    tip: 'Tipp: Starte, pausiere, spule oder schalte das Video stumm! In Safari & Firefox greifen :playing/:paused/:muted komplett nativ; für Chrome ohne Flag sorgt ein kleiner Feature-Detect-Fallback dafür, dass die Live-Demo trotzdem sofort funktioniert.',
    tags: [':playing', ':paused', ':seeking', ':muted', 'video', ':has', 'ohne js', 'css2'],
    css: `.player {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
}

video {
  inline-size: min(320px, 100%);
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  border: 3px solid var(--border);
  background: #0f172a;
  display: block;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

/* Reagiert direkt auf den Live-Wiedergabestatus (:is() bleibt fehlertolerant) */
video:is(:playing, [data-playing]) {
  border-color: #10b981;
  box-shadow: 0 0 0 4px rgb(16 185 129 / 0.22);
}

video:is(:paused, [data-paused]) {
  border-color: #94a3b8;
}

video:is(:seeking, [data-seeking]) {
  border-color: #38bdf8;
  box-shadow: 0 0 0 4px rgb(56 189 248 / 0.25);
}

.status-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.45rem;
}

.pill {
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.74rem;
  opacity: 0.45;
  transition: opacity 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

/* Eltern-Styling via :has() + Media-Pseudo-Klassen */
.player:has(video:is(:playing, [data-playing])) .is-playing {
  opacity: 1;
  border-color: #10b981;
  color: #10b981;
}

.player:has(video:is(:paused, [data-paused])) .is-paused {
  opacity: 1;
  border-color: var(--text);
  color: var(--text);
}

.player:has(video:is(:seeking, [data-seeking])) .is-seeking {
  opacity: 1;
  border-color: #38bdf8;
  color: #38bdf8;
}

.player:has(video:is(:muted, [data-muted])) .is-muted {
  opacity: 1;
  border-color: #f59e0b;
  color: #f59e0b;
}`,
    html: `<div class="player">
  <video id="demo-vid" src="./assets/demo-loop.mp4" controls loop playsinline></video>

  <div class="status-row" aria-label="Live-CSS-Status">
    <span class="pill is-playing">:playing</span>
    <span class="pill is-paused">:paused</span>
    <span class="pill is-seeking">:seeking</span>
    <span class="pill is-muted">:muted</span>
  </div>
</div>

<script>
  if (!CSS.supports('selector(:playing)')) {
    const v = document.getElementById('demo-vid');
    const sync = () => {
      v.toggleAttribute('data-playing', !v.paused && !v.ended);
      v.toggleAttribute('data-paused', v.paused);
      v.toggleAttribute('data-seeking', v.seeking);
      v.toggleAttribute('data-muted', v.muted || v.volume === 0);
    };
    ['play', 'pause', 'seeking', 'seeked', 'volumechange', 'loadedmetadata'].forEach((e) => v.addEventListener(e, sync));
    sync();
  }
</script>`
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

.squircle { background: #8514f5; corner-shape: squircle; }
.scoop    { background: #e90364; corner-shape: scoop; }
.bevel    { background: #0546ff; corner-shape: bevel; }
.notch    { background: #fa2c05; corner-shape: notch; }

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
  background: var(--accent);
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

.s1 { background: #8514f5; }
.s2 { background: #007096; }
.s3 { background: #f637e3; }`,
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
  color: #fff;
  font-weight: 700;
  box-shadow: 0 8px 18px rgba(12, 35, 64, 0.16);
  /* Fallback + natives CSS random() für organische Drehung */
  rotate: var(--fallback-r, -2deg);
  rotate: random(-7deg, 7deg);
}

.note:nth-child(1) { background: #8514f5; }
.note:nth-child(2) { background: #f637e3; }
.note:nth-child(3) { background: #00ad9a; color: #151417; }`,
    html: `<div class="board">
  <div class="note" style="--fallback-r: -3deg">Notiz A</div>
  <div class="note" style="--fallback-r: 2.5deg">Notiz B</div>
  <div class="note" style="--fallback-r: -2deg">Notiz C</div>
</div>`
  },
  {
    id: 'css-progress-function',
    title: 'progress() — Werte & Schwellenwerte auf 0–1 normieren',
    category: 'next',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=282s'
    },
    support: 'newly',
    supportLabel: 'Chrome 133+ / Safari 26+',
    oneliner: '--p: progress(var(--cart), 0, 75); width: calc(var(--p) * 100%); opacity: round(down, var(--p));',
    summary: 'progress(wert, min, max) rechnet jeden beliebigen Zahlen- oder Längenwert automatisch in einen begrenzten Faktor zwischen 0 und 1 um. Kombiniert mit round(down, var(--p)) entsteht sogar eine reine CSS-Wenn-Abfrage (0 unter dem Zielwert, 1 ab dem Zielwert) — z. B. für eine Gratis-Versand-Leiste ganz ohne JS-Zustandslogik.',
    tip: 'Tipp: Zieh den Warenkorb-Regler auf 75 € oder höher — Balkenbreite, OKLCH-Farbe (Indigo → Grün) und das Gratis-Versand-Badge reagieren rein über CSS-Mathematik!',
    tags: ['progress()', 'round()', 'math', 'calc()', 'oklch', 'css2'],
    css: `.cart-box {
  --cart: 45;
  /* Fallback per clamp() + natives CSS progress(wert, min, max) */
  --p: clamp(0, var(--cart) / 75, 1);
  --p: progress(var(--cart), 0, 75);
  display: grid;
  gap: 0.8rem;
  padding: 1.05rem 1.15rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.86rem;
  font-weight: 600;
}

.row output {
  font-family: 'DM Mono', ui-monospace, monospace;
}

input[type="range"] {
  inline-size: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.track {
  block-size: 12px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}

.fill {
  block-size: 100%;
  border-radius: inherit;
  inline-size: calc(var(--p) * 100%);
  /* Farbe wandert synchron zu --p von Violett nach Smaragdgrün */
  background: oklch(64% 0.2 calc(270 - var(--p) * 120));
  transition: inline-size 0.12s linear;
}

/* round(down, --p) ergibt 0 unter 75 € und exakt 1 ab 75 € = CSS "if" */
.unlocked {
  justify-self: start;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  background: rgb(16 185 129 / 0.18);
  color: light-dark(#047857, #34d399);
  opacity: round(down, var(--p));
  transition: opacity 0.2s ease;
}`,
    html: `<div class="cart-box" id="cart-demo">
  <div class="row">
    <label for="cart-range">Warenkorb (Gratis-Versand ab 75 €)</label>
    <output id="cart-out" for="cart-range">45 €</output>
  </div>

  <input id="cart-range" type="range" min="0" max="100" value="45">

  <div class="track" aria-hidden="true">
    <div class="fill"></div>
  </div>

  <span class="unlocked">✓ Gratis-Versand freigeschaltet!</span>
</div>

<script>
  const box = document.getElementById('cart-demo');
  const range = document.getElementById('cart-range');
  const out = document.getElementById('cart-out');
  range.addEventListener('input', () => {
    box.style.setProperty('--cart', range.value);
    out.textContent = range.value + ' €';
  });
</script>`
  }
];
