export const TYPOGRAPHY_HACKS = [
  {
    id: 'text-ellipsis-cookbook',
    title: 'Text-Ellipsis + Flex/Grid min-width: 0 Fix',
    category: 'typography',
    source: 'css-cookbook',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'min-inline-size: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;',
    summary: 'Aus krocon/css-cookbook (Rezept 01): Schneidet einzeilige Titel mit „…“ und mehrzeilige Texte mit -webkit-line-clamp ab — inklusive der berühmten min-width: 0 Stolperfalle!',
    tip: 'Tipp: In Flexbox brauchen Kinder min-width: 0, in CSS Grid minmax(0, 1fr) statt 1fr — sonst sprengt langer Text das Layout!',
    tags: ['ellipsis', 'line-clamp', 'abschneiden', 'text-overflow', 'min-width 0', 'css-cookbook'],
    css: `.row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  margin-block-end: 0.85rem;
}

.avatar {
  flex: none;
  inline-size: 42px;
  block-size: 42px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  display: grid;
  place-items: center;
}

.info {
  flex: 1;
  min-inline-size: 0; /* ← Der entscheidende Fix! */
}

.one-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: 700;
}

.two-lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: clip;
  font-size: 0.85rem;
  color: var(--muted);
}

.badge {
  flex: none;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: var(--accent);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
}`,
    html: `<div class="row">
  <div class="avatar">UI</div>
  <div class="info">
    <div class="one-line">Hausgemachte Tagliatelle mit gerösteten Tomaten, frischem Basilikum &amp; Parmesan</div>
    <div class="two-lines">Mehrzeiliger Beschreibungstext, der nach exakt zwei Zeilen sauber abgeschnitten wird, egal wie breit der Container gerade gezogen wird.</div>
  </div>
  <span class="badge">14 €</span>
</div>`
  },
  {
    id: 'fluid-typography',
    title: 'Fluid Typography mit clamp()',
    category: 'typography',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'font-size: clamp(1.25rem, 4vw + 0.5rem, 2.75rem);',
    summary: 'Überschriften wachsen stufenlos mit der Bildschirmbreite und bleiben durch + 0.5rem trotzdem für Browser-Zoom (WCAG) zugänglich.',
    tip: 'Tipp: Mische in der Mitte immer rem + vw (z. B. 4vw + 0.5rem), niemals reines vw — sonst funktioniert Zoomen nicht richtig!',
    tags: ['fluid type', 'clamp', 'typografie', 'font-size', 'responsive', 'a11y'],
    css: `.hero-box {
  padding: 1.5rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.fluid-h1 {
  font-size: clamp(1.25rem, 4vw + 0.5rem, 2.75rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-block-end: 0.5rem;
}

.fluid-p {
  font-size: clamp(0.88rem, 1vw + 0.6rem, 1.05rem);
  color: var(--muted);
}`,
    html: `<div class="hero-box">
  <h1 class="fluid-h1">Skaliert stufenlos mit der Breite</h1>
  <p class="fluid-p">Ziehe das Vorschaufenster schmaler oder breiter — ganz ohne @media Breakpoints!</p>
</div>`
  },
  {
    id: 'text-wrap-balance',
    title: 'text-wrap: balance & pretty',
    category: 'typography',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'h2 { text-wrap: balance; } p { text-wrap: pretty; }',
    summary: 'Verhindert unschöne „Schusterjungen“ (einzelne Wörter in der letzten Zeile) bei Überschriften und Fließtexten.',
    tip: 'Tipp: Nutze balance für kurze Überschriften (bis ~6 Zeilen) und pretty für Absätze.',
    tags: ['text-wrap', 'balance', 'pretty', 'typografie', 'headlines', 'orphans'],
    css: `.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

.box {
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--accent);
  margin-block-end: 0.4rem;
}

.balanced h3 {
  text-wrap: balance;
}
.balanced p {
  text-wrap: pretty;
}`,
    html: `<div class="compare">
  <div class="box">
    <div class="label">Standard (wrap)</div>
    <h3>Warum modernes CSS heute so viel weniger Code braucht</h3>
  </div>
  <div class="box balanced">
    <div class="label">text-wrap: balance</div>
    <h3>Warum modernes CSS heute so viel weniger Code braucht</h3>
  </div>
</div>`
  },
  {
    id: 'margin-trim',
    title: 'margin-trim — Kein Rand-Überschuss',
    category: 'typography',
    source: 'css2',
    support: 'experimental',
    supportLabel: 'Safari / Chrome 155+',
    oneliner: 'margin-trim: block;',
    summary: 'Aus dem CSS2-Video: Entfernt automatisch überschüssige Außenabstände (margin) beim ersten und letzten Kind — ohne :first-child/:last-child Overrides.',
    tip: 'Tipp: In modernen Layouts ist gap oft die Alternative; bei klassischem Block-Flow mit Absätzen ist margin-trim: block genial.',
    tags: ['margin-trim', 'spacing', 'margin', 'first-child', 'last-child', 'css2'],
    css: `.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: start;
  gap: 0.85rem;
}

.stack {
  border: 2px solid #8514f5;
  border-radius: 12px;
  background: var(--surface-2);
  overflow: hidden;
}

.stack.trimmed {
  margin-trim: block;
  border-color: #e90364;
}

.stack p {
  margin-block: 1.4rem;
  margin-inline: 0.75rem;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  background: #0546ff;
  color: #fff;
  font-weight: 600;
}

.stack.trimmed p {
  background: #8514f5;
}`,
    html: `<div class="compare">
  <div class="stack">
    <p>Ohne Trim — Item 1</p>
    <p>Ohne Trim — Item 2</p>
    <p>Ohne Trim — Item 3</p>
  </div>
  <div class="stack trimmed">
    <p>margin-trim: block — Item 1</p>
    <p>margin-trim: block — Item 2</p>
    <p>margin-trim: block — Item 3</p>
  </div>
</div>`
  },
  {
    id: 'symbols-list-markers',
    title: 'symbols() Custom List-Marker',
    category: 'typography',
    source: 'css2',
    support: 'newly',
    supportLabel: 'Firefox / Chrome / Safari',
    oneliner: 'list-style-type: symbols(cyclic "→" "•" "◆");',
    summary: 'Aus dem CSS2-Video: Ersetzt Standard-Aufzählungspunkte direkt per CSS-Funktion durch rotierende typografische Zeichen oder eigene Marker.',
    tip: 'Tipp: Unterstützt cyclic, fixed, symbolic, alphabetic und numeric! Mit ::marker kannst du zusätzlich Farbe & Größe stylen.',
    tags: ['symbols', 'list-style', 'marker', 'listen', 'css2'],
    css: `.fancy-list {
  list-style-type: symbols(cyclic "→ " "• " "◆ ");
  padding-inline-start: 2rem;
  display: grid;
  gap: 0.55rem;
  font-weight: 600;
}

.fancy-list li::marker {
  color: var(--accent);
  font-size: 1.05em;
}`,
    html: `<ul class="fancy-list">
  <li>Kein extra HTML-Span für Icons nötig</li>
  <li>Zyklische Wiederholung automatisch</li>
  <li>Auch als fixed, numeric oder alphabetic</li>
  <li>Sauberes semantisches &lt;ul&gt; Markup</li>
</ul>`
  },
  {
    id: 'text-decoration-inset',
    title: 'Animierte Unterstreichung (text-decoration)',
    category: 'typography',
    source: 'css2',
    support: 'widely',
    supportLabel: 'Offset Widely / Inset Next',
    oneliner: 'text-underline-offset: 6px; text-decoration-thickness: 3px;',
    summary: 'Aus dem CSS2-Video: Stylische, abgesetzte Unterstreichungen mit text-underline-offset, text-decoration-thickness und dem neuen text-decoration-inset.',
    tip: 'Tipp: Hover über die Links links! text-underline-offset + text-decoration-color funktionieren in allen Browsern.',
    tags: ['underline', 'text-decoration', 'text-decoration-inset', 'links', 'hover', 'css2'],
    css: `.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding: 1.5rem;
  border-radius: 12px;
  background: var(--surface-2);
}

.nav a {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: underline 3px var(--accent);
  text-underline-offset: 6px;
  text-decoration-inset: 0.5em;
  transition: text-underline-offset 0.2s ease,
              text-decoration-inset 0.25s ease,
              text-decoration-color 0.2s ease;
}

.nav a:hover {
  text-underline-offset: 10px;
  text-decoration-inset: -0.15em;
  text-decoration-color: #ec4899;
}`,
    html: `<nav class="nav">
  <a href="#!">Startseite</a>
  <a href="#!">CSS Hacks</a>
  <a href="#!">YouTube</a>
  <a href="#!">Kontakt</a>
</nav>`
  },
  {
    id: 'text-overflow-custom-string',
    title: 'text-overflow: Eigener String & 2-Wert-Scroll',
    category: 'typography',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=797s'
    },
    support: 'experimental',
    supportLabel: 'Firefox · Safari Beta',
    oneliner: 'text-overflow: " →"; /* oder 2-wertig beim Scrollen: text-overflow: "← " " →"; */',
    summary: 'Neben dem klassischen ellipsis erlaubt text-overflow auch beliebige eigene Strings wie " →" oder " [mehr]". Mit zwei Werten (text-overflow: "← " " →") auf einem horizontal scrollbaren Container blendet der Browser links und rechts unabhängig Überlauf-Indikatoren ein, je nachdem wohin man scrollt.',
    tip: 'Tipp: Zieh den Breiten-Regler oder scrolle in der unteren Zeile horizontal! Die 2-Wert-Syntax zeigt links und rechts dynamische Indikatoren (aktuell voll in Firefox; andere Browser fallen sauber auf ellipsis zurück).',
    tags: ['text-overflow', 'ellipsis', 'custom string', 'typography', 'scroll', 'css2'],
    css: `:root {
  --box-w: 250px;
}

.demo {
  display: grid;
  gap: 0.75rem;
}

.ctrl {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.8rem;
  color: var(--muted);
}

.ctrl input {
  inline-size: 130px;
  accent-color: var(--accent);
}

.ctrl output {
  font-family: 'DM Mono', ui-monospace, monospace;
}

.row {
  display: grid;
  gap: 0.25rem;
}

.row small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  color: var(--muted);
}

.line {
  inline-size: min(var(--box-w), 100%);
  padding: 0.55rem 0.75rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  white-space: nowrap;
  overflow: hidden;
  font-size: 0.88rem;
  font-weight: 600;
}

.classic { text-overflow: ellipsis; }

/* Eigener String statt "…" (Fallback: ellipsis) */
.custom {
  text-overflow: ellipsis;
  text-overflow: " →";
}

/* 2-Wert-Syntax: getrennte Zeichen links & rechts beim Scrollen */
.scroll-both {
  overflow-x: auto;
  text-overflow: ellipsis;
  text-overflow: "← " " →";
}`,
    html: `<div class="demo">
  <label class="ctrl">
    <span>Container-Breite</span>
    <input id="to-w" type="range" min="150" max="360" value="250">
    <output id="to-out">250px</output>
  </label>

  <div class="row">
    <small>text-overflow: ellipsis</small>
    <div class="line classic">Moderne CSS-Typografie ohne JavaScript-Truncate-Helfer</div>
  </div>

  <div class="row">
    <small>text-overflow: " →"</small>
    <div class="line custom">Moderne CSS-Typografie ohne JavaScript-Truncate-Helfer</div>
  </div>

  <div class="row">
    <small>overflow-x: auto; text-overflow: "← " " →" (horizontal scrollen)</small>
    <div class="line scroll-both">Anfang der Zeile · Mitte beim Scrollen sichtbar · Ende der langen CSS-Zeile</div>
  </div>
</div>

<script>
  const r = document.getElementById('to-w');
  const o = document.getElementById('to-out');
  r.addEventListener('input', () => {
    document.documentElement.style.setProperty('--box-w', r.value + 'px');
    o.textContent = r.value + 'px';
  });
</script>`
  },
  {
    id: 'vertical-writing-mode',
    title: 'writing-mode: vertical-rl — Vertikale Typografie',
    category: 'typography',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=42s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.rail { writing-mode: vertical-rl; text-orientation: mixed; }',
    summary: 'writing-mode: vertical-rl dreht den gesamten Textfluss samt Layout-Box vertikal, ohne dass Elemente per transform: rotate() aus ihrem Platzbedarf fallen. Zusammen mit text-orientation: upright lassen sich sogar aufrecht gestapelte Editorial-Typo-Leisten bauen — ganz ohne manuelle Breiten-Hacks.',
    tip: 'Tipp: Wechsle oben zwischen vertical-rl, vertical-lr und upright! Anders als transform: rotate(-90deg) passt der Browser Höhe und Breite der Box automatisch an den vertikalen Textfluss an.',
    tags: ['writing-mode', 'vertical-rl', 'text-orientation', 'typography', 'editorial', 'developedbyed'],
    css: `.demo {
  display: grid;
  gap: 0.85rem;
}

.modes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.modes label {
  position: relative;
  padding: 0.3rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.74rem;
  cursor: pointer;
}

.modes input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.modes label:has(:checked) {
  border-color: var(--accent);
  background: var(--accent);
  color: light-dark(#ffffff, #151417);
  font-weight: 600;
}

.editorial {
  display: flex;
  align-items: stretch;
  gap: 1rem;
  padding: 1rem;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

/* Der 1-Zeilen-Trick: dreht Textfluss UND Layout-Box sauber vertikal */
.rail {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  border-right: 2px solid var(--accent);
  padding-right: 0.65rem;
}

.demo:has(#wm-lr:checked) .rail { writing-mode: vertical-lr; }
.demo:has(#wm-up:checked) .rail { writing-mode: vertical-rl; text-orientation: upright; letter-spacing: 0.05em; }

.copy {
  display: grid;
  align-content: center;
  gap: 0.45rem;
}

.copy h3 {
  font-size: 1.15rem;
  line-height: 1.2;
}

.copy p {
  font-size: 0.84rem;
  color: var(--muted);
}`,
    html: `<div class="demo">
  <div class="modes" role="radiogroup" aria-label="Schreibrichtung wählen">
    <label><input type="radio" name="wm" id="wm-rl" checked><span>vertical-rl</span></label>
    <label><input type="radio" name="wm" id="wm-lr"><span>vertical-lr</span></label>
    <label><input type="radio" name="wm" id="wm-up"><span>upright</span></label>
  </div>

  <article class="editorial">
    <span class="rail">ISSUE 2026</span>
    <div class="copy">
      <h3>Editorial-Layout ohne transform: rotate()</h3>
      <p>Die Rand-Beschriftung bleibt ein echtes Flow-Element — der Browser berechnet ihre exakte Breite und Höhe automatisch.</p>
    </div>
  </article>
</div>`
  },
  {
    id: 'gradient-text-clip',
    title: 'Gradient-Text (background-clip: text)',
    category: 'typography',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=464s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: linear-gradient(110deg, #6366f1, #ec4899, #f59e0b); background-clip: text; color: transparent;',
    summary: 'Weil color in CSS keine Farbverläufe annimmt, legt man den Verlauf auf background, schneidet ihn per background-clip: text exakt auf die Buchstabenformen zu und macht die Vordergrundfarbe mit color: transparent durchsichtig. So entstehen markante Apple-artige Verlauf-Headlines in drei Zeilen CSS.',
    tip: 'Tipp: Wichtigste Falle: background-clip: text immer NACH der Kurzschreibweise background: ... notieren — sonst setzt background den Clip still wieder auf border-box zurück!',
    tags: ['background-clip: text', 'gradient text', 'linear-gradient', 'typography', 'headline', 'developedbyed'],
    css: `.demo {
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding-block: 0.6rem;
}

.headline {
  margin: 0;
  font-size: clamp(2rem, 6vw, 2.85rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-align: center;
  /* Reihenfolge beachten: erst background, DANN background-clip: text */
  background: linear-gradient(110deg, #6366f1 0%, #ec4899 52%, #f59e0b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.demo:has(#gt-aurora:checked) .headline {
  background: linear-gradient(110deg, #06b6d4 0%, #10b981 55%, #a3e635 100%);
  -webkit-background-clip: text;
  background-clip: text;
}

.demo:has(#gt-gold:checked) .headline {
  background: linear-gradient(110deg, #f59e0b 0%, #fde047 50%, #ea580c 100%);
  -webkit-background-clip: text;
  background-clip: text;
}

.presets {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.presets label {
  position: relative;
  padding: 0.32rem 0.78rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.presets input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.presets label:has(:checked) {
  border-color: var(--accent);
  background: var(--accent);
  color: light-dark(#ffffff, #151417);
}`,
    html: `<div class="demo">
  <h2 class="headline">Supercharged<br>CSS Gradients.</h2>

  <div class="presets" role="radiogroup" aria-label="Farbverlauf wählen">
    <label><input type="radio" name="gt" id="gt-sunset" checked><span>Sunset</span></label>
    <label><input type="radio" name="gt" id="gt-aurora"><span>Aurora</span></label>
    <label><input type="radio" name="gt" id="gt-gold"><span>Solar Gold</span></label>
  </div>
</div>`
  },
  {
    id: 'text-fit-grow',
    title: 'text-fit: grow — Poster-Headlines auf volle Breite',
    category: 'typography',
    source: 'nt-coding-css-wrapped-2026',
    sourceLink: {
      label: 'NT Coding',
      url: 'https://www.youtube.com/shorts/Ep0CWDVoCxU'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 150+',
    oneliner: 'text-fit: grow per-line-all 700%;',
    summary: 'Skaliert jede Zeile einer Überschrift während des Layouts exakt auf die Breite ihres Containers — ganz ohne JavaScript, Media Queries oder manuelles clamp()-Raten. Mit per-line-all wächst selbst jede manuell getrennte Zeile unabhängig bis zum Rand.',
    tip: 'Tipp: Ziehe den Breiten-Regler oben! Nutze bei mehrzeiligen Poster-Lockups immer per-line-all plus Prozent-Obergrenze (Guardrail) sowie text-box: trim-both cap alphabetic für gleichmäßige Zeilenabstände.',
    tags: ['text-fit', 'grow', 'shrink', 'per-line-all', 'text-box', 'poster', 'typography', 'css-wrapped-2026', 'ohne js'],
    css: `.fit-lab {
  display: grid;
  justify-items: center;
  gap: 0.85rem;
}

.controls {
  inline-size: min(400px, 100%);
  display: grid;
  gap: 0.35rem;
}

.controls-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  font-weight: 600;
}

.controls-row output {
  font-family: 'DM Mono', ui-monospace, monospace;
  color: var(--accent);
}

input[type="range"] {
  inline-size: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

/* Feste Container-Breite nötig — text-fit ändert nie intrinsic sizes */
.poster-box {
  inline-size: min(var(--w, 340px), 100%);
  padding: 1.05rem 1.1rem;
  border-radius: 16px;
  border: 2px dashed var(--accent);
  background: var(--surface-2);
  overflow: hidden;
}

/* Jede Zeile wächst nativ exakt auf volle Container-Breite (max. 700% Guardrail) */
.lockup {
  margin: 0;
  display: grid;
  gap: 0.45rem;
  font-size: 0.72rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  text-fit: grow per-line-all 700%;
}

.lockup > span {
  display: block;
  white-space: nowrap;
  text-box: trim-both cap alphabetic;
}

.lockup > .accent-line {
  color: var(--accent);
}

/* Feature-Detect-Fallback für Browser ohne text-fit (Firefox / Safari) */
@supports not (text-fit: grow) {
  .lockup > span {
    inline-size: fit-content;
    font-size: min(var(--text-fit-scale, 1) * 1em, 700%);
  }
}

.engine-pill {
  padding: 0.24rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
}`,
    html: `<div class="fit-lab" id="fit-lab">
  <div class="controls">
    <div class="controls-row">
      <label for="fit-width">Container-Breite</label>
      <output id="fit-out" for="fit-width">340px</output>
    </div>
    <input id="fit-width" type="range" min="220" max="410" value="340">
  </div>

  <div class="poster-box">
    <h2 class="lockup">
      <span>CSS WRAPPED 2026</span>
      <span class="accent-line">FIT WIDTH</span>
      <span>NO JS · ANY CONTAINER</span>
    </h2>
  </div>

  <span class="engine-pill" id="fit-status"
    data-native="Nativ aktiv: text-fit: grow"
    data-fallback="Fallback aktiv (ResizeObserver für Browser ohne text-fit)"></span>
</div>

<script>
  const lab = document.getElementById('fit-lab');
  const slider = document.getElementById('fit-width');
  const out = document.getElementById('fit-out');
  const status = document.getElementById('fit-status');
  const lockup = lab.querySelector('.lockup');
  const nativeFit = CSS.supports('text-fit', 'grow per-line-all');

  status.textContent = nativeFit ? status.dataset.native : status.dataset.fallback;

  const updateWidth = () => {
    lab.style.setProperty('--w', slider.value + 'px');
    out.textContent = slider.value + 'px';
  };
  slider.addEventListener('input', updateWidth);
  updateWidth();

  if (!nativeFit) {
    const fit = () => {
      const lines = [...lockup.querySelectorAll(':scope > span')];
      for (const line of lines) line.style.removeProperty('--text-fit-scale');
      const scales = lines.map((line) => lockup.clientWidth / Math.max(1, line.offsetWidth));
      lines.forEach((line, i) => line.style.setProperty('--text-fit-scale', scales[i]));
    };
    new ResizeObserver(fit).observe(lockup);
    document.fonts?.ready.then(fit);
  }
</script>`
  }
];

export const UI_HACKS = [
  {
    id: 'exclusive-accordion',
    title: 'Exklusives Akkordeon — 0 Zeilen JS!',
    category: 'ui',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '<details name="faq">…</details>',
    summary: 'Mehrere <details>-Elemente mit demselben name-Attribut schließen einander automatisch — wie Radio-Buttons, komplett nativ im Browser.',
    tip: 'Tipp: Perfekt barrierefrei per Tastatur bedienbar und mit ::marker oder einem gedrehten Pfeil blitzschnell gestylt.',
    tags: ['accordion', 'details', 'summary', 'ohne js', 'faq', 'modern-css-60s'],
    css: `.faq {
  display: grid;
  gap: 0.55rem;
}

details {
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  padding: 0.75rem 1rem;
}

details[open] {
  border-color: var(--accent);
}

summary {
  font-weight: 700;
  cursor: pointer;
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

summary::after {
  content: "+";
  font-size: 1.2rem;
  color: var(--accent);
}

details[open] summary::after {
  content: "−";
}

details p {
  margin-block-start: 0.6rem;
  font-size: 0.88rem;
  color: var(--muted);
}`,
    html: `<div class="faq">
  <details name="faq" open>
    <summary>Brauche ich JavaScript für ein Akkordeon?</summary>
    <p>Nein! Das <code>name</code>-Attribut gruppiert mehrere &lt;details&gt; exklusiv.</p>
  </details>
  <details name="faq">
    <summary>Ist das barrierefrei?</summary>
    <p>Ja — Fokus, Enter/Space und Screenreader-Status kommen nativ vom Browser.</p>
  </details>
  <details name="faq">
    <summary>Kann ich das animieren?</summary>
    <p>Ja, in Kombination mit <code>interpolate-size: allow-keywords</code>!</p>
  </details>
</div>`
  },
  {
    id: 'popover-api',
    title: 'Native Popover & Top-Layer (ohne z-index)',
    category: 'ui',
    source: 'css2',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '<button popovertarget="tip">Info</button> <div id="tip" popover>…</div>',
    summary: 'Öffnet Menüs, Toasts oder Info-Boxen nativ im Top-Layer über allem anderen — inklusive Klick-außerhalb-Schließen (Light Dismiss) und Esc-Taste, 0 JS.',
    tip: 'Tipp: Mit ::backdrop kannst du sogar den Hintergrund hinter dem Popover weichzeichnen!',
    tags: ['popover', 'top-layer', 'ohne js', 'z-index', 'tooltip', 'dropdown', 'css2'],
    css: `.trigger {
  padding: 0.65rem 1.15rem;
  border-radius: 10px;
  border: none;
  background: var(--accent);
  color: white;
  font-weight: 700;
  cursor: pointer;
}

[popover] {
  margin: auto;
  max-inline-size: 320px;
  padding: 1.25rem 1.5rem;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
}

[popover]::backdrop {
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
}`,
    html: `<button class="trigger" popovertarget="info-pop">Popover öffnen (0 JS)</button>

<div id="info-pop" popover>
  <h3>Top-Layer Popover</h3>
  <p>Klicke irgendwo außerhalb oder drücke <kbd>Esc</kbd> zum Schließen. Kein z-index-Kampf mehr!</p>
</div>`
  },
  {
    id: 'native-dialog-modal',
    title: 'Natives <dialog> Modal mit ::backdrop',
    category: 'ui',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'dialog.showModal() + dialog::backdrop { backdrop-filter: blur(6px); }',
    summary: 'Echte modale Dialoge mit automatischem Focus-Trap, Esc-Schließen, Top-Layer und stylbarem Backdrop.',
    tip: 'Tipp: Nutze <form method="dialog"> im Modal — jeder Submit-Button schließt den Dialog automatisch ohne JS!',
    tags: ['dialog', 'modal', 'backdrop', 'focus-trap', 'a11y', 'modern-css-60s'],
    css: `.open-btn, .close-btn {
  padding: 0.6rem 1.1rem;
  border-radius: 10px;
  border: none;
  background: var(--accent);
  color: white;
  font-weight: 700;
  cursor: pointer;
}

dialog {
  margin: auto;
  padding: 1.5rem;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  max-inline-size: 340px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.4);
}

dialog::backdrop {
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(5px);
}

dialog form {
  margin-block-start: 1rem;
  display: flex;
  justify-content: flex-end;
}`,
    html: `<button class="open-btn" onclick="document.getElementById('demo-modal').showModal()">
  Modal öffnen
</button>

<dialog id="demo-modal">
  <h3>Natives &lt;dialog&gt;</h3>
  <p>Automatischer Focus-Trap, Esc-Taste &amp; Blur-Backdrop direkt aus dem Browser.</p>
  <form method="dialog">
    <button class="close-btn">Verstanden</button>
  </form>
</dialog>`
  },
  {
    id: 'field-sizing-content',
    title: 'Auto-Grow Textarea (field-sizing: content)',
    category: 'ui',
    source: 'modern-css-60s',
    support: 'experimental',
    supportLabel: 'Chrome / Edge / Safari 26+',
    oneliner: 'field-sizing: content;',
    summary: 'Textareas und Inputs wachsen und schrumpfen beim Tippen automatisch mit ihrem Inhalt — 1 Zeile CSS ersetzt 50 Zeilen JS-Resize-Code!',
    tip: 'Tipp: Begrenze das Wachstum mit min-block-size und max-block-size, damit das Formular kontrollierbar bleibt.',
    tags: ['field-sizing', 'textarea', 'auto-grow', 'formular', 'ohne js'],
    css: `.form-box {
  display: grid;
  gap: 0.6rem;
}

label {
  font-size: 0.82rem;
  font-weight: 700;
}

textarea {
  field-sizing: content;
  min-block-size: 3.2rem;
  max-block-size: 10rem;
  inline-size: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 2px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: inherit;
}

textarea:focus {
  outline: none;
  border-color: var(--accent);
}`,
    html: `<div class="form-box">
  <label for="msg">Tippe mehrere Zeilen — die Box wächst automatisch:</label>
  <textarea id="msg" placeholder="Drücke Enter und schau zu…">Zeile 1
Zeile 2</textarea>
</div>`
  },
  {
    id: 'user-invalid-validation',
    title: ':user-invalid — Freundliche Form-Validierung',
    category: 'ui',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'input:user-invalid { border-color: #ef4444; }',
    summary: 'Im Gegensatz zu :invalid leuchtet :user-invalid erst rot, NACHDEM der Nutzer mit dem Feld interagiert hat — nie beim ersten Seitenaufruf!',
    tip: 'Tipp: Kombiniere mit :user-valid für grünes Feedback sobald die Eingabe stimmt.',
    tags: ['user-invalid', 'user-valid', 'formular', 'validierung', 'ux', 'ohne js'],
    css: `.field {
  display: grid;
  gap: 0.45rem;
}

input {
  padding: 0.65rem 0.9rem;
  border-radius: 10px;
  border: 2px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: inherit;
}

input:user-invalid {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.08);
}

input:user-valid {
  border-color: #10b981;
  background: rgba(16, 185, 129, 0.08);
}

.hint {
  font-size: 0.8rem;
  color: var(--muted);
}`,
    html: `<div class="field">
  <label for="email"><strong>E-Mail-Adresse</strong> (tippe Quatsch &amp; klick raus)</label>
  <input id="email" type="email" required placeholder="name@beispiel.de">
  <span class="hint">Rot erst nach Interaktion — kein Schreien beim Laden!</span>
</div>`
  },
  {
    id: 'accent-color-forms',
    title: 'accent-color — Marken-Formulare in 1 Zeile',
    category: 'ui',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'accent-color: #fa2c05;',
    summary: 'Färbt native Checkboxen, Radio-Buttons, Range-Slider und Progress-Bars in deiner Markenfarbe — inklusive automatischem Kontrast-Häkchen.',
    tip: 'Tipp: Erspart dir fehleranfällige Custom-Checkbox-Nachbauten und behält 100% native Barrierefreiheit.',
    tags: ['accent-color', 'checkbox', 'radio', 'range', 'slider', 'formular'],
    css: `.controls {
  accent-color: #fa2c05;
  display: grid;
  gap: 0.85rem;
  padding: 1.1rem;
  border-radius: 12px;
  background: var(--surface-2);
}

label {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
}

input[type="range"], progress {
  inline-size: 100%;
}`,
    html: `<div class="controls">
  <label><input type="checkbox" checked> Newsletter aktivieren</label>
  <label><input type="radio" name="r" checked> Option A</label>
  <input type="range" value="68" min="0" max="100">
  <progress value="75" max="100"></progress>
</div>`
  },
  {
    id: 'anchor-positioning-popover',
    title: 'Anchor Positioning + Popover (position-area & flip-block)',
    category: 'ui',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=1795s'
    },
    support: 'newly',
    supportLabel: 'Chrome / Edge / Safari',
    oneliner: '[popover] { position-area: block-end span-inline-end; position-try-fallbacks: flip-block; min-inline-size: anchor-size(width); }',
    summary: 'CSS Anchor Positioning verankert ein natives Popover über position-area direkt am Auslöse-Button (impliziter Anker durch popovertarget) und übernimmt per anchor-size(width) sogar dessen Breite. Dank position-try-fallbacks: flip-block klappt das Panel am oberen/unteren Rand automatisch um — ohne Popper.js oder Floating UI.',
    tip: 'Tipp: Öffne „Aktionen ▾“ und scrolle dann innerhalb der Box nach oben und unten — das Popover klappt am Rand automatisch über/unter den Button um und blendet sich bei anchors-visible aus, sobald der Button verschwindet!',
    tags: ['anchor positioning', 'popover', 'position-area', 'flip-block', 'anchor-size', 'dropdown', 'ohne js', 'css2'],
    css: `.viewport-box {
  block-size: 240px;
  overflow-y: auto;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  padding: 1rem;
  display: grid;
  justify-items: center;
}

.spacer {
  block-size: 105px;
  display: grid;
  place-items: center;
  font-size: 0.78rem;
  color: var(--muted);
}

.trigger {
  padding: 0.6rem 1.15rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--accent);
  color: light-dark(#ffffff, #151417);
  font: 600 0.88rem / 1 inherit;
  cursor: pointer;
}

.trigger:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.panel {
  padding: 0.4rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.28);
}

.panel:popover-open {
  display: grid;
  gap: 0.2rem;
}

/* Nur aktivieren, wenn Anchor Positioning unterstützt wird (sonst bleibt Popover zentriert) */
@supports (position-area: block-end) {
  .panel {
    inset: auto;
    margin: 0;
    margin-block: 6px;
    position-area: block-end span-inline-end;
    position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
    min-inline-size: anchor-size(width);
    position-visibility: anchors-visible;
  }
}

.action-item {
  padding: 0.5rem 0.8rem;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text);
  font: 500 0.84rem / 1.2 inherit;
  text-align: start;
  cursor: pointer;
}

.action-item:hover,
.action-item:focus-visible {
  background: var(--surface-2);
  outline: none;
}`,
    html: `<div class="viewport-box">
  <div class="spacer">↑ Nach oben scrollen, um flip-block zu testen</div>

  <button type="button" class="trigger" popovertarget="action-panel">
    Aktionen öffnen ▾
  </button>

  <div id="action-panel" popover="auto" class="panel">
    <button type="button" class="action-item" popovertarget="action-panel" popovertargetaction="hide">Duplizieren</button>
    <button type="button" class="action-item" popovertarget="action-panel" popovertargetaction="hide">Link kopieren</button>
    <button type="button" class="action-item" popovertarget="action-panel" popovertargetaction="hide">Archivieren</button>
  </div>

  <div class="spacer">↓ Nach unten scrollen (auto-flip &amp; anchors-visible)</div>
</div>`
  },
  {
    id: 'css-resize-handle',
    title: 'resize: both — Jedes Element aufziehbar machen',
    category: 'ui',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=352s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.panel { resize: both; overflow: auto; min-inline-size: 160px; max-inline-size: 100%; }',
    summary: 'Nicht nur <textarea> kann einen Anfasser zum Aufziehen haben: Mit resize: both (oder horizontal / vertical) kombiniert mit overflow: auto wird jedes beliebige <div> oder Panel direkt vom Nutzer in der Größe ziehbar — 0 Zeilen Drag-JavaScript.',
    tip: 'Tipp: Ziehe an der unteren rechten Ecke der Box! Ohne ein overflow ungleich visible (z. B. overflow: auto oder hidden) ignoriert der Browser die resize-Eigenschaft.',
    tags: ['resize', 'overflow', 'resizable', 'drag', 'panel', 'ohne js', 'developedbyed'],
    css: `.demo {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
}

.modes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.modes label {
  position: relative;
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.74rem;
  cursor: pointer;
}

.modes input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.modes label:has(:checked) {
  border-color: var(--accent);
  background: var(--accent);
  color: light-dark(#ffffff, #151417);
  font-weight: 600;
}

/* resize wirkt erst zusammen mit overflow != visible */
.resizable {
  resize: both;
  overflow: auto;
  inline-size: 280px;
  block-size: 162px;
  min-inline-size: 165px;
  max-inline-size: 100%;
  min-block-size: 95px;
  max-block-size: 215px;
  padding: 1rem;
  border-radius: 14px;
  border: 2px dashed var(--accent);
  background: var(--surface-2);
  display: grid;
  align-content: space-between;
  gap: 0.4rem;
}

.demo:has(#rs-h:checked) .resizable { resize: horizontal; }
.demo:has(#rs-v:checked) .resizable { resize: vertical; }

.resizable small {
  font-size: 0.78rem;
  color: var(--muted);
}

.corner-hint {
  justify-self: end;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  color: var(--accent);
}`,
    html: `<div class="demo">
  <div class="modes" role="radiogroup" aria-label="Resize-Achse wählen">
    <label><input type="radio" name="rs" id="rs-b" checked><span>both</span></label>
    <label><input type="radio" name="rs" id="rs-h"><span>horizontal</span></label>
    <label><input type="radio" name="rs" id="rs-v"><span>vertical</span></label>
  </div>

  <div class="resizable">
    <div>
      <strong>Ziehbare CSS-Box</strong>
      <p><small>Unten rechts anfassen &amp; ziehen — komplett nativ mit <code>resize</code> + <code>overflow: auto</code>.</small></p>
    </div>
    <span class="corner-hint">Ziehen ↘</span>
  </div>
</div>`
  },
  {
    id: 'html-focusgroup-toolbar',
    title: 'focusgroup — Pfeiltasten-Navigation mit 1 HTML-Attribut',
    category: 'ui',
    source: 'nt-coding-css-wrapped-2026',
    sourceLink: {
      label: 'NT Coding',
      url: 'https://www.youtube.com/shorts/Ep0CWDVoCxU'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 150+',
    oneliner: '<div role="toolbar" focusgroup="toolbar wrap">…</div>',
    summary: 'Ersetzt handgeschriebene Roving-Tabindex-Skripte für Toolbars, Tabs und Menüs durch ein einziges HTML-Attribut: Per Tab springst du einmal in die Toolbar, mit ←/→, Home und End navigierst du zwischen allen Buttons — und mit dem nächsten Tab direkt weiter.',
    tip: 'Tipp: Klicke einen Button an (oder springe per Tab hinein) und teste ← / →, Home, End sowie Tab! Der Browser verwaltet Roving Tabindex und merkt sich automatisch den zuletzt fokussierten Button.',
    tags: ['focusgroup', 'toolbar', 'roving tabindex', 'keyboard', 'accessibility', 'a11y', 'ohne js', 'css-wrapped-2026'],
    css: `.fg-demo {
  display: grid;
  justify-items: start;
  gap: 0.75rem;
}

/* Ein einziger Tab-Stopp dank focusgroup="toolbar wrap" im HTML */
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.tool-group {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.toolbar [role="separator"] {
  align-self: stretch;
  inline-size: 0;
  margin-inline: 0.2rem;
  border-inline-start: 1px solid var(--border);
}

.tool-btn {
  min-inline-size: 2.5rem;
  min-block-size: 2.5rem;
  padding: 0.4rem 0.75rem;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text);
  font: 600 0.82rem / 1 inherit;
  cursor: pointer;
}

@media (pointer: coarse) {
  .tool-btn {
    min-inline-size: 3rem;
    min-block-size: 3rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .tool-btn {
    transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
  }
}

@media (hover: hover) {
  .tool-btn:hover {
    background: var(--surface);
    border-color: var(--border);
  }
}

.tool-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Zustand direkt über aria-pressed stylen — keine zweite Status-Klasse */
.tool-btn[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: light-dark(#ffffff, #151417);
}

@media (forced-colors: active) {
  .tool-btn {
    border-color: ButtonText;
  }
  .tool-btn[aria-pressed="true"] {
    background: Highlight;
    border-color: Highlight;
    color: HighlightText;
  }
}

.sample {
  inline-size: 100%;
  margin: 0;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Live-Vorschau reagiert rein per :has() auf aria-pressed */
.fg-demo:has(#fg-bold[aria-pressed="true"]) .sample { font-weight: 800; }
.fg-demo:has(#fg-italic[aria-pressed="true"]) .sample { font-style: italic; }
.fg-demo:has(#fg-code[aria-pressed="true"]) .sample {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.82rem;
}
.fg-demo:has(#fg-quote[aria-pressed="true"]) .sample {
  border-inline-start: 4px solid var(--accent);
  padding-inline-start: 0.9rem;
}

.footer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.74rem;
  color: var(--muted);
}

.next-stop {
  padding: 0.32rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font: 600 0.75rem / 1 inherit;
  cursor: pointer;
}

.next-stop:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.status-msg {
  margin: 0;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  color: var(--muted);
}`,
    html: `<div class="fg-demo" id="fg-demo">
  <div class="toolbar" role="toolbar" focusgroup="toolbar wrap" aria-label="Textformatierung" aria-controls="fg-preview">
    <div class="tool-group" role="group" aria-label="Schriftstil">
      <button type="button" class="tool-btn" id="fg-bold" aria-pressed="true">Fett</button>
      <button type="button" class="tool-btn" id="fg-italic" aria-pressed="false">Kursiv</button>
      <button type="button" class="tool-btn" id="fg-code" aria-pressed="false">Code</button>
      <button type="button" class="tool-btn" id="fg-quote" aria-pressed="false">Zitat</button>
    </div>
    <span role="separator" aria-orientation="vertical"></span>
    <button type="button" class="tool-btn" id="fg-reset">Reset</button>
  </div>

  <p class="sample" id="fg-preview">
    Per Tab in die Toolbar, mit ← / → wechseln, per Enter umschalten und mit Tab direkt weiter.
  </p>

  <div class="footer-row">
    <button type="button" class="next-stop">Nächster Tab-Stopp</button>
    <p class="status-msg" role="status" id="fg-status"
      data-native="Nativ aktiv: focusgroup"
      data-fallback="Fallback aktiv (Roving Tabindex)"
      data-reset="Formatierung zurückgesetzt"></p>
  </div>
</div>

<script>
  const bar = document.querySelector('#fg-demo [role="toolbar"]');
  const status = document.getElementById('fg-status');
  const items = [...bar.querySelectorAll('button')];
  const toggles = items.filter((b) => b.hasAttribute('aria-pressed'));
  const nativeFg = 'focusGroup' in HTMLElement.prototype;

  status.textContent = nativeFg ? status.dataset.native : status.dataset.fallback;

  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.id === 'fg-reset') {
      toggles.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      status.textContent = status.dataset.reset;
    } else if (btn.hasAttribute('aria-pressed')) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
    }
  });

  if (!nativeFg) {
    items.forEach((b, i) => (b.tabIndex = i ? -1 : 0));
    bar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) items.forEach((b) => (b.tabIndex = b === target ? 0 : -1));
    });
    bar.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(bar).direction === 'rtl';
      const steps = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
      let next = null;
      if (e.key in steps) next = (idx + steps[e.key] + items.length) % items.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = items.length - 1;
      if (next !== null) {
        e.preventDefault();
        items[next].focus();
      }
    });
  }
</script>`
  },
  {
    id: 'customizable-select',
    title: 'Stylbares <select> (appearance: base-select)',
    category: 'ui',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · Customizable Select',
      url: 'https://developer.chrome.com/blog/a-customizable-select'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 135+ · Safari 27+',
    warning: {
      title: 'Hinweis — Noch nicht in allen Browsern',
      text: 'Stylbares <select> (appearance: base-select, ::picker(select) & <selectedcontent>) funktioniert nativ in Chrome 135+, Edge 135+ und Safari 27+ — in Firefox noch nicht. Nicht unterstützte Browser degradieren automatisch und sauber auf das native System-Dropdown.',
      linkLabel: 'Browser-Support auf Can I use (base-select) prüfen',
      url: 'https://caniuse.com/mdn-css_properties_appearance_base-select'
    },
    oneliner: 'select, ::picker(select) { appearance: base-select; }',
    summary: 'Mit appearance: base-select auf <select> und ::picker(select) lässt sich ein natives Dropdown samt SVG-Icons, Beschreibungen, eigenem Pfeil (::picker-icon) und animiertem Top-Layer-Menü gestalten — ohne Tastatursteuerung, Formular-Integration oder Barrierefreiheit zu verlieren. <selectedcontent> spiegelt die gewählte Option automatisch in den Button.',
    tip: 'Tipp: Immer sowohl select als auch select::picker(select) auf appearance: base-select setzen! Mit selectedcontent .opt-desc { display: none; } blendest du Zusatzinfos im geschlossenen Zustand aus, während sie im Menü sichtbar bleiben.',
    tags: ['base-select', '::picker(select)', 'selectedcontent', 'select', 'forms', 'css-wrapped-2026', 'ohne js'],
    css: `.demo {
  display: grid;
  gap: 0.75rem;
  align-content: start;
  min-block-size: 270px;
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

@supports (appearance: base-select) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.field {
  display: grid;
  gap: 0.4rem;
  max-inline-size: 340px;
}

.field-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--muted);
}

/* 1. Opt-in auf BOTH: <select> UND ::picker(select) */
select.rich-select,
select.rich-select::picker(select) {
  appearance: base-select;
}

select.rich-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  inline-size: 100%;
  padding: 0.62rem 0.85rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: 500 0.88rem / 1.35 inherit;
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

select.rich-select:hover,
select.rich-select:open {
  border-color: var(--accent);
}

select.rich-select:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Eigenen Dropdown-Pfeil drehen, wenn offen */
select.rich-select::picker-icon {
  color: var(--muted);
  transition: rotate 0.2s ease;
}

select.rich-select:open::picker-icon {
  rotate: 180deg;
  color: var(--accent);
}

/* Im geschlossenen Button nur Icon + Titel zeigen */
select.rich-select selectedcontent {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

select.rich-select selectedcontent .opt-desc {
  display: none;
}

/* 2. Top-Layer-Menü mit Anchor Sizing & @starting-style */
select.rich-select::picker(select) {
  inline-size: anchor-size(width);
  margin-block-start: 0.35rem;
  padding: 0.38rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 18px 40px -12px rgb(0 0 0 / 0.32);
  opacity: 0;
  translate: 0 -6px;
}

@media (prefers-reduced-motion: no-preference) {
  select.rich-select::picker(select) {
    transition: opacity 0.18s ease, translate 0.18s ease,
                overlay 0.18s allow-discrete, display 0.18s allow-discrete;
  }
}

select.rich-select:open::picker(select) {
  opacity: 1;
  translate: 0 0;
}

@starting-style {
  select.rich-select:open::picker(select) {
    opacity: 0;
    translate: 0 -6px;
  }
}

/* 3. Reiche HTML-Optionen inkl. eigenem Checkmark */
select.rich-select option {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0.65rem;
  border-radius: 10px;
  cursor: pointer;
}

select.rich-select option:hover {
  background: var(--surface-2);
}

select.rich-select option:checked {
  background: color-mix(in oklab, var(--accent) 16%, transparent);
  color: var(--text);
}

select.rich-select option:checked .opt-title {
  font-weight: 700;
  color: var(--accent);
}

select.rich-select option::checkmark {
  order: 1;
  margin-inline-start: auto;
  color: var(--accent);
  font-weight: 700;
}

.badge-dot {
  inline-size: 26px;
  block-size: 26px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: color-mix(in oklab, var(--dot, var(--accent)) 18%, transparent);
  color: var(--dot, var(--accent));
}

.opt-copy {
  display: grid;
  gap: 0.08rem;
}

.opt-title {
  font-size: 0.85rem;
  font-weight: 600;
}

.opt-desc {
  font-size: 0.72rem;
  color: var(--muted);
}

.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>appearance: base-select</code>, <code>::picker(select)</code> &amp; <code>&lt;selectedcontent&gt;</code> laufen ohne JS.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>base-select</code> in diesem Browser — aktiv ist der barrierefreie System-<code>&lt;select&gt;</code>-Fallback.
  </div>

  <div class="field">
    <label class="field-label" for="plan-select">Workspace-Tarif wählen</label>
    <select class="rich-select" id="plan-select" name="plan">
      <button>
        <selectedcontent></selectedcontent>
      </button>

      <option value="starter">
        <span class="badge-dot" style="--dot: #0ea5e9" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3v18M3 12h18"/></svg>
        </span>
        <span class="opt-copy">
          <span class="opt-title">Starter<span class="visually-hidden">. </span></span>
          <span class="opt-desc">Kostenlos · Bis 3 Projekte</span>
        </span>
      </option>

      <option value="pro" selected>
        <span class="badge-dot" style="--dot: #8514f5" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </span>
        <span class="opt-copy">
          <span class="opt-title">Pro Studio<span class="visually-hidden">. </span></span>
          <span class="opt-desc">Unbegrenzte Demos &amp; Live-Sync</span>
        </span>
      </option>

      <option value="team">
        <span class="badge-dot" style="--dot: #10b981" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
        </span>
        <span class="opt-copy">
          <span class="opt-title">Team<span class="visually-hidden">. </span></span>
          <span class="opt-desc">Design-System-Tokens &amp; Rollen</span>
        </span>
      </option>

      <option value="enterprise">
        <span class="badge-dot" style="--dot: #f59e0b" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </span>
        <span class="opt-copy">
          <span class="opt-title">Enterprise<span class="visually-hidden">. </span></span>
          <span class="opt-desc">SSO, Audit-Logs &amp; SLA</span>
        </span>
      </option>
    </select>
  </div>
</div>`
  },
  {
    id: 'css-carousel-markers',
    title: 'CSS-Karussell (::scroll-button() & ::scroll-marker)',
    category: 'ui',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · CSS Carousel',
      url: 'https://developer.chrome.com/blog/carousels-with-css'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 135+ · Experimental',
    warning: {
      title: 'Hinweis — Experimental & Chromium-exklusiv',
      text: 'Die CSS-Karussell-Pseudoelemente ::scroll-button(), ::scroll-marker, ::scroll-marker-group und :target-current funktionieren derzeit nur in Chrome 135+ und Edge 135+ (Firefox & Safari unterstützen sie noch nicht). Der Scroll-Snap-Track bleibt überall per Touch, Maus & Tastatur nutzbar; für Browser-übergreifende Produktion empfehlen sich vorerst echte HTML-<button>-Controls.',
      linkLabel: 'Browser-Support auf Can I use (::scroll-marker) prüfen',
      url: 'https://caniuse.com/mdn-css_selectors_scroll-marker'
    },
    oneliner: 'scroll-marker-group: after; ::scroll-button(right) { content: "›" / "Weiter"; }',
    summary: 'Aus einer gewöhnlichen <ul>-Liste baut der Browser mit ::scroll-button(), ::scroll-marker und ::scroll-marker-group ein komplettes Karussell mit Pfeil-Buttons (inkl. automatischem :disabled am Rand), anklickbaren Navigationspunkten und :target-current-Hervorhebung — komplett barrierefrei und mit 0 Zeilen JavaScript.',
    tip: 'Tipp: Gib ::scroll-button() per content: "›" / "Nächster Slide" immer einen zugänglichen Alternativtext! Und nutze :target-current nicht nur über Farbe, sondern zusätzlich über Breite/Form (z. B. Pill-Effekt), damit der aktive Marker für alle sofort erkennbar bleibt.',
    tags: ['::scroll-button', '::scroll-marker', '::scroll-marker-group', ':target-current', 'carousel', 'css-wrapped-2026', 'ohne js'],
    css: `.demo {
  display: grid;
  gap: 0.65rem;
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

@supports selector(::scroll-marker) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

.carousel-shell {
  position: relative;
}

/* 1. Scroll-Snap-Track + Anker + Marker-Gruppe darunter */
.carousel {
  display: flex;
  gap: 0.85rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  scroll-marker-group: after;
  anchor-name: --css-carousel;
  list-style: none;
  margin: 0;
  padding: 0.15rem;
  touch-action: manipulation;
}

@media (prefers-reduced-motion: no-preference) {
  .carousel {
    scroll-behavior: smooth;
  }
}

.slide {
  flex: 0 0 100%;
  scroll-snap-align: center;
  min-block-size: 168px;
  padding: 1.35rem 3.2rem;
  border-radius: 16px;
  border: 1px solid color-mix(in oklab, var(--c) 35%, var(--border));
  background: linear-gradient(
    135deg,
    color-mix(in oklab, var(--c) 22%, var(--surface)),
    var(--surface-2)
  );
  display: grid;
  align-content: center;
  gap: 0.35rem;
}

.slide-num {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--c);
}

.slide h3 {
  font-size: 1.05rem;
  line-height: 1.25;
}

.slide p {
  font-size: 0.82rem;
  color: var(--muted);
}

/* 2. Native Vor/Zurück-Buttons via ::scroll-button() + Anchor Positioning */
.carousel::scroll-button(*) {
  position: absolute;
  position-anchor: --css-carousel;
  inset-block-start: anchor(center);
  translate: 0 -50%;
  inline-size: 34px;
  block-size: 34px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: color-mix(in oklab, var(--surface) 92%, transparent);
  color: var(--text);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  z-index: 2;
  touch-action: manipulation;
  box-shadow: 0 6px 16px -6px rgb(0 0 0 / 0.28);
  transition: opacity 0.18s ease, border-color 0.18s ease, scale 0.15s ease;
}

.carousel::scroll-button(left) {
  inset-inline-start: calc(anchor(start) + 10px);
  content: "‹" / "Vorheriger Slide";
}

.carousel::scroll-button(right) {
  inset-inline-end: calc(anchor(end) + 10px);
  content: "›" / "Nächster Slide";
}

.carousel::scroll-button(*):hover:not(:disabled) {
  border-color: var(--accent);
  scale: 1.06;
}

.carousel::scroll-button(*):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Am Anfang/Ende deaktiviert der Browser den Button automatisch */
.carousel::scroll-button(*):disabled {
  opacity: 0.28;
  cursor: default;
}

/* 3. Marker-Leiste via ::scroll-marker-group */
.carousel::scroll-marker-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.15rem;
  margin-block-start: 0.5rem;
}

/* 4. Einzelne Navigationspunkte inkl. ≥24px Zielgröße */
.slide::scroll-marker {
  content: "";
  inline-size: 24px;
  block-size: 24px;
  border: 7px solid transparent;
  border-radius: 999px;
  background: color-mix(in oklab, var(--muted) 42%, transparent);
  background-clip: padding-box;
  cursor: pointer;
  transition: inline-size 0.22s ease, background-color 0.22s ease;
}

.slide::scroll-marker:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

/* Aktiver Punkt: Farbe UND verbreiterte Pill-Form (WCAG 1.4.1) */
.slide::scroll-marker:target-current {
  inline-size: 38px;
  background: var(--accent);
  background-clip: padding-box;
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: <code>::scroll-button()</code>, <code>::scroll-marker</code> &amp; <code>:target-current</code> steuern das Karussell ohne JS.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Keine CSS-Karussell-Pseudoelemente in diesem Browser — horizontal wischen oder scrollen funktioniert weiterhin nativ.
  </div>

  <section class="carousel-shell" aria-roledescription="carousel" aria-label="CSS-Karussell Showcase">
    <ul class="carousel" tabindex="0">
      <li class="slide" role="group" aria-roledescription="slide" aria-label="1 von 4" style="--c: #8514f5">
        <span class="slide-num">SLIDE 01 / 04</span>
        <h3>Zero-JS Navigation</h3>
        <p>Pfeil-Buttons entstehen direkt aus <code>::scroll-button(left/right)</code> und sperren sich am Rand selbst.</p>
      </li>
      <li class="slide" role="group" aria-roledescription="slide" aria-label="2 von 4" style="--c: #0ea5e9">
        <span class="slide-num">SLIDE 02 / 04</span>
        <h3>Automatische Marker</h3>
        <p>Jedes <code>&lt;li&gt;</code> erzeugt seinen eigenen <code>::scroll-marker</code> in der <code>::scroll-marker-group</code>.</p>
      </li>
      <li class="slide" role="group" aria-roledescription="slide" aria-label="3 von 4" style="--c: #10b981">
        <span class="slide-num">SLIDE 03 / 04</span>
        <h3>Live-Status via :target-current</h3>
        <p>Der aktive Marker wächst automatisch zur Akzent-Pill — synchron zu Klicks, Swipe &amp; Pfeiltasten.</p>
      </li>
      <li class="slide" role="group" aria-roledescription="slide" aria-label="4 von 4" style="--c: #f59e0b">
        <span class="slide-num">SLIDE 04 / 04</span>
        <h3>Sauberes Anchor Positioning</h3>
        <p>Die Scroll-Buttons heften sich per <code>position-anchor</code> exakt an den Rand der Spur.</p>
      </li>
    </ul>
  </section>
</div>`
  }
];
