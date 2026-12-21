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
  },
  {
    id: 'border-shape-two-shapes',
    title: 'border-shape — Zwei Formen & Cutouts',
    category: 'next',
    source: 'kevin-powell-css-2026',
    sourceLink: {
      label: 'Kevin Powell · The best new CSS of 2026',
      url: 'https://www.youtube.com/watch?v=4tChe14slMs'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 147+ · Experimental',
    warning: {
      title: 'Warnung — Experimentell & eingeschränkter Browser-Support!',
      text: 'border-shape ist noch kein Baseline-Feature: Aktuell unterstützen nur Chrome 147+ und Edge 147+ die Eigenschaft nativ — Firefox und Safari bieten noch keinen Support. Für produktive Seiten per @supports absichern (z. B. mit clip-path-Fallback)!',
      linkLabel: 'Browser-Support auf Can I use (border-shape) prüfen',
      url: 'https://caniuse.com/border-shape'
    },
    oneliner: 'border: 12px solid #ef4444; border-shape: circle() shape(from 50% 90%, ...);',
    summary: 'Übergibt man border-shape zwei Formen, füllt der Rahmen den kompletten Bereich zwischen Außenform (border-box) und innerem Cutout (padding-box) — der Hintergrund schimmert echt transparent hindurch. Mit einer einzelnen Form (z. B. X-Polygon) wird der Rahmen exakt entlang der Kontur gezeichnet, inklusive passendem Schatten und ohne clip-path-Abschnitt.',
    tip: 'Tipp: Wechsle die Außenform (circle(), inset(), polygon() oder 1 Shape X) und ziehe am border-width-Regler — da die zweite Form an der padding-box ausgerichtet ist, skaliert der innere Ausschnitt automatisch mit der Rahmenbreite!',
    tags: ['border-shape', 'shape()', 'polygon()', 'cutout', 'two shapes', 'border-box', 'padding-box', 'css wrapped 2026', 'kevin powell', 'experimental'],
    css: `.demo {
  --cutout-border: 12px;
  --outer-shape: circle();
  --x-shape: polygon(
    20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%,
    80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%
  );
  display: grid;
  gap: 0.75rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.48rem 0.72rem;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.4;
}

.support-native {
  display: none;
  background: light-dark(#ecfdf5, #052e16);
  border: 1px solid light-dark(#6ee7b7, #15803d);
  color: light-dark(#065f46, #86efac);
}

.support-fallback {
  background: light-dark(#fff7ed, #331907);
  border: 1px solid light-dark(#fdba74, #c2410c);
  color: light-dark(#9a3412, #fdba74);
}

@supports (border-shape: circle(50%) inset(0)) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.stage {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(74px, 1fr));
  gap: 0.85rem;
  padding: 1.1rem 0.95rem 0.95rem;
  border-radius: 14px;
  border: 1px solid light-dark(#d4d8e2, #2c3140);
  background: repeating-linear-gradient(
    -45deg,
    light-dark(#f2f4f8, #171a22) 0 10px,
    light-dark(#e6eaf2, #1e222d) 10px 20px
  );
}

.shape-card {
  display: grid;
  justify-items: center;
  gap: 0.35rem;
  text-align: center;
}

.shape-card strong {
  font-size: 0.78rem;
  line-height: 1.2;
}

.shape-card small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.67rem;
  color: var(--muted);
}

/* 1. Zwei Formen: Außenform (border-box) + Innen-Cutout (padding-box) */
.cutout {
  inline-size: 100%;
  max-inline-size: 92px;
  aspect-ratio: 1;
  border: var(--cutout-border) solid var(--shape-color);
  border-shape: var(--outer-shape) var(--inner-shape);
  filter: drop-shadow(0 5px 8px rgb(0 0 0 / 0.32));
}

/* Einzelform-Modus (wie im Video-Editor): Rahmen direkt entlang des X-Pfads */
.demo:has(input[value="single-x"]:checked) .cutout {
  border-shape: var(--x-shape);
}

/* 2. Progressives Fallback für Browser ohne border-shape via clip-path */
@supports not (border-shape: circle(50%) inset(0)) {
  .cutout {
    position: relative;
    border-color: transparent;
    background: var(--shape-color);
    clip-path: var(--outer-shape);
  }

  .cutout::after {
    content: "";
    position: absolute;
    inset: 0;
    background: light-dark(#eceff6, #1b1f29);
    clip-path: var(--inner-shape);
  }

  .demo:has(input[value="single-x"]:checked) .cutout {
    clip-path: var(--x-shape);
  }

  .demo:has(input[value="single-x"]:checked) .cutout::after {
    clip-path: var(--x-shape);
  }
}

/* Die 4 Innenformen (shape() & polygon()) */
.heart {
  --shape-color: #ef4444;
  --inner-shape: shape(
    from 50% 90%,
    curve to 8% 36% with 22% 65% / 8% 52%,
    curve to 31% 13% with 8% 22% / 18% 13%,
    curve to 50% 24% with 39% 13% / 46% 17%,
    curve to 69% 13% with 54% 17% / 61% 13%,
    curve to 92% 36% with 82% 13% / 92% 22%,
    curve to 50% 90% with 92% 52% / 78% 65%,
    close
  );
}

.starburst {
  --shape-color: #f59e0b;
  --inner-shape: polygon(
    50% 2%, 61% 24%, 84% 16%, 76% 39%, 98% 50%, 76% 61%, 84% 84%, 61% 76%,
    50% 98%, 39% 76%, 16% 84%, 24% 61%, 2% 50%, 24% 39%, 16% 16%, 39% 24%
  );
}

.blossom {
  --shape-color: #22c55e;
  --inner-shape: shape(
    from 50% 18%,
    arc to 77.7% 34% of 16% cw,
    arc to 77.7% 66% of 16% cw,
    arc to 50% 82% of 16% cw,
    arc to 22.3% 66% of 16% cw,
    arc to 22.3% 34% of 16% cw,
    arc to 50% 18% of 16% cw,
    close
  );
}

.sparkle {
  --shape-color: #3b82f6;
  --inner-shape: shape(
    from 50% 4%,
    curve to 96% 50% with 50% 50%,
    curve to 50% 96% with 50% 50%,
    curve to 4% 50% with 50% 50%,
    curve to 50% 4% with 50% 50%,
    close
  );
}

/* Außenform rein per CSS :has() umschalten */
.demo:has(input[value="inset"]:checked)   { --outer-shape: inset(0); }
.demo:has(input[value="round"]:checked)   { --outer-shape: inset(0 round 22%); }
.demo:has(input[value="polygon"]:checked) {
  --outer-shape: polygon(28% 0%, 72% 0%, 100% 28%, 100% 72%, 72% 100%, 28% 100%, 0% 72%, 0% 28%);
}

.controls {
  display: grid;
  gap: 0.7rem;
  padding: 0.85rem 0.95rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.ctrl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.6rem;
}

.ctrl-label {
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--muted);
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.24rem 0.56rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.71rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.pill input {
  margin: 0;
  accent-color: #f59e0b;
  cursor: pointer;
}

.pill:has(input:checked) {
  border-color: #f59e0b;
  background: light-dark(#fef3c7, #3b2a08);
  color: light-dark(#92400e, #fde68a);
  font-weight: 600;
}

.pill:has(input:focus-visible) {
  outline: 2px solid #f59e0b;
  outline-offset: 2px;
}

.slider-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.65rem;
}

.slider-row input[type="range"] {
  inline-size: 100%;
  accent-color: #f59e0b;
  cursor: pointer;
}

.slider-row input[type="range"]:focus-visible {
  outline: 2px solid #f59e0b;
  outline-offset: 3px;
  border-radius: 4px;
}

.slider-row output {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  font-weight: 600;
  min-inline-size: 3.2ch;
  text-align: end;
}

.readout {
  display: block;
  padding: 0.46rem 0.68rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.72rem;
  overflow-x: auto;
  white-space: nowrap;
}`,
    html: `<div class="demo" id="bs-demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: Dein Browser unterstützt <code>border-shape</code> — echte transparente Cutouts auf <code>border-box</code> &amp; <code>padding-box</code>.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>border-shape</code> in diesem Browser — aktiv ist der <code>clip-path</code>-Fallback (Cutout-Fläche deckend statt transparent).
  </div>

  <div class="stage">
    <div class="shape-card">
      <div class="cutout heart" aria-hidden="true"></div>
      <strong>Heart</strong>
      <small>shape()</small>
    </div>
    <div class="shape-card">
      <div class="cutout starburst" aria-hidden="true"></div>
      <strong>Starburst</strong>
      <small>polygon()</small>
    </div>
    <div class="shape-card">
      <div class="cutout blossom" aria-hidden="true"></div>
      <strong>Blossom</strong>
      <small>shape()</small>
    </div>
    <div class="shape-card">
      <div class="cutout sparkle" aria-hidden="true"></div>
      <strong>Sparkle</strong>
      <small>shape()</small>
    </div>
  </div>

  <div class="controls">
    <div class="ctrl-row">
      <span class="ctrl-label">Außenform</span>
      <div class="radio-group" role="radiogroup" aria-label="Außenform wählen">
        <label class="pill"><input type="radio" name="outer" value="circle" checked>circle()</label>
        <label class="pill"><input type="radio" name="outer" value="inset">inset(0)</label>
        <label class="pill"><input type="radio" name="outer" value="round">inset(0 round 22%)</label>
        <label class="pill"><input type="radio" name="outer" value="polygon">polygon(…)</label>
        <label class="pill"><input type="radio" name="outer" value="single-x">1 Shape (X)</label>
      </div>
    </div>

    <div class="slider-row">
      <label class="ctrl-label" for="bw-range"><code>border-width</code></label>
      <input id="bw-range" type="range" min="4" max="24" value="12" aria-valuetext="12px">
      <output id="bw-out" for="bw-range">12px</output>
    </div>

    <code class="readout" id="bs-readout">border-shape: circle() &lt;inner-shape&gt;; border-width: 12px;</code>
  </div>
</div>

<script>
  const demo = document.getElementById('bs-demo');
  const range = document.getElementById('bw-range');
  const out = document.getElementById('bw-out');
  const readout = document.getElementById('bs-readout');
  const labels = {
    circle: 'circle() <inner-shape>',
    inset: 'inset(0) <inner-shape>',
    round: 'inset(0 round 22%) <inner-shape>',
    polygon: 'polygon(28% 0%, …) <inner-shape>',
    'single-x': 'polygon(20% 0%, 0% 20%, …)'
  };
  const sync = () => {
    const bw = range.value + 'px';
    const mode = demo.querySelector('input[name="outer"]:checked')?.value || 'circle';
    demo.style.setProperty('--cutout-border', bw);
    range.setAttribute('aria-valuetext', bw);
    out.textContent = bw;
    readout.textContent = 'border-shape: ' + labels[mode] + '; border-width: ' + bw + ';';
  };
  range.addEventListener('input', sync);
  demo.querySelectorAll('input[name="outer"]').forEach((r) => r.addEventListener('change', sync));
</script>`
  },
  {
    id: 'typed-attr-function',
    title: 'Typisiertes attr() — HTML-Attribute als CSS-Typen',
    category: 'next',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · Advanced attr()',
      url: 'https://developer.chrome.com/blog/advanced-attr'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly · 2026',
    oneliner: 'background: attr(data-color type(<color>), #10b981); inline-size: attr(data-progress type(<percentage>), 0%);',
    summary: 'Bisher funktionierte attr() nur als String in content. Das neue typisierte attr() parst HTML-Attribute direkt in echte CSS-Typen wie type(<color>), type(<percentage>), type(<length>) oder type(<integer>) — für jede CSS-Eigenschaft, ganz ohne Inline-Styles und mit eingebautem Fallback bei fehlenden oder ungültigen Werten.',
    tip: 'Tipp: Verändere unten Farbe, Fortschritt oder Radius — das Skript schreibt ausschließlich data-*-Attribute ins HTML (kein einziges style="…"), und Karte 3 zeigt live den automatischen Typ-Fallback bei data-color="ungültig"!',
    tags: ['attr()', 'type()', 'data-attribute', 'css values 5', 'css-wrapped-2026', 'tokens'],
    css: `.demo {
  display: grid;
  gap: 0.7rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.45rem 0.72rem;
  border-radius: 10px;
  font-size: 0.74rem;
  font-weight: 600;
  line-height: 1.4;
}

.support-native {
  display: none;
  background: light-dark(#ecfdf5, #052e16);
  border: 1px solid light-dark(#6ee7b7, #15803d);
  color: light-dark(#065f46, #86efac);
}

.support-fallback {
  background: light-dark(#fff7ed, #331907);
  border: 1px solid light-dark(#fdba74, #c2410c);
  color: light-dark(#9a3412, #fdba74);
}

@supports (color: attr(data-color type(<color>))) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.meters {
  display: grid;
  gap: 0.55rem;
}

/* 1. Typisiertes attr(): Farbe, Radius & Prozent direkt aus data-*-Attributen */
.meter {
  --c: #8514f5;
  --c: attr(data-color type(<color>), #10b981);
  padding: 0.7rem 0.85rem;
  border-radius: 12px;
  border-radius: attr(data-radius type(<length>), 12px);
  border: 1px solid color-mix(in oklab, var(--c) 40%, var(--border));
  background: color-mix(in oklab, var(--c) 8%, var(--surface-2));
  display: grid;
  gap: 0.42rem;
}

.meter-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.8rem;
}

.meter-head small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  color: var(--muted);
}

.meter-val {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--c);
}

/* Klassisches String-attr() ergänzt das Prozent-Label automatisch */
.meter-val::after {
  content: attr(data-progress);
}

.track {
  block-size: 9px;
  border-radius: 999px;
  background: color-mix(in oklab, var(--c) 16%, var(--surface));
  overflow: hidden;
}

.fill {
  block-size: 100%;
  border-radius: inherit;
  background: var(--c);
  inline-size: 50%;
  inline-size: attr(data-progress type(<percentage>), 0%);
  transition: inline-size 0.2s ease, background-color 0.2s ease;
}

/* Interaktive Attribute-Steuerung für Karte 1 */
.controls {
  display: grid;
  gap: 0.48rem;
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.ctrl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.74rem;
}

.ctrl-label {
  font-weight: 700;
  color: var(--muted);
  min-inline-size: 5.4rem;
}

.swatches {
  display: flex;
  gap: 0.35rem;
}

.swatch {
  inline-size: 24px;
  block-size: 24px;
  border-radius: 999px;
  border: 2px solid transparent;
  background: var(--sw);
  cursor: pointer;
}

.swatch[aria-pressed="true"] {
  border-color: var(--text);
  scale: 1.08;
}

.ctrl-row input[type="range"] {
  flex: 1;
  min-inline-size: 110px;
  accent-color: var(--accent);
}

.readout {
  display: block;
  padding: 0.35rem 0.55rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.69rem;
  line-height: 1.4;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}`,
    html: `<div class="demo" id="attr-demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>attr(… type(&lt;color&gt; | &lt;percentage&gt; | &lt;length&gt;))</code> liest HTML-Attribute typsicher aus.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein typisiertes <code>attr()</code> in diesem Browser — Karten zeigen den statischen CSS-Fallback.
  </div>

  <div class="meters">
    <article class="meter" id="attr-live" data-color="#8514f5" data-radius="16px">
      <div class="meter-head">
        <strong>Live-Karte <small>(editierbare data-Attribute)</small></strong>
        <span class="meter-val" id="attr-val" data-progress="82%"></span>
      </div>
      <div class="track"><div class="fill" id="attr-fill" data-progress="82%"></div></div>
    </article>

    <article class="meter" data-color="#0ea5e9" data-radius="8px">
      <div class="meter-head">
        <strong>Sky-Metrik <small>data-color="#0ea5e9" · 8px</small></strong>
        <span class="meter-val" data-progress="64%"></span>
      </div>
      <div class="track"><div class="fill" data-progress="64%"></div></div>
    </article>

    <article class="meter" data-color="ungültig" data-radius="22px">
      <div class="meter-head">
        <strong>Typ-Fallback <small>data-color="ungültig" → #10b981</small></strong>
        <span class="meter-val" data-progress="48%"></span>
      </div>
      <div class="track"><div class="fill" data-progress="48%"></div></div>
    </article>
  </div>

  <div class="controls">
    <div class="ctrl-row">
      <span class="ctrl-label"><code>data-color</code></span>
      <div class="swatches" role="group" aria-label="data-color wählen">
        <button type="button" class="swatch" style="--sw:#8514f5" data-c="#8514f5" aria-pressed="true" aria-label="Violett #8514f5"></button>
        <button type="button" class="swatch" style="--sw:#ec4899" data-c="#ec4899" aria-pressed="false" aria-label="Pink #ec4899"></button>
        <button type="button" class="swatch" style="--sw:#f59e0b" data-c="#f59e0b" aria-pressed="false" aria-label="Amber #f59e0b"></button>
        <button type="button" class="swatch" style="--sw:#06b6d4" data-c="#06b6d4" aria-pressed="false" aria-label="Cyan #06b6d4"></button>
      </div>
    </div>
    <div class="ctrl-row">
      <label class="ctrl-label" for="attr-p"><code>data-progress</code></label>
      <input id="attr-p" type="range" min="10" max="100" value="82">
      <label class="ctrl-label" for="attr-r" style="min-inline-size:auto"><code>data-radius</code></label>
      <input id="attr-r" type="range" min="4" max="26" value="16" style="max-inline-size:90px">
    </div>
    <code class="readout" id="attr-out">&lt;article data-color="#8514f5" data-progress="82%" data-radius="16px"&gt;</code>
  </div>
</div>

<script>
  const card = document.getElementById('attr-live');
  const fill = document.getElementById('attr-fill');
  const val = document.getElementById('attr-val');
  const pRange = document.getElementById('attr-p');
  const rRange = document.getElementById('attr-r');
  const out = document.getElementById('attr-out');
  const btns = document.querySelectorAll('#attr-demo .swatch');

  const sync = () => {
    const c = card.dataset.color;
    const p = pRange.value + '%';
    const r = rRange.value + 'px';
    fill.dataset.progress = p;
    val.dataset.progress = p;
    card.dataset.radius = r;
    out.textContent = '<article data-color="' + c + '" data-progress="' + p + '" data-radius="' + r + '">';
  };

  btns.forEach((b) => b.addEventListener('click', () => {
    card.dataset.color = b.dataset.c;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    sync();
  }));
  pRange.addEventListener('input', sync);
  rRange.addEventListener('input', sync);
</script>`
  },
  {
    id: 'css-if-function',
    title: 'Bedingtes if() direkt im CSS-Wert',
    category: 'next',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · CSS if()',
      url: 'https://developer.chrome.com/blog/if-article'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 137+ · Experimental',
    warning: {
      title: 'Hinweis — Experimental & Eingeschränkter Browser-Support',
      text: 'Die native CSS-Funktion if() (mit style(), media() und supports()) wird aktuell nur in Chrome 137+ und Edge 137+ unterstützt — Firefox und Safari bieten noch keinen Support. Deklariere für produktiven Einsatz immer einen regulären Fallback-Wert davor oder nutze @supports!',
      linkLabel: 'Browser-Support auf Can I use (CSS if()) prüfen',
      url: 'https://caniuse.com/wf-css-if'
    },
    oneliner: 'border-color: if(style(--state: ok): #10b981; style(--state: warn): #f59e0b; else: #ef4444);',
    summary: 'if() bringt bedingte Logik direkt in einzelne CSS-Werte — per style() (Custom-Property-Abfrage am eigenen Element), media() (Viewport-/Geräte-Query inline) und supports() (Feature-Check inline). So ersetzen wenige Zeilen komplette Varianten-Klassenblöcke und Media-Query-Duplikate.',
    tip: 'Tipp: Schalte oben Status und Dichte um — die Radios setzen nur --state und --density! Ziehe zusätzlich an der Vorschaubreite (S / M / 100%), um das eingebaute if(media(width > 420px): …) live beim Umbrechen zu beobachten.',
    tags: ['if()', 'style()', 'media()', 'supports()', 'conditionals', 'css-wrapped-2026', 'ohne js'],
    css: `.demo {
  --state: ok;
  --density: comfortable;
  display: grid;
  gap: 0.7rem;
}

/* Status & Dichte rein per :has() als Custom Properties setzen (0 Zeilen JS) */
.demo:has(input[name="st"][value="warn"]:checked)  { --state: warn; }
.demo:has(input[name="st"][value="error"]:checked) { --state: error; }
.demo:has(input[name="dn"][value="compact"]:checked) { --density: compact; }

/* Live-Feature-Check rein per CSS @supports */
.support-bar {
  padding: 0.45rem 0.72rem;
  border-radius: 10px;
  font-size: 0.74rem;
  font-weight: 600;
  line-height: 1.4;
}

.support-native {
  display: none;
  background: light-dark(#ecfdf5, #052e16);
  border: 1px solid light-dark(#6ee7b7, #15803d);
  color: light-dark(#065f46, #86efac);
}

.support-fallback {
  background: light-dark(#fff7ed, #331907);
  border: 1px solid light-dark(#fdba74, #c2410c);
  color: light-dark(#9a3412, #fdba74);
}

@supports (color: if(media(width > 0px): red; else: blue)) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  align-items: center;
}

.group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.28rem 0.62rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}

.pill input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.pill:has(:checked) {
  background: var(--accent);
  border-color: var(--accent);
  color: light-dark(#ffffff, #151417);
}

.pill:has(:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* 1. Alle Varianten inline per CSS if() — mit regulärem Fallback davor */
.status-card {
  --tone: #8514f5;
  --tone: if(
    style(--state: ok): #10b981;
    style(--state: warn): #f59e0b;
    style(--state: error): #ef4444;
    else: #8514f5;
  );

  display: grid;
  /* 2. Inline media()-Query wechselt Spalten & Ausrichtung ab 420px */
  grid-template-columns: 1fr;
  grid-template-columns: if(media(width > 420px): 1fr auto; else: 1fr);
  align-items: center;

  /* 3. Inline style()-Query steuert Dichte */
  gap: 0.7rem;
  gap: if(style(--density: compact): 0.35rem; else: 0.75rem);
  padding: 1rem 1.15rem;
  padding: if(style(--density: compact): 0.62rem 0.85rem; else: 1.1rem 1.2rem);

  border-radius: 14px;
  border: 2px solid var(--tone);
  border-style: solid;
  border-style: if(style(--state: warn): dashed; else: solid);
  background: color-mix(in oklab, var(--tone) 11%, var(--surface-2));
  transition: padding 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.card-copy {
  display: grid;
  gap: 0.2rem;
}

.card-copy strong {
  font-size: 0.92rem;
  color: var(--tone);
}

.card-copy p {
  font-size: 0.78rem;
  color: var(--muted);
}

.card-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.chip {
  padding: 0.22rem 0.55rem;
  border-radius: 999px;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.68rem;
  font-weight: 700;
  color: #ffffff;
  background: var(--tone);
}

/* 4. Inline supports()-Query wählt OKLCH mit sRGB-Fallback in 1 Zeile */
.chip-supports {
  background: #7c3aed;
  background: if(
    supports(color: oklch(56% 0.24 296)): oklch(56% 0.24 296);
    else: #7c3aed;
  );
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>if(style(…))</code>, <code>if(media(…))</code> &amp; <code>if(supports(…))</code> berechnen alle Styles inline.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein CSS <code>if()</code> in diesem Browser — die Karte zeigt die regulären Fallback-Deklarationen.
  </div>

  <div class="controls">
    <div class="group" role="radiogroup" aria-label="Status wählen">
      <label class="pill"><input type="radio" name="st" value="ok" checked>ok</label>
      <label class="pill"><input type="radio" name="st" value="warn">warn</label>
      <label class="pill"><input type="radio" name="st" value="error">error</label>
    </div>
    <div class="group" role="radiogroup" aria-label="Dichte wählen">
      <label class="pill"><input type="radio" name="dn" value="comfortable" checked>comfortable</label>
      <label class="pill"><input type="radio" name="dn" value="compact">compact</label>
    </div>
  </div>

  <article class="status-card">
    <div class="card-copy">
      <strong>System-Statuskarte</strong>
      <p>Farbe, Rahmenstil, Padding &amp; Spalten-Layout werden ohne zusätzliche Klassen direkt per <code>if()</code> aufgelöst.</p>
    </div>
    <div class="card-badges">
      <span class="chip">style()</span>
      <span class="chip chip-supports">supports(oklch)</span>
    </div>
  </article>
</div>`
  },
  {
    id: 'css-custom-function',
    title: 'Eigene CSS-Funktionen (@function)',
    category: 'next',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · CSS Wrapped 2026',
      url: 'https://developer.chrome.com/blog/css-wrapped-2026?hl=de'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 139+ · Experimental',
    warning: {
      title: 'Hinweis — Experimental & Eingeschränkter Browser-Support',
      text: 'Eigene CSS-Funktionen (@function … returns … { result: …; }) sind derzeit nur in Chrome 139+ und Edge 139+ nativ verfügbar — Firefox und Safari bieten noch keinen stabilen Support. Stelle vor jedem Funktionsaufruf eine klassische Fallback-Deklaration bereit!',
      linkLabel: 'Browser-Support auf MDN (@function) prüfen',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function'
    },
    oneliner: '@function --tint(--c <color>, --p <percentage>: 16%) returns <color> { result: color-mix(in oklab, var(--c) var(--p), var(--surface)); }',
    summary: 'Mit @function definierst du wiederverwendbare, typisierte Hilfsfunktionen direkt im Stylesheet — inklusive Standardwerten, result-Rückgabe und sogar @media-Abfragen im Funktionskörper. So bleiben Verläufe, Farb-Abstufungen und responsive Grids auch ohne Sass sauber und DRY.',
    tip: 'Tipp: Wechsle oben die Farbpalette oder skaliere die Vorschaubreite (S / M / 100%): --brand-grad() berechnet den OKLAB-Verlauf, --tint() erzeugt 3 abgestufte Flächen aus einer Grundfarbe und --auto-cols(3) schaltet per @media innerhalb von @function von 1 auf 3 Spalten!',
    tags: ['@function', 'custom functions', 'result', 'returns', 'dry', 'css-wrapped-2026', 'ohne js'],
    css: `/* 1. Typisierte Farb-Abstufung mit Standardwert (--p: 16%) */
@function --tint(--c <color>, --p <percentage>: 16%) returns <color> {
  result: color-mix(in oklab, var(--c) var(--p), var(--surface));
}

/* 2. Wiederverwendbarer OKLAB-Verlauf mit Default-Winkel */
@function --brand-grad(--a <color>, --b <color>, --angle <angle>: 125deg) returns <image> {
  result: linear-gradient(in oklab var(--angle), var(--a), var(--b));
}

/* 3. Responsive Grid-Vorlage: Default zuerst, @media überschreibt per Kaskade */
@function --auto-cols(--count <integer>: 3) {
  result: 1fr;
  @media (width >= 420px) {
    result: repeat(var(--count), 1fr);
  }
}

.demo {
  --c1: #8514f5;
  --c2: #06b6d4;
  display: grid;
  gap: 0.7rem;
}

/* Paletten rein per :has() umschalten (0 Zeilen JS) */
.demo:has(input[value="ocean"]:checked) { --c1: #0284c7; --c2: #10b981; }
.demo:has(input[value="ember"]:checked) { --c1: #e11d48; --c2: #f59e0b; }

/* Live-Feature-Check per Property-Value-Syntax (wie von MDN/Specs empfohlen) */
.support-bar {
  padding: 0.45rem 0.72rem;
  border-radius: 10px;
  font-size: 0.74rem;
  font-weight: 600;
  line-height: 1.4;
}

.support-native {
  display: none;
  background: light-dark(#ecfdf5, #052e16);
  border: 1px solid light-dark(#6ee7b7, #15803d);
  color: light-dark(#065f46, #86efac);
}

.support-fallback {
  background: light-dark(#fff7ed, #331907);
  border: 1px solid light-dark(#fdba74, #c2410c);
  color: light-dark(#9a3412, #fdba74);
}

@supports (color: --tint(#8514f5)) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.palettes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.68rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.74rem;
  font-weight: 600;
  cursor: pointer;
}

.pill input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.pill:has(:checked) {
  background: var(--c1);
  border-color: var(--c1);
  color: #ffffff;
}

.pill:has(:focus-visible) {
  outline: 2px solid var(--c1);
  outline-offset: 2px;
}

.banner {
  padding: 0.9rem 1.05rem;
  border-radius: 14px;
  color: #ffffff;
  /* Fallback vor dem @function-Aufruf */
  background: var(--c1);
  background: --brand-grad(var(--c1), var(--c2));
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
}

.banner strong {
  font-size: 0.92rem;
}

.banner code {
  background: rgb(0 0 0 / 0.24);
  color: #ffffff;
  font-size: 0.7rem;
}

.grid {
  display: grid;
  gap: 0.55rem;
  /* Fallback + @function mit @media-Logik */
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  grid-template-columns: --auto-cols(3);
}

.swatch-card {
  padding: 0.72rem 0.8rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  border-color: --tint(var(--c1), 42%);
  background: var(--surface-2);
  display: grid;
  gap: 0.18rem;
}

.swatch-card.s1 { background: --tint(var(--c1), 10%); }
.swatch-card.s2 { background: --tint(var(--c1)); }
.swatch-card.s3 { background: --tint(var(--c2), 26%); }

.swatch-card strong {
  font-size: 0.8rem;
}

.swatch-card code {
  font-size: 0.68rem;
  justify-self: start;
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>--tint()</code>, <code>--brand-grad()</code> &amp; <code>--auto-cols()</code> laufen direkt über CSS <code>@function</code>.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>@function</code> in diesem Browser — aktiv sind die vorangestellten Fallback-Werte.
  </div>

  <div class="palettes" role="radiogroup" aria-label="Farbpalette wählen">
    <label class="pill"><input type="radio" name="pal" value="aurora" checked>Aurora</label>
    <label class="pill"><input type="radio" name="pal" value="ocean">Ocean</label>
    <label class="pill"><input type="radio" name="pal" value="ember">Ember</label>
  </div>

  <div class="banner">
    <strong>OKLAB-Verlauf aus @function</strong>
    <code>--brand-grad(var(--c1), var(--c2))</code>
  </div>

  <div class="grid">
    <div class="swatch-card s1">
      <strong>Subtil (10%)</strong>
      <code>--tint(var(--c1), 10%)</code>
    </div>
    <div class="swatch-card s2">
      <strong>Default (16%)</strong>
      <code>--tint(var(--c1))</code>
    </div>
    <div class="swatch-card s3">
      <strong>Akzent (26%)</strong>
      <code>--tint(var(--c2), 26%)</code>
    </div>
  </div>
</div>`
  },
  {
    id: 'css-navigation-source',
    title: ':navigation-source — Aktives Navigations-Element stylen',
    category: 'next',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · CSS Wrapped 2026',
      url: 'https://chrome.dev/css-wrapped-2026/#css-navigation-source'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 156+ · Experimental',
    warning: {
      title: 'Hinweis — Experimental & Sehr neuer Browser-Support',
      text: 'Die Pseudo-Klasse :navigation-source (CSS Navigation Module) steht nativ erst ab Chrome 156+ und Edge 156+ zur Verfügung — ältere Chromium-Versionen, Firefox und Safari unterstützen sie noch nicht. In der Demo springt daher automatisch ein interaktiver [data-nav-source]-Fallback ein, damit du Ladezustand und View Transition sofort testen kannst.',
      linkLabel: 'CSS Wrapped 2026: :navigation-source öffnen',
      url: 'https://chrome.dev/css-wrapped-2026/#css-navigation-source'
    },
    oneliner: 'a:navigation-source { cursor: progress; } a:navigation-source .thumb { view-transition-name: active-card; }',
    summary: 'Während eine Navigation läuft, matcht :navigation-source genau das auslösende Element (<a>, <button>, <form>) — im Gegensatz zu :active für die gesamte Dauer bis zum Abschluss. So entstehen sofortiges Lade-Feedback und zielgenaue View Transitions ohne manuelles Click-Tracking-JavaScript.',
    tip: 'Tipp: Klicke eine der drei Karten an! Während der simulierten Navigation (650 ms) bleibt die geklickte Karte als Navigations-Quelle markiert (inkl. Spinner), bevor ihr Thumbnail per View Transition sauber in die Detailansicht morpht.',
    tags: [':navigation-source', 'navigation api', 'view-transition', 'loading state', 'css-wrapped-2026', 'experimental'],
    css: `.demo {
  display: grid;
  gap: 0.7rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.45rem 0.72rem;
  border-radius: 10px;
  font-size: 0.74rem;
  font-weight: 600;
  line-height: 1.4;
}

.support-native {
  display: none;
  background: light-dark(#ecfdf5, #052e16);
  border: 1px solid light-dark(#6ee7b7, #15803d);
  color: light-dark(#065f46, #86efac);
}

.support-fallback {
  background: light-dark(#fff7ed, #331907);
  border: 1px solid light-dark(#fdba74, #c2410c);
  color: light-dark(#9a3412, #fdba74);
}

@supports selector(:navigation-source) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.view-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.view-head h3 {
  font-size: 0.86rem;
}

.view-head h3:focus {
  outline: none;
}

.view-head h3:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.hint-chip {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.68rem;
  color: var(--muted);
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.55rem;
}

.card-link {
  position: relative;
  display: grid;
  gap: 0.42rem;
  padding: 0.55rem;
  border-radius: 14px;
  border: 1.5px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.2s ease, opacity 0.2s ease, translate 0.18s ease;
}

.card-link:hover {
  border-color: var(--c);
  translate: 0 -2px;
}

.card-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.thumb {
  aspect-ratio: 16 / 10;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--c), var(--c2));
  display: grid;
  place-items: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.82rem;
  position: relative;
  overflow: hidden;
}

.card-title {
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.2;
}

.card-meta {
  font-size: 0.69rem;
  color: var(--muted);
}

/* Lade-Badge auf der Karte (standardmäßig versteckt) */
.nav-pill {
  position: absolute;
  inset-block-start: 0.4rem;
  inset-inline-end: 0.4rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.16rem 0.45rem;
  border-radius: 999px;
  background: rgb(15 15 20 / 0.82);
  color: #ffffff;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.62rem;
  font-weight: 600;
  opacity: 0;
  scale: 0.9;
  pointer-events: none;
  transition: opacity 0.16s ease, scale 0.16s ease;
}

.spinner {
  inline-size: 10px;
  block-size: 10px;
  border-radius: 50%;
  border: 2px solid rgb(255 255 255 / 0.35);
  border-block-start-color: #ffffff;
  animation: nav-spin 0.7s linear infinite;
}

@keyframes nav-spin {
  to { rotate: 1turn; }
}

@media (prefers-reduced-motion: reduce) {
  .spinner { animation-duration: 3s; }
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}

/* 1. NATIV (Chrome / Edge 156+): stylt aktiven Link & verknüpft View Transition */
.card-link:navigation-source {
  cursor: progress;
  border-color: var(--c);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--c) 26%, transparent);
}

.card-link:navigation-source .nav-pill {
  opacity: 1;
  scale: 1;
}

.card-link:navigation-source .thumb {
  view-transition-name: active-card;
}

/* 2. Progressiver Fallback für Browser < Chrome 156 (und Sandbox-Iframes) */
.card-link[data-nav-source] {
  cursor: progress;
  border-color: var(--c);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--c) 26%, transparent);
}

.card-link[data-nav-source] .nav-pill {
  opacity: 1;
  scale: 1;
}

.card-link[data-nav-source] .thumb,
.card-link[data-vt-return] .thumb {
  view-transition-name: active-card;
}

/* Detailansicht als Ziel der View Transition */
.detail-view {
  display: grid;
  gap: 0.65rem;
}

.detail-view[hidden],
.list-view[hidden] {
  display: none;
}

.detail-hero {
  block-size: 118px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--c, #8514f5), var(--c2, #06b6d4));
  color: #ffffff;
  padding: 0.9rem 1rem;
  display: grid;
  align-content: end;
  view-transition-name: active-card;
}

.detail-hero strong {
  font-size: 1rem;
}

.detail-hero span {
  font-size: 0.76rem;
  opacity: 0.9;
}

.back-btn {
  justify-self: start;
  padding: 0.36rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: 600 0.76rem / 1.2 inherit;
  cursor: pointer;
}

.back-btn:hover {
  border-color: var(--accent);
}

.back-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.status-line {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  color: var(--muted);
}`,
    html: `<div class="demo" id="ns-demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>:navigation-source</code> markiert den geklickten Link während der Navigation ohne Status-Klassen.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>:navigation-source</code> in diesem Browser (ab Chrome/Edge 156+) — aktiv ist der <code>[data-nav-source]</code>-Fallback.
  </div>

  <section class="list-view" id="ns-list">
    <div class="view-head">
      <h3 id="ns-list-title" tabindex="-1">Galerie — Karte anklicken</h3>
      <span class="hint-chip">650 ms Navigation</span>
    </div>

    <div class="cards">
      <a class="card-link" href="#aurora" data-title="Aurora Synth" data-desc="Klick-Quelle → View Transition ohne Tracking-Code" style="--c:#8514f5; --c2:#06b6d4">
        <div class="thumb">
          <span>01</span>
          <span class="nav-pill"><span class="spinner" aria-hidden="true"></span>Lädt…</span>
        </div>
        <span class="card-title">Aurora Synth</span>
        <span class="card-meta">#aurora</span>
      </a>

      <a class="card-link" href="#ocean" data-title="Ocean Pulse" data-desc="Bleibt während der gesamten Navigation gematcht" style="--c:#0284c7; --c2:#10b981">
        <div class="thumb">
          <span>02</span>
          <span class="nav-pill"><span class="spinner" aria-hidden="true"></span>Lädt…</span>
        </div>
        <span class="card-title">Ocean Pulse</span>
        <span class="card-meta">#ocean</span>
      </a>

      <a class="card-link" href="#ember" data-title="Ember Glow" data-desc="Funktioniert für <a>, <button> &amp; <form>" style="--c:#e11d48; --c2:#f59e0b">
        <div class="thumb">
          <span>03</span>
          <span class="nav-pill"><span class="spinner" aria-hidden="true"></span>Lädt…</span>
        </div>
        <span class="card-title">Ember Glow</span>
        <span class="card-meta">#ember</span>
      </a>
    </div>
  </section>

  <section class="detail-view" id="ns-detail" hidden>
    <div class="detail-hero" id="ns-hero">
      <strong id="ns-detail-title" tabindex="-1">Aurora Synth</strong>
      <span id="ns-detail-desc"></span>
    </div>
    <button type="button" class="back-btn" id="ns-back">← Zurück zur Übersicht</button>
  </section>

  <p class="status-line" id="ns-status" role="status" aria-live="polite"
    data-idle="Bereit — klicke eine Karte für Ladezustand + View Transition."
    data-loading="Navigation läuft: {t} matcht :navigation-source …"
    data-done="Angekommen: {t} (Detailansicht aktiv).">Bereit — klicke eine Karte für Ladezustand + View Transition.</p>
</div>

<script>
  const listView = document.getElementById('ns-list');
  const detailView = document.getElementById('ns-detail');
  const hero = document.getElementById('ns-hero');
  const detailTitle = document.getElementById('ns-detail-title');
  const detailDesc = document.getElementById('ns-detail-desc');
  const listTitle = document.getElementById('ns-list-title');
  const backBtn = document.getElementById('ns-back');
  const statusEl = document.getElementById('ns-status');
  const links = [...document.querySelectorAll('#ns-demo .card-link')];
  const nativeSource = CSS.supports('selector(:navigation-source)');
  let activeLink = null;
  let busy = false;

  const swapWithTransition = (fn, focusTarget, onDone) => {
    if (document.startViewTransition) {
      const vt = document.startViewTransition(fn);
      vt.finished.finally(() => {
        onDone?.();
        focusTarget?.focus();
      });
      return vt.finished;
    }
    fn();
    onDone?.();
    focusTarget?.focus();
    return Promise.resolve();
  };

  const openDetail = async (link, useFallbackAttr) => {
    if (busy) return;
    busy = true;
    activeLink = link;
    if (useFallbackAttr) link.setAttribute('data-nav-source', '');
    statusEl.textContent = statusEl.dataset.loading.replace('{t}', link.dataset.title);

    await new Promise((r) => setTimeout(r, 650));

    hero.style.setProperty('--c', getComputedStyle(link).getPropertyValue('--c'));
    hero.style.setProperty('--c2', getComputedStyle(link).getPropertyValue('--c2'));
    detailTitle.textContent = link.dataset.title;
    detailDesc.textContent = link.dataset.desc;

    await swapWithTransition(
      () => {
        listView.hidden = true;
        detailView.hidden = false;
      },
      detailTitle,
      () => {
        if (useFallbackAttr) link.removeAttribute('data-nav-source');
        statusEl.textContent = statusEl.dataset.done.replace('{t}', link.dataset.title);
        busy = false;
      }
    );
  };

  /* Echte Navigation API nutzen, sobald intercept verfügbar ist (aktiviert natives :navigation-source!) */
  if ('navigation' in window) {
    navigation.addEventListener('navigate', (event) => {
      if (!event.canIntercept) return;
      const hash = new URL(event.destination.url).hash;
      const link = links.find((a) => a.getAttribute('href') === hash);
      if (!link) return;
      event.intercept({
        handler: () => openDetail(link, !nativeSource)
      });
    });
  }

  /* Fallback für Umgebungen ohne Navigation-API-Intercept (z. B. Sandbox-Iframe) */
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      if ('navigation' in window && location.origin !== 'null') return;
      e.preventDefault();
      openDetail(link, true);
    });
  });

  backBtn.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    if (activeLink) activeLink.setAttribute('data-vt-return', '');
    if (location.origin !== 'null' && location.hash) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    swapWithTransition(
      () => {
        detailView.hidden = true;
        listView.hidden = false;
      },
      listTitle,
      () => {
        if (activeLink) activeLink.removeAttribute('data-vt-return');
        statusEl.textContent = statusEl.dataset.idle;
        busy = false;
      }
    );
  });
</script>`
  }
];
