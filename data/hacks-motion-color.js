export const MOTION_HACKS = [
  {
    id: 'starting-style',
    title: '@starting-style Entry-Animation',
    category: 'motion',
    source: 'modern-css-60s',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '@starting-style { opacity: 0; translate: 0 12px; }',
    summary: 'Ermöglicht sanfte Einblend-Transitionen direkt ab display: none — z. B. für Popovers, Dialoge oder dynamisch eingefügte Elemente.',
    tip: 'Tipp: Kombiniere mit transition-behavior: allow-discrete, damit auch das Ausblenden (Exit) sauber animiert wird.',
    tags: ['@starting-style', 'animation', 'transition', 'display none', 'popover', 'entry'],
    css: `.demo {
  display: grid;
  gap: 1rem;
  place-items: start;
}

.trigger {
  padding: 0.6rem 1rem;
  border-radius: 10px;
  border: none;
  background: var(--accent);
  color: white;
  font-weight: 700;
  cursor: pointer;
}

[popover] {
  margin: auto;
  padding: 1.25rem 1.5rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  opacity: 0;
  transform: translateY(16px) scale(0.95);
  transition: opacity 0.35s ease, transform 0.35s ease,
              overlay 0.35s allow-discrete, display 0.35s allow-discrete;
}

[popover]:popover-open {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@starting-style {
  [popover]:popover-open {
    opacity: 0;
    transform: translateY(16px) scale(0.95);
  }
}`,
    html: `<div class="demo">
  <button class="trigger" popovertarget="entry-box">Popover animiert öffnen</button>
  <div id="entry-box" popover>
    <strong>Smooth mit @starting-style!</strong>
    <p>Kein JavaScript, kein Hack — direkt von display: none animiert.</p>
  </div>
</div>`
  },
  {
    id: 'scroll-progress-timeline',
    title: 'Scroll-Progress ohne JavaScript',
    category: 'motion',
    source: 'modern-css-60s',
    support: 'experimental',
    supportLabel: 'Chrome / Edge / Safari 26+',
    oneliner: 'animation-timeline: scroll(nearest);',
    summary: 'Verknüpft eine CSS-Animation direkt mit der Scroll-Position eines Containers — 60fps auf dem Compositor-Thread, 0 Zeilen JS.',
    tip: 'Tipp: Scrolle in der Box links nach unten und beobachte den Fortschrittsbalken oben!',
    tags: ['scroll', 'animation-timeline', 'scroll-driven', 'progress bar', 'ohne js'],
    css: `.scroller {
  block-size: 240px;
  overflow-y: auto;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  position: relative;
}

.progress-bar {
  position: sticky;
  inset-block-start: 0;
  block-size: 6px;
  background: linear-gradient(90deg, #4f46e5, #06b6d4, #ec4899);
  transform-origin: 0 50%;
  scale: 0 1;
  animation: grow-progress linear forwards;
  animation-timeline: scroll(nearest);
}

@keyframes grow-progress {
  to { scale: 1 1; }
}

.article {
  padding: 1rem 1.25rem;
  display: grid;
  gap: 1rem;
}`,
    html: `<div class="scroller">
  <div class="progress-bar"></div>
  <div class="article">
    <strong>👇 Scrolle hier nach unten!</strong>
    <p>Absatz 1 — Die Scroll-Timeline treibt die CSS-Animation nativ ohne Scroll-Listener an.</p>
    <p>Absatz 2 — Kein requestAnimationFrame, kein Scroll-Jank, flüssig auf dem Compositor.</p>
    <p>Absatz 3 — Funktioniert auch mit view() für Reveal-Effekte beim Einblenden.</p>
    <p>Absatz 4 — Fast am Ende angelangt…</p>
    <p>Absatz 5 — 100% erreicht! 🎉</p>
  </div>
</div>`
  },
  {
    id: 'at-property-gradient',
    title: '@property Animierter Gradient-Border',
    category: 'motion',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '@property --angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }',
    summary: 'Registriert typisierte Custom Properties, sodass der Browser Winkel, Farben oder Zahlen in Gradients flüssig interpolieren kann.',
    tip: 'Tipp: Ohne @property kann CSS Custom Properties in conic-gradient() nicht animieren — es würde einfach springen.',
    tags: ['@property', 'houdini', 'gradient', 'border', 'conic-gradient', 'animation'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.wrapper {
  display: grid;
  place-items: center;
  min-block-size: 220px;
}

.glow-card {
  padding: 1.5rem 2rem;
  border-radius: 16px;
  border: 3px solid transparent;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    conic-gradient(from var(--angle), #4f46e5, #06b6d4, #ec4899, #f59e0b, #4f46e5) border-box;
  animation: spin-border 3.5s linear infinite;
  text-align: center;
}

@keyframes spin-border {
  to { --angle: 360deg; }
}`,
    html: `<div class="wrapper">
  <div class="glow-card">
    <h3>@property Magic</h3>
    <p>Rotierender Conic-Gradient-Rahmen in reinem CSS.</p>
  </div>
</div>`
  },
  {
    id: 'sibling-index-stagger',
    title: 'sibling-index() & sibling-count()',
    category: 'motion',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Chrome / Edge 138+',
    oneliner: 'animation-delay: calc(sibling-index() * 90ms);',
    summary: 'Aus dem CSS2-Video: Jedes Kind kennt automatisch seinen Index und die Gesamtanzahl — perfekt für gestaffelte Animationen & Regenbogen-Balken ohne Inline-Styles.',
    tip: 'Tipp: sibling-index() startet bei 1 (nicht 0). Ideal für Stagger-Delays, aufgefächerte Karten oder gestapelte Avatare!',
    tags: ['sibling-index', 'sibling-count', 'stagger', 'bars', 'animation', 'css2'],
    css: `.bars {
  display: flex;
  align-items: flex-end;
  gap: 0.6rem;
  block-size: 200px;
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
}

.bar {
  flex: 1;
  border-radius: 8px 8px 4px 4px;
  /* Fallback + modernes sibling-index() */
  block-size: 50%;
  block-size: calc(sibling-index() * 28px);
  background: hsl(calc(360 / sibling-count() * sibling-index()) 82% 58%);
  animation: pop 1.6s ease-in-out infinite alternate;
  animation-delay: calc(sibling-index() * 110ms);
}

@keyframes pop {
  from { transform: scaleY(0.72); transform-origin: bottom; }
  to   { transform: scaleY(1);    transform-origin: bottom; }
}`,
    html: `<div class="bars">
  <div class="bar"></div>
  <div class="bar"></div>
  <div class="bar"></div>
  <div class="bar"></div>
  <div class="bar"></div>
  <div class="bar"></div>
</div>`
  },
  {
    id: 'interpolate-size-auto',
    title: 'Smooth Height: auto (interpolate-size)',
    category: 'motion',
    source: 'modern-css-60s',
    support: 'experimental',
    supportLabel: 'Chrome / Edge 129+',
    oneliner: 'interpolate-size: allow-keywords;',
    summary: 'Endlich von height: 0 auf height: auto animieren — ganz ohne max-height-Schätzwerte oder JavaScript-Messung.',
    tip: 'Tipp: Einfach auf :root setzen (interpolate-size: allow-keywords) und schon animieren Akkordeons und Dropdowns butterweich auf auto.',
    tags: ['height auto', 'interpolate-size', 'calc-size', 'accordion', 'transition'],
    css: `:root {
  interpolate-size: allow-keywords;
}

details {
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  overflow: clip;
}

summary {
  padding: 0.9rem 1.1rem;
  font-weight: 700;
  cursor: pointer;
}

details::details-content {
  block-size: 0;
  overflow: clip;
  transition: block-size 0.4s ease, content-visibility 0.4s allow-discrete;
}

details[open]::details-content {
  block-size: auto;
}

.inner {
  padding: 0 1.1rem 1rem;
  color: var(--muted);
}`,
    html: `<details>
  <summary>Klick mich — Smooth Animation auf height: auto</summary>
  <div class="inner">
    Kein max-height: 999px Hack mehr! Mit <code>interpolate-size: allow-keywords</code>
    animiert der Browser nativ zwischen <code>0</code> und <code>auto</code>.
  </div>
</details>`
  },
  {
    id: 'compositor-hover-motion',
    title: '60fps Micro-Interaction + Reduced Motion',
    category: 'motion',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'transform / opacity + @media (prefers-reduced-motion: reduce)',
    summary: 'Animiert ausschließlich Compositor-Properties (transform, opacity) für ruckelfreie 60fps und respektiert Barrierefreiheit.',
    tip: 'Tipp: Vermeide Animationen auf width, height, top oder left — sie lösen teures Layout-Reflow aus.',
    tags: ['performance', '60fps', 'reduced-motion', 'hover', 'transform', 'a11y'],
    css: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.85rem;
}

.tile {
  padding: 1.25rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.25s ease;
}

.tile:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 18px 32px -12px rgba(79, 70, 229, 0.45);
}

@media (prefers-reduced-motion: reduce) {
  .tile { transition: none; }
  .tile:hover { transform: none; }
}`,
    html: `<div class="grid">
  <div class="tile"><strong>Hover A</strong><br><small>Compositor-only</small></div>
  <div class="tile"><strong>Hover B</strong><br><small>Kein Layout-Reflow</small></div>
  <div class="tile"><strong>Hover C</strong><br><small>A11y-freundlich</small></div>
</div>`
  }
];

export const COLOR_HACKS = [
  {
    id: 'color-mix-palette',
    title: 'color-mix() Tints & Shades Generator',
    category: 'colors',
    source: 'css-playground',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: color-mix(in oklch, var(--brand), white 40%);',
    summary: 'Aus krocon/css-playground: Erzeugt aus einer einzigen Markenfarbe automatisch eine komplette Farbskala im wahrnehmungsgerechten OKLCH-Farbraum.',
    tip: 'Tipp: Vergleiche in oklch mit in srgb — oklch behält Sättigung und Helligkeit viel harmonischer bei.',
    tags: ['color-mix', 'palette', 'oklch', 'tints', 'shades', 'css-playground'],
    css: `.palette {
  --brand: #3dc07c;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.4rem;
}

.swatch {
  aspect-ratio: 1;
  border-radius: 10px;
  display: grid;
  place-items: center;
  font-size: 0.72rem;
  font-weight: 700;
  color: #0f172a;
}

.s1 { background: color-mix(in oklch, var(--brand), white 75%); }
.s2 { background: color-mix(in oklch, var(--brand), white 50%); }
.s3 { background: color-mix(in oklch, var(--brand), white 25%); }
.s4 { background: var(--brand); color: #fff; }
.s5 { background: color-mix(in oklch, var(--brand), black 25%); color: #fff; }
.s6 { background: color-mix(in oklch, var(--brand), black 50%); color: #fff; }
.s7 { background: color-mix(in oklch, var(--brand), black 75%); color: #fff; }`,
    html: `<div class="palette">
  <div class="swatch s1">+75%</div>
  <div class="swatch s2">+50%</div>
  <div class="swatch s3">+25%</div>
  <div class="swatch s4">Base</div>
  <div class="swatch s5">-25%</div>
  <div class="swatch s6">-50%</div>
  <div class="swatch s7">-75%</div>
</div>`
  },
  {
    id: 'oklch-uniform',
    title: 'oklch() Wahrnehmungsgerechte Farben',
    category: 'colors',
    source: 'css-playground',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: oklch(0.65 0.2 var(--hue));',
    summary: 'Bei gleicher Lightness (L) sehen in OKLCH Gelb, Blau und Pink visuell exakt gleich hell aus — perfekt für konsistente Badges & Charts.',
    tip: 'Tipp: Ändere nur den dritten Wert (Hue 0–360) und behalte Kontrast und Lesbarkeit automatisch konstant.',
    tags: ['oklch', 'farben', 'kontrast', 'badges', 'css-playground', 'modern-css-60s'],
    css: `.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.badge {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.85rem;
  color: white;
  background: oklch(0.58 0.21 var(--h));
}`,
    html: `<div class="badges">
  <span class="badge" style="--h: 25">Rot (25°)</span>
  <span class="badge" style="--h: 90">Gold (90°)</span>
  <span class="badge" style="--h: 155">Grün (155°)</span>
  <span class="badge" style="--h: 230">Cyan (230°)</span>
  <span class="badge" style="--h: 280">Indigo (280°)</span>
  <span class="badge" style="--h: 340">Pink (340°)</span>
</div>`
  },
  {
    id: 'relative-colors',
    title: 'Relative Color Syntax (from)',
    category: 'colors',
    source: 'modern-css-60s',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: oklch(from var(--accent) calc(l + 0.15) c h / 0.2);',
    summary: 'Zerlegt jede bestehende Farbe live in ihre Kanäle (l, c, h) und leitet Hover-, Border- oder Transparent-Varianten dynamisch ab.',
    tip: 'Tipp: Funktioniert mit jedem Farbformat als Eingabe — sogar Hex-Farben wie #4f46e5 werden automatisch nach oklch konvertiert!',
    tags: ['relative colors', 'from', 'oklch', 'alpha', 'theming', 'hover'],
    css: `.btn-row {
  --base: #4f46e5;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.btn-demo {
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  font-weight: 700;
  border: 2px solid var(--base);
  cursor: pointer;
}

.solid {
  background: var(--base);
  color: white;
}
.solid:hover {
  background: oklch(from var(--base) calc(l + 0.08) c h);
}

.soft {
  background: oklch(from var(--base) l c h / 0.16);
  color: var(--base);
}

.complement {
  background: oklch(from var(--base) l c calc(h + 180));
  border-color: transparent;
  color: white;
}`,
    html: `<div class="btn-row">
  <button class="btn-demo solid">Base + Hover</button>
  <button class="btn-demo soft">Soft 16% Alpha</button>
  <button class="btn-demo complement">Komplementär (+180°)</button>
</div>`
  },
  {
    id: 'light-dark-function',
    title: 'light-dark() Instant Dark Mode',
    category: 'colors',
    source: 'css2',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: light-dark(#ffffff, #111827);',
    summary: 'Definiert Hell- und Dunkel-Farbe direkt in einer einzigen Zeile ohne doppelte @media (prefers-color-scheme)-Blöcke.',
    tip: 'Tipp: Voraussetzung ist color-scheme: light dark. Du kannst sogar einzelne Bereiche lokal auf color-scheme: dark oder light pinnen!',
    tags: ['light-dark', 'dark mode', 'color-scheme', 'theming', 'css2'],
    css: `.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

.panel {
  padding: 1.25rem;
  border-radius: 12px;
  background: light-dark(#ffffff, #111827);
  color: light-dark(#0f172a, #f8fafc);
  border: 1px solid light-dark(#cbd5e1, #334155);
}

.force-light { color-scheme: light; }
.force-dark  { color-scheme: dark; }`,
    html: `<div class="grid">
  <div class="panel force-light">
    <strong>Light Mode</strong>
    <p>Gleiche CSS-Klasse, nur <code>color-scheme: light</code>.</p>
  </div>
  <div class="panel force-dark">
    <strong>Dark Mode</strong>
    <p>Gleiche CSS-Klasse, nur <code>color-scheme: dark</code>.</p>
  </div>
</div>`
  },
  {
    id: 'round-gradient-border',
    title: 'Abgerundeter Gradient-Border Trick',
    category: 'colors',
    source: 'css-playground',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: linear-gradient(var(--surface)) padding-box, linear-gradient(...) border-box;',
    summary: 'Aus krocon/css-playground: Da border-image kein border-radius unterstützt, zaubert der Dual-Background-Trick (oder ::before) runde Farbverlaufs-Rahmen.',
    tip: 'Tipp: Mit padding-box + border-box brauchst du nicht einmal ein Pseudo-Element oder z-index: -1!',
    tags: ['gradient border', 'border-radius', 'padding-box', 'border-box', 'css-playground'],
    css: `.box {
  padding: 1.5rem;
  border-radius: 20px;
  border: 4px solid transparent;
  background:
    linear-gradient(#0b0e14, #0b0e14) padding-box,
    linear-gradient(120deg, #ff3d00, #ffd600, #00e5ff) border-box;
  color: #e2e8f0;
}

.box h3 {
  color: #89ff00;
  margin-bottom: 0.4rem;
}`,
    html: `<div class="box">
  <h3>Round Gradient Border</h3>
  <p>Saubere 20px-Rundung mit knalligem Farbverlauf — ganz ohne SVG oder Wrapper-Divs.</p>
</div>`
  },
  {
    id: 'contrast-color-auto',
    title: 'contrast-color() Automatischer Kontrast',
    category: 'colors',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Safari 26+ / Experimental',
    oneliner: 'color: contrast-color(var(--bg));',
    summary: 'Aus dem CSS2-Video: Wählt vollautomatisch Schwarz oder Weiß als Textfarbe mit bestem WCAG-Kontrast zur Hintergrundfarbe — genial für User-Labels!',
    tip: 'Tipp: In Browsern ohne contrast-color() kannst du oklch(from var(--bg) clamp(0, (0.65 - l) * 1000, 1) 0 0) als genialen CSS-Fallback nutzen!',
    tags: ['contrast-color', 'wcag', 'a11y', 'textfarbe', 'kontrast', 'css2'],
    css: `.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.chip {
  padding: 0.55rem 1rem;
  border-radius: 999px;
  font-weight: 800;
  background: var(--bg);
  /* Smart OKLCH Fallback + natives contrast-color() */
  color: oklch(from var(--bg) clamp(0, (0.66 - l) * 1000, 1) 0 0);
  color: contrast-color(var(--bg));
}`,
    html: `<div class="chips">
  <span class="chip" style="--bg: #facc15">Gelb</span>
  <span class="chip" style="--bg: #1e3a8a">Dunkelblau</span>
  <span class="chip" style="--bg: #38bdf8">Sky</span>
  <span class="chip" style="--bg: #7e22ce">Purple</span>
  <span class="chip" style="--bg: #f8fafc">Fast Weiß</span>
  <span class="chip" style="--bg: #111827">Fast Schwarz</span>
</div>`
  }
];
