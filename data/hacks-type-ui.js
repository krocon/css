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
    supportLabel: 'Safari / Chrome Beta',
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
  border: 2px solid #0018a8;
  border-radius: 12px;
  background: var(--surface-2);
  overflow: hidden;
}

.stack.trimmed {
  margin-trim: block;
  border-color: #e00034;
}

.stack p {
  margin-block: 1.4rem;
  margin-inline: 0.75rem;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  background: #0098db;
  color: #fff;
  font-weight: 600;
}

.stack.trimmed p {
  background: #0018a8;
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
    oneliner: 'accent-color: #E57200;',
    summary: 'Färbt native Checkboxen, Radio-Buttons, Range-Slider und Progress-Bars in deiner Markenfarbe — inklusive automatischem Kontrast-Häkchen.',
    tip: 'Tipp: Erspart dir fehleranfällige Custom-Checkbox-Nachbauten und behält 100% native Barrierefreiheit.',
    tags: ['accent-color', 'checkbox', 'radio', 'range', 'slider', 'formular'],
    css: `.controls {
  accent-color: #E57200;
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
  }
];
