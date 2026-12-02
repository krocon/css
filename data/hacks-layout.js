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
  border: 2px dashed var(--accent);
  border-radius: 14px;
  background: var(--surface-2);
}

.child {
  padding: 1.25rem 1.75rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
  color: white;
  font-weight: 700;
  box-shadow: 0 12px 28px -8px rgba(79, 70, 229, 0.55);
}`,
    html: `<div class="parent">
  <div class="child" contenteditable="true">
    ✨ Perfekt zentriert! (Editier mich)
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
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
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
  background: color-mix(in oklch, var(--accent) 18%, var(--surface-2));
  border: 1px solid color-mix(in oklch, var(--accent) 40%, transparent);
  font-weight: 600;
}

.content {
  padding: 1rem 1.25rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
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

header, footer {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: color-mix(in oklch, var(--accent) 16%, var(--surface-2));
  font-weight: 700;
}

main {
  padding: 1rem;
  border-radius: 10px;
  background: var(--surface-2);
  border: 1px dashed var(--border);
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
  background: var(--surface-2);
  border: 1px solid var(--border);
}

header { grid-column: 1 / 4; background: #4f46e5; color: #fff; border: none; }
.left  { grid-column: 1 / 2; }
main   { grid-column: 2 / 3; background: color-mix(in oklch, var(--accent) 12%, var(--surface-2)); }
.right { grid-column: 3 / 4; }
footer { grid-column: 1 / 4; background: #0f172a; color: #e2e8f0; border: none; }`,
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

.span-12 { grid-column: 1 / 13; background: #4f46e5; }
.span-6  { grid-column: 1 / 7;  background: #0891b2; }
.span-4  { grid-column: 4 / 9;  background: #7c3aed; }
.span-2  { grid-column: 3 / 5;  background: #db2777; }`,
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
  background: linear-gradient(135deg, #0ea5e9, #6366f1);
  color: white;
  font-weight: 800;
  text-align: center;
  font-size: 1.1rem;
}`,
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
  background: linear-gradient(135deg, #f59e0b, #ec4899);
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
  background: linear-gradient(90deg, #4f46e5, #06b6d4);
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
  background: linear-gradient(135deg, #4f46e5, #06b6d4);
}

.ratio-1-1 {
  aspect-ratio: 1 / 1;
  background: linear-gradient(135deg, #ec4899, #f59e0b);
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
  background: linear-gradient(135deg, #f59e0b, #ef4444);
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
    background: color-mix(in oklch, var(--accent) 14%, var(--surface-2));
  }
}`,
    html: `<div class="card-wrapper">
  <article class="profile-card">
    <div class="avatar">⚡</div>
    <div>
      <h3>Container-Aware Card</h3>
      <p>Ziehe die Vorschau unter 360px: Das Layout kippt automatisch von horizontal auf vertikal!</p>
    </div>
  </article>
</div>`
  }
];
