export const LAYOUT_HACKS = [
  {
    id: 'super-centered',
    title: 'Super Centered',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'display: grid; place-items: center;',
    summary: 'Zentriert jedes Element horizontal und vertikal perfekt in nur zwei Zeilen — das Ende aller Zentrier-Hacks.',
    tip: 'Tipp: Mit place-items: safe center verhinderst du, dass zu große Inhalte oben abgeschnitten werden.',
    tags: ['zentrieren', 'center', 'grid', 'place-items', 'alignment', '1-liner'],
    css: `.parent {
  display: grid;
  place-items: center;
  min-block-size: 260px;
  border: 2px dashed #0546ff;
  border-radius: 14px;
  background: light-dark(#f6f5f6, #232125);
}

.child {
  padding: 1.25rem 1.75rem;
  border-radius: 12px;
  background: #e90364;
  color: #fff;
  font-weight: 700;
}`,
    html: `<div class="parent">
  <div class="child" contenteditable="true">
    Perfekt zentriert! (Editier mich)
  </div>
</div>`
  },
  {
    id: 'deconstructed-pancake',
    title: 'The Deconstructed Pancake',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'flex: 1 1 150px;',
    summary: 'Karten sitzen nebeneinander und brechen bei schmaler Breite automatisch wie Pfannkuchen untereinander um — ganz ohne Media Queries.',
    tip: 'Tipp: Ändere den ersten Wert von 1 auf 0 (flex: 0 1 150px), wenn Karten nicht auf die volle Breite dehnen sollen.',
    tags: ['flexbox', 'wrap', 'responsive', 'cards', 'pancake', 'ohne media queries'],
    css: `.parent {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

.box {
  /* grow | shrink | basis */
  flex: 1 1 140px;
  padding: 1.5rem 1rem;
  border-radius: 12px;
  background: #e90364;
  color: white;
  font-weight: 700;
  text-align: center;
}`,
    html: `<div class="parent">
  <div class="box">Box 1</div>
  <div class="box">Box 2</div>
  <div class="box">Box 3</div>
</div>`
  },
  {
    id: 'sidebar-says',
    title: 'Sidebar Says',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template-columns: minmax(140px, 25%) 1fr;',
    summary: 'Flexible Sidebar mit sicherer Mindest- und Maximalbreite neben einem fluiden Hauptbereich.',
    tip: 'Tipp: Ziehe rechts am Vorschaurahmen — die Sidebar schrumpft nie unter 140px und wächst nie über 25%.',
    tags: ['sidebar', 'grid', 'minmax', 'layout', 'responsive', 'dashboard'],
    css: `.parent {
  display: grid;
  grid-template-columns: minmax(140px, 25%) 1fr;
  gap: 0.85rem;
  min-block-size: 240px;
}

.sidebar {
  padding: 1rem;
  border-radius: 12px;
  background: #0546ff;
  color: #fff;
  font-weight: 600;
}

.content {
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background: #e90364;
  color: #fff;
}`,
    html: `<div class="parent">
  <aside class="sidebar">
    <strong>Sidebar</strong><br>
    <small>min: 140px<br>max: 25%</small>
  </aside>
  <main class="content">
    <strong>Hauptbereich (1fr)</strong>
    <p>Nimmt immer exakt den restlichen verfügbaren Platz ein.</p>
  </main>
</div>`
  },
  {
    id: 'pancake-stack',
    title: 'Pancake Stack (Sticky Footer)',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template-rows: auto 1fr auto;',
    summary: 'Header und Footer passen sich dem Inhalt an, während der Main-Bereich den gesamten restlichen Platz füllt — der ultimative Sticky Footer.',
    tip: 'Tipp: Auf echten Seiten setze min-block-size: 100dvb (statt 100vh), damit mobile Browser-Leisten nichts abschneiden.',
    tags: ['sticky footer', 'header', 'grid', 'rows', 'page layout', 'dvh'],
    css: `.page {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-block-size: 260px;
  gap: 0.65rem;
}

header {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: #8514f5;
  color: #fff;
  font-weight: 700;
}

main {
  padding: 1rem;
  border-radius: 10px;
  background: #e90364;
  color: #fff;
}

footer {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: #fa2c05;
  color: #fff;
  font-weight: 700;
}`,
    html: `<div class="page">
  <header>Header (auto)</header>
  <main>Main Content (1fr) — füllt immer den verfügbaren Platz.</main>
  <footer>Sticky Footer (auto)</footer>
</div>`
  },
  {
    id: 'classic-holy-grail',
    title: 'Classic Holy Grail Layout',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template: auto 1fr auto / auto 1fr auto;',
    summary: 'Das komplette 5-Zonen-Seitenlayout (Header, Left, Main, Right, Footer) in einer einzigen CSS-Grid-Kurzschreibweise.',
    tip: 'Tipp: Mit grid-column: 1 / 4 spannen Header und Footer automatisch über alle drei Spalten.',
    tags: ['holy grail', 'grid-template', 'page layout', 'sidebar', 'header', 'footer'],
    css: `.grail {
  display: grid;
  grid-template: auto 1fr auto / auto 1fr auto;
  gap: 0.5rem;
  min-block-size: 260px;
  font-size: 0.85rem;
  font-weight: 600;
}

.grail > * {
  padding: 0.75rem;
  border-radius: 10px;
}

header { grid-column: 1 / 4; background: #8514f5; color: #fff; }
.left  { grid-column: 1 / 2; background: #0546ff; color: #fff; }
main   { grid-column: 2 / 3; background: #e90364; color: #fff; }
.right { grid-column: 3 / 4; background: #666666; color: #fff; }
footer { grid-column: 1 / 4; background: #fa2c05; color: #fff; }`,
    html: `<div class="grail">
  <header>Header</header>
  <aside class="left">Left Nav</aside>
  <main>Main Content</main>
  <aside class="right">Right</aside>
  <footer>Footer</footer>
</div>`
  },
  {
    id: '12-span-grid',
    title: '12-Span Grid',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template-columns: repeat(12, 1fr);',
    summary: 'Ein klassisches 12-Spalten-Raster wie in Bootstrap — komplett nativ in einer Zeile CSS ohne Framework.',
    tip: 'Tipp: Mit grid-column: span 4 platzierst du Blöcke relativ, mit 1 / 7 exakt an Rasterlinien.',
    tags: ['12-spalten', 'grid', 'repeat', 'span', 'columns', 'bootstrap ersatz'],
    css: `.grid-12 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 0.6rem;
}

.tile {
  padding: 0.9rem 0.6rem;
  border-radius: 10px;
  color: white;
  font-weight: 700;
  text-align: center;
  font-size: 0.82rem;
}

.span-12 { grid-column: 1 / 13; background: #8514f5; }
.span-6  { grid-column: 1 / 7;  background: #0546ff; }
.span-4  { grid-column: 4 / 9;  background: #fa2c05; }
.span-2  { grid-column: 3 / 5;  background: #e90364; }`,
    html: `<div class="grid-12">
  <div class="tile span-12">Span 12 (1 / 13)</div>
  <div class="tile span-6">Span 6 (1 / 7)</div>
  <div class="tile span-4">Span 5 (4 / 9)</div>
  <div class="tile span-2">Span 2</div>
</div>`
  },
  {
    id: 'ram-auto-fit',
    title: 'RAM (Repeat, Auto-Fit, MinMax)',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));',
    summary: 'Das wohl nützlichste responsive Grid-Pattern überhaupt: Karten passen ihre Spaltenzahl vollautomatisch an jede Breite an.',
    tip: 'Tipp: Nutze minmax(min(140px, 100%), 1fr), damit auf extrem schmalen Screens kein Overflow entsteht. Tausche auto-fit gegen auto-fill für leere Geister-Spalten.',
    tags: ['ram', 'auto-fit', 'auto-fill', 'minmax', 'responsive grid', 'gallery', 'cards'],
    css: `.gallery {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr));
}

.card {
  padding: 1.5rem 1rem;
  border-radius: 12px;
  background: #8514f5;
  color: #fff;
  font-weight: 800;
  text-align: center;
  font-size: 1.1rem;
}

.card:nth-child(2) { background: #0546ff; }
.card:nth-child(3) { background: #fa2c05; }
.card:nth-child(4) { background: #666666; }`,
    html: `<div class="gallery">
  <div class="card">1</div>
  <div class="card">2</div>
  <div class="card">3</div>
  <div class="card">4</div>
</div>`
  },
  {
    id: 'line-up',
    title: 'Line Up (Saubere Karten-Ausrichtung)',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'display: flex; flex-direction: column; justify-content: space-between;',
    summary: 'Hält Header, Text und visuelle Blöcke in Karten mit unterschiedlich langem Text sauber an Ober- und Unterkante ausgerichtet.',
    tip: 'Tipp: Alternativ schiebt margin-block-start: auto nur das letzte Element (z. B. einen CTA-Button) an den Boden.',
    tags: ['cards', 'flexbox', 'space-between', 'alignment', 'cta'],
    css: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.85rem;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.visual {
  block-size: 64px;
  border-radius: 8px;
  background: #0546ff;
}`,
    html: `<div class="cards">
  <article class="card">
    <div>
      <h3>Kurz</h3>
      <p>Nur eine Zeile Text.</p>
    </div>
    <div class="visual"></div>
  </article>
  <article class="card">
    <div>
      <h3>Längerer Titel</h3>
      <p>Deutlich mehr Beschreibungstext, doch das Visual unten schließt bündig ab.</p>
    </div>
    <div class="visual"></div>
  </article>
</div>`
  },
  {
    id: 'clamping-my-style',
    title: 'Clamping My Style',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'inline-size: clamp(220px, 65%, 440px);',
    summary: 'Definiert eine fließende Größe zwischen Minimal- und Maximalwert — perfekt für Container-Breiten, Abstände und Typografie.',
    tip: 'Tipp: clamp(MIN, IDEAL, MAX) ersetzt oft 3–4 Media Queries auf einen Schlag.',
    tags: ['clamp', 'fluid', 'width', 'responsive', 'sizing'],
    css: `.wrapper {
  display: grid;
  place-items: center;
  min-block-size: 220px;
}

.card {
  inline-size: clamp(200px, 65%, 420px);
  padding: 1.25rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 2px solid var(--accent);
}

.visual {
  block-size: 72px;
  margin-block: 0.75rem;
  border-radius: 10px;
  background: var(--accent);
}`,
    html: `<div class="wrapper">
  <article class="card">
    <h3>Fluid Clamp Card</h3>
    <div class="visual"></div>
    <p>Mindestens 200px, ideal 65%, maximal 420px breit.</p>
  </article>
</div>`
  },
  {
    id: 'respect-for-aspect',
    title: 'Respect for Aspect',
    category: 'layout',
    source: '1linelayouts',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'aspect-ratio: 16 / 9;',
    summary: 'Erzwingt ein festes Seitenverhältnis für Videos, Bilder oder Karten — ganz ohne den alten Padding-Top-Prozent-Hack.',
    tip: 'Tipp: Reserviert sofort Platz im Layout und verhindert Cumulative Layout Shift (CLS) beim Laden von Bildern.',
    tags: ['aspect-ratio', 'video', '16/9', 'cls', 'responsive', 'media'],
    css: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  align-items: start;
}

.media {
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: white;
  font-weight: 800;
  font-size: 1.1rem;
}

.ratio-16-9 {
  aspect-ratio: 16 / 9;
  background: #0546ff;
}

.ratio-1-1 {
  aspect-ratio: 1 / 1;
  background: #3d8bff;
}`,
    html: `<div class="grid">
  <div class="media ratio-16-9">16 / 9</div>
  <div class="media ratio-1-1">1 / 1</div>
</div>`
  },
  {
    id: 'css-subgrid',
    title: 'Subgrid — Perfekte Karten-Zeilen',
    category: 'layout',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'grid-template-rows: subgrid; grid-row: span 3;',
    summary: 'Löst das „Ragged-Edge“-Problem: Titel, Text und Buttons mehrerer Karten richten sich über das Eltern-Grid exakt auf derselben Linie aus.',
    tip: 'Tipp: Gib dem Kind grid-row: span N (Anzahl der inneren Abschnitte) plus display: grid und grid-template-rows: subgrid.',
    tags: ['subgrid', 'grid', 'cards', 'alignment', 'modern-css-60s'],
    css: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.85rem;
}

.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid;
  gap: 0.5rem;
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.card h3 { font-size: 1rem; }
.card p  { font-size: 0.85rem; color: var(--muted); }
.card button {
  padding: 0.45rem 0.75rem;
  border-radius: 8px;
  border: none;
  background: var(--accent);
  color: white;
  font-weight: 600;
}`,
    html: `<div class="cards">
  <article class="card">
    <h3>Starter</h3>
    <p>Kurzer Text.</p>
    <button>Wählen</button>
  </article>
  <article class="card">
    <h3>Pro Team Plan mit zwei Zeilen Titel</h3>
    <p>Viel ausführlichere Beschreibung, und trotzdem sitzen Titel &amp; Buttons exakt auf gleicher Höhe!</p>
    <button>Wählen</button>
  </article>
</div>`
  },
  {
    id: 'container-queries',
    title: 'Container Queries (@container)',
    category: 'layout',
    source: 'modern-css-60s',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'container-type: inline-size; @container (inline-size > 380px) { … }',
    summary: 'Komponenten reagieren auf ihre eigene Container-Breite statt auf den Viewport — ziehe am Preview-Handle und sieh den Wechsel!',
    tip: 'Tipp: Mit cqi (Container Query Inline) skalierst du sogar Schriftgrößen relativ zur Kartenbreite: clamp(1rem, 4cqi, 1.8rem).',
    tags: ['container queries', '@container', 'cqi', 'responsive', 'komponenten'],
    css: `.card-wrapper {
  container: profile / inline-size;
}

.profile-card {
  display: grid;
  gap: 0.85rem;
  padding: 1rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.avatar {
  inline-size: 64px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
}

.profile-card h3 {
  font-size: clamp(1rem, 4.5cqi, 1.5rem);
}

@container profile (inline-size > 360px) {
  .profile-card {
    grid-template-columns: auto 1fr;
    align-items: center;
    background: light-dark(#f6f5f6, #232125);
  }
}`,
    html: `<div class="card-wrapper">
  <article class="profile-card">
    <div class="avatar">CQ</div>
    <div>
      <h3>Container-Aware Card</h3>
      <p>Ziehe die Vorschau unter 360px: Das Layout kippt automatisch von horizontal auf vertikal!</p>
    </div>
  </article>
</div>`
  },
  {
    id: 'multicol-count-gap',
    title: 'Multi-Column: Spalten & Abstand',
    category: 'layout',
    source: 'w3schools-multicol',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'column-count: 3; column-gap: 2.5rem;',
    summary: 'Teilt Fließtext wie in einer Zeitung automatisch in mehrere gleichmäßige Spalten mit definiertem Zwischenraum.',
    tip: 'Tipp: Teste column-count: 2 oder 4 und ändere column-gap (Standard ist 1em), um den Lesefluss direkt zu vergleichen.',
    tags: ['multiple columns', 'multicol', 'column-count', 'column-gap', 'zeitung', 'spalten', 'w3schools'],
    css: `.newspaper {
  column-count: 3;
  column-gap: 2.25rem;
  padding: 1.15rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.88rem;
  text-align: justify;
  hyphens: auto;
}`,
    html: `<article class="newspaper">
  CSS Multiple Columns verwandelt lange Textabschnitte ohne zusätzliche Wrapper in ein klassisches Zeitungs-Layout. Der Browser verteilt den gesamten Inhalt automatisch möglichst gleichmäßig auf die gewünschte Anzahl an Spalten. Mit <code>column-gap</code> steuerst du den Weißraum zwischen den einzelnen Textbahnen — ideal für Magazine, Glossare oder kompakte Artikelansichten.
</article>`
  },
  {
    id: 'multicol-rule',
    title: 'Multi-Column: Trennlinien (column-rule)',
    category: 'layout',
    source: 'w3schools-multicol',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'column-rule: 2px dashed var(--accent);',
    summary: 'Zeichnet eine Trennlinie exakt in der Mitte zwischen den Spalten — über Einzel-Properties oder die kompakte Shorthand-Syntax.',
    tip: 'Tipp: column-rule nimmt keinen eigenen Layout-Platz ein. Probiere auch solid, dotted, double oder groove als column-rule-style!',
    tags: ['multiple columns', 'multicol', 'column-rule', 'column-rule-style', 'column-rule-width', 'column-rule-color', 'trennlinie', 'w3schools'],
    css: `.demo-stack {
  display: grid;
  gap: 0.9rem;
}

.article-longhand {
  column-count: 3;
  column-gap: 2rem;
  column-rule-style: solid;
  column-rule-width: 2px;
  column-rule-color: var(--accent);
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  font-size: 0.84rem;
}

.article-shorthand {
  column-count: 3;
  column-gap: 2rem;
  /* Shorthand: width | style | color */
  column-rule: 3px double #e90364;
  padding: 1rem;
  border-radius: 12px;
  background: var(--surface-2);
  font-size: 0.84rem;
}`,
    html: `<div class="demo-stack">
  <div class="article-longhand">
    <strong>Einzel-Properties:</strong> <code>column-rule-style</code>, <code>column-rule-width</code> und <code>column-rule-color</code> lassen sich unabhängig voneinander setzen und überschreiben.
  </div>
  <div class="article-shorthand">
    <strong>Shorthand:</strong> Mit <code>column-rule: 3px double #e90364</code> definierst du Breite, Stil und Farbe elegant in einer einzigen Zeile — genau wie bei <code>border</code>.
  </div>
</div>`
  },
  {
    id: 'multicol-span',
    title: 'Multi-Column: Überschrift über alle Spalten',
    category: 'layout',
    source: 'w3schools-multicol',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'column-span: all;',
    summary: 'Lässt Überschriften, Teaser oder Zitate über sämtliche Spalten hinweg durchlaufen, während der Text darunter mehrspaltig weiterfließt.',
    tip: 'Tipp: Setze column-span: none auf das h2, um zu sehen, wie die Überschrift sofort wieder in die erste Spalte rutscht.',
    tags: ['multiple columns', 'multicol', 'column-span', 'headline', 'zeitung', 'magazin', 'w3schools'],
    css: `.magazine {
  column-count: 3;
  column-gap: 1.75rem;
  column-rule: 1px solid var(--border);
  padding: 1.15rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.85rem;
}

.magazine h2 {
  column-span: all;
  margin-block-end: 0.85rem;
  padding-block-end: 0.5rem;
  border-block-end: 2px solid var(--accent);
  font-size: 1.15rem;
}

.pull-quote {
  column-span: all;
  margin-block: 0.85rem;
  padding: 0.65rem 0.9rem;
  border-inline-start: 4px solid #e90364;
  border-radius: 8px;
  background: var(--surface);
  font-weight: 600;
}`,
    html: `<article class="magazine">
  <h2>Schlagzeile über alle drei Spalten</h2>
  <p>Mit <code>column-span: all</code> durchbricht ein Element den Spaltenfluss und spannt sich über die gesamte Container-Breite. Der vorherige Text wird oberhalb sauber balanciert.</p>
  <blockquote class="pull-quote">„Auch Zwischenzitate oder Info-Banner können alle Spalten überspannen.“</blockquote>
  <p>Direkt danach setzt der Browser den mehrspaltigen Lesefluss nahtlos fort — ganz ohne verschachtelte Grid- oder Flex-Container.</p>
</article>`
  },
  {
    id: 'multicol-width',
    title: 'Multi-Column: Responsive Spaltenbreite',
    category: 'layout',
    source: 'w3schools-multicol',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'column-width: 145px; column-gap: 1.5rem;',
    summary: 'Legt die optimale Mindestbreite pro Spalte fest — der Browser berechnet die Spaltenanzahl je nach verfügbarem Platz vollautomatisch.',
    tip: 'Tipp: Ziehe rechts am Vorschaurahmen! Alternativ kombiniert die Shorthand columns: 3 145px Maximalzahl und Mindestbreite.',
    tags: ['multiple columns', 'multicol', 'column-width', 'columns', 'responsive', 'ohne media queries', 'w3schools'],
    css: `.auto-columns {
  /* Mindestbreite pro Spalte — Anzahl passt sich automatisch an */
  column-width: 145px;
  column-gap: 1.5rem;
  column-rule: 1px dotted var(--accent);
  padding: 1.1rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.86rem;
}

.auto-columns h3 {
  column-span: all;
  margin-block-end: 0.65rem;
  font-size: 1rem;
  color: var(--accent);
}`,
    html: `<section class="auto-columns">
  <h3>Ziehe den Preview-Handle schmaler &amp; breiter</h3>
  <p>Statt eine starre Spaltenzahl vorzugeben, definiert <code>column-width: 145px</code> eine optimale Mindestbreite. Auf breiten Bildschirmen entstehen automatisch 3 oder 4 Spalten.</p>
  <p>Wird der Container schmaler, reduziert der Browser die Spaltenanzahl stufenlos bis auf eine einzelne Spalte — komplett ohne Media Queries.</p>
</section>`
  },
  {
    id: 'multicol-masonry-break',
    title: 'Multi-Column: Karten-Masonry (break-inside)',
    category: 'layout',
    source: 'w3schools-multicol',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'columns: 3 130px; break-inside: avoid;',
    summary: 'Kombiniert die columns-Shorthand mit break-inside: avoid, damit unterschiedlich hohe Karten sauber in Spalten fließen, ohne zerrissen zu werden.',
    tip: 'Tipp: Entferne break-inside: avoid testweise — sofort siehst du, wie Karten mitten durchgeschnitten und auf zwei Spalten verteilt werden.',
    tags: ['multiple columns', 'multicol', 'columns', 'break-inside', 'masonry', 'cards', 'pinterest', 'w3schools'],
    css: `.masonry {
  /* Shorthand: max column-count | min column-width */
  columns: 3 130px;
  column-gap: 0.8rem;
}

.note {
  break-inside: avoid;
  margin-block-end: 0.8rem;
  padding: 0.85rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.83rem;
}

.note strong {
  display: block;
  margin-block-end: 0.25rem;
  color: var(--accent);
}`,
    html: `<div class="masonry">
  <article class="note">
    <strong>Notiz 1</strong>
    Kurz und knackig.
  </article>
  <article class="note">
    <strong>Notiz 2</strong>
    Diese Karte hat deutlich mehr Inhalt, damit man den versetzten Masonry-Fluss sofort erkennen kann.
  </article>
  <article class="note">
    <strong>Notiz 3</strong>
    Dank <code>break-inside: avoid</code> bleibt jede Karte komplett zusammen.
  </article>
  <article class="note">
    <strong>Notiz 4</strong>
    Mittellanger Text für eine abwechslungsreiche Spaltenhöhe.
  </article>
  <article class="note">
    <strong>Notiz 5</strong>
    Funktioniert in allen Browsern ohne JavaScript.
  </article>
</div>`
  },
  {
    id: 'object-fit-image-control',
    title: 'object-fit: cover vs. contain & fill',
    category: 'layout',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=533s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'img { width: 100%; height: 100%; object-fit: cover; }',
    summary: 'Sobald ein <img> feste Breite und Höhe bekommt, verzerrt der Standardwert fill das Motiv. object-fit: cover schneidet das Bild proportional und randfüllend zu, während contain das gesamte Bild unverzerrt in den Rahmen einpasst — ganz ohne Wrapper-Div oder background-image.',
    tip: 'Tipp: Vergleiche unten fill (verzerrt), cover (füllt den Hochkant-Rahmen sauber) und contain (komplettes Motiv)! Mit object-position: 20% 50% verschiebst du bei cover zusätzlich den Bildausschnitt.',
    tags: ['object-fit', 'cover', 'contain', 'images', 'aspect-ratio', 'developedbyed'],
    css: `.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.frame {
  display: grid;
  gap: 0.4rem;
  justify-items: center;
}

.frame img {
  inline-size: 100%;
  block-size: 168px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  display: block;
}

.is-fill    { object-fit: fill; }
.is-cover   { object-fit: cover; }
.is-contain { object-fit: contain; }

.frame code {
  font-size: 0.74rem;
  font-weight: 600;
}

.frame small {
  font-size: 0.72rem;
  color: var(--muted);
}`,
    html: `<div class="cards">
  <figure class="frame" style="margin:0">
    <img class="is-fill" src="./assets/cover-ember.webp" alt="Ember mit object-fit: fill">
    <code>fill</code>
    <small>Standard (verzerrt)</small>
  </figure>

  <figure class="frame" style="margin:0">
    <img class="is-cover" src="./assets/cover-ember.webp" alt="Ember mit object-fit: cover">
    <code>cover</code>
    <small>Proportional voll</small>
  </figure>

  <figure class="frame" style="margin:0">
    <img class="is-contain" src="./assets/cover-ember.webp" alt="Ember mit object-fit: contain">
    <code>contain</code>
    <small>Komplettes Bild</small>
  </figure>
</div>`
  },
  {
    id: 'dynamic-viewport-units',
    title: '100dvh / svh / lvh — Mobile Viewport-Höhe',
    category: 'layout',
    source: 'cssnippets-8-pro-tips',
    sourceLink: {
      label: 'CSSnippets',
      url: 'https://www.youtube.com/watch?v=gDCDhJTx0iI&t=16s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.hero { min-block-size: 100vh; min-block-size: 100dvh; /* oder 100svh gegen Scroll-Sprünge */ }',
    summary: 'Auf Smartphones ragt das klassische 100vh oft hinter die Browser-Adressleiste, sodass CTA-Buttons abgeschnitten werden. Die neuen Viewport-Einheiten lösen das gezielt: 100svh misst immer den kleinsten sicheren Bereich (Leiste sichtbar), 100lvh den größten (Leiste versteckt) und 100dvh passt sich dynamisch an.',
    tip: 'Tipp: Schalte oben die mobile Browser-Leiste ein/aus und beobachte, wie 100vh abschneidet, während 100dvh dynamisch mitwächst und 100svh ruhig bleibt! Für Hero-Sektionen ohne Scroll-Ruckeln auf iOS/Android ist 100svh oft die ruhigste Wahl.',
    tags: ['dvh', 'svh', 'lvh', 'viewport', 'mobile', 'hero', 'cssnippets'],
    css: `.demo {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.phones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
  inline-size: min(440px, 100%);
}

/* Simuliert ein Smartphone mit ein-/ausklappbarer Adressleiste */
.phone {
  --bar: 28px;
  position: relative;
  block-size: 184px;
  border-radius: 16px;
  border: 2px solid var(--border);
  background: var(--surface-2);
  overflow: hidden;
}

.demo:has(.bar-toggle:not(:checked)) .phone {
  --bar: 0px;
}

.chrome {
  position: relative;
  z-index: 2;
  block-size: var(--bar);
  background: light-dark(#cbd5e1, #334155);
  color: var(--text);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.62rem;
  display: grid;
  place-items: center;
  overflow: hidden;
  transition: block-size 0.3s ease;
}

.hero-box {
  padding: 0.5rem;
  color: #ffffff;
  font-size: 0.72rem;
  display: grid;
  align-content: space-between;
  transition: block-size 0.3s ease;
}

/* 100vh: immer maximale Höhe -> Button rutscht unter die Leiste */
.u-vh  { block-size: 180px; background: linear-gradient(155deg, #ef4444, #991b1b); }
/* 100dvh: passt sich live an die sichtbare Höhe (180px - Leiste) an */
.u-dvh { block-size: calc(180px - var(--bar)); background: linear-gradient(155deg, #4f46e5, #7c3aed); }
/* 100svh: immer sicher für die kleinste Viewport-Höhe (kein Springen) */
.u-svh { block-size: 152px; background: linear-gradient(155deg, #0d9488, #047857); }

.cta-chip {
  justify-self: center;
  padding: 0.22rem 0.5rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.24);
  font-weight: 700;
  font-size: 0.66rem;
}`,
    html: `<div class="demo">
  <label class="ctrl">
    <input type="checkbox" class="bar-toggle" checked>
    <span>Mobile Browser-Adressleiste sichtbar</span>
  </label>

  <div class="phones">
    <div class="phone">
      <div class="chrome">url.dev</div>
      <div class="hero-box u-vh">
        <strong>100vh</strong>
        <span class="cta-chip">Abgeschnitten!</span>
      </div>
    </div>

    <div class="phone">
      <div class="chrome">url.dev</div>
      <div class="hero-box u-dvh">
        <strong>100dvh</strong>
        <span class="cta-chip">Passt sich an</span>
      </div>
    </div>

    <div class="phone">
      <div class="chrome">url.dev</div>
      <div class="hero-box u-svh">
        <strong>100svh</strong>
        <span class="cta-chip">Immer stabil</span>
      </div>
    </div>
  </div>
</div>`
  },
  {
    id: 'css-grid-lanes',
    title: 'Grid Lanes — Natives CSS-Masonry (display: grid-lanes)',
    category: 'layout',
    source: 'csstricks-grid-lanes',
    sourceLink: {
      label: 'CSS-Tricks · Masonry Layout is Now grid-lanes',
      url: 'https://css-tricks.com/masonry-layout-is-now-grid-lanes/'
    },
    support: 'experimental',
    supportLabel: 'Experimental · Nur Safari / Flags',
    warning: {
      title: 'Warnung — Experimentell & sehr geringer Browser-Support!',
      text: 'display: grid-lanes ist noch kein Baseline-Feature: Aktuell unterstützt nur neues Safari die Syntax nativ — Chrome, Edge und Firefox bieten im Standard-Release noch keinen Support (nur hinter Experimental-Flags, sehr geringe weltweite Verbreitung). Nicht ohne @supports-Fallback produktiv einsetzen!',
      linkLabel: 'Browser-Support auf Can I use (css-grid-lanes) prüfen',
      url: 'https://caniuse.com/css-grid-lanes'
    },
    oneliner: 'display: grid-lanes; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: 0.75rem;',
    summary: 'Die offizielle CSSWG-Syntax für echtes Pinterest-/Waterfall-Masonry ohne JavaScript: Mit display: grid-lanes fließen unterschiedlich hohe Karten von links nach rechts in die jeweils kürzeste Bahn — anders als bei Multi-Column (A17) bleibt die natürliche Lesereihenfolge erhalten, und Highlight-Karten können per grid-column: span 2 mehrere Bahnen überspannen.',
    tip: 'Tipp: Ziehe am rechten Vorschau-Handle! Mit flow-tolerance / fit-tolerance (Standard: 1em) lässt sich feinjustieren, ab welcher Höhendifferenz Karten die Bahn wechseln, damit die Tab- und Lesereihenfolge nachvollziehbar bleibt. Für produktiven Einsatz heute nutze A17 (Multi-Column) oder das CSS-Grid-Fallback per @supports.',
    tags: ['grid-lanes', 'masonry', 'waterfall', 'grid', 'experimental', 'caniuse', 'css-tricks'],
    css: `.demo {
  display: grid;
  gap: 0.75rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.5rem 0.75rem;
  border-radius: 10px;
  font-size: 0.76rem;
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

@supports (display: grid-lanes) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

/* 1. Progressives Fallback: normales CSS Grid (behält Lesereihenfolge) */
.lanes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(118px, 100%), 1fr));
  align-items: start;
  gap: 0.75rem;
}

/* 2. Natives CSS Grid Lanes — packt Karten dicht in die kürzeste Bahn */
@supports (display: grid-lanes) {
  .lanes {
    display: grid-lanes;
    align-items: stretch;
  }
}

.card {
  display: grid;
  gap: 0.45rem;
  padding: 0.75rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  font-size: 0.78rem;
}

.card strong {
  font-size: 0.84rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
}

.num {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  padding: 0.08rem 0.36rem;
  border-radius: 6px;
  background: var(--surface);
  border: 1px solid var(--border);
  color: var(--accent);
}

.card p {
  color: var(--muted);
  line-height: 1.45;
}

.visual {
  border-radius: 8px;
  background: linear-gradient(145deg, #0546ff, #8514f5);
}

.v-tall   { block-size: 92px; background: linear-gradient(145deg, #8514f5, #e90364); }
.v-medium { block-size: 56px; background: linear-gradient(145deg, #0546ff, #3d8bff); }
.v-warm   { block-size: 68px; background: linear-gradient(145deg, #fa2c05, #e90364); }

/* Karten können auch über mehrere Bahnen spannen — unmöglich bei columns! */
@media (width >= 300px) {
  .card.wide {
    grid-column: span 2;
    border-color: var(--accent);
  }
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: Dein Browser unterstützt <code>display: grid-lanes</code> — Karten packen ohne Zeilenlücken.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>display: grid-lanes</code> in diesem Browser — aktiv ist der CSS-Grid-Fallback (Zeilenlücken unter kurzen Karten sichtbar).
  </div>

  <div class="lanes">
    <article class="card">
      <strong><span>Kurz</span><span class="num">01</span></strong>
      <p>Kompakte Notiz direkt am Start.</p>
    </article>

    <article class="card">
      <div class="visual v-tall" aria-hidden="true"></div>
      <strong><span>Hochformat</span><span class="num">02</span></strong>
      <p>Deutlich höhere Karte — in normalem Grid entsteht daneben eine große Lücke.</p>
    </article>

    <article class="card">
      <strong><span>Mittel</span><span class="num">03</span></strong>
      <p>Fließt von links nach rechts statt wie bei Multi-Column von oben nach unten.</p>
    </article>

    <article class="card">
      <div class="visual v-medium" aria-hidden="true"></div>
      <strong><span>Nachrücker</span><span class="num">04</span></strong>
      <p>Rückt mit <code>grid-lanes</code> direkt unter Karte 01 auf.</p>
    </article>

    <article class="card wide">
      <strong><span>Span 2 Bahnen</span><span class="num">05</span></strong>
      <p><code>grid-column: span 2</code> funktioniert nahtlos mitten im Masonry-Fluss — ein riesiger Vorteil gegenüber <code>columns</code>.</p>
    </article>

    <article class="card">
      <div class="visual v-warm" aria-hidden="true"></div>
      <strong><span>Karte 6</span><span class="num">06</span></strong>
      <p>Sucht sich automatisch die aktuell kürzeste Bahn.</p>
    </article>

    <article class="card">
      <strong><span>Abschluss</span><span class="num">07</span></strong>
      <p>Sauberes Progressive Enhancement per <code>@supports</code>.</p>
    </article>
  </div>
</div>`
  },
  {
    id: 'css-gap',
    title: 'CSS Gap Decorations — Trennlinien im Grid-Gap (row-rule & column-rule)',
    category: 'layout',
    source: 'edge-css-gap-decorations',
    sourceLink: {
      label: 'Microsoft Edge · CSS Gap Decorations Playground',
      url: 'https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 149+ · Experimental',
    warning: {
      title: 'Warnung — Experimentell & eingeschränkter Browser-Support!',
      text: 'CSS Gap Decorations (row-rule, column-rule im Grid/Flex, rule-break, rule-inset, rule-overlap) sind noch kein Baseline-Feature: Aktuell unterstützen nur Chrome 149+ und Edge 149+ die Eigenschaften nativ — Firefox und Safari bieten noch keinen Support. Produktiv immer per @supports absichern!',
      linkLabel: 'Browser-Support auf Can I use (gap-decorations) prüfen',
      url: 'https://caniuse.com/gap-decorations'
    },
    oneliner: 'row-rule: 3px solid #8514f5; column-rule: 3px solid #0546ff; rule-break: intersection; rule-inset: 4px;',
    summary: 'Zeichnet Trennlinien direkt in die Lücken (gap) von CSS Grid, Flexbox und Multi-Column — ganz ohne Extra-DIVs, Pseudo-Elemente oder Border-Hacks. Mit row-rule, column-rule, rule-break, rule-inset und rule-overlap lassen sich Kreuzungen, Spanning-Items und Linien-Überlappungen exakt steuern.',
    tip: 'Tipp: Teste rule-break (normal, intersection, none), rule-overlap, Linien-Stil, gap und rule-inset direkt links — und probiere noch mehr Kombinationen im offiziellen Microsoft Edge Playground (https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html)!',
    tags: ['css-gap', 'gap decorations', 'gap', 'row-rule', 'column-rule', 'rule-break', 'rule-inset', 'rule-overlap', 'grid', 'trennlinien', 'experimental'],
    css: `body {
  padding: 0.8rem;
}

.demo {
  --gap-size: 18px;
  --rule-inset: 0px;
  --rule-style: solid;
  --rule-width: 3px;
  --rule-break: normal;
  --rule-overlap: row-over-column;
  display: grid;
  gap: 0.55rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.36rem 0.62rem;
  border-radius: 9px;
  font-size: 0.72rem;
  font-weight: 600;
  line-height: 1.35;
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

@supports (row-rule: 2px solid black) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

/* 1. Grid-Container mit nativen CSS Gap Decorations */
.gap-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--gap-size);
  padding: 0.7rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);

  row-rule: var(--rule-width) var(--rule-style) #8514f5;
  column-rule: var(--rule-width) var(--rule-style) #0546ff;
  rule-break: var(--rule-break);
  rule-inset: var(--rule-inset);
  rule-overlap: var(--rule-overlap);
}

.cell {
  display: grid;
  gap: 0.08rem;
  padding: 0.44rem 0.62rem;
  border-radius: 9px;
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  font-size: 0.76rem;
}

.cell strong {
  font-size: 0.79rem;
}

.cell span {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.66rem;
  color: var(--muted);
}

.cell.span-2 {
  grid-column: span 2;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
}

/* 2. Fallback für Browser ohne CSS Gap Decorations */
@supports not (row-rule: 2px solid black) {
  .cell {
    border: 1px solid var(--border);
  }
}

/* Optionen rein per CSS :has() umschalten */
.demo:has(input[name="brk"][value="intersection"]:checked) { --rule-break: intersection; }
.demo:has(input[name="brk"][value="none"]:checked)         { --rule-break: none; }

.demo:has(input[name="stl"][value="dashed"]:checked) { --rule-style: dashed; }
.demo:has(input[name="stl"][value="dotted"]:checked) { --rule-style: dotted; --rule-width: 4px; }
.demo:has(input[name="stl"][value="double"]:checked) { --rule-style: double; --rule-width: 6px; }

.demo:has(input[name="ovl"][value="column-over-row"]:checked) { --rule-overlap: column-over-row; }

.controls {
  display: grid;
  gap: 0.42rem;
  padding: 0.64rem 0.76rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.ctrl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.28rem 0.48rem;
}

.ctrl-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  min-inline-size: 74px;
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.26rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.26rem;
  padding: 0.16rem 0.46rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.69rem;
  cursor: pointer;
}

.pill input {
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

.pill:has(input:checked) {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  font-weight: 600;
}

.pill:has(input:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.sliders {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.5rem 0.9rem;
}

.slider-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.5rem;
}

.slider-row input[type="range"] {
  inline-size: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.slider-row input[type="range"]:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.slider-row output {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  min-inline-size: 4ch;
  text-align: end;
}

.readout {
  display: block;
  padding: 0.45rem 0.65rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.71rem;
  line-height: 1.5;
  overflow-x: auto;
  white-space: nowrap;
}

.playground-link {
  font-size: 0.74rem;
  color: var(--muted);
}

.playground-link a {
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}`,
    html: `<div class="demo" id="gap-demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: Dein Browser unterstützt <code>row-rule</code>, <code>column-rule</code>, <code>rule-break</code> &amp; <code>rule-inset</code> im Grid.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Keine nativen CSS Gap Decorations in diesem Browser — aktiv ist der Grid-Fallback mit Zellrahmen.
  </div>

  <div class="gap-grid">
    <div class="cell"><strong>01 · Intro</strong><span>1 Spalte</span></div>
    <div class="cell span-2"><strong>02 · Feature-Banner</strong><span>grid-column: span 2</span></div>
    <div class="cell"><strong>03 · Spalte A</strong><span>Kreuzung</span></div>
    <div class="cell"><strong>04 · Spalte B</strong><span>Mitte</span></div>
    <div class="cell"><strong>05 · Spalte C</strong><span>Rechts</span></div>
    <div class="cell span-2"><strong>06 · Zusammenfassung</strong><span>grid-column: span 2</span></div>
    <div class="cell"><strong>07 · Fazit</strong><span>1 Spalte</span></div>
  </div>

  <div class="controls">
    <div class="ctrl-row">
      <span class="ctrl-label"><code>rule-break</code></span>
      <div class="radio-group" role="radiogroup" aria-label="rule-break wählen">
        <label class="pill"><input type="radio" name="brk" value="normal" checked>normal</label>
        <label class="pill"><input type="radio" name="brk" value="intersection">intersection</label>
        <label class="pill"><input type="radio" name="brk" value="none">none</label>
      </div>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label">Stil</span>
      <div class="radio-group" role="radiogroup" aria-label="Linienstil wählen">
        <label class="pill"><input type="radio" name="stl" value="solid" checked>solid</label>
        <label class="pill"><input type="radio" name="stl" value="dashed">dashed</label>
        <label class="pill"><input type="radio" name="stl" value="dotted">dotted</label>
        <label class="pill"><input type="radio" name="stl" value="double">double</label>
      </div>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label"><code>rule-overlap</code></span>
      <div class="radio-group" role="radiogroup" aria-label="rule-overlap wählen">
        <label class="pill"><input type="radio" name="ovl" value="row-over-column" checked>row-over-column</label>
        <label class="pill"><input type="radio" name="ovl" value="column-over-row">column-over-row</label>
      </div>
    </div>

    <div class="sliders">
      <div class="slider-row">
        <label class="ctrl-label" for="gap-range" style="min-inline-size:auto"><code>gap</code></label>
        <input id="gap-range" type="range" min="12" max="34" value="18" aria-valuetext="18px">
        <output id="gap-out" for="gap-range">18px</output>
      </div>
      <div class="slider-row">
        <label class="ctrl-label" for="inset-range" style="min-inline-size:auto"><code>rule-inset</code></label>
        <input id="inset-range" type="range" min="-8" max="12" value="0" aria-valuetext="0px">
        <output id="inset-out" for="inset-range">0px</output>
      </div>
    </div>

    <code class="readout" id="gap-readout">gap: 18px; row-rule: 3px solid #8514f5; column-rule: 3px solid #0546ff; rule-break: normal; rule-inset: 0px;</code>

    <div class="playground-link">
      Interaktiver Playground: <a href="https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html" target="_blank" rel="noopener noreferrer">microsoftedge.github.io/Demos/css-gap-decorations/playground.html ↗</a>
    </div>
  </div>
</div>

<script>
  const demo = document.getElementById('gap-demo');
  const gapRange = document.getElementById('gap-range');
  const insetRange = document.getElementById('inset-range');
  const gapOut = document.getElementById('gap-out');
  const insetOut = document.getElementById('inset-out');
  const readout = document.getElementById('gap-readout');
  const widths = { solid: '3px', dashed: '3px', dotted: '4px', double: '6px' };
  const sync = () => {
    const gap = gapRange.value + 'px';
    const inset = insetRange.value + 'px';
    const brk = demo.querySelector('input[name="brk"]:checked')?.value || 'normal';
    const stl = demo.querySelector('input[name="stl"]:checked')?.value || 'solid';
    const ovl = demo.querySelector('input[name="ovl"]:checked')?.value || 'row-over-column';
    const w = widths[stl] || '3px';
    demo.style.setProperty('--gap-size', gap);
    demo.style.setProperty('--rule-inset', inset);
    gapRange.setAttribute('aria-valuetext', gap);
    insetRange.setAttribute('aria-valuetext', inset);
    gapOut.textContent = gap;
    insetOut.textContent = inset;
    readout.textContent =
      'gap: ' + gap + '; row-rule: ' + w + ' ' + stl + ' #8514f5; column-rule: ' + w + ' ' + stl + ' #0546ff; rule-break: ' + brk + '; rule-inset: ' + inset + '; rule-overlap: ' + ovl + ';';
  };
  gapRange.addEventListener('input', sync);
  insetRange.addEventListener('input', sync);
  demo.querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener('change', sync));
</script>`
  },
  {
    id: 'flex-wrap-balance',
    title: 'flex-wrap: balance — Ausbalancierte Flex-Zeilen ohne Waisen',
    category: 'layout',
    source: 'mdn-flex-wrap-balance',
    sourceLink: {
      label: 'MDN · flex-wrap (CSS Flexbox Level 2)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 150+ · Experimental',
    warning: {
      title: 'Warnung — Experimentell & eingeschränkter Browser-Support!',
      text: 'flex-wrap: balance (CSS Flexbox Level 2) ist noch kein Baseline-Feature: Aktuell unterstützen nur Chrome 150+ und Edge 150+ das Ausbalancieren nativ — Safari und Firefox bieten noch keinen Support. Als sicheres Progressive Enhancement sofort nutzbar: einfach flex-wrap: wrap; direkt davor schreiben!',
      linkLabel: 'Browser-Support auf Can I use (flex-wrap-balance) prüfen',
      url: 'https://caniuse.com/flex-wrap-balance'
    },
    oneliner: 'display: flex; flex-wrap: wrap; flex-wrap: balance; gap: 0.45rem;',
    summary: 'Schluss mit einsamen „Waisen“-Items in der letzten Zeile: Während klassisches flex-wrap: wrap jede Zeile gierig vollpackt, verteilt flex-wrap: balance (CSS Flexbox Level 2) die Elemente gleichmäßig auf alle Umbruch-Zeilen — ideal für Tag-Clouds, Filter-Pills, Feature-Badges und Button-Gruppen.',
    tip: 'Tipp: Zieh am Breiten-Regler und wechsle zwischen Tag-Pills und Feature-Badges — bei flex-wrap: wrap entstehen immer wieder einzelne Waisen (z. B. 4 + 1), während flex-wrap: balance sauber ausgleicht (3 + 2). Mit flex-wrap: wrap; direkt davor hast du sicheres Progressive Enhancement für Safari & Firefox.',
    tags: ['flex-wrap', 'balance', 'flexbox', 'wrap-reverse', 'waisen', 'orphan', 'pills', 'badges', 'css flexbox level 2', 'experimental'],
    css: `body {
  padding: 0.8rem;
}

.demo {
  --box-w: 390px;
  --align: flex-start;
  display: grid;
  gap: 0.6rem;
}

/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */
.support-bar {
  padding: 0.38rem 0.65rem;
  border-radius: 9px;
  font-size: 0.73rem;
  font-weight: 600;
  line-height: 1.38;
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

@supports (flex-wrap: balance) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

/* Vergleichsbühne — skaliert sauber über den Breiten-Slider */
.compare {
  display: grid;
  gap: 0.55rem;
  justify-items: start;
}

.lane {
  inline-size: min(100%, var(--box-w));
  display: grid;
  gap: 0.45rem;
  padding: 0.65rem 0.75rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.lane-balanced {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--border));
}

.lane-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  font-size: 0.72rem;
}

.lane-tag {
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--muted);
}

.lane-balanced .lane-tag {
  color: var(--accent);
}

/* 1. Oben: Klassisches gieriges Wrapping */
.flex-row {
  display: flex;
  gap: 0.4rem;
  justify-content: var(--align);
}

.greedy {
  flex-wrap: wrap;
}

/* 2. Unten: Progressive Enhancement mit flex-wrap: balance */
.balanced {
  flex-wrap: wrap;
  flex-wrap: balance;
}

/* flex-wrap-Varianten rein per CSS :has() umschalten */
.demo:has(input[name="wrap"][value="wrap-balance"]:checked) .balanced {
  flex-wrap: wrap;
  flex-wrap: wrap balance;
}

.demo:has(input[name="wrap"][value="wrap-reverse-balance"]:checked) .balanced {
  flex-wrap: wrap-reverse;
  flex-wrap: wrap-reverse balance;
}

/* justify-content rein per CSS :has() umschalten */
.demo:has(input[name="align"][value="center"]:checked) {
  --align: center;
}

/* Preset-Umschaltung: Tag-Pills vs. Feature-Badges */
.preset-badges {
  display: none;
}

.demo:has(input[name="preset"][value="badges"]:checked) .preset-pills {
  display: none;
}

.demo:has(input[name="preset"][value="badges"]:checked) .preset-badges {
  display: flex;
}

.chip {
  padding: 0.24rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.73rem;
  font-weight: 600;
  white-space: nowrap;
}

.lane-balanced .chip {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--border));
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
}

.badge-card {
  flex: 0 0 80px;
  display: grid;
  justify-items: center;
  gap: 0.08rem;
  padding: 0.36rem 0.4rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.72rem;
  font-weight: 600;
  text-align: center;
}

.badge-card small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.64rem;
  color: var(--muted);
}

.lane-balanced .badge-card {
  border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
}

/* Interaktive Controls */
.controls {
  display: grid;
  gap: 0.45rem;
  padding: 0.65rem 0.76rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.slider-row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 0.55rem;
}

.slider-row input[type="range"] {
  inline-size: 100%;
  accent-color: var(--accent);
  cursor: pointer;
}

.slider-row input[type="range"]:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.slider-row output {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  min-inline-size: 4.5ch;
  text-align: end;
}

.ctrl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.28rem 0.48rem;
}

.ctrl-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  min-inline-size: 78px;
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.26rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.26rem;
  padding: 0.16rem 0.48rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.69rem;
  cursor: pointer;
}

.pill input {
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

.pill:has(input:checked) {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  font-weight: 600;
}

.pill:has(input:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.readout {
  display: block;
  padding: 0.44rem 0.65rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.7rem;
  line-height: 1.45;
  overflow-x: auto;
  white-space: nowrap;
}`,
    html: `<div class="demo" id="fwb-demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: Dein Browser unterstützt <code>flex-wrap: balance</code> — die untere Box verteilt Zeilen gleichmäßig ohne Waisen.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>flex-wrap: balance</code> in diesem Browser — aktiv ist der sichere <code>flex-wrap: wrap</code>-Fallback (beide Boxen umbrechen identisch).
  </div>

  <div class="compare">
    <section class="lane" aria-label="Vorher: klassisches flex-wrap: wrap">
      <div class="lane-head">
        <code>flex-wrap: wrap</code>
        <span class="lane-tag">Vorher · gierig (oft Waisen)</span>
      </div>
      <div class="flex-row greedy preset-pills">
        <span class="chip">CSS Grid</span>
        <span class="chip">Subgrid</span>
        <span class="chip">Container Queries</span>
        <span class="chip">Anchor Positioning</span>
        <span class="chip">OKLCH</span>
        <span class="chip">View Transitions</span>
        <span class="chip">Popover</span>
      </div>
      <div class="flex-row greedy preset-badges">
        <span class="badge-card"><small>01</small>Grid</span>
        <span class="badge-card"><small>02</small>Flex</span>
        <span class="badge-card"><small>03</small>OKLCH</span>
        <span class="badge-card"><small>04</small>Clamp</span>
        <span class="badge-card"><small>05</small>Scope</span>
      </div>
    </section>

    <section class="lane lane-balanced" aria-label="Nachher: ausbalanciertes flex-wrap: balance">
      <div class="lane-head">
        <code id="fwb-lane-code">flex-wrap: balance</code>
        <span class="lane-tag">Nachher · ausbalanciert</span>
      </div>
      <div class="flex-row balanced preset-pills">
        <span class="chip">CSS Grid</span>
        <span class="chip">Subgrid</span>
        <span class="chip">Container Queries</span>
        <span class="chip">Anchor Positioning</span>
        <span class="chip">OKLCH</span>
        <span class="chip">View Transitions</span>
        <span class="chip">Popover</span>
      </div>
      <div class="flex-row balanced preset-badges">
        <span class="badge-card"><small>01</small>Grid</span>
        <span class="badge-card"><small>02</small>Flex</span>
        <span class="badge-card"><small>03</small>OKLCH</span>
        <span class="badge-card"><small>04</small>Clamp</span>
        <span class="badge-card"><small>05</small>Scope</span>
      </div>
    </section>
  </div>

  <div class="controls">
    <div class="slider-row">
      <label class="ctrl-label" for="fwb-width">Breite</label>
      <input id="fwb-width" type="range" min="220" max="480" value="390" aria-valuetext="390px">
      <output id="fwb-width-out" for="fwb-width">390px</output>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label">Preset</span>
      <div class="radio-group" role="radiogroup" aria-label="Demo-Preset wählen">
        <label class="pill"><input type="radio" name="preset" value="pills" checked>Tag-Pills</label>
        <label class="pill"><input type="radio" name="preset" value="badges">Feature-Badges</label>
      </div>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label"><code>flex-wrap</code></span>
      <div class="radio-group" role="radiogroup" aria-label="flex-wrap-Variante wählen">
        <label class="pill"><input type="radio" name="wrap" value="balance" checked>balance</label>
        <label class="pill"><input type="radio" name="wrap" value="wrap-balance">wrap balance</label>
        <label class="pill"><input type="radio" name="wrap" value="wrap-reverse-balance">wrap-reverse balance</label>
      </div>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label">Ausrichtung</span>
      <div class="radio-group" role="radiogroup" aria-label="justify-content wählen">
        <label class="pill"><input type="radio" name="align" value="flex-start" checked>flex-start</label>
        <label class="pill"><input type="radio" name="align" value="center">center</label>
      </div>
    </div>

    <code class="readout" id="fwb-readout">display: flex; flex-wrap: wrap; flex-wrap: balance; justify-content: flex-start;</code>
  </div>
</div>

<script>
  const demo = document.getElementById('fwb-demo');
  const widthRange = document.getElementById('fwb-width');
  const widthOut = document.getElementById('fwb-width-out');
  const laneCode = document.getElementById('fwb-lane-code');
  const readout = document.getElementById('fwb-readout');
  const wrapMap = {
    balance: ['wrap', 'balance'],
    'wrap-balance': ['wrap', 'wrap balance'],
    'wrap-reverse-balance': ['wrap-reverse', 'wrap-reverse balance']
  };
  const sync = () => {
    const w = widthRange.value + 'px';
    const wrapKey = demo.querySelector('input[name="wrap"]:checked')?.value || 'balance';
    const align = demo.querySelector('input[name="align"]:checked')?.value || 'flex-start';
    const [fallbackWrap, activeWrap] = wrapMap[wrapKey] || wrapMap.balance;
    demo.style.setProperty('--box-w', w);
    widthRange.setAttribute('aria-valuetext', w);
    widthOut.textContent = w;
    laneCode.textContent = 'flex-wrap: ' + activeWrap;
    readout.textContent =
      'display: flex; flex-wrap: ' + fallbackWrap + '; flex-wrap: ' + activeWrap + '; justify-content: ' + align + ';';
  };
  widthRange.addEventListener('input', sync);
  demo.querySelectorAll('input[type="radio"]').forEach((r) => r.addEventListener('change', sync));
</script>`
  }
];
