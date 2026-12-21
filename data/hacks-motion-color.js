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
  background: var(--accent);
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
    <strong>Scrolle hier nach unten</strong>
    <p>Absatz 1 — Die Scroll-Timeline treibt die CSS-Animation nativ ohne Scroll-Listener an.</p>
    <p>Absatz 2 — Kein requestAnimationFrame, kein Scroll-Jank, flüssig auf dem Compositor.</p>
    <p>Absatz 3 — Funktioniert auch mit view() für Reveal-Effekte beim Einblenden.</p>
    <p>Absatz 4 — Fast am Ende angelangt…</p>
    <p>Absatz 5 — 100% erreicht!</p>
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
    summary: 'Aus dem CSS2-Video: Jedes Kind kennt automatisch seinen Index und die Gesamtanzahl — perfekt für gestaffelte Animationen & abgestufte Balken ohne Inline-Styles.',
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
  background: color-mix(
    in oklab,
    #8514f5 calc(100% * sibling-index() / sibling-count()),
    #00ad9a
  );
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
  },
  {
    id: 'smooth-scroll-behavior',
    title: 'scroll-behavior: smooth — Sanfte Anker-Sprünge',
    category: 'motion',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=154s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }',
    summary: 'Eine einzige Zeile CSS verwandelt abrupte Sprünge zu Anker-Links (#kapitel-2) in weiches, natives Scrollen — ganz ohne JavaScript-Scroll-Bibliothek. Eingepackt in prefers-reduced-motion: no-preference bleibt das Springen für bewegungsempfindliche Nutzer automatisch barrierefrei.',
    tip: 'Tipp: Klicke oben auf Kapitel 1, 2 und 3 und schalte „Smooth Scroll aktiv“ zum direkten Vergleich ein/aus! Mit scroll-margin-top verhinderst du zudem, dass ein Sticky-Header das Sprungziel verdeckt.',
    tags: ['scroll-behavior', 'smooth', 'anchor', 'scroll', 'a11y', 'ohne js', 'developedbyed'],
    css: `.demo {
  display: grid;
  gap: 0.65rem;
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.links {
  display: flex;
  gap: 0.4rem;
}

.links a {
  padding: 0.32rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.78rem;
  font-weight: 600;
  text-decoration: none;
}

.links a:hover { border-color: var(--accent); }

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--muted);
  cursor: pointer;
}

.scroller {
  block-size: 185px;
  overflow-y: auto;
  border-radius: 14px;
  border: 1px solid var(--border);
  padding: 0.85rem;
  display: grid;
  gap: 0.85rem;
}

/* Der 1-Zeilen-Effekt (respektiert prefers-reduced-motion) */
@media (prefers-reduced-motion: no-preference) {
  .demo:has(.smooth-toggle:checked) .scroller {
    scroll-behavior: smooth;
  }
}

.chapter {
  min-block-size: 155px;
  padding: 1rem;
  border-radius: 12px;
  scroll-margin-top: 0.85rem;
  color: #ffffff;
  display: grid;
  align-content: center;
  gap: 0.25rem;
}

.c1 { background: linear-gradient(135deg, #4f46e5, #7c3aed); }
.c2 { background: linear-gradient(135deg, #0284c7, #0d9488); }
.c3 { background: linear-gradient(135deg, #db2777, #ea580c); }`,
    html: `<div class="demo">
  <div class="bar">
    <nav class="links" aria-label="Kapitel-Sprünge">
      <a href="#kap-1">Kapitel 1</a>
      <a href="#kap-2">Kapitel 2</a>
      <a href="#kap-3">Kapitel 3</a>
    </nav>
    <label class="ctrl">
      <input type="checkbox" class="smooth-toggle" checked>
      <span>Smooth Scroll aktiv</span>
    </label>
  </div>

  <div class="scroller" id="b7-scroller">
    <section id="kap-1" class="chapter c1">
      <strong>Kapitel 1 — Start</strong>
      <small>Klicke oben auf Kapitel 3 und schau beim Scrollen zu.</small>
    </section>
    <section id="kap-2" class="chapter c2">
      <strong>Kapitel 2 — Mitte</strong>
      <small>scroll-margin-top hält sauber Abstand zur Oberkante.</small>
    </section>
    <section id="kap-3" class="chapter c3">
      <strong>Kapitel 3 — Ziel</strong>
      <small>100 % natives CSS — 0 Zeilen JavaScript.</small>
    </section>
  </div>
</div>

<script>
  // Im srcdoc-Iframe verhindert e.preventDefault() das Laden der Eltern-URL;
  // scrollTo() ohne behavior-Option nutzt direkt das CSS scroll-behavior!
  const scroller = document.getElementById('b7-scroller');
  document.querySelectorAll('.links a').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) scroller.scrollTo({ top: target.offsetTop - scroller.offsetTop - 14 });
    });
  });
</script>`
  },
  {
    id: 'scroll-reveal-view-timeline',
    title: 'Scroll-Reveal Karten (animation-timeline: view())',
    category: 'motion',
    source: 'cssnippets-8-pro-tips',
    sourceLink: {
      label: 'CSSnippets',
      url: 'https://www.youtube.com/watch?v=gDCDhJTx0iI&t=109s'
    },
    support: 'newly',
    supportLabel: 'Chrome / Edge / Safari 26+',
    oneliner: '.card { animation: fadeUp linear both; animation-timeline: view(); animation-range: entry 0% cover 32%; }',
    summary: 'Statt IntersectionObserver in JavaScript koppelt animation-timeline: view() eine Einblend-Animation direkt an den Sichtbarkeits-Fortschritt jeder einzelnen Karte im Scroll-Container. Mit animation-range: entry 0% cover 32% ist die Karte weich hochgeglitten und vollständig sichtbar, sobald sie zu einem Drittel im Bild steht.',
    tip: 'Tipp: Scrolle langsam in der Box nach unten und wieder hoch — die Animation läuft vorwärts wie rückwärts exakt synchron zum Scroll-Balken! Mit @supports und prefers-reduced-motion bleibt alles sicher zugänglich.',
    tags: ['view()', 'animation-timeline', 'animation-range', 'scroll-driven', 'reveal', 'ohne js', 'cssnippets'],
    css: `.feed {
  block-size: 245px;
  overflow-y: auto;
  padding: 0.9rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  display: grid;
  gap: 0.85rem;
}

.lead {
  min-block-size: 135px;
  display: grid;
  place-items: center;
  text-align: center;
  color: var(--muted);
  font-size: 0.85rem;
  font-weight: 600;
}

.card {
  padding: 1rem 1.1rem;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  display: grid;
  gap: 0.25rem;
}

.card small {
  font-size: 0.8rem;
  color: var(--muted);
}

/* Reine CSS Scroll-Reveal-Animation ohne IntersectionObserver */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .card {
      animation: fadeUp linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 32%;
    }
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    translate: 0 38px;
    scale: 0.88;
  }
  to {
    opacity: 1;
    translate: 0 0;
    scale: 1;
  }
}`,
    html: `<div class="feed">
  <div class="lead">↓ Langsam nach unten scrollen, um den view()-Reveal zu sehen</div>

  <article class="card">
    <strong>01 · Kein IntersectionObserver</strong>
    <small>animation-timeline: view() beobachtet jede Karte nativ im Compositor.</small>
  </article>
  <article class="card">
    <strong>02 · Präziser Bereich</strong>
    <small>animation-range: entry 0% cover 32% beendet den Einflug rechtzeitig.</small>
  </article>
  <article class="card">
    <strong>03 · Vor- &amp; rückwärts flüssig</strong>
    <small>Scrolle hoch und runter — die Bewegung folgt direkt deinem Finger.</small>
  </article>
  <article class="card">
    <strong>04 · 0 Zeilen JavaScript</strong>
    <small>Komplett barrierefrei geschützt durch prefers-reduced-motion.</small>
  </article>
</div>`
  },
  {
    id: 'scroll-state-queries',
    title: 'Scroll-State-Queries (container-type: scroll-state)',
    category: 'motion',
    source: 'chrome-css-wrapped-2026',
    sourceLink: {
      label: 'Chrome for Developers · CSS Wrapped 2026',
      url: 'https://developer.chrome.com/blog/css-wrapped-2026?hl=de'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge 133+ · Experimental',
    warning: {
      title: 'Hinweis — Eingeschränkter Browser-Support',
      text: 'Scroll-State-Queries (container-type: scroll-state) sind noch kein Baseline-Feature: Aktuell unterstützen nur Chrome 133+ und Edge 133+ stuck, snapped und scrollable nativ (scrolled ab 144+) — Firefox und Safari bieten noch keinen Support. Als Progressive Enhancement einsetzen und per @supports absichern!',
      linkLabel: 'Browser-Support auf MDN (scroll-state) prüfen',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Conditional_rules/Container_scroll-state_queries'
    },
    oneliner: 'container-type: scroll-state; @container scroll-state(stuck: top) { … }',
    summary: 'Statt IntersectionObserver und Scroll-Listenern erkennt CSS mit container-type: scroll-state nativ, ob ein sticky Element oben klebt (stuck: top) und in welche Richtung noch gescrollt werden kann (scrollable: top / bottom). Schatten an den Rändern und das Sticky-Header-Design schalten rein per @container um — 0 Zeilen JavaScript.',
    tip: 'Tipp: Setze container-type: scroll-state immer mit einem container-name direkt auf das sticky Element (für stuck) bzw. den Scroller (für scrollable) und style stets dessen Kind-Elemente — ein Container kann sich nicht selbst abfragen! overflow-anchor: none verhindert Flackern bei Höhenänderungen.',
    tags: ['scroll-state', 'container-type', '@container', 'stuck', 'scrollable', 'sticky', 'css-wrapped-2026', 'ohne js'],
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

@supports (container-type: scroll-state) {
  .support-native   { display: block; }
  .support-fallback { display: none; }
}

/* 1. Scroller als benannter scroll-state Container (für scrollable) */
.scroller {
  block-size: 245px;
  overflow-y: auto;
  overflow-anchor: none;
  scroll-padding-block-start: 3.4rem;
  container-type: scroll-state;
  container-name: feed;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  position: relative;
}

/* Rand-Schatten per ::before / ::after ohne Extra-Markup */
.scroller::before,
.scroller::after {
  content: "";
  display: block;
  position: sticky;
  block-size: 0.9rem;
  z-index: 3;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.scroller::before {
  inset-block-start: 0;
  margin-block-end: -0.9rem;
  background: radial-gradient(farthest-side at 50% 0, rgb(0 0 0 / 0.24), transparent);
}

.scroller::after {
  inset-block-end: 0;
  margin-block-start: -0.9rem;
  background: radial-gradient(farthest-side at 50% 100%, rgb(0 0 0 / 0.24), transparent);
}

@container feed scroll-state(scrollable: top) {
  .scroller::before { opacity: 1; }
}

@container feed scroll-state(scrollable: bottom) {
  .scroller::after { opacity: 1; }
}

/* Fallback-Schatten via Scroll-Timeline in Browsern ohne scroll-state */
@supports not (container-type: scroll-state) {
  .scroller::before,
  .scroller::after {
    animation: show-shadow linear both;
    animation-timeline: scroll();
  }
  .scroller::before { animation-range: 0 2rem; }
  .scroller::after {
    animation-direction: reverse;
    animation-range: calc(100% - 2rem) 100%;
  }
}

@keyframes show-shadow {
  to { opacity: 1; }
}

.intro {
  padding: 0.85rem 1rem 0.55rem;
  font-size: 0.78rem;
  color: var(--muted);
}

/* 2. Sticky-Wrapper als zweiter benannter Container (für stuck: top) */
.sticky-wrap {
  position: sticky;
  inset-block-start: 0;
  container-type: scroll-state;
  container-name: hdr;
  z-index: 2;
  padding-inline: 0.75rem;
}

/* Gestylt wird stets das KIND (.sticky-bar), nicht der Container selbst */
.sticky-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding: 0.58rem 0.85rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  transition: background-color 0.22s ease, border-color 0.22s ease,
              box-shadow 0.22s ease, border-radius 0.22s ease;
}

.sticky-bar strong {
  font-size: 0.82rem;
}

.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.pill {
  padding: 0.16rem 0.5rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.67rem;
  font-weight: 600;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

/* Reagiert live, sobald .sticky-wrap oben angepinnt ist */
@container hdr scroll-state(stuck: top) {
  .sticky-bar {
    border-radius: 0 0 12px 12px;
    border-color: var(--accent);
    background: color-mix(in oklab, var(--accent) 14%, var(--surface));
    box-shadow: 0 10px 24px -10px rgb(0 0 0 / 0.35);
  }
  .pill-stuck {
    background: var(--accent);
    border-color: var(--accent);
    color: light-dark(#ffffff, #151417);
  }
}

/* Reagiert live auf scrollbare Richtungen des äußeren Containers */
@container feed scroll-state(scrollable: top) {
  .pill-top {
    background: light-dark(#e0f2fe, #082f49);
    border-color: light-dark(#38bdf8, #0284c7);
    color: light-dark(#0369a1, #7dd3fc);
  }
}

@container feed scroll-state(scrollable: bottom) {
  .pill-bottom {
    background: light-dark(#ecfdf5, #052e16);
    border-color: light-dark(#34d399, #15803d);
    color: light-dark(#047857, #6ee7b7);
  }
}

.items {
  display: grid;
  gap: 0.55rem;
  padding: 0.7rem 0.75rem 0.9rem;
}

.item {
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 0.8rem;
}

.item strong {
  display: block;
  margin-block-end: 0.15rem;
}

.item span {
  color: var(--muted);
}`,
    html: `<div class="demo">
  <div class="support-bar support-native">
    ✓ Nativ aktiv: Dein Browser unterstützt <code>container-type: scroll-state</code> — Header &amp; Badges reagieren ohne JavaScript.
  </div>
  <div class="support-bar support-fallback">
    ⚠ Kein <code>scroll-state</code> in diesem Browser — der Header bleibt sticky, aber Zustands-Badges werden nicht umgeschaltet.
  </div>

  <div class="scroller" tabindex="0" aria-label="Scroll-State Demo-Bereich">
    <p class="intro">↓ Nach unten scrollen, bis der Balken oben einrastet und bis zum Ende durchläuft.</p>

    <div class="sticky-wrap">
      <div class="sticky-bar">
        <strong>Sticky Header</strong>
        <div class="pills">
          <span class="pill pill-stuck">stuck: top</span>
          <span class="pill pill-top">↑ top</span>
          <span class="pill pill-bottom">↓ bottom</span>
        </div>
      </div>
    </div>

    <div class="items">
      <article class="item">
        <strong>01 · Benannte Container</strong>
        <span><code>feed</code> meldet <code>scrollable</code>, <code>hdr</code> meldet <code>stuck: top</code> — ohne Kollision.</span>
      </article>
      <article class="item">
        <strong>02 · Rand-Schatten per Pseudo-Element</strong>
        <span><code>::before</code> und <code>::after</code> fragen ihren eigenen Scroller direkt per <code>scroll-state()</code> ab.</span>
      </article>
      <article class="item">
        <strong>03 · Kein Flackern beim Einrasten</strong>
        <span><code>overflow-anchor: none</code> am Elternelement verhindert Scroll-Sprünge bei Stilwechseln.</span>
      </article>
      <article class="item">
        <strong>04 · Ende erreicht</strong>
        <span>Ganz unten erlischt <code>↓ bottom</code> samt unterem Rand-Schatten automatisch.</span>
      </article>
    </div>
  </div>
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
  },
  {
    id: 'currentcolor-basics',
    title: 'currentColor: Farbe automatisch vererben',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'border: 2px solid currentColor; fill: currentColor;',
    summary: 'Das älteste dynamische Farb-Keyword in CSS: currentColor berechnet selbst keine neue Farbe, sondern liefert die aktuelle color-Farbe als Ausgangswert für Rahmen, Schatten, Outlines und SVG-Icons.',
    tip: 'Tipp: Ändere nur die eine color-Zeile (z. B. bei :hover oder für Varianten) — Icon, Border und Text-Decoration passen sich sofort automatisch an.',
    tags: ['currentcolor', 'svg', 'border', 'vererbung', 'kulturbanause', 'farben'],
    css: `.stack {
  display: grid;
  gap: 0.75rem;
}

.notice {
  /* Einzige Farbangabe — alles andere nutzt currentColor */
  color: #2563eb;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 12px;
  border: 2px solid currentColor;
  background: var(--surface);
  transition: color 0.2s ease, transform 0.2s ease;
}

.notice:hover {
  color: #7c3aed;
  transform: translateY(-2px);
}

.notice svg {
  flex: none;
  stroke: currentColor;
}

.notice a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: currentColor;
  text-underline-offset: 3px;
  font-weight: 700;
}

.notice.success { color: #15803d; }
.notice.danger  { color: #dc2626; }`,
    html: `<div class="stack">
  <div class="notice">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4m0 4h.01"/></svg>
    <span>Info-Box: Rahmen &amp; SVG-Icon erben <code>currentColor</code> (hover mich!).</span>
  </div>
  <div class="notice success">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
    <span>Erfolg: Nur <code>color: #15803d</code> überschrieben.</span>
  </div>
  <div class="notice danger">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true"><path d="M12 3 2 20h20L12 3Zm0 7v4m0 3h.01"/></svg>
    <span>Warnung: Nur <code>color: #dc2626</code> gesetzt — <a href="#top">Details</a>.</span>
  </div>
</div>`
  },
  {
    id: 'currentcolor-color-mix',
    title: 'currentColor + color-mix(): Heller & Dunkler',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '--lighter: color-mix(in srgb, currentColor, white 20%);',
    summary: 'Die einfachste Methode für Farbvarianten aus einer Basisfarbe: currentColor liefert die aktuelle Farbe, color-mix() mischt automatisch einen konfigurierbaren Weiß- oder Schwarzanteil hinzu.',
    tip: 'Tipp: Probiere neben in srgb auch in oklab für wahrnehmungsgerechte Mischungen (bei Neutralfarben wie white/black aber in oklch vermeiden).',
    tags: ['currentcolor', 'color-mix', 'tints', 'shades', 'heller', 'dunkler', 'kulturbanause'],
    css: `.demo {
  --base: #2563eb;
  --mix: 20%;
  color: var(--base);
  display: grid;
  gap: 0.9rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.controls label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;
}

.card {
  padding: 1rem 0.75rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 700;
  font-size: 0.85rem;
  border: 1px solid var(--border);
}

/* 20% heller / Original / 20% dunkler direkt aus currentColor */
.lighter {
  background: color-mix(in srgb, currentColor, white var(--mix));
}

.original {
  background: currentColor;
}

.darker {
  background: color-mix(in srgb, currentColor, black var(--mix));
}

.pill {
  display: inline-block;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
}`,
    html: `<div class="demo" id="mix-demo">
  <div class="controls">
    <label>Basisfarbe
      <input type="color" value="#2563eb" oninput="document.getElementById('mix-demo').style.setProperty('--base', this.value)">
    </label>
    <label>Mischanteil: <strong id="mix-val">20%</strong>
      <input type="range" min="5" max="75" value="20" oninput="document.getElementById('mix-demo').style.setProperty('--mix', this.value + '%'); document.getElementById('mix-val').textContent = this.value + '%'">
    </label>
  </div>
  <div class="swatches">
    <div class="card lighter"><span class="pill">Heller</span></div>
    <div class="card original"><span class="pill">Original</span></div>
    <div class="card darker"><span class="pill">Dunkler</span></div>
  </div>
</div>`
  },
  {
    id: 'currentcolor-transparency',
    title: 'currentColor + Transparenz (Flächen, Rahmen, Schatten)',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: color-mix(in srgb, currentColor 10%, transparent);',
    summary: 'Ideal für dezente Flächen, Hover-Hintergründe, feine Rahmen und farbige Schatten: Eine einzige color-Angabe erzeugt alle abgestuften Transparenzen ohne separate RGBA-Werte.',
    tip: 'Tipp: Fahre über die Karten — der Hover-Zustand erhöht den Hintergrund-Anteil einfach von 10% auf 18%.',
    tags: ['currentcolor', 'color-mix', 'transparent', 'alpha', 'shadow', 'hover', 'kulturbanause'],
    css: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.8rem;
}

.element {
  color: #2563eb;
  padding: 1rem;
  border-radius: 12px;
  background: color-mix(in srgb, currentColor 10%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 30%, transparent);
  box-shadow: 0 2px 8px color-mix(in srgb, currentColor 20%, transparent);
  transition: background 0.2s ease, box-shadow 0.2s ease;
}

.element:hover {
  background: color-mix(in srgb, currentColor 18%, transparent);
  box-shadow: 0 6px 16px color-mix(in srgb, currentColor 28%, transparent);
}

.element p {
  margin-top: 0.3rem;
  font-size: 0.82rem;
  color: var(--text);
}

.element.green { color: #16a34a; }
.element.amber { color: #d97706; }`,
    html: `<div class="grid">
  <div class="element">
    <strong>Info (#2563eb)</strong>
    <p>10% Fläche · 30% Border · 20% Shadow</p>
  </div>
  <div class="element green">
    <strong>Erfolg (#16a34a)</strong>
    <p>Gleiche Klasse, nur <code>color</code> geändert.</p>
  </div>
  <div class="element amber">
    <strong>Hinweis (#d97706)</strong>
    <p>Kein einziger extra RGB/Alpha-Wert nötig.</p>
  </div>
</div>`
  },
  {
    id: 'currentcolor-inverse-rgb',
    title: 'currentColor: Echte RGB-Invertierung vs. Aufhellung',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'rgb(from currentColor calc(255 - r) calc(255 - g) calc(255 - b))',
    summary: 'Zeigt den Unterschied zwischen zwei Ansätzen: color-mix() mit Weiß hellt nur auf, während Relative Color Syntax mit calc(255 - r/g/b) die echte mathematische RGB-Komplementärfarbe berechnet.',
    tip: 'Tipp: Wähle oben eine andere Basisfarbe — bei Blau (#2563eb) ergibt die echte RGB-Invertierung ein warmes Gelb-Orange!',
    tags: ['currentcolor', 'relative colors', 'inverse', 'rgb', 'komplementär', 'kulturbanause'],
    css: `.demo {
  --base: #2563eb;
  color: var(--base);
  display: grid;
  gap: 0.85rem;
}

.picker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.compare {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.65rem;
}

.swatch {
  padding: 1rem 0.65rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  display: grid;
  gap: 0.35rem;
  place-items: center;
  text-align: center;
}

.orig {
  background: currentColor;
}

/* A. Nur eine Aufhellung, keine echte Invertierung */
.mix-white {
  background: color-mix(in srgb, currentColor, white);
}

/* B. Echte RGB-Invertierung per relativer Farbsyntax */
.rgb-inverse {
  background: rgb(
    from currentColor
    calc(255 - r)
    calc(255 - g)
    calc(255 - b)
  );
}

.tag {
  padding: 0.22rem 0.55rem;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.78);
  color: #fff;
  font-size: 0.78rem;
  font-weight: 700;
}`,
    html: `<div class="demo" id="inv-demo">
  <label class="picker">Basisfarbe testen:
    <input type="color" value="#2563eb" oninput="document.getElementById('inv-demo').style.setProperty('--base', this.value)">
  </label>
  <div class="compare">
    <div class="swatch orig"><span class="tag">Original</span></div>
    <div class="swatch mix-white"><span class="tag">A. Mix + Weiß (Aufhellung)</span></div>
    <div class="swatch rgb-inverse"><span class="tag">B. RGB-Invertierung</span></div>
  </div>
</div>`
  },
  {
    id: 'currentcolor-hsl-lightness',
    title: 'currentColor + HSL: Helligkeit gezielt berechnen',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'hsl(from currentColor h s calc(l + 15))',
    summary: 'Noch eleganter mit relativen HSL-Farbwerten: Du veränderst gezielt nur die Helligkeit (l), während Farbton (h) und Sättigung (s) exakt erhalten bleiben — inklusive @supports-Fallback.',
    tip: 'Tipp: Mit @supports (color: hsl(from red h s l)) sicherst du ältere Browser sauber ab. Mehr dazu bei MDN: Relative Farben.',
    tags: ['currentcolor', 'hsl', 'relative colors', 'lightness', '@supports', 'kulturbanause'],
    css: `.demo {
  --base: #2563eb;
  color: var(--base);
  display: grid;
  gap: 0.85rem;
}

.picker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.scale {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  gap: 0.5rem;
}

.step {
  padding: 0.85rem 0.4rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  text-align: center;
  /* Fallback für ältere Browser */
  background: currentColor;
}

@supports (color: hsl(from red h s l)) {
  .light      { background: hsl(from currentColor h s 95%); }
  .lighter    { background: hsl(from currentColor h s calc(l + 15)); }
  .base       { background: currentColor; }
  .darker     { background: hsl(from currentColor h s calc(l - 15)); }
  .half-light { background: hsl(from currentColor h s calc(l * 0.5)); }
  .dark       { background: hsl(from currentColor h s 10%); }
}

.label {
  display: inline-block;
  padding: 0.18rem 0.45rem;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.76);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
}`,
    html: `<div class="demo" id="hsl-demo">
  <label class="picker">Basisfarbe:
    <input type="color" value="#2563eb" oninput="document.getElementById('hsl-demo').style.setProperty('--base', this.value)">
  </label>
  <div class="scale">
    <div class="step light"><span class="label">l = 95%</span></div>
    <div class="step lighter"><span class="label">l + 15</span></div>
    <div class="step base"><span class="label">Original</span></div>
    <div class="step darker"><span class="label">l - 15</span></div>
    <div class="step half-light"><span class="label">l * 0.5</span></div>
    <div class="step dark"><span class="label">l = 10%</span></div>
  </div>
</div>`
  },
  {
    id: 'currentcolor-channel-math',
    title: 'currentColor: Kanal-Tausch, Sättigung, Alpha & Hue',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'hsl(from currentColor calc(h + 180) s l)',
    summary: 'Das volle Potenzial relativer Farbsyntax mit currentColor: RGB-Kanäle tauschen (b g r), Sättigung skalieren, Graustufen bilden, Alpha halbieren oder den Farbton um +30° / +180° drehen.',
    tip: 'Tipp: Mit rgb(from currentColor r g b / calc(alpha * 0.5)) halbierst du sogar eine bereits vorhandene Transparenz dynamisch.',
    tags: ['currentcolor', 'relative colors', 'hue', 'saturation', 'alpha', 'grayscale', 'kulturbanause'],
    css: `.demo {
  --base: #2563eb;
  color: var(--base);
  display: grid;
  gap: 0.8rem;
}

.picker {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
  gap: 0.55rem;
}

.tile {
  padding: 0.75rem 0.5rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  text-align: center;
}

/* RGB-Kanäle vertauschen (Rot <-> Blau) */
.swap-rb   { background: rgb(from currentColor b g r); }
/* Sättigung erhöhen, reduzieren & Graustufe */
.sat-up    { background: hsl(from currentColor h calc(s * 1.5) l); }
.sat-down  { background: hsl(from currentColor h calc(s * 0.5) l); }
.grayscale { background: hsl(from currentColor h 0% l); }
/* Transparenz dynamisch setzen */
.alpha-50  { background: rgb(from currentColor r g b / 0.5); }
.alpha-dyn { background: rgb(from currentColor r g b / calc(alpha * 0.5)); }
/* Farbton verschieben: +180° Komplementär & +30° Analog */
.hue-180   { background: hsl(from currentColor calc(h + 180) s l); }
.hue-30    { background: hsl(from currentColor calc(h + 30) s l); }

.chip {
  display: inline-block;
  padding: 0.18rem 0.45rem;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.78);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 700;
}`,
    html: `<div class="demo" id="math-demo">
  <label class="picker">Basisfarbe:
    <input type="color" value="#2563eb" oninput="document.getElementById('math-demo').style.setProperty('--base', this.value)">
  </label>
  <div class="grid">
    <div class="tile swap-rb"><span class="chip">RGB → BGR</span></div>
    <div class="tile sat-up"><span class="chip">Sättigung ×1.5</span></div>
    <div class="tile sat-down"><span class="chip">Sättigung ×0.5</span></div>
    <div class="tile grayscale"><span class="chip">Graustufe (0%)</span></div>
    <div class="tile alpha-50"><span class="chip">Alpha 0.5</span></div>
    <div class="tile alpha-dyn"><span class="chip">alpha × 0.5</span></div>
    <div class="tile hue-180"><span class="chip">Hue +180°</span></div>
    <div class="tile hue-30"><span class="chip">Hue +30°</span></div>
  </div>
</div>`
  },
  {
    id: 'currentcolor-design-system',
    title: 'Automatisches Farb-Design-System mit currentColor',
    category: 'colors',
    source: 'kulturbanause-currentcolor',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'currentColor + color-mix() + relative hsl() + light-dark()',
    summary: 'Komplettes Komponenten-Rezept ohne JavaScript: Aus einer einzigen Basisfarbe (sogar per light-dark() adaptiv) entstehen automatisch Soft-Background, Border, Hover-, Active-, Muted- und Inverse-Zustände.',
    tip: 'Tipp: Kombiniere currentColor + color-mix() + relative hsl()-Farben + @supports-Fallback — so braucht jede Button-Variante nur noch eine einzige color-Zeile!',
    tags: ['currentcolor', 'design system', 'color-mix', 'light-dark', 'hsl', '@supports', 'kulturbanause'],
    css: `.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.button {
  /* Einzige Farbangabe — automatisch Hell/Dunkel-adaptiv */
  color: light-dark(#2563eb, #60a5fa);
  padding: 0.7rem 1.15rem;
  border-radius: 10px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  background: color-mix(in srgb, currentColor 10%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 40%, transparent);
  transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

@supports (color: hsl(from red h s l)) {
  .button {
    --color-light: hsl(from currentColor h s calc(l + 15));
    --color-dark: hsl(from currentColor h s calc(l - 15));
    --color-muted: hsl(from currentColor h calc(s * 0.5) l);
    --color-inverse: rgb(
      from currentColor
      calc(255 - r) calc(255 - g) calc(255 - b)
    );
  }

  .button:hover {
    background: var(--color-dark);
  }

  .button:hover span {
    color: #ffffff;
  }

  .button:active {
    background: var(--color-light);
    transform: translateY(1px);
  }

  .button:active span {
    color: #0f172a;
  }
}

/* Neue Varianten = nur 1 Zeile color! */
.button.success { color: light-dark(#15803d, #4ade80); }
.button.danger  { color: light-dark(#dc2626, #f87171); }
.button.purple  { color: light-dark(#7c3aed, #c084fc); }`,
    html: `<div class="row">
  <button type="button" class="button"><span>Primary (Hover / Klick)</span></button>
  <button type="button" class="button success"><span>Success</span></button>
  <button type="button" class="button danger"><span>Danger</span></button>
  <button type="button" class="button purple"><span>Purple</span></button>
</div>`
  },
  {
    id: 'css-variables-basics',
    title: 'CSS Variables (Custom Properties): Scope, Vererbung & Fallback',
    category: 'colors',
    source: 'mdn-light-dark',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'color: var(--brand-color, #2563eb);',
    summary: 'CSS Custom Properties (--name) leben direkt in der Kaskade: Global auf :root definieren, per Klasse lokal überschreiben, mit Fallback absichern und live zur Laufzeit ändern.',
    tip: 'Tipp: Anders als Sass-Variablen werden Custom Properties vom Browser vererbt und zur Laufzeit ausgewertet — perfekt für Themes, Responsive-Werte und interaktive Controls.',
    tags: ['css-variables', 'custom properties', 'var()', 'fallback', 'scope', 'theming'],
    css: `:root {
  --card-accent: #2563eb;
  --card-radius: 14px;
  --card-pad: 1rem;
}

.demo {
  display: grid;
  gap: 0.9rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
  font-size: 0.85rem;
  font-weight: 600;
}

.controls label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.75rem;
}

.card {
  padding: var(--card-pad);
  border-radius: var(--card-radius);
  background: var(--surface-2);
  border: 2px solid var(--card-accent, #2563eb);
  /* Fallback greift, weil --badge-bg hier nicht definiert ist */
  box-shadow: 0 6px 18px -10px var(--card-shadow, var(--card-accent));
}

.card h4 {
  color: var(--card-accent);
  margin-bottom: 0.35rem;
}

.card p {
  font-size: 0.84rem;
  color: var(--muted);
}

/* Lokaler Scope: überschreibt nur diese eine Karte */
.card.featured {
  --card-accent: #7c3aed;
}

/* Fallback-Demo: --custom-tint existiert nicht → Fallback #0f766e */
.pill {
  display: inline-block;
  margin-top: 0.6rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #fff;
  background: var(--custom-tint, #0f766e);
}`,
    html: `<div class="demo" id="vars-demo">
  <div class="controls">
    <label>Global <code>--card-accent</code>
      <input type="color" value="#2563eb" oninput="document.getElementById('vars-demo').style.setProperty('--card-accent', this.value)">
    </label>
    <label><code>--card-radius</code>: <strong id="rad-val">14px</strong>
      <input type="range" min="0" max="28" value="14" oninput="document.getElementById('vars-demo').style.setProperty('--card-radius', this.value + 'px'); document.getElementById('rad-val').textContent = this.value + 'px'">
    </label>
  </div>
  <div class="cards">
    <article class="card">
      <h4>Global geerbt</h4>
      <p>Nutzt <code>--card-accent</code> und <code>--card-radius</code> von oben.</p>
    </article>
    <article class="card featured">
      <h4>Lokal überschrieben</h4>
      <p>Eigenes <code>--card-accent: #7c3aed</code>, erbt aber <code>--card-radius</code>.</p>
    </article>
    <article class="card">
      <h4>var() Fallback</h4>
      <p>Fehlende Variable fällt sauber auf den zweiten Wert zurück.</p>
      <span class="pill">Fallback #0f766e</span>
    </article>
  </div>
</div>`
  },
  {
    id: 'css-variables-media-dark-mode',
    title: 'CSS Variables: Klassischer Light/Dark Mode (@media)',
    category: 'colors',
    source: 'csstricks-light-dark',
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '@media (prefers-color-scheme: dark) { :root { --background-color: black; } }',
    summary: 'Das klassische Custom-Properties-Pattern für Light & Dark Mode: Auf :root werden Default-Werte definiert und per @media (prefers-color-scheme: dark) umgeschaltet — 100% abwärtskompatibel.',
    tip: 'Tipp: Setze immer zusätzlich color-scheme: light dark auf :root, damit auch native Scrollbars und Formularelemente automatisch dunkel werden.',
    tags: ['css-variables', 'custom properties', 'dark mode', 'prefers-color-scheme', 'media query', 'form'],
    css: `/* Light default mode */
:root {
  color-scheme: light dark;
  --background-color: white;
  --text-color: black;
  --form-color: black;
  --form-bg: #f0f0f0;
  --form-border: #ccc;
  --button-bg: #e0e0e0;
  --button-text: black;
}

/* Dark Mode über Media Query (funktioniert in allen Browsern) */
@media (prefers-color-scheme: dark) {
  :root {
    --background-color: #111318;
    --text-color: white;
    --form-color: white;
    --form-bg: #1e1e1e;
    --form-border: #555;
    --button-bg: #333;
    --button-text: white;
  }
}

/* Zum direkten Vergleichen auch als lokale Klasse */
.preview-dark {
  color-scheme: dark;
  --background-color: #111318;
  --text-color: white;
  --form-color: white;
  --form-bg: #1e1e1e;
  --form-border: #555;
  --button-bg: #333;
  --button-text: white;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.85rem;
}

.surface {
  background: var(--background-color);
  color: var(--text-color);
  border: 1px solid var(--form-border);
  border-radius: 12px;
  padding: 1rem;
  display: grid;
  gap: 0.65rem;
}

.surface input {
  width: 100%;
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  background: var(--form-bg);
  color: var(--form-color);
  border: 1px solid var(--form-border);
  font: inherit;
}

.surface button {
  padding: 0.55rem 0.9rem;
  border-radius: 8px;
  border: 1px solid var(--form-border);
  background: var(--button-bg);
  color: var(--button-text);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}`,
    html: `<div class="grid">
  <form class="surface" onsubmit="return false">
    <strong>Light Default (:root)</strong>
    <input type="text" value="hallo@beispiel.de" aria-label="E-Mail Light">
    <button type="submit">Absenden</button>
  </form>
  <form class="surface preview-dark" onsubmit="return false">
    <strong>Dark Mode (@media / Override)</strong>
    <input type="text" value="hallo@beispiel.de" aria-label="E-Mail Dark">
    <button type="submit">Absenden</button>
  </form>
</div>`
  },
  {
    id: 'css-variables-light-dark-refactor',
    title: 'CSS Variables + light-dark(): Halb so viel Code',
    category: 'colors',
    source: 'mdn-light-dark',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '--form-bg: light-dark(#f0f0f0, #1e1e1e);',
    summary: 'Das moderne Upgrade für CSS Variables: light-dark(hell, dunkel) ersetzt den kompletten @media (prefers-color-scheme: dark)-Block — inklusive sauberem Fallback per @supports.',
    tip: 'Tipp: Voraussetzung ist color-scheme: light dark auf :root. Beide Werte von light-dark() stehen direkt nebeneinander — deutlich leichter zu pflegen als zwei getrennte Blöcke!',
    tags: ['css-variables', 'custom properties', 'light-dark', 'color-scheme', 'dark mode', 'mdn', 'form'],
    css: `:root {
  color-scheme: light dark;

  /* Fallback für ältere Browser ohne light-dark() */
  --background-color: white;
  --text-color: #111;
  --form-bg: #f0f0f0;
  --form-border: #ccc;
  --button-bg: #e0e0e0;
  --button-text: #111;
  --accent-color: #2563eb;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background-color: #111318;
    --text-color: #f8fafc;
    --form-bg: #1e1e1e;
    --form-border: #555;
    --button-bg: #333;
    --button-text: #f8fafc;
    --accent-color: #60a5fa;
  }
}

/* Moderne Einzeiler-Syntax mit light-dark() */
@supports (color: light-dark(white, black)) {
  :root {
    --background-color: light-dark(white, #111318);
    --text-color: light-dark(#111, #f8fafc);
    --form-bg: light-dark(#f0f0f0, #1e1e1e);
    --form-border: light-dark(#ccc, #555);
    --button-bg: light-dark(#e0e0e0, #333);
    --button-text: light-dark(#111, #f8fafc);
    --accent-color: light-dark(#2563eb, #60a5fa);
  }
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 0.75rem;
}

.form-card {
  background: var(--background-color);
  color: var(--text-color);
  accent-color: var(--accent-color);
  border: 1px solid var(--form-border);
  border-radius: 12px;
  padding: 0.95rem;
  display: grid;
  gap: 0.6rem;
}

/* Einzige Änderung für festes Theme: color-scheme! */
.force-light { color-scheme: light; }
.force-dark  { color-scheme: dark; }

.form-card input[type="text"] {
  width: 100%;
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  background: var(--form-bg);
  color: var(--text-color);
  border: 1px solid var(--form-border);
  font: inherit;
}

.form-card label {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
}

.form-card button {
  padding: 0.5rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--form-border);
  background: var(--button-bg);
  color: var(--button-text);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}`,
    html: `<div class="grid">
  <form class="form-card" onsubmit="return false">
    <strong>Auto (Seiten-Theme)</strong>
    <input type="text" value="Folgt dem Theme" aria-label="Auto Feld">
    <label><input type="checkbox" checked> Native Checkbox</label>
    <button type="submit">Speichern</button>
  </form>
  <form class="form-card force-light" onsubmit="return false">
    <strong>color-scheme: light</strong>
    <input type="text" value="Immer hell" aria-label="Light Feld">
    <label><input type="checkbox" checked> Native Checkbox</label>
    <button type="submit">Speichern</button>
  </form>
  <form class="form-card force-dark" onsubmit="return false">
    <strong>color-scheme: dark</strong>
    <input type="text" value="Immer dunkel" aria-label="Dark Feld">
    <label><input type="checkbox" checked> Native Checkbox</label>
    <button type="submit">Speichern</button>
  </form>
</div>`
  },
  {
    id: 'light-dark-scoped-overrides',
    title: 'light-dark() Theme-Switcher (System / Light / Dark) ohne JS',
    category: 'colors',
    source: 'csstricks-light-dark',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '.theme-box:has([value="dark"]:checked) { color-scheme: dark; }',
    summary: 'Kombiniert :has(), Radio-Buttons, color-scheme und light-dark() zu einem echten 3-Wege-Theme-Umschalter (System / Light / Dark) — komplett ohne JavaScript.',
    tip: 'Wichtiger Fallstrick: light-dark() löst am berechneten Wert auf! Setze auf Containern mit eigenem color-scheme immer background UND erneuere vererbte Properties wie color und accent-color.',
    tags: ['css-variables', 'custom properties', 'light-dark', 'color-scheme', ':has', 'ohne js', 'switcher'],
    css: `.theme-box {
  --bg: light-dark(#ffffff, #0f172a);
  --surface-box: light-dark(#f1f5f9, #1e293b);
  --fg: light-dark(#0f172a, #f8fafc);
  --fg-muted: light-dark(#475569, #94a3b8);
  --line: light-dark(#cbd5e1, #334155);
  --brand: light-dark(#2563eb, #38bdf8);

  padding: 1.1rem;
  border-radius: 14px;
  background: var(--bg);
  color: var(--fg);
  accent-color: var(--brand);
  border: 1px solid var(--line);
  display: grid;
  gap: 0.9rem;
}

/* 0 Zeilen JS: Radio-State steuert color-scheme! */
.theme-box:has(input[value="light"]:checked) {
  color-scheme: only light;
}
.theme-box:has(input[value="dark"]:checked) {
  color-scheme: only dark;
}

.switcher {
  display: inline-flex;
  gap: 0.35rem;
  padding: 0.3rem;
  border-radius: 10px;
  background: var(--surface-box);
  border: 1px solid var(--line);
  width: fit-content;
}

.switcher label {
  padding: 0.35rem 0.7rem;
  border-radius: 7px;
  font-size: 0.82rem;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.switcher label:has(input:checked) {
  background: var(--brand);
  color: light-dark(#ffffff, #0f172a);
}

.switcher input {
  margin: 0;
}

.preview-card {
  padding: 0.9rem;
  border-radius: 10px;
  background: var(--surface-box);
  border: 1px solid var(--line);
  display: grid;
  gap: 0.45rem;
}

.preview-card p {
  font-size: 0.85rem;
  color: var(--fg-muted);
}`,
    html: `<section class="theme-box">
  <div class="switcher" role="radiogroup" aria-label="Theme wählen">
    <label><input type="radio" name="mode" value="system" checked> System</label>
    <label><input type="radio" name="mode" value="light"> Light</label>
    <label><input type="radio" name="mode" value="dark"> Dark</label>
  </div>
  <div class="preview-card">
    <strong>Komponenten-Vorschau</strong>
    <p>Alle Farben (Hintergrund, Text, Rahmen, Fokus &amp; Accent) wechseln sofort über <code>light-dark()</code>.</p>
    <input type="range" value="65" aria-label="Beispiel-Slider">
  </div>
</section>`
  },
  {
    id: 'css-variables-token-architecture',
    title: 'CSS Variables: 2-Layer Design Tokens (Primitives → Semantic)',
    category: 'colors',
    source: 'mdn-light-dark',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '--color-brand: light-dark(var(--brand-light), var(--brand-dark));',
    summary: 'Best Practice für skalierbare Design-Systeme: Rohfarben (Primitives) in eigenen Custom Properties speichern und in semantischen Tokens per light-dark() kombinieren.',
    tip: 'Tipp: Registriere Design-Token-Variablen mit light-dark() NICHT via @property als <color> — sonst werden sie zu früh aufgelöst und reagieren nicht mehr auf lokales color-scheme.',
    tags: ['css-variables', 'custom properties', 'design tokens', 'light-dark', 'oklch', 'architecture'],
    css: `.tokens {
  /* Layer 1: Primitives (Rohwerte für Hell & Dunkel) */
  --hue: 255;
  --brand-light: oklch(48% 0.22 var(--hue));
  --brand-dark: oklch(78% 0.16 var(--hue));
  --on-brand-light: #ffffff;
  --on-brand-dark: oklch(20% 0.05 var(--hue));
  --bg-light: #ffffff;
  --bg-dark: #0b1120;
  --panel-light: #f1f5f9;
  --panel-dark: #162033;
  --text-light: #0f172a;
  --text-dark: #f1f5f9;

  /* Layer 2: Semantic Tokens (adaptieren automatisch) */
  --color-brand: light-dark(var(--brand-light), var(--brand-dark));
  --color-on-brand: light-dark(var(--on-brand-light), var(--on-brand-dark));
  --color-bg: light-dark(var(--bg-light), var(--bg-dark));
  --color-panel: light-dark(var(--panel-light), var(--panel-dark));
  --color-text: light-dark(var(--text-light), var(--text-dark));

  display: grid;
  gap: 0.85rem;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  align-items: center;
  font-size: 0.82rem;
  font-weight: 700;
}

.swatch-btn {
  padding: 0.3rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: inherit;
  cursor: pointer;
}

.pair {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 0.75rem;
}

.sheet {
  padding: 1rem;
  border-radius: 12px;
  background: var(--color-bg);
  color: var(--color-text);
  border: 1px solid color-mix(in oklab, var(--color-text) 16%, transparent);
  display: grid;
  gap: 0.65rem;
}

.sheet.is-light { color-scheme: light; }
.sheet.is-dark  { color-scheme: dark; }

.sheet-box {
  padding: 0.7rem;
  border-radius: 8px;
  background: var(--color-panel);
  font-size: 0.84rem;
}

.cta {
  justify-self: start;
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  border: none;
  background: var(--color-brand);
  color: var(--color-on-brand);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}`,
    html: `<div class="tokens" id="token-demo">
  <div class="toolbar">
    <span>Brand-Hue:</span>
    <button type="button" class="swatch-btn" onclick="document.getElementById('token-demo').style.setProperty('--hue', '255')">Indigo</button>
    <button type="button" class="swatch-btn" onclick="document.getElementById('token-demo').style.setProperty('--hue', '155')">Emerald</button>
    <button type="button" class="swatch-btn" onclick="document.getElementById('token-demo').style.setProperty('--hue', '25')">Coral</button>
    <button type="button" class="swatch-btn" onclick="document.getElementById('token-demo').style.setProperty('--hue', '315')">Magenta</button>
  </div>
  <div class="pair">
    <div class="sheet is-light">
      <strong>Light Token-Set</strong>
      <div class="sheet-box">Nutzt <code>--color-panel</code> &amp; <code>--color-text</code>.</div>
      <button type="button" class="cta">Primary Action</button>
    </div>
    <div class="sheet is-dark">
      <strong>Dark Token-Set</strong>
      <div class="sheet-box">Identisches CSS — nur <code>color-scheme: dark</code>.</div>
      <button type="button" class="cta">Primary Action</button>
    </div>
  </div>
</div>`
  },
  {
    id: 'light-dark-images',
    title: 'light-dark() für Bilder & Gradients',
    category: 'colors',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=516s'
    },
    support: 'experimental',
    supportLabel: 'CSS Images 5 / Preview',
    oneliner: 'background-image: light-dark(url(day.webp), url(night.webp));',
    summary: 'light-dark() funktioniert künftig nicht nur für Farben, sondern auch für Bilder (url()) und CSS-Gradients: Der erste Wert gilt im Light Mode, der zweite im Dark Mode — automatisch gesteuert über color-scheme. So wechseln Hintergründe, Illustrationen und Verläufe beim Theme-Wechsel ohne doppelte Media-Queries.',
    tip: 'Tipp: Schalte oben zwischen Light und Dark um — sowohl das Cover-Bild (Ember ↔ Aurora) als auch der Badge-Verlauf wechseln automatisch! Für Browser, die light-dark() bisher nur bei Farben kennen, greift der @supports-Fallback.',
    tags: ['light-dark()', 'images', 'gradients', 'dark mode', 'color-scheme', 'css2'],
    css: `.demo {
  color-scheme: light;
  color: var(--text);
  display: grid;
  gap: 0.85rem;
}

.demo:has(#ld-dark:checked) {
  color-scheme: dark;
}

/* Native light-dark() Syntax für Bilder und Verläufe */
.hero {
  min-block-size: 165px;
  padding: 1rem 1.15rem;
  border-radius: 16px;
  color: #ffffff;
  display: grid;
  align-content: space-between;
  background: light-dark(
    url(./assets/cover-ember.webp),
    url(./assets/cover-aurora.webp)
  ) center / cover;
}

.badge {
  justify-self: start;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  background: light-dark(
    linear-gradient(120deg, #f97316, #e11d48),
    linear-gradient(120deg, #06b6d4, #10b981)
  );
}

/* Fallback für Browser, die light-dark() noch auf <color> beschränken */
@supports not (background-image: light-dark(linear-gradient(#000, #000), linear-gradient(#fff, #fff))) {
  .hero { background: url(./assets/cover-ember.webp) center / cover; }
  .demo:has(#ld-dark:checked) .hero { background: url(./assets/cover-aurora.webp) center / cover; }
  .badge { background: linear-gradient(120deg, #f97316, #e11d48); }
  .demo:has(#ld-dark:checked) .badge { background: linear-gradient(120deg, #06b6d4, #10b981); }
}

.hero strong {
  font-size: 1.15rem;
  text-shadow: 0 2px 10px rgb(0 0 0 / 0.55);
}

.switcher {
  display: inline-flex;
  justify-self: start;
  gap: 0.35rem;
  padding: 0.25rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.switcher label {
  position: relative;
  padding: 0.32rem 0.8rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.switcher input {
  position: absolute;
  opacity: 0;
  inline-size: 1px;
  block-size: 1px;
}

.switcher label:has(:checked) {
  background: var(--accent);
  color: light-dark(#ffffff, #151417);
}`,
    html: `<div class="demo">
  <div class="switcher" role="radiogroup" aria-label="Theme für Bild und Verlauf wählen">
    <label><input type="radio" name="ld-img" id="ld-light" checked><span>Light Mode</span></label>
    <label><input type="radio" name="ld-img" id="ld-dark"><span>Dark Mode</span></label>
  </div>

  <div class="hero">
    <span class="badge">color-scheme gesteuert</span>
    <strong>Ember (Tag) ↔ Aurora (Nacht)</strong>
  </div>
</div>`
  },
  {
    id: 'css-alpha-function',
    title: 'alpha() — Transparenz aus jeder Farbe',
    category: 'colors',
    source: 'css2',
    sourceLink: {
      label: 'Web Dev Simplified',
      url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw&t=589s'
    },
    support: 'experimental',
    supportLabel: 'CSS Color 5 / Preview',
    oneliner: 'background: alpha(from var(--brand) / 18%);',
    summary: 'alpha(from <color> / <prozent>) leitet halbtransparente Varianten direkt aus jeder beliebigen Farb-Variable ab — egal ob Hex, OKLCH oder Named Color und ganz ohne Zerlegen in RGB/HSL-Kanäle. Eine einzige Markenfarbe genügt damit für Text, Rahmen, zarte Flächen und Hover-Zustände.',
    tip: 'Tipp: Wähle oben eine beliebige Farbe aus — alle vier Transparenz-Stufen berechnen sich live aus einer einzigen Variable --brand! Bis alpha() überall landet, dient color-mix(..., transparent) direkt darüber als nahtloser Fallback.',
    tags: ['alpha()', 'transparency', 'color', 'design tokens', 'color-mix', 'css2'],
    css: `.demo {
  --brand: #6366f1;
  display: grid;
  gap: 0.9rem;
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.82rem;
  font-weight: 600;
}

.swatch {
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: 600 0.78rem / 1 inherit;
  cursor: pointer;
}

.scale {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
  gap: 0.6rem;
}

.step {
  padding: 0.9rem 0.75rem;
  border-radius: 12px;
  display: grid;
  gap: 0.2rem;
  font-size: 0.78rem;
  font-weight: 700;
  border: 1px solid color-mix(in oklch, var(--brand) 38%, transparent);
  border-color: alpha(from var(--brand) / 38%);
}

/* Fallback per color-mix + modernes alpha(from var(--brand) / %) */
.a100 { background: var(--brand); color: #ffffff; }
.a70  { background: color-mix(in oklch, var(--brand) 70%, transparent); background: alpha(from var(--brand) / 70%); color: #ffffff; }
.a35  { background: color-mix(in oklch, var(--brand) 35%, transparent); background: alpha(from var(--brand) / 35%); color: var(--text); }
.a14  { background: color-mix(in oklch, var(--brand) 14%, transparent); background: alpha(from var(--brand) / 14%); color: var(--text); }

.step code {
  font-size: 0.7rem;
  font-weight: 500;
  background: transparent;
  padding: 0;
  color: inherit;
  opacity: 0.85;
}`,
    html: `<div class="demo" id="alpha-demo">
  <div class="toolbar">
    <span>--brand:</span>
    <button type="button" class="swatch" onclick="document.getElementById('alpha-demo').style.setProperty('--brand', '#6366f1')">Indigo</button>
    <button type="button" class="swatch" onclick="document.getElementById('alpha-demo').style.setProperty('--brand', '#e11d48')">Crimson</button>
    <button type="button" class="swatch" onclick="document.getElementById('alpha-demo').style.setProperty('--brand', '#059669')">Emerald</button>
    <button type="button" class="swatch" onclick="document.getElementById('alpha-demo').style.setProperty('--brand', '#d97706')">Amber</button>
  </div>

  <div class="scale">
    <div class="step a100"><span>100 %</span><code>var(--brand)</code></div>
    <div class="step a70"><span>70 %</span><code>/ 70%</code></div>
    <div class="step a35"><span>35 %</span><code>/ 35%</code></div>
    <div class="step a14"><span>14 %</span><code>/ 14%</code></div>
  </div>
</div>`
  }
];
