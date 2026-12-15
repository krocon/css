// Sektion I: Neumorphism — Soft-UI Oberflächen, Controls, Animationen & Mini-Lib

export const NEUMORPHISM_HACKS = [
  {
    id: 'neu-surfaces-flat-convex-concave',
    title: '4 Grundformen: Flat, Convex, Concave & Inset',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);',
    summary: 'Neumorphism entsteht, wenn Element und Hintergrund exakt dieselbe Grundfarbe teilen und zwei gegenläufige box-shadow-Ebenen (dunkel unten rechts, hell oben links) die Kante modellieren. Ein dezenter 145deg-Verlauf wölbt die Fläche nach außen (Convex) oder muldet sie nach innen (Concave), während inset das gesamte Relief versenkt.',
    tip: 'Tipp: Schalte oben rechts in der App zwischen Dark und Light Mode um — dank light-dark() funktionieren alle vier Soft-UI-Formen auf hellem (#e6ecf5) wie auf dunklem (#232734) Grund!',
    tags: ['neumorphism', 'soft-ui', 'box-shadow', 'convex', 'concave', 'inset', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-hi: light-dark(#f3f7fd, #2c3142);
  --neu-lo: light-dark(#d1dbe8, #1a1e28);
}

.neu-canvas {
  min-block-size: 250px;
  padding: 1.4rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.15rem;
  place-items: center;
}

.tile {
  inline-size: 100%;
  min-block-size: 92px;
  border-radius: 18px;
  padding: 0.85rem;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.2rem;
  font-size: 0.86rem;
  font-weight: 700;
}

.tile small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.68rem;
  font-weight: 500;
  color: var(--muted);
}

/* 1. Flat: gleiche Farbe, zwei äußere Gegenschatten */
.flat {
  background: var(--neu-bg);
  box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);
}

/* 2. Convex: Verlauf von Hell oben links nach Dunkel unten rechts */
.convex {
  background: linear-gradient(145deg, var(--neu-hi), var(--neu-lo));
  box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);
}

/* 3. Concave: umgekehrter Verlauf formt eine weiche Mulde */
.concave {
  background: linear-gradient(145deg, var(--neu-lo), var(--neu-hi));
  box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);
}

/* 4. Inset: beide Schatten nach innen geklappt */
.inset {
  background: var(--neu-bg);
  box-shadow: inset 8px 8px 16px var(--neu-dark), inset -8px -8px 16px var(--neu-light);
}`,
    html: `<div class="neu-canvas">
  <div class="tile flat"><span>Flat</span><small>outset</small></div>
  <div class="tile convex"><span>Convex</span><small>145deg hi→lo</small></div>
  <div class="tile concave"><span>Concave</span><small>145deg lo→hi</small></div>
  <div class="tile inset"><span>Inset</span><small>inset shadow</small></div>
</div>`
  },
  {
    id: 'neu-depth-blur-generator',
    title: 'Soft-UI Generator: Tiefe, Blur & Radius live steuern',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'box-shadow: var(--d) var(--d) var(--b) var(--neu-dark), calc(var(--d) * -1) calc(var(--d) * -1) var(--b) var(--neu-light);',
    summary: 'Zwei Custom Properties (--d für Distanz, --b für Blur) steuern beide Gegenschatten symmetrisch über calc(var(--d) * -1) aus einer einzigen Quelle. So lässt sich jede Karte stufenlos von flachem Design bis zu tiefem Soft-UI-Relief feinjustieren.',
    tip: 'Tipp: Halte den Blur-Wert ungefähr doppelt so groß wie die Distanz (--b ≈ 2 × --d) — das ergibt den weichsten, natürlichsten Neumorphism-Schatten!',
    tags: ['neumorphism', 'generator', 'css variables', 'calc()', 'box-shadow', 'slider'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --d: 10px;
  --b: 20px;
  --r: 22px;
}

.neu-canvas {
  min-block-size: 270px;
  padding: 1.25rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  align-items: center;
  gap: 1.25rem;
}

.preview-box {
  aspect-ratio: 1;
  max-inline-size: 146px;
  inline-size: 100%;
  justify-self: center;
  border-radius: var(--r);
  background: var(--neu-bg);
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 0.88rem;
  /* Symmetrische Schatten aus --d und --b */
  box-shadow:
    var(--d) var(--d) var(--b) var(--neu-dark),
    calc(var(--d) * -1) calc(var(--d) * -1) var(--b) var(--neu-light);
}

.neu-canvas:has(.is-inset:checked) .preview-box {
  box-shadow:
    inset var(--d) var(--d) var(--b) var(--neu-dark),
    inset calc(var(--d) * -1) calc(var(--d) * -1) var(--b) var(--neu-light);
}

.panel {
  display: grid;
  gap: 0.65rem;
  font-size: 0.78rem;
}

.row {
  display: grid;
  gap: 0.25rem;
}

.row-head {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
}

.row-head output {
  font-family: 'DM Mono', ui-monospace, monospace;
  color: var(--muted);
}

.row input[type="range"] {
  inline-size: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 600;
  cursor: pointer;
}`,
    html: `<div class="neu-canvas" id="neu-gen">
  <div class="preview-box">Soft UI</div>

  <div class="panel">
    <label class="row">
      <span class="row-head"><span>Tiefe (--d)</span><output id="out-d">10px</output></span>
      <input id="rng-d" type="range" min="0" max="20" value="10">
    </label>
    <label class="row">
      <span class="row-head"><span>Blur (--b)</span><output id="out-b">20px</output></span>
      <input id="rng-b" type="range" min="0" max="40" value="20">
    </label>
    <label class="row">
      <span class="row-head"><span>Radius (--r)</span><output id="out-r">22px</output></span>
      <input id="rng-r" type="range" min="4" max="50" value="22">
    </label>
    <label class="toggle">
      <input type="checkbox" class="is-inset">
      <span>Nach innen (inset)</span>
    </label>
  </div>
</div>

<script>
  const root = document.getElementById('neu-gen');
  [['d', 'rng-d', 'out-d'], ['b', 'rng-b', 'out-b'], ['r', 'rng-r', 'out-r']].forEach(([v, rId, oId]) => {
    const r = document.getElementById(rId);
    const o = document.getElementById(oId);
    r.addEventListener('input', () => {
      root.style.setProperty('--' + v, r.value + 'px');
      o.textContent = r.value + 'px';
    });
  });
</script>`
  },
  {
    id: 'neu-tactile-buttons-icons',
    title: 'Taktile Soft-UI Buttons, Icon-Kreise & Squishy Press',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.neu-btn:active, .neu-btn:has(:checked) { scale: 0.97; box-shadow: inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light); }',
    summary: 'Beim Gedrückthalten (:active) oder Einrasten (:has(:checked)) kippen die äußeren Soft-UI-Schatten augenblicklich in inset-Schatten und der Button sinkt per scale: 0.97 leicht ins Material ein. So entsteht eine greifbare Haptik für runde Icon-Tasten und weiche Pill-Buttons — ohne eine Zeile JavaScript.',
    tip: 'Tipp: Halte den großen Pill-Button gedrückt oder raste die runden Icon-Buttons ein und aus! Dank scale + inset fühlt sich jeder Klick wie ein echter Silikon-Taster an.',
    tags: ['neumorphism', 'button', 'icons', ':active', ':has', 'inset', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-accent: light-dark(#4f46e5, #a78bfa);
}

.neu-canvas {
  min-block-size: 255px;
  padding: 1.5rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1.35rem;
}

.icon-row {
  display: flex;
  gap: 1rem;
}

.neu-icon,
.neu-pill-btn {
  position: relative;
  border: 0;
  background: var(--neu-bg);
  color: var(--text);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  box-shadow:
    7px 7px 14px var(--neu-dark),
    -7px -7px 14px var(--neu-light);
  transition: box-shadow 0.18s ease, color 0.18s ease, scale 0.16s ease;
}

.neu-icon {
  inline-size: 54px;
  block-size: 54px;
  border-radius: 50%;
}

.neu-icon input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.neu-icon svg {
  inline-size: 22px;
  block-size: 22px;
}

/* Weicher Squishy-Button mit hoher Rundung */
.neu-pill-btn {
  min-block-size: 48px;
  padding: 0.75rem 2rem;
  border-radius: 999px;
  font: 700 0.9rem / 1 inherit;
}

/* Gedrückt oder eingerastet: Schatten kippen per inset nach innen */
.neu-icon:active,
.neu-icon:has(:checked),
.neu-pill-btn:active {
  color: var(--neu-accent);
  scale: 0.96;
  box-shadow:
    inset 5px 5px 10px var(--neu-dark),
    inset -5px -5px 10px var(--neu-light);
}

.neu-icon:has(:focus-visible),
.neu-pill-btn:focus-visible {
  outline: 2px solid var(--neu-accent);
  outline-offset: 4px;
}`,
    html: `<div class="neu-canvas">
  <div class="icon-row">
    <label class="neu-icon" aria-label="Gefällt mir">
      <input type="checkbox" checked>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/></svg>
    </label>
    <label class="neu-icon" aria-label="Lesezeichen">
      <input type="checkbox">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>
    </label>
    <label class="neu-icon" aria-label="Stumm">
      <input type="checkbox">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>
    </label>
    <label class="neu-icon" aria-label="Teilen">
      <input type="checkbox">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>
    </label>
  </div>

  <button type="button" class="neu-pill-btn">Drücken &amp; halten</button>
</div>`
  },
  {
    id: 'neu-recessed-toggle-checkbox',
    title: 'Switch & eingedrückte Checkbox',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.track { box-shadow: inset 4px 4px 8px var(--neu-dark), inset -4px -4px 8px var(--neu-light); } .track:has(:checked)::after { translate: 24px 0; }',
    summary: 'Eine eingelassene inset-Schiene kombiniert mit einem erhabenen runden Schieber (::after) verleiht nativen Checkboxen und Switches echte Tiefenwirkung. Per :has(:checked) gleitet der Knopf sanft auf die rechte Seite und aktiviert einen farbigen Status-Glanz — 0 Zeilen JavaScript.',
    tip: 'Tipp: Beide Elemente nutzen echte <input type="checkbox">-Felder und bleiben per Tab und Leertaste vollständig tastaturbedienbar!',
    tags: ['neumorphism', 'switch', 'checkbox', ':has', 'inset', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-on: light-dark(#10b981, #34d399);
}

.neu-canvas {
  min-block-size: 255px;
  padding: 1.4rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  place-items: center;
}

.card {
  inline-size: min(295px, 100%);
  padding: 1rem 1.2rem;
  border-radius: 20px;
  background: var(--neu-bg);
  box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);
  display: grid;
  gap: 0.9rem;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
}

/* Eingelassene Switch-Rinne */
.neu-switch {
  position: relative;
  inline-size: 56px;
  block-size: 30px;
  border-radius: 999px;
  background: var(--neu-bg);
  box-shadow:
    inset 4px 4px 8px var(--neu-dark),
    inset -4px -4px 8px var(--neu-light);
}

.neu-switch input,
.neu-check input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.neu-switch::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 4px;
  inline-size: 22px;
  block-size: 22px;
  border-radius: 50%;
  background: var(--neu-bg);
  box-shadow: 3px 3px 6px var(--neu-dark), -3px -3px 6px var(--neu-light);
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 0.24s cubic-bezier(0.3, 1.3, 0.5, 1), background-color 0.2s ease;
  }
}

.neu-switch:has(:checked)::after {
  translate: 26px 0;
  background: var(--neu-on);
}

/* Eingedrückte Soft-UI-Checkbox */
.neu-check {
  position: relative;
  inline-size: 28px;
  block-size: 28px;
  border-radius: 9px;
  background: var(--neu-bg);
  display: grid;
  place-items: center;
  color: transparent;
  box-shadow: 4px 4px 8px var(--neu-dark), -4px -4px 8px var(--neu-light);
  transition: box-shadow 0.18s ease, color 0.18s ease;
}

.neu-check:has(:checked) {
  color: var(--neu-on);
  box-shadow:
    inset 4px 4px 7px var(--neu-dark),
    inset -4px -4px 7px var(--neu-light);
}

.neu-check svg { inline-size: 15px; block-size: 15px; }

:is(.neu-switch, .neu-check):has(:focus-visible) {
  outline: 2px solid var(--neu-on);
  outline-offset: 3px;
}`,
    html: `<div class="neu-canvas">
  <div class="card">
    <label class="row">
      <span>Flugmodus</span>
      <span class="neu-switch"><input type="checkbox" role="switch" checked></span>
    </label>
    <label class="row">
      <span>Auto-Sync</span>
      <span class="neu-switch"><input type="checkbox" role="switch"></span>
    </label>
    <label class="row">
      <span>Soft-UI Checkbox</span>
      <span class="neu-check">
        <input type="checkbox" checked>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7.5"/></svg>
      </span>
    </label>
  </div>
</div>`
  },
  {
    id: 'neu-pagination-bar',
    title: 'Pagination-Leiste',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.page:has(:checked) { color: var(--neu-accent); box-shadow: inset 4px 4px 8px var(--neu-dark), inset -4px -4px 8px var(--neu-light); }',
    summary: 'Eine erhabene Soft-UI-Fassung bündelt die Seiten-Nummern in einer schwebenden Leiste; per Radio-State (:has(:checked)) sinkt genau die aktive Seite als inset-Mulde ins Material ein. So entsteht eine interaktive Blätter-Navigation ohne eine Zeile JavaScript.',
    tip: 'Tipp: Klicke eine beliebige Seitenzahl an — die aktive Taste sinkt direkt ein, während alle übrigen erhaben bleiben!',
    tags: ['neumorphism', 'pagination', 'navigation', ':has', 'radio', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-accent: light-dark(#4f46e5, #a78bfa);
}

.neu-canvas {
  min-block-size: 240px;
  padding: 1.5rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  place-items: center;
}

.pager {
  padding: 0.65rem 0.8rem;
  border-radius: 18px;
  background: var(--neu-bg);
  box-shadow: 9px 9px 18px var(--neu-dark), -9px -9px 18px var(--neu-light);
  display: flex;
  align-items: center;
  gap: 0.55rem;
}

.page {
  position: relative;
  inline-size: 40px;
  block-size: 40px;
  border-radius: 12px;
  background: var(--neu-bg);
  color: var(--text);
  font-size: 0.86rem;
  font-weight: 700;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 4px 4px 8px var(--neu-dark), -4px -4px 8px var(--neu-light);
  transition: box-shadow 0.18s ease, color 0.18s ease;
}

.page input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.page:has(:checked),
.page:active {
  color: var(--neu-accent);
  box-shadow:
    inset 4px 4px 8px var(--neu-dark),
    inset -4px -4px 8px var(--neu-light);
}

.page:has(:focus-visible) {
  outline: 2px solid var(--neu-accent);
  outline-offset: 2px;
}`,
    html: `<div class="neu-canvas">
  <nav class="pager" role="radiogroup" aria-label="Seiten-Navigation">
    <label class="page"><input type="radio" name="pg"><span>1</span></label>
    <label class="page"><input type="radio" name="pg" checked><span>2</span></label>
    <label class="page"><input type="radio" name="pg"><span>3</span></label>
    <label class="page"><input type="radio" name="pg"><span>4</span></label>
    <label class="page"><input type="radio" name="pg"><span>5</span></label>
  </nav>
</div>`
  },
  {
    id: 'neu-login-form-glow',
    title: 'Login-Formular (Inset-Inputs + Glow)',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '.field { box-shadow: inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light); }',
    summary: 'Ein erhabenes Soft-UI-Panel fasst tief eingelassene inset-Eingabefelder und einen tastbaren Submit-Button ein — beim Fokus zieht das Eingabefeld optisch nach innen. Optional lässt sich per @property --angle ein sanft rotierender Neon-Rahmen zuschalten.',
    tip: 'Tipp: Klicke in ein Eingabefeld und schalte unten den animierten Gradient-Rahmen ein/aus! Durch @property --angle dreht sich der Verlauf flüssig um die Soft-UI-Karte.',
    tags: ['neumorphism', 'login', 'form', 'input', 'inset', '@property', 'ohne js'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-accent: light-dark(#4f46e5, #a78bfa);
}

.neu-canvas {
  min-block-size: 270px;
  padding: 1.2rem;
  border-radius: 18px;
  background: var(--neu-bg);
  isolation: isolate;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 0.75rem;
}

.login-card {
  position: relative;
  inline-size: min(295px, 100%);
  padding: 1.25rem 1.35rem;
  border-radius: 20px;
  background: var(--neu-bg);
  box-shadow: 10px 10px 20px var(--neu-dark), -10px -10px 20px var(--neu-light);
  display: grid;
  gap: 0.75rem;
}

/* Optionaler animierter Gradient-Rahmen hinter der Soft-UI-Karte */
.neu-canvas:has(.glow-opt:checked) .login-card::before {
  content: "";
  position: absolute;
  inset: -2px;
  z-index: -1;
  border-radius: 22px;
  background: conic-gradient(from var(--angle), #6366f1, #ec4899, #06b6d4, #6366f1);
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 4s linear infinite;
  }
}

@keyframes spin { to { --angle: 360deg; } }

.login-card h3 {
  font-size: 1rem;
  text-align: center;
}

.field {
  inline-size: 100%;
  padding: 0.65rem 0.9rem;
  border: 0;
  border-radius: 12px;
  background: var(--neu-bg);
  color: var(--text);
  font: inherit;
  font-size: 0.84rem;
  box-shadow:
    inset 4px 4px 8px var(--neu-dark),
    inset -4px -4px 8px var(--neu-light);
}

.field:focus {
  outline: none;
  box-shadow:
    inset 6px 6px 12px var(--neu-dark),
    inset -6px -6px 12px var(--neu-light),
    0 0 0 2px color-mix(in oklab, var(--neu-accent) 45%, transparent);
}

.submit {
  padding: 0.65rem;
  border: 0;
  border-radius: 12px;
  background: var(--neu-bg);
  color: var(--neu-accent);
  font: 700 0.86rem / 1 inherit;
  cursor: pointer;
  box-shadow: 5px 5px 10px var(--neu-dark), -5px -5px 10px var(--neu-light);
  transition: box-shadow 0.16s ease, scale 0.16s ease;
}

.submit:active {
  scale: 0.98;
  box-shadow: inset 4px 4px 8px var(--neu-dark), inset -4px -4px 8px var(--neu-light);
}

.opt {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--muted);
  cursor: pointer;
}`,
    html: `<div class="neu-canvas">
  <form class="login-card" onsubmit="event.preventDefault()">
    <h3>Anmelden</h3>
    <input class="field" type="email" placeholder="E-Mail-Adresse" aria-label="E-Mail-Adresse">
    <input class="field" type="password" placeholder="Passwort" aria-label="Passwort">
    <button type="submit" class="submit">Login</button>
  </form>

  <label class="opt">
    <input type="checkbox" class="glow-opt" checked>
    <span>Gradient-Border aktiv</span>
  </label>
</div>`
  },
  {
    id: 'neu-profile-card-pro',
    title: 'Soft-UI Profilkarte mit Licht-Sweep',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.avatar-ring { box-shadow: 6px 6px 12px var(--neu-dark), -6px -6px 12px var(--neu-light), inset 3px 3px 6px var(--neu-dark); }',
    summary: 'Eine erhabene Avatar-Fassung (Doppel-Schatten aus äußerem und innerem Ring), eingelassene Kennzahlen-Chips und ein diagonaler Glanz-Sweep (::after) beim Hover verbinden klassisches Neumorphism mit moderner Premium-Oberflächenoptik.',
    tip: 'Tipp: Fahre mit der Maus über die Profilkarte, um den diagonalen Licht-Sweep über das Soft-UI-Relief laufen zu sehen!',
    tags: ['neumorphism', 'profile card', 'sheen', '::after', 'box-shadow', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-accent: light-dark(#4f46e5, #a78bfa);
}

.neu-canvas {
  min-block-size: 270px;
  padding: 1.35rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  place-items: center;
}

.profile {
  position: relative;
  overflow: hidden;
  inline-size: min(295px, 100%);
  padding: 1.25rem;
  border-radius: 22px;
  background: var(--neu-bg);
  box-shadow: 10px 10px 20px var(--neu-dark), -10px -10px 20px var(--neu-light);
  display: grid;
  justify-items: center;
  gap: 0.7rem;
  text-align: center;
}

/* Subtiler diagonaler Licht-Sweep beim Hover */
.profile::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(115deg, #0000 36%, rgb(255 255 255 / 0.24) 50%, #0000 64%);
  translate: -100% 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 0.8s ease;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .profile:hover::after { translate: 100% 0; }
}

.avatar-ring {
  inline-size: 64px;
  block-size: 64px;
  border-radius: 50%;
  padding: 6px;
  background: var(--neu-bg);
  box-shadow:
    6px 6px 12px var(--neu-dark),
    -6px -6px 12px var(--neu-light);
}

.avatar-inner {
  inline-size: 100%;
  block-size: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #ec4899);
  color: #ffffff;
  font-weight: 800;
  font-size: 1.05rem;
  display: grid;
  place-items: center;
}

.profile strong { font-size: 1rem; }
.profile small  { font-size: 0.76rem; color: var(--muted); }

.stats {
  inline-size: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.stat {
  padding: 0.45rem 0.3rem;
  border-radius: 12px;
  background: var(--neu-bg);
  box-shadow: inset 3px 3px 6px var(--neu-dark), inset -3px -3px 6px var(--neu-light);
  display: grid;
  gap: 0.1rem;
}

.stat b    { font-size: 0.84rem; color: var(--neu-accent); }
.stat span { font-size: 0.66rem; color: var(--muted); }`,
    html: `<div class="neu-canvas">
  <article class="profile">
    <div class="avatar-ring">
      <div class="avatar-inner">AK</div>
    </div>
    <div>
      <strong>Ada K.</strong><br>
      <small>UI Systems Designer</small>
    </div>
    <div class="stats">
      <div class="stat"><b>128</b><span>UI Kits</span></div>
      <div class="stat"><b>4.9k</b><span>Likes</span></div>
      <div class="stat"><b>42</b><span>Demos</span></div>
    </div>
  </article>
</div>`
  },
  {
    id: 'neu-analog-clock',
    title: 'Analoguhr (Doppel-Lünette)',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.dial { border-radius: 50%; box-shadow: 10px 10px 20px var(--neu-dark), -10px -10px 20px var(--neu-light), inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light); }',
    summary: 'Ein einzelner Kreis mit kombinierten äußeren UND inneren Schatten formt eine plastische Doppel-Lünette mit vertieftem Zifferblatt. Drei Custom Properties (--h, --m, --s) drehen Stunden-, Minuten- und Sekundenzeiger direkt per CSS-rotate in Echtzeit.',
    tip: 'Tipp: Achte auf den doppelten Schatten auf .dial — außen hebt er das Uhrengehäuse an, innen drückt er das Zifferblatt sanft nach hinten!',
    tags: ['neumorphism', 'clock', 'analog', 'box-shadow', 'rotate', 'css variables'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-accent: light-dark(#e11d48, #fb7185);
}

.neu-canvas {
  min-block-size: 265px;
  padding: 1.25rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  place-items: center;
  gap: 0.7rem;
}

/* Äußerer + innerer Schatten auf demselben Kreis = Doppel-Lünette */
.dial {
  position: relative;
  inline-size: 176px;
  block-size: 176px;
  border-radius: 50%;
  background: var(--neu-bg);
  box-shadow:
    10px 10px 20px var(--neu-dark),
    -10px -10px 20px var(--neu-light),
    inset 6px 6px 12px var(--neu-dark),
    inset -6px -6px 12px var(--neu-light);
}

.tick {
  position: absolute;
  inset-inline-start: 50%;
  inset-block-start: 12px;
  inline-size: 3px;
  block-size: 10px;
  border-radius: 99px;
  background: var(--muted);
  transform-origin: 50% 76px;
  translate: -50% 0;
  opacity: 0.65;
}

.t3 { rotate: 90deg; }
.t6 { rotate: 180deg; }
.t9 { rotate: 270deg; }

.hand {
  position: absolute;
  inset-inline-start: 50%;
  inset-block-end: 50%;
  border-radius: 99px;
  transform-origin: 50% 100%;
  translate: -50% 0;
}

.hour   { inline-size: 5px; block-size: 42px; background: var(--text); rotate: var(--h, 305deg); }
.minute { inline-size: 3.5px; block-size: 58px; background: var(--text); rotate: var(--m, 60deg); }
.second { inline-size: 2px; block-size: 66px; background: var(--neu-accent); rotate: var(--s, 180deg); }

.pivot {
  position: absolute;
  inset: 50% auto auto 50%;
  inline-size: 12px;
  block-size: 12px;
  border-radius: 50%;
  translate: -50% -50%;
  background: var(--neu-accent);
  box-shadow: 0 0 0 3px var(--neu-bg);
}

.digital {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--muted);
}`,
    html: `<div class="neu-canvas">
  <div class="dial" id="neu-dial" role="img" aria-label="Neumorphism Analoguhr">
    <span class="tick"></span>
    <span class="tick t3"></span>
    <span class="tick t6"></span>
    <span class="tick t9"></span>
    <span class="hand hour"></span>
    <span class="hand minute"></span>
    <span class="hand second"></span>
    <span class="pivot"></span>
  </div>
  <time class="digital" id="neu-time">10:10:30</time>
</div>

<script>
  const dial = document.getElementById('neu-dial');
  const out = document.getElementById('neu-time');
  const tick = () => {
    const d = new Date();
    const s = d.getSeconds();
    const m = d.getMinutes() + s / 60;
    const h = (d.getHours() % 12) + m / 60;
    dial.style.setProperty('--h', (h * 30).toFixed(1) + 'deg');
    dial.style.setProperty('--m', (m * 6).toFixed(1) + 'deg');
    dial.style.setProperty('--s', (s * 6) + 'deg');
    out.textContent = d.toTimeString().slice(0, 8);
  };
  tick();
  setInterval(tick, 1000);
</script>`
  },
  {
    id: 'neu-equalizer-loader',
    title: 'Equalizer-Loader (5 Balken)',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.bar { overflow: hidden; box-shadow: inset 5px 5px 10px var(--neu-dark), inset -5px -5px 10px var(--neu-light); }',
    summary: 'Fünf tief eingelassene inset-Rinnen mit overflow: hidden halten farbige Balken im Inneren, während eine helle Kugel am oberen Ende synchron per gestaffeltem animation-delay auf- und abgleitet. So entsteht ein plastischer Soft-UI-Equalizer ganz ohne Canvas oder JavaScript.',
    tip: 'Tipp: Ändere die --i-Verzögerungen im HTML oder pausiere die Bewegung unten — dank overflow: hidden bleiben die farbigen Säulen exakt in den abgerundeten Rinnen!',
    tags: ['neumorphism', 'loader', 'equalizer', 'animation', 'inset', 'ohne js'],
    css: `:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
}

.neu-canvas {
  min-block-size: 265px;
  padding: 1.35rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 1rem;
}

.eq {
  display: flex;
  gap: 0.95rem;
}

/* Eingelassene vertikale Soft-UI-Rinne */
.slot {
  position: relative;
  inline-size: 28px;
  block-size: 148px;
  border-radius: 999px;
  background: var(--neu-bg);
  overflow: hidden;
  box-shadow:
    inset 5px 5px 10px var(--neu-dark),
    inset -5px -5px 10px var(--neu-light);
}

.fill {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: var(--c);
  translate: 0 112px;
  @media (prefers-reduced-motion: no-preference) {
    animation: eq-wave 1.8s ease-in-out calc(var(--i) * -0.32s) infinite alternate;
  }
}

/* Weiße Soft-UI-Kugel auf der Spitze jedes Balkens */
.fill::before {
  content: "";
  position: absolute;
  inset: 2px 2px auto;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 3px 8px rgb(0 0 0 / 0.25);
}

@keyframes eq-wave {
  from { translate: 0 116px; }
  to   { translate: 0 18px; }
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--muted);
  cursor: pointer;
}

.neu-canvas:has(.pause-eq:checked) .fill {
  animation-play-state: paused;
}`,
    html: `<div class="neu-canvas">
  <div class="eq" role="img" aria-label="Animierter Neumorphism-Equalizer">
    <div class="slot"><div class="fill" style="--i:0; --c: linear-gradient(#38bdf8, #2563eb)"></div></div>
    <div class="slot"><div class="fill" style="--i:1; --c: linear-gradient(#a78bfa, #7c3aed)"></div></div>
    <div class="slot"><div class="fill" style="--i:2; --c: linear-gradient(#f472b6, #db2777)"></div></div>
    <div class="slot"><div class="fill" style="--i:3; --c: linear-gradient(#fb923c, #ea580c)"></div></div>
    <div class="slot"><div class="fill" style="--i:4; --c: linear-gradient(#34d399, #059669)"></div></div>
  </div>

  <label class="ctrl">
    <input type="checkbox" class="pause-eq">
    <span>Animation pausieren</span>
  </label>
</div>`
  },
  {
    id: 'neu-micro-lib-showcase',
    title: 'Mini-Lib: Alle Klassen (.neu-*)',
    category: 'neumorphism',
    source: 'neumorphism',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.neu-flat / .neu-inset / .neu-convex / .neu-concave / .neu-btn / .neu-input — eigenständig in css/neumorphism.css',
    summary: 'Alle Bausteine der Sektion stecken gebündelt als kombinierbare Utility-Klassen (.neu-flat, .neu-inset, .neu-convex, .neu-btn, .neu-input, .neu-pill) in einer winzigen Zero-Dependency-Datei (css/neumorphism.css). Vier zentrale Custom Properties passen das komplette Soft-UI-System per light-dark() sofort an Hell und Dunkel an.',
    tip: 'Tipp: Kopiere direkt css/neumorphism.css aus dem Repo in dein Projekt! Jede Komponente im Playground unten entsteht nur durch das Kombinieren dieser Utility-Klassen.',
    tags: ['neumorphism', 'library', 'utility classes', 'light-dark()', 'design system', 'ohne js'],
    css: `/* Mini-Lib Tokens (vollständige Datei: css/neumorphism.css) */
:root {
  --neu-bg: light-dark(#e6ecf5, #232734);
  --neu-dark: light-dark(rgb(163 177 198 / 0.65), rgb(10 12 18 / 0.78));
  --neu-light: light-dark(rgb(255 255 255 / 0.92), rgb(62 70 92 / 0.48));
  --neu-hi: light-dark(#f2f6fc, #2c3142);
  --neu-lo: light-dark(#d3dce9, #1b1e29);
  --neu-accent: light-dark(#4f46e5, #a78bfa);
  --neu-dist: 8px;
  --neu-blur: 16px;
}

.neu-canvas {
  min-block-size: 265px;
  padding: 1.25rem;
  border-radius: 18px;
  background: var(--neu-bg);
  display: grid;
  gap: 0.9rem;
}

.neu-flat {
  background: var(--neu-bg);
  border-radius: 16px;
  box-shadow:
    var(--neu-dist) var(--neu-dist) var(--neu-blur) var(--neu-dark),
    calc(var(--neu-dist) * -1) calc(var(--neu-dist) * -1) var(--neu-blur) var(--neu-light);
}

.neu-inset {
  background: var(--neu-bg);
  border-radius: 14px;
  box-shadow:
    inset 5px 5px 10px var(--neu-dark),
    inset -5px -5px 10px var(--neu-light);
}

.neu-convex {
  background: linear-gradient(145deg, var(--neu-hi), var(--neu-lo));
  border-radius: 14px;
  box-shadow: 6px 6px 12px var(--neu-dark), -6px -6px 12px var(--neu-light);
}

.neu-btn {
  padding: 0.55rem 1rem;
  border: 0;
  border-radius: 12px;
  background: var(--neu-bg);
  color: var(--text);
  font: 600 0.8rem / 1 inherit;
  cursor: pointer;
  box-shadow: 5px 5px 10px var(--neu-dark), -5px -5px 10px var(--neu-light);
  transition: box-shadow 0.16s ease, color 0.16s ease;
}

.neu-btn:active,
.neu-btn:has(:checked) {
  color: var(--neu-accent);
  box-shadow: inset 4px 4px 8px var(--neu-dark), inset -4px -4px 8px var(--neu-light);
}

.neu-btn input { position: absolute; opacity: 0; inline-size: 1px; block-size: 1px; }

.neu-input {
  inline-size: 100%;
  padding: 0.58rem 0.85rem;
  border: 0;
  border-radius: 12px;
  background: var(--neu-bg);
  color: var(--text);
  font: inherit;
  font-size: 0.82rem;
  box-shadow: inset 4px 4px 8px var(--neu-dark), inset -4px -4px 8px var(--neu-light);
}

.neu-pill {
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  color: var(--neu-accent);
  box-shadow: inset 3px 3px 6px var(--neu-dark), inset -3px -3px 6px var(--neu-light);
}

.kit {
  padding: 1rem;
  display: grid;
  gap: 0.75rem;
}

.kit-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.55rem;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.65rem;
}

.sw {
  padding: 0.6rem;
  text-align: center;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
}`,
    html: `<div class="neu-canvas">
  <div class="neu-flat kit">
    <div class="kit-row">
      <strong>css/neumorphism.css</strong>
      <span class="neu-pill">.neu-pill</span>
    </div>

    <input class="neu-input" type="search" placeholder=".neu-input — Suche testen…">

    <div class="swatches">
      <div class="neu-convex sw">.neu-convex</div>
      <div class="neu-inset sw">.neu-inset</div>
    </div>

    <div class="kit-row">
      <button type="button" class="neu-btn">.neu-btn</button>
      <label class="neu-btn"><input type="checkbox" checked><span>.neu-btn (aktiv)</span></label>
    </div>
  </div>
</div>`
  }
];
