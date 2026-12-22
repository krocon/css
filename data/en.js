// English overlay for the CSS hacks.
// German is the source language (data/hacks-*.js). Every entry here replaces
// title / summary / tip, and `text` swaps German text nodes, attribute values
// and CSS comments inside the demo HTML/CSS (see localizeCode in js/i18n.js).

export const CATEGORIES_EN = {
  layout: {
    label: 'Layout & Grid',
    description: 'All 10 legendary one-line layouts plus subgrid, container queries, multiple columns, Grid Lanes, Gap Decorations & flex-wrap: balance.'
  },
  motion: {
    label: 'Animation & Motion',
    description: 'Scroll timelines, scroll-state queries, @starting-style, @property, sibling-index() & 60fps effects.'
  },
  colors: {
    label: 'Color & Theming',
    description: 'CSS variables (custom properties), light-dark(), currentColor, OKLCH, color-mix(), relative colors & auto contrast.'
  },
  typography: {
    label: 'Typography & Text',
    description: 'Ellipsis recipes, fluid type, text-fit, text-wrap: balance, margin-trim & custom markers.'
  },
  ui: {
    label: 'UI without JavaScript',
    description: 'Accordions, popovers, dialogs, customizable <select>, CSS carousels, focusgroup & smart validation.'
  },
  selectors: {
    label: 'Selectors & Architecture',
    description: ':has(), :where(), native nesting, @layer, @scope & content-visibility.'
  },
  next: {
    label: 'Modern & Experimental',
    description: 'The newest CSS features: corner-shape, shape(), border-shape, attr(), if(), @function, :navigation-source & more.'
  },
  gimmicks: {
    label: 'Gimmicks',
    description: 'Playful CSS effects, showstoppers & visual tricks with zero JavaScript.'
  },
  showcases: {
    label: 'Showcases',
    description: 'Stage-ready combo demos (H1 + H7 + H30 & more): multiple CSS tricks fused into jaw-dropping zero-JS showstoppers — including an Exploded 3D X-Ray view.'
  },
  neumorphism: {
    label: 'Neumorphism',
    description: 'Tactile Soft-UI surfaces, controls, clock, loader & standalone micro-library (css/neumorphism.css).'
  },
  gradients: {
    label: 'Gradient Generator',
    description: 'Modern CSS-variables gradient generator with in oklch/oklab interpolation, color-mix() easing curves & gradient recipes.'
  }
};

export const HACKS_EN = {
  'super-centered': {
    summary: 'Centers any element perfectly, horizontally and vertically, in just two lines — the end of all centering hacks.',
    tip: 'Tip: place-items: safe center keeps oversized content from being cut off at the top.',
    text: { 'Perfekt zentriert! (Editier mich)': 'Perfectly centered! (Edit me)' }
  },
  'deconstructed-pancake': {
    summary: 'Cards sit side by side and stack like pancakes on narrow widths — no media queries needed.',
    tip: 'Tip: Change the first value from 1 to 0 (flex: 0 1 150px) if cards should not stretch to full width.'
  },
  'sidebar-says': {
    summary: 'A flexible sidebar with a safe minimum and maximum width next to a fluid main area.',
    tip: 'Tip: Drag the right edge of the preview — the sidebar never shrinks below 140px and never grows beyond 25%.',
    text: {
      'Hauptbereich (1fr)': 'Main area (1fr)',
      'Nimmt immer exakt den restlichen verfügbaren Platz ein.': 'Always takes exactly the remaining space.'
    }
  },
  'pancake-stack': {
    summary: 'Header and footer size to their content while main fills all the remaining space — the ultimate sticky footer.',
    tip: 'Tip: On real pages use min-block-size: 100dvb (instead of 100vh) so mobile browser bars cut nothing off.',
    text: { 'Main Content (1fr) — füllt immer den verfügbaren Platz.': 'Main content (1fr) — always fills the available space.' }
  },
  'classic-holy-grail': {
    summary: 'The complete five-zone page layout (header, left, main, right, footer) in a single CSS grid shorthand.',
    tip: 'Tip: With grid-column: 1 / 4 header and footer span all three columns automatically.'
  },
  '12-span-grid': {
    summary: 'A classic 12-column grid like Bootstrap — fully native in one line of CSS, no framework.',
    tip: 'Tip: grid-column: span 4 places blocks relatively, 1 / 7 places them exactly on grid lines.'
  },
  'ram-auto-fit': {
    summary: 'Probably the most useful responsive grid pattern of all: cards adapt their column count to any width automatically.',
    tip: 'Tip: Use minmax(min(140px, 100%), 1fr) to avoid overflow on very narrow screens. Swap auto-fit for auto-fill to keep empty ghost columns.'
  },
  'line-up': {
    title: 'Line Up (Clean Card Alignment)',
    summary: 'Keeps headers, text and visual blocks of cards with different text lengths neatly aligned at top and bottom.',
    tip: 'Tip: Alternatively, margin-block-start: auto pushes only the last element (e.g. a CTA button) to the bottom.',
    text: {
      'Kurz': 'Short',
      'Nur eine Zeile Text.': 'Just one line of text.',
      'Längerer Titel': 'Longer title',
      'Deutlich mehr Beschreibungstext, doch das Visual unten schließt bündig ab.': 'Much more description text, yet the visual at the bottom still lines up flush.'
    }
  },
  'clamping-my-style': {
    summary: 'Defines a fluid size between a minimum and a maximum — perfect for container widths, spacing and typography.',
    tip: 'Tip: clamp(MIN, IDEAL, MAX) often replaces 3–4 media queries in one go.',
    text: { 'Mindestens 200px, ideal 65%, maximal 420px breit.': 'At least 200px, ideally 65%, at most 420px wide.' }
  },
  'respect-for-aspect': {
    summary: 'Enforces a fixed aspect ratio for videos, images or cards — without the old padding-top percentage hack.',
    tip: 'Tip: Reserves space in the layout right away and prevents cumulative layout shift (CLS) while images load.'
  },
  'css-subgrid': {
    title: 'Subgrid — Perfect Card Rows',
    summary: 'Solves the “ragged edge” problem: titles, text and buttons of several cards line up exactly via the parent grid.',
    tip: 'Tip: Give the child grid-row: span N (number of inner sections) plus display: grid and grid-template-rows: subgrid.',
    text: {
      'Kurzer Text.': 'Short text.',
      'Wählen': 'Choose',
      'Pro Team Plan mit zwei Zeilen Titel': 'Pro team plan with a two-line title',
      'Viel ausführlichere Beschreibung, und trotzdem sitzen Titel &amp; Buttons exakt auf gleicher Höhe!': 'A much longer description, and still titles &amp; buttons sit at exactly the same height!'
    }
  },
  'container-queries': {
    summary: 'Components react to their own container width instead of the viewport — drag the preview handle and watch it switch!',
    tip: 'Tip: With cqi (container query inline) you can even scale font sizes relative to the card width: clamp(1rem, 4cqi, 1.8rem).',
    text: { 'Ziehe die Vorschau unter 360px: Das Layout kippt automatisch von horizontal auf vertikal!': 'Drag the preview below 360px: the layout flips from horizontal to vertical automatically!' }
  },
  'multicol-count-gap': {
    title: 'Multi-Column: Columns & Gap',
    summary: 'Splits running text into several even columns with a defined gap, just like a newspaper.',
    tip: 'Tip: Try column-count: 2 or 4 and change column-gap (default is 1em) to compare the reading flow directly.',
    text: {
      'CSS Multiple Columns verwandelt lange Textabschnitte ohne zusätzliche Wrapper in ein klassisches Zeitungs-Layout. Der Browser verteilt den gesamten Inhalt automatisch möglichst gleichmäßig auf die gewünschte Anzahl an Spalten. Mit': 'CSS multiple columns turn long passages of text into a classic newspaper layout without extra wrappers. The browser spreads all of the content as evenly as possible across the requested number of columns. With',
      'steuerst du den Weißraum zwischen den einzelnen Textbahnen — ideal für Magazine, Glossare oder kompakte Artikelansichten.': 'you control the white space between the columns — ideal for magazines, glossaries or compact article views.'
    }
  },
  'multicol-rule': {
    title: 'Multi-Column: Dividers (column-rule)',
    summary: 'Draws a divider exactly in the middle between columns — with individual properties or the compact shorthand.',
    tip: 'Tip: column-rule takes up no layout space. Also try solid, dotted, double or groove as column-rule-style!',
    text: {
      'Einzel-Properties:': 'Individual properties:',
      'und': 'and',
      'lassen sich unabhängig voneinander setzen und überschreiben.': 'can be set and overridden independently.',
      'Mit': 'With',
      'definierst du Breite, Stil und Farbe elegant in einer einzigen Zeile — genau wie bei': 'you define width, style and color in a single line — just like'
    }
  },
  'multicol-span': {
    title: 'Multi-Column: Heading Across All Columns',
    summary: 'Lets headings, teasers or quotes run across all columns while the text below keeps flowing in columns.',
    tip: 'Tip: Set column-span: none on the h2 to see the heading drop straight back into the first column.',
    text: {
      'Schlagzeile über alle drei Spalten': 'Headline across all three columns',
      'Mit': 'With',
      'durchbricht ein Element den Spaltenfluss und spannt sich über die gesamte Container-Breite. Der vorherige Text wird oberhalb sauber balanciert.': 'an element breaks out of the column flow and spans the full container width. The text before it is balanced neatly above.',
      '„Auch Zwischenzitate oder Info-Banner können alle Spalten überspannen.“': '“Pull quotes or info banners can span all columns too.”',
      'Direkt danach setzt der Browser den mehrspaltigen Lesefluss nahtlos fort — ganz ohne verschachtelte Grid- oder Flex-Container.': 'Right after it the browser continues the multi-column flow seamlessly — no nested grid or flex containers.'
    }
  },
  'multicol-width': {
    title: 'Multi-Column: Responsive Column Width',
    summary: 'Sets the ideal minimum width per column — the browser works out the number of columns from the available space.',
    tip: 'Tip: Drag the right edge of the preview! Alternatively, the shorthand columns: 3 145px combines the maximum count and the minimum width.',
    text: {
      'Ziehe den Preview-Handle schmaler &amp; breiter': 'Drag the preview handle narrower &amp; wider',
      'Statt eine starre Spaltenzahl vorzugeben, definiert': 'Instead of a fixed column count,',
      'eine optimale Mindestbreite. Auf breiten Bildschirmen entstehen automatisch 3 oder 4 Spalten.': 'defines an ideal minimum width. Wide screens automatically get 3 or 4 columns.',
      'Wird der Container schmaler, reduziert der Browser die Spaltenanzahl stufenlos bis auf eine einzelne Spalte — komplett ohne Media Queries.': 'As the container narrows, the browser reduces the column count down to a single column — no media queries at all.',
      '/* Mindestbreite pro Spalte — Anzahl passt sich automatisch an */': '/* Minimum width per column — the count adapts automatically */'
    }
  },
  'multicol-masonry-break': {
    title: 'Multi-Column: Card Masonry (break-inside)',
    summary: 'Combines the columns shorthand with break-inside: avoid so cards of different heights flow into columns without being torn apart.',
    tip: 'Tip: Remove break-inside: avoid to test it — you will see cards cut in half and spread over two columns right away.',
    text: {
      'Notiz 1': 'Note 1',
      'Kurz und knackig.': 'Short and sweet.',
      'Notiz 2': 'Note 2',
      'Diese Karte hat deutlich mehr Inhalt, damit man den versetzten Masonry-Fluss sofort erkennen kann.': 'This card has much more content so the staggered masonry flow is easy to see.',
      'Notiz 3': 'Note 3',
      'Dank': 'Thanks to',
      'bleibt jede Karte komplett zusammen.': 'every card stays in one piece.',
      'Notiz 4': 'Note 4',
      'Mittellanger Text für eine abwechslungsreiche Spaltenhöhe.': 'Medium-length text for varied column heights.',
      'Notiz 5': 'Note 5',
      'Funktioniert in allen Browsern ohne JavaScript.': 'Works in all browsers without JavaScript.'
    }
  },
  'object-fit-image-control': {
    title: 'object-fit: cover vs. contain & fill',
    summary: 'Once an <img> gets fixed width and height, the default fill stretches the image. object-fit: cover crops proportionally to fill the box edge-to-edge, while contain fits the whole image undistorted — no wrapper div or background-image needed.',
    tip: 'Tip: Compare fill (stretched), cover (cleanly fills the vertical frame), and contain (entire image visible) below! Add object-position: 20% 50% to shift the focal crop under cover.',
    text: {
      'Ember mit object-fit: fill': 'Ember with object-fit: fill',
      'Standard (verzerrt)': 'Default (stretched)',
      'Ember mit object-fit: cover': 'Ember with object-fit: cover',
      'Proportional voll': 'Fills proportionally',
      'Ember mit object-fit: contain': 'Ember with object-fit: contain',
      'Komplettes Bild': 'Entire image'
    }
  },
  'dynamic-viewport-units': {
    title: '100dvh / svh / lvh — Mobile Viewport Height',
    summary: 'On mobile browsers, classic 100vh often extends behind the address bar and clips bottom CTAs. Dynamic viewport units fix this cleanly: 100svh always targets the smallest safe area (bar visible), 100lvh the largest (bar hidden), and 100dvh resizes dynamically.',
    tip: 'Tip: Toggle the simulated mobile address bar above to watch 100vh clip while 100dvh adapts and 100svh stays steady! For hero sections without scroll jank on iOS/Android, 100svh is often the calmest pick.',
    text: {
      '/* Simuliert ein Smartphone mit ein-/ausklappbarer Adressleiste */': '/* Simulates a mobile viewport with an expanding/collapsing address bar */',
      '/* 100vh: immer maximale Höhe -> Button rutscht unter die Leiste */': '/* 100vh: always max height -> CTA slides beneath the bar */',
      '/* 100dvh: passt sich live an die sichtbare Höhe (180px - Leiste) an */': '/* 100dvh: adapts live to the visible height (180px - bar) */',
      '/* 100svh: immer sicher für die kleinste Viewport-Höhe (kein Springen) */': '/* 100svh: always safe for the smallest viewport height (zero jump) */',
      'Mobile Browser-Adressleiste sichtbar': 'Mobile browser address bar visible',
      'Abgeschnitten!': 'Clipped!',
      'Passt sich an': 'Adapts live',
      'Immer stabil': 'Always stable'
    }
  },
  'css-grid-lanes': {
    title: 'Grid Lanes — Native CSS Masonry (display: grid-lanes)',
    supportLabel: 'Experimental · Safari only / Flags',
    warning: {
      title: 'Warning — Experimental & Very Limited Browser Support!',
      text: 'display: grid-lanes is not Baseline yet: currently only recent Safari ships native support — Chrome, Edge, and Firefox do not support it in stable releases yet (behind experimental flags only, very low global coverage). Never ship without an @supports fallback!',
      linkLabel: 'Check browser support on Can I use (css-grid-lanes)',
      url: 'https://caniuse.com/css-grid-lanes'
    },
    summary: 'The official CSSWG syntax for true Pinterest / waterfall masonry without JavaScript: display: grid-lanes flows variable-height cards left-to-right into the shortest lane — keeping natural reading order (unlike multi-column A17) and allowing featured items to span multiple tracks with grid-column: span 2.',
    tip: 'Tip: Drag the preview handle on the right! flow-tolerance / fit-tolerance (default: 1em) lets you tune how strictly items jump lanes to keep tab and reading order predictable. For production today, use A17 (multi-column) or progressive enhancement with a CSS Grid fallback via @supports.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Progressives Fallback: normales CSS Grid (behält Lesereihenfolge) */': '/* 1. Progressive fallback: standard CSS Grid (preserves reading order) */',
      '/* 2. Natives CSS Grid Lanes — packt Karten dicht in die kürzeste Bahn */': '/* 2. Native CSS Grid Lanes — packs cards tightly into the shortest lane */',
      '/* Karten können auch über mehrere Bahnen spannen — unmöglich bei columns! */': '/* Items can span across multiple lanes — impossible with multi-column! */',
      '✓ Nativ aktiv: Dein Browser unterstützt': '✓ Native active: your browser supports',
      '— Karten packen ohne Zeilenlücken.': '— cards pack tightly without row gaps.',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — aktiv ist der CSS-Grid-Fallback (Zeilenlücken unter kurzen Karten sichtbar).': 'in this browser — using the CSS Grid fallback (row gaps under shorter cards are visible).',
      'Kurz': 'Short',
      'Kompakte Notiz direkt am Start.': 'Compact note right at the start.',
      'Hochformat': 'Tall card',
      'Deutlich höhere Karte — in normalem Grid entsteht daneben eine große Lücke.': 'Much taller card — standard Grid leaves a noticeable gap beside it.',
      'Mittel': 'Medium',
      'Fließt von links nach rechts statt wie bei Multi-Column von oben nach unten.': 'Flows left-to-right instead of top-to-bottom like multi-column.',
      'Nachrücker': 'Follow-up',
      'Rückt mit': 'Tucks right under card 01 with',
      'direkt unter Karte 01 auf.': 'enabled.',
      'Span 2 Bahnen': 'Span 2 lanes',
      'funktioniert nahtlos mitten im Masonry-Fluss — ein riesiger Vorteil gegenüber': 'works seamlessly mid-masonry — a major advantage over',
      'Karte 6': 'Card 6',
      'Sucht sich automatisch die aktuell kürzeste Bahn.': 'Automatically picks whichever lane is currently shortest.',
      'Abschluss': 'Wrap-up',
      'Sauberes Progressive Enhancement per': 'Clean progressive enhancement with'
    }
  },
  'css-gap': {
    title: 'CSS Gap Decorations — Grid Gap Dividers (row-rule & column-rule)',
    supportLabel: 'Chrome / Edge 149+ · Experimental',
    warning: {
      title: 'Warning — Experimental & Limited Browser Support!',
      text: 'CSS Gap Decorations (row-rule, column-rule in Grid/Flex, rule-break, rule-inset, rule-overlap) are not Baseline yet: currently only Chrome 149+ and Edge 149+ ship native support — Firefox and Safari do not support them yet. Always guard production styles with @supports!',
      linkLabel: 'Check browser support on Can I use (gap-decorations)',
      url: 'https://caniuse.com/gap-decorations'
    },
    summary: 'Draws native divider lines directly inside the gaps of CSS Grid, Flexbox, and Multi-Column containers — with zero extra wrapper divs, pseudo-elements, or border hacks. Use row-rule, column-rule, rule-break, rule-inset, and rule-overlap to fine-tune intersections, spanning items, and paint order.',
    tip: 'Tip: Test rule-break (normal, intersection, none), rule-overlap, line styles, gap, and rule-inset right on the left — and explore even more Grid, Flex, and Multi-Column combinations in the official Microsoft Edge Playground (https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html)!',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Grid-Container mit nativen CSS Gap Decorations */': '/* 1. Grid container with native CSS Gap Decorations */',
      '/* 2. Fallback für Browser ohne CSS Gap Decorations */': '/* 2. Fallback for browsers without CSS Gap Decorations */',
      '/* Optionen rein per CSS :has() umschalten */': '/* Switch options purely with CSS :has() */',
      '✓ Nativ aktiv: Dein Browser unterstützt': '✓ Native active: your browser supports',
      'im Grid.': 'in Grid.',
      '⚠ Keine nativen CSS Gap Decorations in diesem Browser — aktiv ist der Grid-Fallback mit Zellrahmen.': '⚠ No native CSS Gap Decorations in this browser — using the grid cell-border fallback.',
      '1 Spalte': '1 col',
      '02 · Feature-Banner': '02 · Feature Banner',
      '03 · Spalte A': '03 · Col A',
      'Kreuzung': 'Intersection',
      '04 · Spalte B': '04 · Col B',
      'Mitte': 'Center',
      '05 · Spalte C': '05 · Col C',
      'Rechts': 'Right',
      '06 · Zusammenfassung': '06 · Summary',
      '07 · Fazit': '07 · Wrap-up',
      'rule-break wählen': 'Choose rule-break',
      'Stil': 'Style',
      'Linienstil wählen': 'Choose rule style',
      'rule-overlap wählen': 'Choose rule-overlap',
      'Interaktiver Playground:': 'Interactive playground:'
    }
  },
  'flex-wrap-balance': {
    title: 'flex-wrap: balance — Balanced Flex Lines Without Orphans',
    supportLabel: 'Chrome / Edge 150+ · Experimental',
    warning: {
      title: 'Warning — Experimental & Limited Browser Support!',
      text: 'flex-wrap: balance (CSS Flexbox Level 2) is not Baseline yet: currently only Chrome 150+ and Edge 150+ support balanced line wrapping natively — Safari and Firefox do not support it yet. Safe to adopt today as progressive enhancement by layering flex-wrap: wrap; right before it!',
      linkLabel: 'Check browser support on Can I use (flex-wrap-balance)',
      url: 'https://caniuse.com/flex-wrap-balance'
    },
    summary: 'End lonely orphan items on the last row: while classic flex-wrap: wrap packs each line greedily, flex-wrap: balance (CSS Flexbox Level 2) distributes items evenly across wrapped flex lines — ideal for tag clouds, filter pills, feature badges, and button groups.',
    tip: 'Tip: Drag the width slider and toggle between tag pills and feature badges — flex-wrap: wrap repeatedly leaves single orphans (e.g. 4 + 1), while flex-wrap: balance evens rows out (3 + 2). Placing flex-wrap: wrap; directly above gives you zero-cost progressive enhancement in Safari & Firefox.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* Vergleichsbühne — skaliert sauber über den Breiten-Slider */': '/* Comparison stage — scales cleanly via the width slider */',
      '/* 1. Oben: Klassisches gieriges Wrapping */': '/* 1. Top: classic greedy wrapping */',
      '/* 2. Unten: Progressive Enhancement mit flex-wrap: balance */': '/* 2. Bottom: progressive enhancement with flex-wrap: balance */',
      '/* flex-wrap-Varianten rein per CSS :has() umschalten */': '/* Switch flex-wrap variants purely with CSS :has() */',
      '/* justify-content rein per CSS :has() umschalten */': '/* Switch justify-content purely with CSS :has() */',
      '/* Preset-Umschaltung: Tag-Pills vs. Feature-Badges */': '/* Preset toggle: tag pills vs. feature badges */',
      '/* Interaktive Controls */': '/* Interactive controls */',
      '✓ Nativ aktiv: Dein Browser unterstützt': '✓ Native active: your browser supports',
      '— die untere Box verteilt Zeilen gleichmäßig ohne Waisen.': '— the lower box distributes lines evenly without orphans.',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — aktiv ist der sichere': 'in this browser — using the safe',
      '-Fallback (beide Boxen umbrechen identisch).': ' fallback (both boxes wrap identically).',
      'Vorher: klassisches flex-wrap: wrap': 'Before: classic flex-wrap: wrap',
      'Vorher · gierig (oft Waisen)': 'Before · greedy (often orphans)',
      'Nachher: ausbalanciertes flex-wrap: balance': 'After: balanced flex-wrap: balance',
      'Nachher · ausbalanciert': 'After · balanced',
      'Breite': 'Width',
      'Demo-Preset wählen': 'Choose demo preset',
      'Tag-Pills': 'Tag pills',
      'Feature-Badges': 'Feature badges',
      'flex-wrap-Variante wählen': 'Choose flex-wrap variant',
      'Ausrichtung': 'Alignment',
      'justify-content wählen': 'Choose justify-content'
    }
  },
  'starting-style': {
    title: '@starting-style Entry Animation',
    summary: 'Enables smooth fade-in transitions straight from display: none — e.g. for popovers, dialogs or dynamically inserted elements.',
    tip: 'Tip: Combine it with transition-behavior: allow-discrete so the exit animates cleanly too.',
    text: {
      'Popover animiert öffnen': 'Open animated popover',
      'Smooth mit @starting-style!': 'Smooth with @starting-style!',
      'Kein JavaScript, kein Hack — direkt von display: none animiert.': 'No JavaScript, no hack — animated straight from display: none.'
    }
  },
  'scroll-progress-timeline': {
    title: 'Scroll Progress without JavaScript',
    summary: 'Links a CSS animation directly to a container’s scroll position — 60fps on the compositor thread, zero lines of JS.',
    tip: 'Tip: Scroll down in the box on the left and watch the progress bar at the top!',
    text: {
      'Scrolle hier nach unten': 'Scroll down here',
      'Absatz 1 — Die Scroll-Timeline treibt die CSS-Animation nativ ohne Scroll-Listener an.': 'Paragraph 1 — The scroll timeline drives the CSS animation natively, without scroll listeners.',
      'Absatz 2 — Kein requestAnimationFrame, kein Scroll-Jank, flüssig auf dem Compositor.': 'Paragraph 2 — No requestAnimationFrame, no scroll jank, smooth on the compositor.',
      'Absatz 3 — Funktioniert auch mit view() für Reveal-Effekte beim Einblenden.': 'Paragraph 3 — Also works with view() for reveal effects.',
      'Absatz 4 — Fast am Ende angelangt…': 'Paragraph 4 — Almost at the end…',
      'Absatz 5 — 100% erreicht!': 'Paragraph 5 — 100% reached!'
    }
  },
  'at-property-gradient': {
    title: '@property Animated Gradient Border',
    summary: 'Registers typed custom properties so the browser can interpolate angles, colors or numbers in gradients smoothly.',
    tip: 'Tip: Without @property, CSS cannot animate custom properties inside conic-gradient() — they would simply jump.',
    text: { 'Rotierender Conic-Gradient-Rahmen in reinem CSS.': 'Rotating conic-gradient border in pure CSS.' }
  },
  'sibling-index-stagger': {
    summary: 'From the CSS2 video: every child knows its index and the total count — perfect for staggered animations & graded bars without inline styles.',
    tip: 'Tip: sibling-index() starts at 1 (not 0). Ideal for stagger delays, fanned-out cards or stacked avatars!',
    text: { '/* Fallback + modernes sibling-index() */': '/* Fallback + modern sibling-index() */' }
  },
  'interpolate-size-auto': {
    summary: 'Finally animate from height: 0 to height: auto — without max-height guesses or measuring in JavaScript.',
    tip: 'Tip: Just set interpolate-size: allow-keywords on :root and accordions and dropdowns animate smoothly to auto.',
    text: {
      'Klick mich — Smooth Animation auf height: auto': 'Click me — smooth animation to height: auto',
      'Kein max-height: 999px Hack mehr! Mit': 'No more max-height: 999px hack! With',
      'animiert der Browser nativ zwischen': 'the browser animates natively between',
      'und': 'and'
    }
  },
  'compositor-hover-motion': {
    summary: 'Animates only compositor properties (transform, opacity) for jank-free 60fps and respects accessibility.',
    tip: 'Tip: Avoid animating width, height, top or left — they trigger expensive layout reflow.',
    text: {
      'Kein Layout-Reflow': 'No layout reflow',
      'A11y-freundlich': 'A11y friendly'
    }
  },
  'smooth-scroll-behavior': {
    title: 'scroll-behavior: smooth — Smooth Anchor Jumps',
    summary: 'One line of CSS turns abrupt jumps to anchor links (#chapter-2) into native smooth scrolling — with zero JavaScript scroll libraries. Wrapping it in prefers-reduced-motion: no-preference keeps jumps accessible automatically.',
    tip: 'Tip: Click Chapter 1, 2, and 3 above and toggle “Smooth scroll active” to compare directly! Pair with scroll-margin-top so sticky headers never overlap your anchor target.',
    text: {
      '/* Der 1-Zeilen-Effekt (respektiert prefers-reduced-motion) */': '/* The 1-line effect (respects prefers-reduced-motion) */',
      'Kapitel-Sprünge': 'Chapter links',
      'Kapitel 1': 'Chapter 1',
      'Kapitel 2': 'Chapter 2',
      'Kapitel 3': 'Chapter 3',
      'Smooth Scroll aktiv': 'Smooth scroll active',
      'Kapitel 1 — Start': 'Chapter 1 — Start',
      'Klicke oben auf Kapitel 3 und schau beim Scrollen zu.': 'Click Chapter 3 above and watch the smooth scroll.',
      'Kapitel 2 — Mitte': 'Chapter 2 — Middle',
      'scroll-margin-top hält sauber Abstand zur Oberkante.': 'scroll-margin-top keeps clean breathing room at the top edge.',
      'Kapitel 3 — Ziel': 'Chapter 3 — Target',
      '100 % natives CSS — 0 Zeilen JavaScript.': '100% native CSS — 0 lines of JavaScript.'
    }
  },
  'scroll-reveal-view-timeline': {
    title: 'Scroll-Reveal Cards (animation-timeline: view())',
    summary: 'Instead of JavaScript IntersectionObserver boilerplate, animation-timeline: view() links each card’s entrance animation directly to its visibility inside the scrollport. With animation-range: entry 0% cover 32%, every card glides up into full opacity by the time one-third of it is in view.',
    tip: 'Tip: Scroll slowly down and back up inside the box — the animation scrubs smoothly in both directions on the compositor! Guarded with @supports and prefers-reduced-motion.',
    text: {
      '/* Reine CSS Scroll-Reveal-Animation ohne IntersectionObserver */': '/* Pure CSS scroll-reveal animation with zero IntersectionObserver */',
      '↓ Langsam nach unten scrollen, um den view()-Reveal zu sehen': '↓ Scroll down slowly to watch the view() reveal',
      '01 · Kein IntersectionObserver': '01 · No IntersectionObserver',
      'animation-timeline: view() beobachtet jede Karte nativ im Compositor.': 'animation-timeline: view() tracks each card natively on the compositor.',
      '02 · Präziser Bereich': '02 · Precise range',
      'animation-range: entry 0% cover 32% beendet den Einflug rechtzeitig.': 'animation-range: entry 0% cover 32% finishes the reveal right on cue.',
      '03 · Vor- &amp; rückwärts flüssig': '03 · Smooth both ways',
      'Scrolle hoch und runter — die Bewegung folgt direkt deinem Finger.': 'Scroll up and down — motion scrubs smoothly with your scroll position.',
      '04 · 0 Zeilen JavaScript': '04 · 0 lines of JavaScript',
      'Komplett barrierefrei geschützt durch prefers-reduced-motion.': 'Safely gated behind prefers-reduced-motion for accessibility.'
    }
  },
  'scroll-state-queries': {
    title: 'Scroll-State Queries (container-type: scroll-state)',
    supportLabel: 'Chrome / Edge 133+ · Experimental',
    warning: {
      title: 'Notice — Limited Browser Support',
      text: 'Scroll-state queries (container-type: scroll-state) are not Baseline yet: currently Chrome 133+ and Edge 133+ support stuck, snapped, and scrollable natively (scrolled from 144+) — Firefox and Safari do not support them yet. Use as progressive enhancement and guard with @supports!',
      linkLabel: 'Check browser support on MDN (scroll-state)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Conditional_rules/Container_scroll-state_queries'
    },
    summary: 'Instead of IntersectionObserver and scroll listeners, container-type: scroll-state natively detects when a sticky element is pinned (stuck: top) and which directions still have scrollable overflow (scrollable: top / bottom). Edge shadows and sticky-header styling switch purely via @container — 0 lines of JavaScript.',
    tip: 'Tip: Always pair container-type: scroll-state with a container-name on the sticky element (for stuck) or scroller (for scrollable) and style its descendants — a container cannot query itself! overflow-anchor: none prevents flickering when styles change.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Scroller als benannter scroll-state Container (für scrollable) */': '/* 1. Scroller as named scroll-state container (for scrollable) */',
      '/* Rand-Schatten per ::before / ::after ohne Extra-Markup */': '/* Edge shadows via ::before / ::after with zero extra markup */',
      '/* Fallback-Schatten via Scroll-Timeline in Browsern ohne scroll-state */': '/* Fallback shadows via scroll timeline in browsers without scroll-state */',
      '/* 2. Sticky-Wrapper als zweiter benannter Container (für stuck: top) */': '/* 2. Sticky wrapper as a second named container (for stuck: top) */',
      '/* Gestylt wird stets das KIND (.sticky-bar), nicht der Container selbst */': '/* Always style the CHILD (.sticky-bar), never the container itself */',
      '/* Reagiert live, sobald .sticky-wrap oben angepinnt ist */': '/* Reacts live as soon as .sticky-wrap pins to the top */',
      '/* Reagiert live auf scrollbare Richtungen des äußeren Containers */': '/* Reacts live to scrollable directions of the outer container */',
      '✓ Nativ aktiv: Dein Browser unterstützt': '✓ Native active: your browser supports',
      '— Header &amp; Badges reagieren ohne JavaScript.': '— header &amp; badges react with zero JavaScript.',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — der Header bleibt sticky, aber Zustands-Badges werden nicht umgeschaltet.': 'in this browser — the header stays sticky, but state badges do not toggle.',
      'Scroll-State Demo-Bereich': 'Scroll-state demo area',
      '↓ Nach unten scrollen, bis der Balken oben einrastet und bis zum Ende durchläuft.': '↓ Scroll down until the header pins at the top and all the way to the bottom.',
      '01 · Benannte Container': '01 · Named containers',
      'meldet': 'reports',
      '— ohne Kollision.': '— without collision.',
      '02 · Rand-Schatten per Pseudo-Element': '02 · Edge shadows via pseudo-elements',
      'und': 'and',
      'fragen ihren eigenen Scroller direkt per': 'query their own scroller directly via',
      'ab.': '.',
      '03 · Kein Flackern beim Einrasten': '03 · Zero flicker on pin',
      'am Elternelement verhindert Scroll-Sprünge bei Stilwechseln.': 'on the parent prevents scroll jumps during style transitions.',
      '04 · Ende erreicht': '04 · Bottom reached',
      'Ganz unten erlischt': 'At the bottom,',
      'samt unterem Rand-Schatten automatisch.': 'and the bottom edge shadow fade out automatically.'
    }
  },
  'color-mix-palette': {
    summary: 'From krocon/css-playground: generates a complete color scale from a single brand color in the perceptually uniform OKLCH space.',
    tip: 'Tip: Compare in oklch with in srgb — oklch keeps saturation and lightness much more harmonious.'
  },
  'oklch-uniform': {
    title: 'oklch() Perceptually Uniform Colors',
    summary: 'At the same lightness (L), yellow, blue and pink look exactly as bright in OKLCH — perfect for consistent badges & charts.',
    tip: 'Tip: Change only the third value (hue 0–360) and contrast and readability stay constant automatically.',
    text: {
      'Rot (25°)': 'Red (25°)',
      'Grün (155°)': 'Green (155°)'
    }
  },
  'relative-colors': {
    summary: 'Splits any existing color live into its channels (l, c, h) and derives hover, border or transparent variants dynamically.',
    tip: 'Tip: Works with any color format as input — even hex colors like #4f46e5 are converted to oklch automatically!',
    text: { 'Komplementär (+180°)': 'Complementary (+180°)' }
  },
  'light-dark-function': {
    summary: 'Defines the light and the dark color in one single line, without duplicate @media (prefers-color-scheme) blocks.',
    tip: 'Tip: It requires color-scheme: light dark. You can even pin single areas locally to color-scheme: dark or light!',
    text: { 'Gleiche CSS-Klasse, nur': 'Same CSS class, only' }
  },
  'round-gradient-border': {
    title: 'Rounded Gradient Border Trick',
    summary: 'From krocon/css-playground: border-image does not support border-radius, so the dual-background trick (or ::before) creates rounded gradient borders.',
    tip: 'Tip: With padding-box + border-box you do not even need a pseudo-element or z-index: -1!',
    text: { 'Saubere 20px-Rundung mit knalligem Farbverlauf — ganz ohne SVG oder Wrapper-Divs.': 'A clean 20px radius with a bold gradient — no SVG or wrapper divs.' }
  },
  'contrast-color-auto': {
    title: 'contrast-color() Automatic Contrast',
    summary: 'From the CSS2 video: automatically picks black or white text with the best WCAG contrast to the background — great for user labels!',
    tip: 'Tip: In browsers without contrast-color() you can use oklch(from var(--bg) clamp(0, (0.65 - l) * 1000, 1) 0 0) as a clever CSS fallback!',
    text: {
      'Gelb': 'Yellow',
      'Dunkelblau': 'Dark blue',
      'Fast Weiß': 'Almost white',
      'Fast Schwarz': 'Almost black',
      '/* Smart OKLCH Fallback + natives contrast-color() */': '/* Smart OKLCH fallback + native contrast-color() */'
    }
  },
  'currentcolor-basics': {
    title: 'currentColor: Inherit Color Automatically',
    summary: 'The oldest dynamic color keyword in CSS: currentColor does not compute a new color, it hands the current color value to borders, shadows, outlines and SVG icons.',
    tip: 'Tip: Change only the one color line (e.g. on :hover or for variants) — icon, border and text decoration follow instantly.',
    text: {
      'Info-Box: Rahmen &amp; SVG-Icon erben': 'Info box: border &amp; SVG icon inherit',
      '(hover mich!).': '(hover me!).',
      'Erfolg: Nur': 'Success: only',
      'überschrieben.': 'overridden.',
      'Warnung: Nur': 'Warning: only',
      'gesetzt —': 'set —',
      '/* Einzige Farbangabe — alles andere nutzt currentColor */': '/* The only color value — everything else uses currentColor */'
    }
  },
  'currentcolor-color-mix': {
    title: 'currentColor + color-mix(): Lighter & Darker',
    summary: 'The simplest way to get color variants from one base color: currentColor supplies the current color and color-mix() adds a configurable share of white or black.',
    tip: 'Tip: Besides in srgb, try in oklab for perceptual mixes (but avoid oklch with neutrals like white/black).',
    text: {
      'Basisfarbe': 'Base color',
      'Mischanteil:': 'Mix amount:',
      'Heller': 'Lighter',
      'Dunkler': 'Darker',
      '/* 20% heller / Original / 20% dunkler direkt aus currentColor */': '/* 20% lighter / original / 20% darker straight from currentColor */'
    }
  },
  'currentcolor-transparency': {
    title: 'currentColor + Transparency (Fills, Borders, Shadows)',
    summary: 'Ideal for subtle fills, hover backgrounds, fine borders and colored shadows: one color value produces every transparency step without separate RGBA values.',
    tip: 'Tip: Hover over the cards — the hover state simply raises the background share from 10% to 18%.',
    text: {
      '10% Fläche · 30% Border · 20% Shadow': '10% fill · 30% border · 20% shadow',
      'Erfolg (#16a34a)': 'Success (#16a34a)',
      'Gleiche Klasse, nur': 'Same class, only',
      'geändert.': 'changed.',
      'Hinweis (#d97706)': 'Notice (#d97706)',
      'Kein einziger extra RGB/Alpha-Wert nötig.': 'Not a single extra RGB/alpha value needed.'
    }
  },
  'currentcolor-inverse-rgb': {
    title: 'currentColor: True RGB Inversion vs. Lightening',
    summary: 'Shows the difference between two approaches: color-mix() with white only lightens, while relative color syntax with calc(255 - r/g/b) computes the true mathematical RGB complement.',
    tip: 'Tip: Pick a different base color above — for blue (#2563eb) the true RGB inversion gives a warm yellow-orange!',
    text: {
      'Basisfarbe testen:': 'Try a base color:',
      'A. Mix + Weiß (Aufhellung)': 'A. Mix + white (lightening)',
      'B. RGB-Invertierung': 'B. RGB inversion',
      '/* A. Nur eine Aufhellung, keine echte Invertierung */': '/* A. Only lightening, not a true inversion */',
      '/* B. Echte RGB-Invertierung per relativer Farbsyntax */': '/* B. True RGB inversion with relative color syntax */'
    }
  },
  'currentcolor-hsl-lightness': {
    title: 'currentColor + HSL: Compute Lightness Precisely',
    summary: 'Even more elegant with relative HSL colors: you change only the lightness (l) while hue (h) and saturation (s) stay exactly the same — including an @supports fallback.',
    tip: 'Tip: @supports (color: hsl(from red h s l)) keeps older browsers safe. More on MDN: relative colors.',
    text: {
      'Basisfarbe:': 'Base color:',
      '/* Fallback für ältere Browser */': '/* Fallback for older browsers */'
    }
  },
  'currentcolor-channel-math': {
    title: 'currentColor: Channel Swap, Saturation, Alpha & Hue',
    summary: 'The full power of relative color syntax with currentColor: swap RGB channels (b g r), scale saturation, make grayscale, halve alpha or rotate the hue by +30° / +180°.',
    tip: 'Tip: rgb(from currentColor r g b / calc(alpha * 0.5)) even halves an existing transparency dynamically.',
    text: {
      'Basisfarbe:': 'Base color:',
      'Sättigung ×1.5': 'Saturation ×1.5',
      'Sättigung ×0.5': 'Saturation ×0.5',
      'Graustufe (0%)': 'Grayscale (0%)',
      '/* RGB-Kanäle vertauschen (Rot <-> Blau) */': '/* Swap RGB channels (red <-> blue) */',
      '/* Sättigung erhöhen, reduzieren & Graustufe */': '/* Raise, lower & remove saturation */',
      '/* Transparenz dynamisch setzen */': '/* Set transparency dynamically */',
      '/* Farbton verschieben: +180° Komplementär & +30° Analog */': '/* Shift hue: +180° complementary & +30° analogous */'
    }
  },
  'currentcolor-design-system': {
    title: 'Automatic Color Design System with currentColor',
    summary: 'A complete component recipe without JavaScript: from one base color (even adaptive via light-dark()) you get soft background, border, hover, active, muted and inverse states automatically.',
    tip: 'Tip: Combine currentColor + color-mix() + relative hsl() colors + an @supports fallback — then every button variant needs just one color line!',
    text: {
      'Primary (Hover / Klick)': 'Primary (hover / click)',
      '/* Einzige Farbangabe — automatisch Hell/Dunkel-adaptiv */': '/* The only color value — adapts to light/dark automatically */',
      '/* Neue Varianten = nur 1 Zeile color! */': '/* New variants = just 1 line of color! */'
    }
  },
  'css-variables-basics': {
    title: 'CSS Variables (Custom Properties): Scope, Inheritance & Fallback',
    summary: 'CSS custom properties (--name) live right in the cascade: define them globally on :root, override them locally per class, secure them with a fallback and change them live at runtime.',
    tip: 'Tip: Unlike Sass variables, custom properties are inherited by the browser and evaluated at runtime — perfect for themes, responsive values and interactive controls.',
    text: {
      'Global geerbt': 'Inherited globally',
      'Nutzt': 'Uses',
      'und': 'and',
      'von oben.': 'from above.',
      'Lokal überschrieben': 'Overridden locally',
      'Eigenes': 'Own',
      ', erbt aber': ', but inherits',
      'Fehlende Variable fällt sauber auf den zweiten Wert zurück.': 'A missing variable falls back cleanly to the second value.',
      '/* Fallback greift, weil --badge-bg hier nicht definiert ist */': '/* The fallback kicks in because --badge-bg is not defined here */',
      '/* Lokaler Scope: überschreibt nur diese eine Karte */': '/* Local scope: overrides this one card only */',
      '/* Fallback-Demo: --custom-tint existiert nicht → Fallback #0f766e */': '/* Fallback demo: --custom-tint does not exist → fallback #0f766e */'
    }
  },
  'css-variables-media-dark-mode': {
    title: 'CSS Variables: Classic Light/Dark Mode (@media)',
    summary: 'The classic custom property pattern for light & dark mode: defaults live on :root and switch via @media (prefers-color-scheme: dark) — 100% backwards compatible.',
    tip: 'Tip: Always set color-scheme: light dark on :root as well, so native scrollbars and form controls turn dark too.',
    text: {
      'Absenden': 'Submit',
      'E-Mail Light': 'Email light',
      'E-Mail Dark': 'Email dark',
      'hallo@beispiel.de': 'hello@example.com',
      '/* Dark Mode über Media Query (funktioniert in allen Browsern) */': '/* Dark mode via media query (works in all browsers) */',
      '/* Zum direkten Vergleichen auch als lokale Klasse */': '/* Also as a local class for a side-by-side comparison */'
    }
  },
  'css-variables-light-dark-refactor': {
    title: 'CSS Variables + light-dark(): Half the Code',
    summary: 'The modern upgrade for CSS variables: light-dark(light, dark) replaces the whole @media (prefers-color-scheme: dark) block — with a clean @supports fallback.',
    tip: 'Tip: It requires color-scheme: light dark on :root. Both values of light-dark() sit right next to each other — much easier to maintain than two separate blocks!',
    text: {
      'Auto (Seiten-Theme)': 'Auto (page theme)',
      'Speichern': 'Save',
      'Folgt dem Theme': 'Follows the theme',
      'Auto Feld': 'Auto field',
      'Immer hell': 'Always light',
      'Light Feld': 'Light field',
      'Immer dunkel': 'Always dark',
      'Dark Feld': 'Dark field',
      '/* Fallback für ältere Browser ohne light-dark() */': '/* Fallback for older browsers without light-dark() */',
      '/* Moderne Einzeiler-Syntax mit light-dark() */': '/* Modern one-line syntax with light-dark() */',
      '/* Einzige Änderung für festes Theme: color-scheme! */': '/* The only change for a fixed theme: color-scheme! */'
    }
  },
  'light-dark-scoped-overrides': {
    title: 'light-dark() Theme Switcher (System / Light / Dark) without JS',
    summary: 'Combines :has(), radio buttons, color-scheme and light-dark() into a real three-way theme switcher (system / light / dark) — without any JavaScript.',
    tip: 'Important pitfall: light-dark() resolves at the computed value! On containers with their own color-scheme always set background AND re-declare inherited properties such as color and accent-color.',
    text: {
      'Komponenten-Vorschau': 'Component preview',
      'Alle Farben (Hintergrund, Text, Rahmen, Fokus &amp; Accent) wechseln sofort über': 'All colors (background, text, border, focus &amp; accent) switch instantly via',
      'Theme wählen': 'Choose theme',
      'Beispiel-Slider': 'Sample slider',
      '/* 0 Zeilen JS: Radio-State steuert color-scheme! */': '/* 0 lines of JS: the radio state drives color-scheme! */'
    }
  },
  'css-variables-token-architecture': {
    title: 'CSS Variables: Two-Layer Design Tokens (Primitives → Semantic)',
    summary: 'Best practice for scalable design systems: store raw colors (primitives) in their own custom properties and combine them in semantic tokens with light-dark().',
    tip: 'Tip: Do NOT register design token variables that use light-dark() as <color> via @property — they would resolve too early and stop reacting to a local color-scheme.',
    text: {
      'Nutzt': 'Uses',
      'Identisches CSS — nur': 'Identical CSS — only',
      '/* Layer 1: Primitives (Rohwerte für Hell & Dunkel) */': '/* Layer 1: primitives (raw values for light & dark) */',
      '/* Layer 2: Semantic Tokens (adaptieren automatisch) */': '/* Layer 2: semantic tokens (adapt automatically) */'
    }
  },
  'light-dark-images': {
    title: 'light-dark() for Images & Gradients',
    summary: 'light-dark() extends beyond plain colors to images (url()) and CSS gradients: the first value applies in light mode and the second in dark mode, driven automatically by color-scheme. Backgrounds, artwork, and gradients switch themes without duplicate media queries.',
    tip: 'Tip: Toggle Light and Dark above — both the cover artwork (Ember ↔ Aurora) and the badge gradient swap automatically! Browsers that only support light-dark() for colors fall back cleanly via @supports.',
    text: {
      '/* Native light-dark() Syntax für Bilder und Verläufe */': '/* Native light-dark() syntax for images and gradients */',
      '/* Fallback für Browser, die light-dark() noch auf <color> beschränken */': '/* Fallback for browsers where light-dark() is still color-only */',
      'Theme für Bild und Verlauf wählen': 'Choose theme for image and gradient',
      'color-scheme gesteuert': 'color-scheme driven',
      'Ember (Tag) ↔ Aurora (Nacht)': 'Ember (Day) ↔ Aurora (Night)'
    }
  },
  'css-alpha-function': {
    title: 'alpha() — Transparency From Any Color',
    summary: 'alpha(from <color> / <percentage>) derives translucent shades straight from any base color variable — hex, OKLCH, or named — without unpacking RGB/HSL channels. A single brand token can drive text, borders, subtle surfaces, and hover fills.',
    tip: 'Tip: Pick any color swatch above — all four alpha steps compute live from one --brand custom property! Until alpha() ships everywhere, color-mix(..., transparent) directly above acts as a seamless fallback.',
    text: {
      '/* Fallback per color-mix + modernes alpha(from var(--brand) / %) */': '/* Fallback via color-mix + modern alpha(from var(--brand) / %) */'
    }
  },
  'text-ellipsis-cookbook': {
    summary: 'From krocon/css-cookbook (recipe 01): truncates one-line titles with “…” and multi-line text with -webkit-line-clamp — including the famous min-width: 0 pitfall!',
    tip: 'Tip: In flexbox, children need min-width: 0; in CSS grid use minmax(0, 1fr) instead of 1fr — otherwise long text blows up the layout!',
    text: {
      'Hausgemachte Tagliatelle mit gerösteten Tomaten, frischem Basilikum &amp; Parmesan': 'Homemade tagliatelle with roasted tomatoes, fresh basil &amp; parmesan',
      'Mehrzeiliger Beschreibungstext, der nach exakt zwei Zeilen sauber abgeschnitten wird, egal wie breit der Container gerade gezogen wird.': 'A multi-line description that is cut off cleanly after exactly two lines, however wide the container is dragged.',
      '/* ← Der entscheidende Fix! */': '/* ← The crucial fix! */'
    }
  },
  'fluid-typography': {
    title: 'Fluid Typography with clamp()',
    summary: 'Headings grow smoothly with the screen width and, thanks to + 0.5rem, stay accessible for browser zoom (WCAG).',
    tip: 'Tip: Always mix rem + vw in the middle (e.g. 4vw + 0.5rem), never pure vw — otherwise zooming does not work properly!',
    text: {
      'Skaliert stufenlos mit der Breite': 'Scales smoothly with the width',
      'Ziehe das Vorschaufenster schmaler oder breiter — ganz ohne @media Breakpoints!': 'Drag the preview narrower or wider — no @media breakpoints at all!'
    }
  },
  'text-wrap-balance': {
    summary: 'Prevents ugly orphans (single words on the last line) in headings and body text.',
    tip: 'Tip: Use balance for short headings (up to ~6 lines) and pretty for paragraphs.',
    text: { 'Warum modernes CSS heute so viel weniger Code braucht': 'Why modern CSS needs so much less code today' }
  },
  'margin-trim': {
    title: 'margin-trim — No Excess Margins',
    summary: 'From the CSS2 video: removes surplus outer margins on the first and last child automatically — without :first-child/:last-child overrides.',
    tip: 'Tip: In modern layouts gap is often the alternative; for classic block flow with paragraphs margin-trim: block is brilliant.',
    text: {
      'Ohne Trim — Item 1': 'Without trim — item 1',
      'Ohne Trim — Item 2': 'Without trim — item 2',
      'Ohne Trim — Item 3': 'Without trim — item 3'
    }
  },
  'symbols-list-markers': {
    summary: 'From the CSS2 video: replaces standard bullets with rotating typographic characters or custom markers, right from a CSS function.',
    tip: 'Tip: Supports cyclic, fixed, symbolic, alphabetic and numeric! With ::marker you can style color & size as well.',
    text: {
      'Kein extra HTML-Span für Icons nötig': 'No extra HTML span needed for icons',
      'Zyklische Wiederholung automatisch': 'Cyclic repetition built in',
      'Auch als fixed, numeric oder alphabetic': 'Also as fixed, numeric or alphabetic',
      'Sauberes semantisches &lt;ul&gt; Markup': 'Clean semantic &lt;ul&gt; markup'
    }
  },
  'text-decoration-inset': {
    title: 'Animated Underline (text-decoration)',
    summary: 'From the CSS2 video: stylish, offset underlines with text-underline-offset, text-decoration-thickness and the new text-decoration-inset.',
    tip: 'Tip: Hover the links on the left! text-underline-offset + text-decoration-color work in every browser.',
    text: {
      'Startseite': 'Home',
      'Kontakt': 'Contact'
    }
  },
  'text-overflow-custom-string': {
    title: 'text-overflow: Custom String & 2-Value Scroll',
    summary: 'Beyond standard ellipsis, text-overflow accepts custom truncation strings like " →" or " [more]". With two values (text-overflow: "← " " →") on a horizontally scrollable box, the browser shows independent overflow indicators at the start and end edges as you scroll.',
    tip: 'Tip: Drag the width slider or scroll horizontally in the bottom row! Two-value indicators are currently fullest in Firefox while other browsers degrade cleanly to ellipsis.',
    text: {
      '/* Eigener String statt "…" (Fallback: ellipsis) */': '/* Custom string instead of "…" (fallback: ellipsis) */',
      '/* 2-Wert-Syntax: getrennte Zeichen links & rechts beim Scrollen */': '/* 2-value syntax: independent start & end indicators while scrolling */',
      'Container-Breite': 'Container width',
      'Moderne CSS-Typografie ohne JavaScript-Truncate-Helfer': 'Modern CSS typography without JavaScript truncation helpers',
      'overflow-x: auto; text-overflow: "← " " →" (horizontal scrollen)': 'overflow-x: auto; text-overflow: "← " " →" (scroll horizontally)',
      'Anfang der Zeile · Mitte beim Scrollen sichtbar · Ende der langen CSS-Zeile': 'Start of line · middle visible while scrolling · end of the long CSS line'
    }
  },
  'vertical-writing-mode': {
    title: 'writing-mode: vertical-rl — Vertical Typography',
    summary: 'writing-mode: vertical-rl rotates both text flow and layout box vertically without pulling elements out of flow like transform: rotate(). Paired with text-orientation: upright, you can even stack upright editorial type rails cleanly with zero manual width hacks.',
    tip: 'Tip: Switch between vertical-rl, vertical-lr, and upright above! Unlike transform: rotate(-90deg), the browser automatically sizes the box to fit vertical text flow.',
    text: {
      '/* Der 1-Zeilen-Trick: dreht Textfluss UND Layout-Box sauber vertikal */': '/* The 1-line trick: rotates text flow AND layout box cleanly */',
      'Schreibrichtung wählen': 'Choose writing mode',
      'Editorial-Layout ohne transform: rotate()': 'Editorial layout without transform: rotate()',
      'Die Rand-Beschriftung bleibt ein echtes Flow-Element — der Browser berechnet ihre exakte Breite und Höhe automatisch.': 'The side rail remains a real in-flow element — the browser computes its exact width and height automatically.'
    }
  },
  'gradient-text-clip': {
    title: 'Gradient Text (background-clip: text)',
    summary: 'Because CSS color cannot take a gradient directly, you apply the gradient to background, clip it to the letterforms with background-clip: text, and reveal it via color: transparent — creating bold Apple-style gradient headlines in three lines of CSS.',
    tip: 'Tip: Key gotcha: always declare background-clip: text AFTER the background shorthand — otherwise background silently resets the clip back to border-box!',
    text: {
      '/* Reihenfolge beachten: erst background, DANN background-clip: text */': '/* Order matters: declare background first, THEN background-clip: text */',
      'Farbverlauf wählen': 'Choose gradient'
    }
  },
  'text-fit-grow': {
    title: 'text-fit: grow — Full-Width Poster Headlines',
    summary: 'Scales every line of a heading during layout to span its container width — with zero JavaScript, no media queries, and no manual clamp() guesswork. With per-line-all, even forced line blocks grow independently edge-to-edge.',
    tip: 'Tip: Drag the width slider above! For multi-line poster lockups, always use per-line-all with a percentage cap guardrail plus text-box: trim-both cap alphabetic for even gaps.',
    text: {
      '/* Feste Container-Breite nötig — text-fit ändert nie intrinsic sizes */': '/* Definite container width required — text-fit never changes intrinsic sizes */',
      '/* Jede Zeile wächst nativ exakt auf volle Container-Breite (max. 700% Guardrail) */': '/* Each line grows natively to fill the container width (max 700% guardrail) */',
      '/* Feature-Detect-Fallback für Browser ohne text-fit (Firefox / Safari) */': '/* Feature-detected fallback for browsers without text-fit (Firefox / Safari) */',
      'Container-Breite': 'Container width',
      'Nativ aktiv: text-fit: grow': 'Native active: text-fit: grow',
      'Fallback aktiv (ResizeObserver für Browser ohne text-fit)': 'Fallback active (ResizeObserver for browsers without text-fit)'
    }
  },
  'exclusive-accordion': {
    title: 'Exclusive Accordion — 0 Lines of JS!',
    summary: 'Several <details> elements with the same name attribute close each other automatically — like radio buttons, fully native in the browser.',
    tip: 'Tip: Fully keyboard accessible and styled in no time with ::marker or a rotated arrow.',
    text: {
      'Brauche ich JavaScript für ein Akkordeon?': 'Do I need JavaScript for an accordion?',
      'Nein! Das': 'No! The',
      '-Attribut gruppiert mehrere &lt;details&gt; exklusiv.': ' attribute groups several &lt;details&gt; exclusively.',
      'Ist das barrierefrei?': 'Is it accessible?',
      'Ja — Fokus, Enter/Space und Screenreader-Status kommen nativ vom Browser.': 'Yes — focus, Enter/Space and screen reader state come natively from the browser.',
      'Kann ich das animieren?': 'Can I animate it?',
      'Ja, in Kombination mit': 'Yes, in combination with'
    }
  },
  'popover-api': {
    title: 'Native Popover & Top Layer (no z-index)',
    summary: 'Opens menus, toasts or info boxes natively in the top layer above everything — including click-outside to close (light dismiss) and the Esc key, 0 JS.',
    tip: 'Tip: With ::backdrop you can even blur the background behind the popover!',
    text: {
      'Popover öffnen (0 JS)': 'Open popover (0 JS)',
      'Klicke irgendwo außerhalb oder drücke': 'Click anywhere outside or press',
      'zum Schließen. Kein z-index-Kampf mehr!': 'to close. No more z-index battles!'
    }
  },
  'native-dialog-modal': {
    title: 'Native <dialog> Modal with ::backdrop',
    summary: 'Real modal dialogs with automatic focus trap, Esc to close, top layer and a stylable backdrop.',
    tip: 'Tip: Use <form method="dialog"> inside the modal — every submit button closes the dialog without JS!',
    text: {
      'Modal öffnen': 'Open modal',
      'Natives &lt;dialog&gt;': 'Native &lt;dialog&gt;',
      'Automatischer Focus-Trap, Esc-Taste &amp; Blur-Backdrop direkt aus dem Browser.': 'Automatic focus trap, Esc key &amp; blurred backdrop straight from the browser.',
      'Verstanden': 'Got it'
    }
  },
  'field-sizing-content': {
    summary: 'Textareas and inputs grow and shrink with their content as you type — 1 line of CSS replaces 50 lines of JS resize code!',
    tip: 'Tip: Limit the growth with min-block-size and max-block-size so the form stays under control.',
    text: {
      'Tippe mehrere Zeilen — die Box wächst automatisch:': 'Type several lines — the box grows automatically:',
      'Zeile 1\nZeile 2': 'Line 1\nLine 2',
      'Drücke Enter und schau zu…': 'Press Enter and watch…'
    }
  },
  'user-invalid-validation': {
    title: ':user-invalid — Friendly Form Validation',
    summary: 'Unlike :invalid, :user-invalid only turns red AFTER the user has interacted with the field — never on first page load!',
    tip: 'Tip: Combine it with :user-valid for green feedback as soon as the input is correct.',
    text: {
      'E-Mail-Adresse': 'Email address',
      '(tippe Quatsch &amp; klick raus)': '(type nonsense &amp; click outside)',
      'Rot erst nach Interaktion — kein Schreien beim Laden!': 'Red only after interaction — no shouting on load!',
      'name@beispiel.de': 'name@example.com'
    }
  },
  'accent-color-forms': {
    title: 'accent-color — Branded Forms in 1 Line',
    summary: 'Colors native checkboxes, radio buttons, range sliders and progress bars in your brand color — including an automatic contrasting check mark.',
    tip: 'Tip: Saves you error-prone custom checkbox rebuilds and keeps 100% native accessibility.',
    text: { 'Newsletter aktivieren': 'Enable newsletter' }
  },
  'anchor-positioning-popover': {
    title: 'Anchor Positioning + Popover (position-area & flip-block)',
    summary: 'CSS Anchor Positioning tethers a native popover directly to its trigger button via position-area (using the implicit popovertarget anchor) and matches its width with anchor-size(width). With position-try-fallbacks: flip-block, the panel flips automatically at viewport edges — no Popper.js or Floating UI.',
    tip: 'Tip: Open “Open actions ▾” and scroll up and down inside the box — the popover flips cleanly above/below the button and hides via anchors-visible when the trigger leaves view!',
    text: {
      '/* Nur aktivieren, wenn Anchor Positioning unterstützt wird (sonst bleibt Popover zentriert) */': '/* Only enable when Anchor Positioning is supported (otherwise popover stays centered) */',
      '↑ Nach oben scrollen, um flip-block zu testen': '↑ Scroll up to test flip-block',
      'Aktionen öffnen ▾': 'Open actions ▾',
      'Duplizieren': 'Duplicate',
      'Link kopieren': 'Copy link',
      'Archivieren': 'Archive',
      '↓ Nach unten scrollen (auto-flip &amp; anchors-visible)': '↓ Scroll down (auto-flip &amp; anchors-visible)'
    }
  },
  'css-resize-handle': {
    title: 'resize: both — Make Any Element Resizable',
    summary: 'Not only <textarea> can have a resize drag handle: pairing resize: both (or horizontal / vertical) with overflow: auto makes any <div> or panel user-resizable right in the browser — 0 lines of drag JavaScript.',
    tip: 'Tip: Grab and drag the bottom-right corner of the box! Without overflow set to something other than visible (like auto or hidden), the browser ignores resize.',
    text: {
      '/* resize wirkt erst zusammen mit overflow != visible */': '/* resize only activates when overflow is not visible */',
      'Resize-Achse wählen': 'Choose resize axis',
      'Ziehbare CSS-Box': 'Resizable CSS box',
      'Unten rechts anfassen &amp; ziehen — komplett nativ mit': 'Drag the bottom-right corner — 100% native with',
      'Ziehen ↘': 'Drag ↘'
    }
  },
  'html-focusgroup-toolbar': {
    title: 'focusgroup — Arrow-Key Navigation with 1 HTML Attribute',
    summary: 'Replaces hand-rolled roving-tabindex scripts for toolbars, tabs, and menus with a single HTML attribute: Tab enters the toolbar once, ←/→, Home, and End move across all buttons, and the next Tab moves cleanly out.',
    tip: 'Tip: Click a button (or Tab into the toolbar) and test ← / →, Home, End, and Tab! The browser manages the single roving tab stop and remembers the last focused control automatically.',
    text: {
      '/* Ein einziger Tab-Stopp dank focusgroup="toolbar wrap" im HTML */': '/* Single tab stop via focusgroup="toolbar wrap" in HTML */',
      '/* Zustand direkt über aria-pressed stylen — keine zweite Status-Klasse */': '/* Style toggle state directly from aria-pressed — no duplicate state class */',
      '/* Live-Vorschau reagiert rein per :has() auf aria-pressed */': '/* Live preview reacts purely via :has() on aria-pressed */',
      'Textformatierung': 'Text formatting',
      'Schriftstil': 'Text style',
      'Fett': 'Bold',
      'Kursiv': 'Italic',
      'Zitat': 'Quote',
      'Per Tab in die Toolbar, mit ← / → wechseln, per Enter umschalten und mit Tab direkt weiter.': 'Tab into the toolbar once, move with ← / →, toggle with Enter, and Tab right out.',
      'Nächster Tab-Stopp': 'Next tab stop',
      'Nativ aktiv: focusgroup': 'Native active: focusgroup',
      'Fallback aktiv (Roving Tabindex)': 'Fallback active (roving tabindex)',
      'Formatierung zurückgesetzt': 'Formatting cleared'
    }
  },
  'customizable-select': {
    title: 'Customizable <select> (appearance: base-select)',
    supportLabel: 'Chrome / Edge 135+ · Safari 27+',
    warning: {
      title: 'Notice — Not Yet in All Browsers',
      text: 'Customizable <select> (appearance: base-select, ::picker(select) & <selectedcontent>) works natively in Chrome 135+, Edge 135+, and Safari 27+ — not yet in Firefox. Unsupported browsers degrade cleanly and automatically to the native OS dropdown.',
      linkLabel: 'Check browser support on Can I use (base-select)',
      url: 'https://caniuse.com/mdn-css_properties_appearance_base-select'
    },
    summary: 'Setting appearance: base-select on both <select> and ::picker(select) unlocks full CSS styling of a native dropdown — complete with SVG icons, descriptions, custom ::picker-icon arrow, and an animated top-layer menu — while keeping full keyboard navigation, form submission, and accessibility. <selectedcontent> automatically mirrors the active option into the button.',
    tip: 'Tip: Always apply appearance: base-select to BOTH select and select::picker(select)! Use selectedcontent .opt-desc { display: none; } to keep the closed button compact while showing full descriptions inside the dropdown.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Opt-in auf BOTH: <select> UND ::picker(select) */': '/* 1. Opt in on BOTH <select> AND ::picker(select) */',
      '/* Eigenen Dropdown-Pfeil drehen, wenn offen */': '/* Rotate custom dropdown arrow while open */',
      '/* Im geschlossenen Button nur Icon + Titel zeigen */': '/* Show only icon + title inside the closed button */',
      '/* 2. Top-Layer-Menü mit Anchor Sizing & @starting-style */': '/* 2. Top-layer picker with anchor sizing & @starting-style */',
      '/* 3. Reiche HTML-Optionen inkl. eigenem Checkmark */': '/* 3. Rich HTML options including a custom checkmark */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'laufen ohne JS.': 'run with zero JS.',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — aktiv ist der barrierefreie System-': 'in this browser — falling back to the accessible native OS',
      '-Fallback.': ' control.',
      'Workspace-Tarif wählen': 'Choose workspace plan',
      'Kostenlos · Bis 3 Projekte': 'Free · Up to 3 projects',
      'Unbegrenzte Demos &amp; Live-Sync': 'Unlimited demos &amp; live sync',
      'Design-System-Tokens &amp; Rollen': 'Design system tokens &amp; roles',
      'SSO, Audit-Logs &amp; SLA': 'SSO, audit logs &amp; SLA'
    }
  },
  'css-carousel-markers': {
    title: 'CSS Carousel (::scroll-button() & ::scroll-marker)',
    supportLabel: 'Chrome / Edge 135+ · Experimental',
    warning: {
      title: 'Notice — Experimental & Chromium-Only',
      text: 'The CSS carousel pseudo-elements ::scroll-button(), ::scroll-marker, ::scroll-marker-group, and :target-current currently work only in Chrome 135+ and Edge 135+ (not yet Firefox or Safari). The scroll-snap track stays natively scrollable everywhere; for cross-browser production, standard HTML <button> controls remain recommended for now.',
      linkLabel: 'Check browser support on Can I use (::scroll-marker)',
      url: 'https://caniuse.com/mdn-css_selectors_scroll-marker'
    },
    summary: 'From a plain <ul> list, the browser builds a complete carousel using ::scroll-button(), ::scroll-marker, and ::scroll-marker-group — including automatic :disabled button states at the edges, clickable pagination markers, and :target-current highlighting with zero JavaScript.',
    tip: 'Tip: Always supply accessible alt text on ::scroll-button() via content: "›" / "Next slide"! And style :target-current using both shape/width (pill expansion) and color so the active marker never relies on color alone.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Scroll-Snap-Track + Anker + Marker-Gruppe darunter */': '/* 1. Scroll-snap track + anchor + marker group below */',
      '/* 2. Native Vor/Zurück-Buttons via ::scroll-button() + Anchor Positioning */': '/* 2. Native prev/next buttons via ::scroll-button() + Anchor Positioning */',
      '/* Am Anfang/Ende deaktiviert der Browser den Button automatisch */': '/* Browser automatically disables buttons at either end */',
      '/* 3. Marker-Leiste via ::scroll-marker-group */': '/* 3. Marker bar via ::scroll-marker-group */',
      '/* 4. Einzelne Navigationspunkte inkl. ≥24px Zielgröße */': '/* 4. Individual dot markers with ≥24px touch target */',
      '/* Aktiver Punkt: Farbe UND verbreiterte Pill-Form (WCAG 1.4.1) */': '/* Active marker: color AND expanded pill width (WCAG 1.4.1) */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'steuern das Karussell ohne JS.': 'drive the carousel with zero JS.',
      '⚠ Keine CSS-Karussell-Pseudoelemente in diesem Browser — horizontal wischen oder scrollen funktioniert weiterhin nativ.': '⚠ No CSS carousel pseudo-elements in this browser — horizontal swiping and scrolling still work natively.',
      'CSS-Karussell Showcase': 'CSS carousel showcase',
      '1 von 4': '1 of 4',
      '2 von 4': '2 of 4',
      '3 von 4': '3 of 4',
      '4 von 4': '4 of 4',
      'Pfeil-Buttons entstehen direkt aus': 'Arrow buttons are generated directly from',
      'und sperren sich am Rand selbst.': 'and disable themselves at either end.',
      'Automatische Marker': 'Automatic markers',
      'Jedes': 'Each',
      'erzeugt seinen eigenen': 'generates its own',
      'in der': 'inside',
      'Live-Status via :target-current': 'Live state via :target-current',
      'Der aktive Marker wächst automatisch zur Akzent-Pill — synchron zu Klicks, Swipe &amp; Pfeiltasten.': 'The active marker automatically expands into an accent pill — synced to clicks, swipes &amp; arrow keys.',
      'Sauberes Anchor Positioning': 'Clean Anchor Positioning',
      'Die Scroll-Buttons heften sich per': 'Scroll buttons anchor themselves via',
      'exakt an den Rand der Spur.': 'neatly to the edges of the track.'
    }
  },
  'has-parent-selector': {
    title: ':has() — The Parent Selector',
    summary: 'The biggest CSS game changer in years: style a parent based on the state or content of its children — without JS classes.',
    tip: 'Tip: Click the cards on the left! Even sibling states or “card with image vs. without image” can be solved with :has().',
    text: {
      'Kostenlos': 'Free',
      '19 € / Monat': '€19 / month'
    }
  },
  'is-and-where': {
    title: ':is() & :where() — Zero Specificity',
    summary: 'Bundles long selector lists readably. The trick: :where() ALWAYS has specificity (0,0,0) — any simple class overrides it with ease.',
    tip: 'Tip: Perfect for reusable defaults & base styles without !important wars.',
    text: {
      'Normaler Titel (:where)': 'Normal title (:where)',
      'Überschriebener Untertitel (.highlight)': 'Overridden subtitle (.highlight)',
      'Kein !important, keine verschachtelten Ketten nötig.': 'No !important, no nested chains needed.',
      '/* Spezifität: (0,0,0) — super leicht überschreibbar! */': '/* Specificity: (0,0,0) — super easy to override! */',
      '/* Einfacher Klassen-Selektor gewinnt sofort */': '/* A simple class selector wins right away */'
    }
  },
  'native-css-nesting': {
    title: 'Native CSS Nesting (without Sass!)',
    summary: 'Nest children, pseudo-classes and even @media queries right inside the component block — fully native, no build step.',
    tip: 'Tip: Keep nesting at most 2–3 levels deep so specificity stays clean and the code stays readable.',
    text: {
      'Natives CSS Nesting': 'Native CSS nesting',
      'Kein Sass, kein PostCSS, läuft direkt im Browser.': 'No Sass, no PostCSS, runs right in the browser.',
      'Hover mich': 'Hover me'
    }
  },
  'cascade-layers': {
    title: '@layer — A Controlled Cascade',
    summary: 'Sets the priority order once at the top of the file. Later layers ALWAYS win — even against highly specific selectors in earlier layers!',
    tip: 'Tip: Swap "components, utilities" for "utilities, components" at the top of the CSS and see the effect right away!',
    text: {
      '@layer utilities gewinnt gegen #hero-btn.btn!': '@layer utilities wins against #hero-btn.btn!',
      '/* Trotz #id-Spezifität verliert dieser frühere Layer gegen utilities! */': '/* Despite #id specificity this earlier layer loses to utilities! */'
    }
  },
  'at-scope-donut': {
    title: '@scope — Donut Scoping for Components',
    summary: 'Limits styles to exactly one component and stops automatically at a lower boundary (“donut scope”) without overriding nested foreign content.',
    tip: 'Tip: @scope also takes tree proximity into account — ideal for nested light/dark islands.',
    text: {
      'Ich bin im @scope (.card) → gefärbt!': 'I am inside @scope (.card) → colored!',
      'Ich bin im .nested-slot → @scope stoppt genau hier!': 'I am in .nested-slot → @scope stops right here!'
    }
  },
  'content-visibility-auto': {
    title: 'content-visibility: auto — Speed Boost',
    summary: 'Skips layout & rendering for every section outside the viewport — dramatically faster initial rendering on long pages.',
    tip: 'Tip: Always use it together with contain-intrinsic-size so the scrollbar does not jump while scrolling!',
    text: {
      '— Sofort sichtbar gerendert': '— Rendered visibly right away',
      '— Wird erst beim Scrollen gelayoutet': '— Laid out only when scrolled to',
      '— Spart CPU &amp; Render-Zeit': '— Saves CPU &amp; render time'
    }
  },
  'media-playback-pseudo-classes': {
    title: 'Media Pseudo-Classes (:playing, :paused, :seeking, :muted)',
    summary: 'The media pseudo-classes :playing, :paused, :seeking, :buffering, and :muted expose live <video> and <audio> playback state directly to CSS selectors. Combined with :has(), your entire player chrome reacts automatically — with zero JavaScript event listeners.',
    tip: 'Tip: Play, pause, scrub, or mute the video! In Safari and Firefox :playing/:paused/:muted work natively in pure CSS; a small feature-detected fallback keeps the live demo responsive in Chromium builds without the flag.',
    text: {
      '/* Reagiert direkt auf den Live-Wiedergabestatus (:is() bleibt fehlertolerant) */': '/* Reacts directly to live playback state (:is() stays forgiving) */',
      '/* Eltern-Styling via :has() + Media-Pseudo-Klassen */': '/* Parent styling via :has() + media pseudo-classes */',
      'Live-CSS-Status': 'Live CSS status'
    }
  },
  'corner-shape-scoop': {
    summary: 'From the CSS2 video: turns border-radius into Apple-style squircles, ticket cut-outs (scoop), beveled corners (bevel) or animates them on hover!',
    tip: 'Tip: Works as progressive enhancement — older browsers simply show the normal border-radius.'
  },
  'css-shape-function': {
    title: 'clip-path: shape() — Responsive CSS Paths',
    summary: 'From the CSS2 video: replaces rigid SVG pixel paths with responsive CSS syntax using %, px, calc() and CSS variables — ideal for arrows, waves & speech bubbles!',
    tip: 'Tip: Unlike path(), shape() understands real CSS units such as calc(100% - 24px).',
    text: {
      'Weiter mit CSS shape()': 'Continue with CSS shape()',
      '/* Fallback polygon + modernes shape() */': '/* Fallback polygon + modern shape() */'
    }
  },
  'gap-decorations': {
    title: 'Gap Decorations — Dividers in the Grid',
    summary: 'From the CSS2 video: draws clean dividers right into the gaps of grid and flex containers — without double-border hacks!',
    tip: 'Tip: Until row-rule lands everywhere, the classic 1px grid-gap trick (background as border color) works as a universal fallback.',
    text: { '/* Universeller 1px-Gap-Fallback + modernes row-rule/column-rule */': '/* Universal 1px gap fallback + modern row-rule/column-rule */' }
  },
  'scroll-snap-cards': {
    title: 'Scroll-Snap Carousel (x mandatory / pair)',
    summary: 'From the CSS2 video: a snapping touch & mouse carousel in 2 lines of CSS — and with the new scroll-snap-type: pair, 2D cards snap exactly to waypoints.',
    tip: 'Tip: Scroll horizontally in the box on the left — every card snaps neatly to the center!',
    text: {
      'Slide 1 — Wisch / Scroll →': 'Slide 1 — swipe / scroll →',
      'Slide 2 — Rastet exakt ein!': 'Slide 2 — snaps exactly!',
      'Slide 3 — 0 Zeilen JS': 'Slide 3 — 0 lines of JS'
    }
  },
  'css-progress-random': {
    title: 'progress() & random() — Math in CSS',
    summary: 'From the CSS2 video: progress() turns container widths into a 0–1 factor; random() creates real random values (color, rotation, size) right in CSS!',
    tip: 'Tip: Perfect for sticky-note boards, confetti or organic UI details — no Math.random() in JavaScript.',
    text: {
      'Notiz A': 'Note A',
      'Notiz B': 'Note B',
      'Notiz C': 'Note C',
      '/* Fallback + natives CSS random() für organische Drehung */': '/* Fallback + native CSS random() for organic rotation */'
    }
  },
  'css-progress-function': {
    title: 'progress() — Normalize Values & Thresholds to 0–1',
    summary: 'progress(value, min, max) maps any number or length automatically into a clamped 0-to-1 factor. Paired with round(down, var(--p)), it even acts as a pure-CSS “if” statement (0 below the target, 1 at or above) — e.g. unlocking a free-shipping badge with zero JS state logic.',
    tip: 'Tip: Drag the cart slider to €75 or higher — bar width, OKLCH hue (indigo → green), and the unlocked free-shipping badge all react through pure CSS math!',
    text: {
      '/* Fallback per clamp() + natives CSS progress(wert, min, max) */': '/* Fallback via clamp() + native CSS progress(value, min, max) */',
      '/* Farbe wandert synchron zu --p von Violett nach Smaragdgrün */': '/* Hue shifts in sync with --p from violet to emerald */',
      '/* round(down, --p) ergibt 0 unter 75 € und exakt 1 ab 75 € = CSS "if" */': '/* round(down, --p) yields 0 below €75 and 1 at €75+ = pure CSS "if" */',
      'Warenkorb (Gratis-Versand ab 75 €)': 'Cart total (free shipping at €75)',
      '✓ Gratis-Versand freigeschaltet!': '✓ Free shipping unlocked!'
    }
  },
  'border-shape-two-shapes': {
    title: 'border-shape — Two Shapes & Cutouts',
    supportLabel: 'Chrome / Edge 147+ · Experimental',
    warning: {
      title: 'Warning — Experimental & Limited Browser Support!',
      text: 'border-shape is not Baseline yet: currently only Chrome 147+ and Edge 147+ ship native support — Firefox and Safari do not support it yet. Guard production usage with @supports (e.g. a clip-path fallback)!',
      linkLabel: 'Check browser support on Can I use (border-shape)',
      url: 'https://caniuse.com/border-shape'
    },
    summary: 'Pass two shapes to border-shape and the border fills the entire region between the outer boundary (border-box) and the inner cutout (padding-box) — leaving the center genuinely transparent. With a single shape (such as the X polygon), the border strokes cleanly along the path without clip-path cutting off borders or shadows.',
    tip: 'Tip: Switch the outer shape (circle(), inset(), polygon(), or 1 Shape X) and drag the border-width slider — because the second shape resolves against the padding-box, the inner cutout automatically scales with the border width!',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Zwei Formen: Außenform (border-box) + Innen-Cutout (padding-box) */': '/* 1. Two shapes: outer boundary (border-box) + inner cutout (padding-box) */',
      '/* Einzelform-Modus (wie im Video-Editor): Rahmen direkt entlang des X-Pfads */': '/* Single-shape mode (as in the video editor): stroke directly along the X path */',
      '/* 2. Progressives Fallback für Browser ohne border-shape via clip-path */': '/* 2. Progressive fallback for browsers without border-shape via clip-path */',
      '/* Die 4 Innenformen (shape() & polygon()) */': '/* The 4 inner shapes (shape() & polygon()) */',
      '/* Außenform rein per CSS :has() umschalten */': '/* Switch outer shape purely with CSS :has() */',
      '✓ Nativ aktiv: Dein Browser unterstützt': '✓ Native active: your browser supports',
      '— echte transparente Cutouts auf': '— true transparent cutouts on',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — aktiv ist der': 'in this browser — using the',
      '-Fallback (Cutout-Fläche deckend statt transparent).': ' fallback (cutout fill is solid instead of transparent).',
      'Außenform': 'Outer shape',
      'Außenform wählen': 'Choose outer shape'
    }
  },
  'typed-attr-function': {
    title: 'Typed attr() — HTML Attributes as CSS Types',
    supportLabel: 'Baseline Newly · 2026',
    summary: 'Historically attr() only worked as a string inside content. Upgraded typed attr() parses HTML attributes directly into real CSS data types like type(<color>), type(<percentage>), type(<length>), or type(<integer>) — on any CSS property, with zero inline styles and built-in fallback values when attributes are missing or invalid.',
    tip: 'Tip: Change color, progress, or radius below — the script only mutates HTML data-* attributes (zero inline style="…"), and card 3 demonstrates automatic type fallback when data-color="invalid"!',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* 1. Typisiertes attr(): Farbe, Radius & Prozent direkt aus data-*-Attributen */': '/* 1. Typed attr(): color, radius & percentage straight from data-* attributes */',
      '/* Klassisches String-attr() ergänzt das Prozent-Label automatisch */': '/* Classic string attr() appends the percentage readout automatically */',
      '/* Interaktive Attribute-Steuerung für Karte 1 */': '/* Interactive attribute controls for card 1 */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'liest HTML-Attribute typsicher aus.': 'parses HTML attributes with type safety.',
      '⚠ Kein typisiertes': '⚠ No typed',
      'in diesem Browser — Karten zeigen den statischen CSS-Fallback.': 'in this browser — cards display the static CSS fallback.',
      '(editierbare data-Attribute)': '(editable data attributes)',
      'Sky-Metrik': 'Sky metric',
      'Typ-Fallback': 'Type fallback',
      'data-color="ungültig" → #10b981': 'data-color="invalid" → #10b981',
      'data-color wählen': 'Choose data-color',
      'Violett #8514f5': 'Violet #8514f5'
    }
  },
  'css-if-function': {
    title: 'Conditional if() Directly Inside CSS Values',
    supportLabel: 'Chrome / Edge 137+ · Experimental',
    warning: {
      title: 'Notice — Experimental & Limited Browser Support',
      text: 'The native CSS if() function (with style(), media(), and supports()) is currently supported only in Chrome 137+ and Edge 137+ — Firefox and Safari do not support it yet. Always place a standard fallback declaration right before it or guard with @supports!',
      linkLabel: 'Check browser support on Can I use (CSS if())',
      url: 'https://caniuse.com/wf-css-if'
    },
    summary: 'if() brings inline conditional logic straight into individual CSS property values via style() (custom-property queries on the element itself), media() (inline viewport/device queries), and supports() (inline feature checks) — replacing sprawling variant class blocks and repeated media queries.',
    tip: 'Tip: Toggle status and density above — the radios only change --state and --density! Also resize the preview width (S / M / 100%) to watch the inline if(media(width > 420px): …) switch columns live.',
    text: {
      '/* Status & Dichte rein per :has() als Custom Properties setzen (0 Zeilen JS) */': '/* Set status & density purely via :has() custom properties (0 lines of JS) */',
      '/* Live-Feature-Check rein per CSS @supports */': '/* Live feature check purely via CSS @supports */',
      '/* 1. Alle Varianten inline per CSS if() — mit regulärem Fallback davor */': '/* 1. All variants inline via CSS if() — with standard fallbacks beforehand */',
      '/* 2. Inline media()-Query wechselt Spalten & Ausrichtung ab 420px */': '/* 2. Inline media() query switches columns & alignment above 420px */',
      '/* 3. Inline style()-Query steuert Dichte */': '/* 3. Inline style() query controls density */',
      '/* 4. Inline supports()-Query wählt OKLCH mit sRGB-Fallback in 1 Zeile */': '/* 4. Inline supports() query picks OKLCH with sRGB fallback in 1 line */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'berechnen alle Styles inline.': 'compute every style inline.',
      '⚠ Kein CSS': '⚠ No CSS',
      'in diesem Browser — die Karte zeigt die regulären Fallback-Deklarationen.': 'in this browser — the card renders the standard fallback declarations.',
      'Status wählen': 'Choose status',
      'Dichte wählen': 'Choose density',
      'System-Statuskarte': 'System status card',
      'Farbe, Rahmenstil, Padding &amp; Spalten-Layout werden ohne zusätzliche Klassen direkt per': 'Color, border style, padding &amp; column layout resolve without extra classes via',
      'aufgelöst.': '.'
    }
  },
  'css-custom-function': {
    title: 'Custom CSS Functions (@function)',
    supportLabel: 'Chrome / Edge 139+ · Experimental',
    warning: {
      title: 'Notice — Experimental & Limited Browser Support',
      text: 'Custom CSS functions (@function … returns … { result: …; }) are currently available natively only in Chrome 139+ and Edge 139+ — Firefox and Safari do not ship stable support yet. Always provide a standard fallback declaration right before each function call!',
      linkLabel: 'Check browser support on MDN (@function)',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@function'
    },
    summary: 'With @function you define reusable, typed helper functions right in native CSS — complete with default parameter values, result returns, and even @media rules inside the function body. Gradients, surface tints, and responsive grids stay cleanly DRY without a preprocessor.',
    tip: 'Tip: Switch the color palette above or resize the preview width (S / M / 100%): --brand-grad() computes the OKLAB gradient, --tint() produces 3 stepped surfaces from one base color, and --auto-cols(3) switches from 1 to 3 columns via @media inside @function!',
    text: {
      '/* 1. Typisierte Farb-Abstufung mit Standardwert (--p: 16%) */': '/* 1. Typed color tint with default parameter (--p: 16%) */',
      '/* 2. Wiederverwendbarer OKLAB-Verlauf mit Default-Winkel */': '/* 2. Reusable OKLAB gradient with default angle */',
      '/* 3. Responsive Grid-Vorlage: Default zuerst, @media überschreibt per Kaskade */': '/* 3. Responsive grid template: default first, @media overrides via cascade */',
      '/* Paletten rein per :has() umschalten (0 Zeilen JS) */': '/* Switch palettes purely via :has() (0 lines of JS) */',
      '/* Live-Feature-Check per Property-Value-Syntax (wie von MDN/Specs empfohlen) */': '/* Live feature check via property-value syntax (as recommended by MDN/specs) */',
      '/* Fallback vor dem @function-Aufruf */': '/* Fallback before calling @function */',
      '/* Fallback + @function mit @media-Logik */': '/* Fallback + @function with @media logic */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'laufen direkt über CSS': 'run natively via CSS',
      '⚠ Kein': '⚠ No',
      'in diesem Browser — aktiv sind die vorangestellten Fallback-Werte.': 'in this browser — using the preceding fallback values.',
      'Farbpalette wählen': 'Choose color palette',
      'OKLAB-Verlauf aus @function': 'OKLAB gradient from @function',
      'Subtil (10%)': 'Subtle (10%)',
      'Akzent (26%)': 'Accent (26%)'
    }
  },
  'css-navigation-source': {
    title: ':navigation-source — Style the Active Navigation Trigger',
    supportLabel: 'Chrome / Edge 156+ · Experimental',
    warning: {
      title: 'Notice — Experimental & Very Recent Browser Support',
      text: 'The :navigation-source pseudo-class (CSS Navigation Module) is natively supported starting in Chrome 156+ and Edge 156+ — older Chromium releases, Firefox, and Safari do not support it yet. This demo automatically falls back to [data-nav-source] so you can still try the loading state and view transition right away.',
      linkLabel: 'Open CSS Wrapped 2026: :navigation-source',
      url: 'https://chrome.dev/css-wrapped-2026/#css-navigation-source'
    },
    summary: 'While a navigation is in flight, :navigation-source matches the exact element (<a>, <button>, <form>) that initiated it — staying active for the full duration unlike :active. That enables instant loading feedback and targeted view transitions without manual click-tracking JavaScript.',
    tip: 'Tip: Click any of the three cards! During the simulated 650 ms navigation the clicked card stays marked as the navigation source (with a spinner) before its thumbnail morphs smoothly into the detail view via a View Transition.',
    text: {
      '/* Live-Feature-Check rein per CSS @supports (0 Zeilen JS) */': '/* Live feature check purely via CSS @supports (0 lines of JS) */',
      '/* Lade-Badge auf der Karte (standardmäßig versteckt) */': '/* Loading badge on the card (hidden by default) */',
      '/* 1. NATIV (Chrome / Edge 156+): stylt aktiven Link & verknüpft View Transition */': '/* 1. NATIVE (Chrome / Edge 156+): styles active link & links View Transition */',
      '/* 2. Progressiver Fallback für Browser < Chrome 156 (und Sandbox-Iframes) */': '/* 2. Progressive fallback for browsers < Chrome 156 (and sandboxed iframes) */',
      '/* Detailansicht als Ziel der View Transition */': '/* Detail view as the View Transition target */',
      '/* Echte Navigation API nutzen, sobald intercept verfügbar ist (aktiviert natives :navigation-source!) */': '/* Use the real Navigation API when intercept is available (activates native :navigation-source!) */',
      '/* Fallback für Umgebungen ohne Navigation-API-Intercept (z. B. Sandbox-Iframe) */': '/* Fallback for environments without Navigation API intercept (e.g. sandboxed iframe) */',
      '✓ Nativ aktiv:': '✓ Native active:',
      'markiert den geklickten Link während der Navigation ohne Status-Klassen.': 'marks the clicked link throughout navigation without state classes.',
      '⚠ Kein': '⚠ No',
      'in diesem Browser (ab Chrome/Edge 156+) — aktiv ist der': 'in this browser (Chrome/Edge 156+) — running the',
      '-Fallback.': ' fallback.',
      'Galerie — Karte anklicken': 'Gallery — click a card',
      '650 ms Navigation': '650 ms navigation',
      'Klick-Quelle → View Transition ohne Tracking-Code': 'Click source → View Transition with zero tracking code',
      'Bleibt während der gesamten Navigation gematcht': 'Stays matched for the entire navigation lifecycle',
      'Funktioniert für <a>, <button> &amp; <form>': 'Works on <a>, <button> &amp; <form>',
      'Lädt…': 'Loading…',
      '← Zurück zur Übersicht': '← Back to overview',
      'Bereit — klicke eine Karte für Ladezustand + View Transition.': 'Ready — click a card for loading state + View Transition.',
      'Navigation läuft: {t} matcht :navigation-source …': 'Navigating: {t} matches :navigation-source …',
      'Angekommen: {t} (Detailansicht aktiv).': 'Arrived: {t} (detail view active).'
    }
  },
  'holographic-effect': {
    title: 'Holographic Effect',
    summary: 'Creates a shimmering holographic ticket in pure CSS: a 3D tilt, a diagonal rainbow gradient and mix-blend-mode: color-dodge move in sync — 0 lines of JavaScript.',
    tip: 'Tip: isolation: isolate keeps color-dodge cleanly contained inside the ticket. Try other angles (e.g. 135deg) or blend modes like overlay & plus-lighter!',
    text: {
      '/* Lichtreflex beim Kippen */': '/* Specular glare while tilting */',
      '/* Holografische Regenbogen-Folie */': '/* Holographic rainbow foil */',
      'Reines CSS-Foil · 0% JavaScript': 'Pure CSS foil · 0% JavaScript',
      'REIHE A · PLATZ 07': 'ROW A · SEAT 07',
      'Animation pausieren': 'Pause animation'
    }
  },
  'scroll-text-zoom-mask': {
    title: 'Scroll Zoom Through Text',
    summary: 'Fly right through the letter “I” into the scene behind as you scroll: white text on a black wall turns into a cutout via mix-blend-mode: multiply and scales up seamlessly with animation-timeline: scroll().',
    tip: 'Tip: Scroll down inside the preview on the left! Works 1:1 with a <video src="film.mp4" autoplay muted loop playsinline> instead of .scene — the key is having a letter (like the “I” in AIR) right at the center.',
    text: {
      '/* Schwarze Wand, weißes Wort — multiply macht Weiß zu Löchern */': '/* Black wall, white word — multiply turns white into holes */',
      '/* Scroll-Strecke */': '/* Scroll distance */',
      '/* Wächst aus der Mitte — genau durch das I */': '/* Grows from the center — right through the I */',
      '/* Atmosphärische Wolken-Szene (ersetzbar durch <video>) */': '/* Atmospheric sky scene (swap with <video>) */',
      '<!-- Funktioniert 1:1 auch mit <video src="film.mp4" autoplay muted loop playsinline> -->': '<!-- Works 1:1 with <video src="film.mp4" autoplay muted loop playsinline> too -->',
      '↓ Scrollen': '↓ Scroll'
    }
  },
  'confetti-like-random': {
    title: 'Confetti Like Button (CSS random())',
    summary: 'The trick combines three pure-CSS building blocks: :has(:checked) fires the burst on click with zero JavaScript, and random() gives every <i> particle its own random destination and spin. Because @keyframes pop only declares from, the browser automatically animates each particle from the center toward its own target values while fading to opacity: 0.',
    tip: 'Tip: Click “Like” repeatedly (check/uncheck) to replay the burst! The :nth-of-type() coordinates at the bottom only act as a fallback — in browsers supporting CSS random(), the random() declarations override them automatically.',
    text: {
      '/* 12 Konfetti-Partikel starten unsichtbar im Zentrum */': '/* 12 confetti particles start hidden at the center */',
      '/* Fallback für Browser ohne CSS random() */': '/* Fallback for browsers without CSS random() */',
      '/* Natives CSS random(): individuelle Werte pro <i> */': '/* Native CSS random(): individual values per <i> */',
      '/* Ohne to-Keyframe animiert CSS zum jeweiligen Zielwert jedes <i> */': '/* Without a to keyframe, CSS animates to each <i>’s own target values */',
      '/* Fallback-Ziele + Konfetti-Farben */': '/* Fallback targets + confetti colors */',
      'Klicke auf „Like“ für den CSS-Konfetti-Burst': 'Click “Like” for the CSS confetti burst'
    }
  },
  'scroll-product-spin': {
    title: '360° Product Spin on Scroll',
    summary: 'A single sprite sheet holding 36 side-by-side product angles is enough for a smooth 360° scroll-driven spin — no 3D engine or JavaScript required. animation-timeline: scroll() ties progress directly to the scroll position, while steps(35) snaps crisply from frame to frame instead of sliding the image across.',
    tip: 'Tip: Scroll down inside the preview on the left! Why steps(35) for 36 frames? Frame 1 sits at 0% and frame 36 sits at 100% — with exactly 35 discrete jumps between them.',
    text: {
      '/* Scroll-Strecke für 360° */': '/* Scroll distance for 360° */',
      '/* 36 Frames nebeneinander: 0% = Frame 1, 100% = Frame 36 */': '/* 36 frames side by side: 0% = frame 1, 100% = frame 36 */',
      '360°-Produktansicht einer Kamera': '360° product view of a camera',
      '↓ Scrollen zum Drehen': '↓ Scroll to spin'
    }
  },
  'scroll-text-highlight': {
    title: 'Scroll Text Highlight',
    summary: 'An inline <span> spreads its background as one continuous strip across every wrapped line of text — combining color: transparent and background-clip: text turns that into a line-by-line glow fill. view-timeline binds background-size (0% → 100%) straight to the element’s scroll progress through the viewport with zero JavaScript.',
    tip: 'Tip: Scroll slowly down inside the preview on the left! The trick only works on an inline element (<span>) because its background continues line by line — a block element would just sweep a single rectangle from left to right.',
    text: {
      '/* Inline-<span> lässt den Verlauf zeilenweise über den Text wandern */': '/* Inline <span> lets the gradient sweep line by line across wrapped text */',
      '↓ Scrolle nach unten': '↓ Scroll down'
    }
  },
  'neon-glow-border-blur': {
    title: 'Animated Neon Glow Border (::before + blur)',
    summary: 'Two pseudo-elements place the same rotating rainbow conic-gradient driven by @property --angle behind a dark card (z-index: -1): ::before sits 3px larger to form the crisp neon edge, while ::after blurs the same gradient with filter: blur(26px) into a luminous halo. It serves as the classic opaque precursor to the transparent background-clip: border-area technique right below.',
    tip: 'Tip: Toggle the blur glow below to inspect the crisp border layer (::before) and soft aura (::after) separately! Putting isolation: isolate on .stage keeps z-index: -1 cleanly visible even in light mode.',
    text: {
      '/* ::before zeichnet die scharfe Neon-Kante, ::after den weichen Blur-Glow */': '/* ::before draws the crisp neon edge, ::after adds the soft blur glow */',
      '/* isolation auf dem Parent hält z-index: -1 sicher über der Bühne */': '/* isolation on the parent keeps z-index: -1 safely above the stage */',
      'Blur-Glow aktiv': 'Blur glow active',
      'Animation pausieren': 'Pause animation'
    }
  },
  'border-area-spin-button': {
    title: 'Animated Gradient Border (border-area)',
    summary: '@property --angle registers the custom property as an animatable <angle>, letting the conic-gradient spin smoothly through 360deg. The key is background-clip: border-area: it clips the gradient strictly to the transparent border so the button’s interior stays genuinely transparent without a second cover-up background.',
    tip: 'Tip: Watch the dot grid behind the button — in browsers supporting background-clip: border-area it shines straight through the inside! Older browsers automatically get the padding-box fallback.',
    text: {
      '/* Fallback für Browser ohne background-clip: border-area */': '/* Fallback for browsers without background-clip: border-area */',
      '/* Punktraster macht das echte transparente Innere sichtbar */': '/* Dot grid makes the genuinely transparent interior visible */',
      'Jetzt starten': 'Get started',
      'Animation pausieren': 'Pause animation'
    }
  },
  'product-color-recolor': {
    title: 'Product Colors Without Extra Photos',
    summary: 'Instead of shooting and loading a separate photo per color variant, one greyscale photo plus one mask is enough: ::after overlays a flat --tint sheet with mix-blend-mode: color, preserving the photo’s lighting, shadows and highlights while swapping only the hue. mask restricts the tint strictly to the product body and :has(:checked) switches variants with zero JavaScript.',
    tip: 'Tip: Watch the stainless-steel arms and hinges while switching — because body-mask.svg leaves them out, they stay silver while the cushions and shells pick up the new anodized hue with all highlights intact!',
    text: {
      '/* Flache Farbfläche: Helligkeit vom Foto, Farbton von --tint */': '/* Flat color sheet: photo’s light, --tint’s hue */',
      '/* Nur den Produktkörper einfärben, Metall & Hintergrund aussparen */': '/* Only tint the product body, keeping metal & backdrop untouched */',
      'Studio-Kopfhörer in wählbarer Farbe': 'Studio headphones in selectable color',
      'Farbe wählen': 'Choose color',
      'Silber': 'Silver',
      'Rosé': 'Rose',
      'Blau': 'Blue',
      'Salbei': 'Sage'
    }
  },
  'focus-carousel-view-inline': {
    title: 'Focus Carousel with view(inline)',
    summary: 'scroll-snap-align: center snaps each card neatly to the middle while animation-timeline: view(inline) tracks its progress along the horizontal scroll axis. That way, whichever card sits at the 50% midpoint automatically scales to full size and opacity while neighboring cards recede at the edges — 0 lines of JavaScript.',
    tip: 'Tip: Scroll or swipe horizontally inside the preview (or Tab to the carousel and use ← / →)! The padding-inline ensures even the first and last cards snap dead-center at 50%.',
    text: {
      '/* Nur bei aktivierter Bewegung & vollem Scroll-Timeline-Support animieren */': '/* Animate only when motion is allowed and full scroll-timeline support exists */',
      '/* 50% = Karte liegt exakt in der Mitte des Scrollers */': '/* 50% = card sits dead-center inside the scroller */',
      'Fokus-Karussell': 'Focus carousel',
      '← Horizontal scrollen →': '← Scroll horizontally →'
    }
  },
  'floating-label-material': {
    title: 'Material Floating Label Without JS',
    summary: ':focus-within lifts the <label> on focus, and :has(input:not(:placeholder-shown)) paired with an invisible placeholder=" " keeps it floated once text is entered — allowing <label> to stay in proper semantic DOM order before <input>. Meanwhile ::after expands the Material focus underline from the center (scale: 0 1 → scale: 1) with zero JavaScript.',
    tip: 'Tip: Click into the top “Name” field or navigate with Tab! The single space inside placeholder=" " is the trick — it lets :not(:placeholder-shown) detect when the user has typed something.',
    text: {
      '/* Hochfahren bei Fokus ODER sobald Text im Input steht */': '/* Float up on focus OR whenever the input holds text */',
      '/* Material-Fokuslinie fährt aus der Mitte nach außen auf */': '/* Material focus underline expands outward from the center */',
      'E-Mail-Adresse': 'Email address'
    }
  },
  'collapsing-appbar-scroll': {
    title: 'Collapsing App Bar on Scroll',
    summary: 'scroll-timeline-name: --page turns the scroll container itself into a named timeline for the sticky .appbar so it smoothly shrinks from large to compact as you scroll. The key is animation-range: 0 100px: height, font size and surface tint transition strictly across the first 100px of scroll and stay locked in the compact bar afterward via both — zero JavaScript scroll listeners.',
    tip: 'Tip: Scroll down inside the app preview on the left! Across the first 100px the header collapses from 152px to 64px and picks up its surface tint — then remains pinned as a compact bar.',
    text: {
      '/* Schrumpft exakt innerhalb der ersten 100px Scrollweg */': '/* Collapses strictly across the first 100px of scroll */',
      'Posteingang-Vorschau': 'Inbox preview',
      'Posteingang': 'Inbox',
      'Neue Entwürfe für Q3 sind bereit.': 'Fresh drafts for Q3 are ready.',
      'Scroll-Timelines landen ohne JS-Overhead.': 'Scroll timelines ship with zero JS overhead.',
      'Morgen um 09:30 Uhr im Studio-Raum.': 'Tomorrow at 09:30 in the studio room.',
      'CSS-Notizen': 'CSS notes',
      'animation-range: 0 100px begrenzt den Übergang.': 'animation-range: 0 100px bounds the transition.',
      'Barrierefreiheit': 'Accessibility',
      'Kontrast &amp; Fokus-Reihenfolge sind geprüft.': 'Contrast &amp; focus order verified.',
      '0 Scroll-Listener, 60fps nativ im Browser.': '0 scroll listeners, native 60fps in the browser.',
      'Archiv': 'Archive',
      'Alle abgeschlossenen Sprints im Überblick.': 'All completed sprints at a glance.'
    }
  },
  'variable-icon-fill-morph': {
    title: 'Icon Morph via Variable Font (FILL)',
    summary: "Variable icon fonts such as Material Symbols expose continuous FILL and wght axes that CSS interpolates directly via transition: font-variation-settings. Toggling [aria-pressed=\"true\"] morphs a single icon seamlessly from outline ('FILL' 0) to filled ('FILL' 1) — without swapping a second SVG.",
    tip: 'Tip: Click the four icons on the left! The Google Fonts URL must request the continuous range FILL@0..1 (not discrete 0;1) so the browser can smoothly interpolate intermediate states.',
    text: {
      'Gefällt mir': 'Like',
      'Merken': 'Bookmark',
      'Favorit': 'Star',
      'Benachrichtigungen': 'Notifications',
      'Klicke auf die Icons für den FILL-Morph': 'Click the icons for the FILL morph'
    }
  },
  'wavy-progress-bar-mask': {
    title: 'Wavy Progress Bar (SVG Mask)',
    summary: 'A tiny tiled SVG sine wave (one period = 20px) masks a plain colored bar via mask: ... repeat-x. Because @keyframes travel shifts mask-position by exactly one period (20px), the wave flows endlessly and seamlessly across the progress bar — zero Canvas or JavaScript.',
    tip: 'Tip: Edit --v: 60% in the CSS editor (e.g. 30% or 85%) — the wave scales seamlessly because it repeats as a tile while .rest fills the remaining track via flex: 1!',
    text: {
      '/* Eine Sinus-Periode (20px breit) als wiederholte Alpha-Maske */': '/* One sine period (20px wide) as a repeating alpha mask */',
      '/* Verschiebung um exakt eine Periode (20px) = nahtlose Endlosschleife */': '/* Shifting by exactly one period (20px) = seamless infinite loop */',
      '/* Endpunkt-Punkt rechts außen */': '/* Endpoint dot on the far right */',
      'Wiedergabefortschritt': 'Playback progress',
      'Welle pausieren': 'Pause wave'
    }
  },
  'tactile-material-switch': {
    title: 'Tactile Material 3 Switch (:has + :active)',
    summary: 'What separates a tactile switch from a flat slider is dynamic thumb sizing: :has(:checked) grows the thumb from 16px (off) to 24px (on), and holding :active expands it to 28px. Because the left offsets (8px, 2px, 24px, 22px) stay anchored to each semicircle’s center, the thumb blooms symmetrically right under your finger — zero JavaScript.',
    tip: 'Tip: Press and hold a switch briefly to see the 28px press state (:active)! The spring curve cubic-bezier(0.3, 1.35, 0.5, 1) gives toggling that signature Material 3 bounce.',
    text: {
      '/* Aus-Zustand: kleiner 16px-Knopf in der linken Mitte (x = 16px) */': '/* Off state: compact 16px thumb centered on the left (x = 16px) */',
      '/* An-Zustand: 24px-Knopf in der rechten Mitte (x = 36px) */': '/* On state: 24px thumb centered on the right (x = 36px) */',
      '/* Gedrückt (:active): Knopf bläht sich symmetrisch auf 28px auf */': '/* Pressed (:active): thumb blooms symmetrically to 28px */',
      '/* Material-3-Haken im aktiven Knopf (per SVG-Maske in Track-Farbe) */': '/* Material 3 checkmark inside the active thumb (SVG mask in track color) */',
      'WLAN': 'Wi-Fi',
      'Nicht stören': 'Do Not Disturb',
      'Klicke &amp; halte kurz gedrückt für den 28px-Press-Effekt': 'Click &amp; hold briefly for the 28px press effect'
    }
  },
  'spring-phone-screen-press': {
    title: 'Spring-Press Phone Screen (cubic-bezier)',
    summary: 'The secret behind this iOS-style depth effect is animating scale: 0.94 and border-radius: 40px in lockstep inside a black .phone frame (48px), keeping the inner corners optically concentric as you press. The spring curve cubic-bezier(0.34, 1.56, 0.64, 1) intentionally overshoots past 1.0 so the screen rebounds organically on release — zero JavaScript.',
    tip: 'Tip: Press and hold directly on the phone — or toggle the checkbox below to inspect the pressed state (scale: 0.94 + concentric 40px radius) at your leisure! For multi-bounce springs, you can also use CSS linear().',
    text: {
      '/* Überschwingende Federkurve (y = 1.56 > 1) */': '/* Overshooting spring curve (y = 1.56 > 1) */',
      '/* Zieht den Screen nach innen & passt den Eckenradius konzentrisch an */': '/* Pulls the screen inward & tightens corners concentrically */',
      'Smartphone-Screen drücken und halten': 'Press and hold phone screen',
      'Dienstag, 15. Dez.': 'Tuesday, Dec 15',
      'Drücken &amp; halten': 'Press &amp; hold',
      'Gedrückt halten': 'Hold pressed'
    }
  },
  'fab-menu-starting-style': {
    title: 'FAB Speed-Dial with @starting-style',
    summary: 'Historically, CSS transitions could not animate elements coming out of display: none because the browser had no previous style to transition from. @starting-style provides those initial pre-render values (opacity: 0; translate: 0 16px; scale: 0.8), while transition-behavior: allow-discrete enables smooth exit transitions back to display: none.',
    tip: 'Tip: Click the rounded + button at the bottom (or press Esc) to test both entry and exit directly from display: none! Staggered transition-delay values fan the items upward from bottom to top.',
    text: {
      '/* Separat nach transition, damit display: none sanft ausblendet */': '/* Separate after transition so display: none exits smoothly */',
      '/* Gestaffeltes Aufpoppen von unten nach oben */': '/* Staggered pop-up from bottom to top */',
      '/* Startwerte beim ersten Render aus display: none */': '/* Initial values on first paint from display: none */',
      'Neue Notiz': 'New note',
      'Foto hochladen': 'Upload photo',
      'Termin planen': 'Schedule event',
      'Schnellaktionen umschalten': 'Toggle quick actions'
    }
  },
  'ambient-cover-glow': {
    title: 'Ambient Cover Glow (background: inherit)',
    summary: 'background: inherit automatically mirrors the exact same cover artwork onto the ::before pseudo-element behind it (z-index: -1) — with zero JavaScript color extraction or duplicate URLs. Adding filter: blur(40px) saturate(1.8) and scale: 1.1 turns that copy into a multi-color ambient glow that adapts instantly to any artwork.',
    tip: 'Tip: Switch between the three covers below! Important: place isolation: isolate on the parent container (.stage), not on .cover itself — otherwise z-index: -1 paints above instead of behind the cover.',
    text: {
      '/* Kopiert das Bild automatisch und weicht es als Farb-Glow auf */': '/* Copies the image automatically and softens it into a color glow */',
      '/* Zwei weitere Cover: ::before erbt automatisch jede neue Farbe */': '/* Two more covers: ::before inherits every new palette automatically */',
      '/* isolation auf dem Parent hält z-index: -1 sauber über dem Hintergrund */': '/* isolation on the parent keeps z-index: -1 safely above the backdrop */',
      'Album-Cover mit farblich passendem Ambient-Glow': 'Album cover with color-matched ambient glow',
      'Cover wählen': 'Choose cover'
    }
  },
  'card-sheen-hover-sweep': {
    title: 'Hover Light-Sheen Sweep (::after)',
    summary: '::after parks a diagonal translucent light band (linear-gradient(115deg, #0000 34%, #fff4 50%, #0000 66%)) just off the left edge (translate: -100% 0), clipped invisibly by overflow: hidden. On hover, translate: 100% 0 sweeps the sheen smoothly across the brushed metal card on the compositor — no extra markup or JavaScript.',
    tip: 'Tip: Hover over the Noir Metal card (or Tab to focus it)! Four-digit hex colors #0000 (0% alpha) and #fff4 (~27% white) keep the sheen gradient ultra-compact.',
    text: {
      '/* Schräger Lichtstreifen wartet links außerhalb (-100% 0) */': '/* Diagonal light strip waits off the left edge (-100% 0) */',
      '/* Gleitet bei Hover oder Tastatur-Fokus quer über die Karte */': '/* Sweeps across the card on hover or keyboard focus */',
      'Noir Metal Kreditkarte mit Glanz-Effekt beim Hover': 'Noir Metal credit card with hover sheen effect',
      'Über die Karte fahren (oder per Tab fokussieren)': 'Hover over the card (or Tab to focus it)'
    }
  },
  'glass-slider-variable': {
    title: 'Dynamic Glass Slider (--g + backdrop-filter)',
    summary: 'Every glass panel reads a single CSS custom property --g (0 to 1) updated on :root by a range slider in one line of JavaScript. Both the backdrop blur and white tint alpha scale through calc() from --g so every surface dials smoothly from clear glass to frosted glass in sync.',
    tip: 'Tip: Drag the slider from 0.00 (clear glass) to 1.00 (heavy frost)! Because no panel hardcodes its own values, every glass surface in the UI adapts together.',
    text: {
      'Wetter': 'Weather',
      '21° Klar': '21° Clear',
      'Glas-Intensität (--g)': 'Glass intensity (--g)'
    }
  },
  'self-ticking-checkbox': {
    title: 'Self-Ticking Checkbox (SVG stroke-dashoffset)',
    summary: 'The checkmark is a tiny SVG path with stroke-dasharray: 24 and stroke-dashoffset: 24 — pushing the stroke completely out of sight. Once the real <input type="checkbox"> is checked (:checked), transitioning stroke-dashoffset to 0 draws the tick left-to-right like a pen alongside a Material state layer — 0 lines of JavaScript.',
    tip: 'Tip: Click the tasks and watch the soft circular state layer bloom behind the box on press! It stays a real native checkbox with full keyboard support.',
    text: {
      '/* Material State Layer blüht bei Hover & Press hinter der Box auf */': '/* Material state layer blooms behind the box on hover & press */',
      '/* Haken per stroke-dasharray + stroke-dashoffset komplett versteckt */': '/* Checkmark completely hidden via stroke-dasharray + stroke-dashoffset */',
      '/* Zeichnet den Haken von links nach rechts ein */': '/* Draws the checkmark in from left to right */',
      'CSS-Variablen geprüft': 'CSS variables verified',
      'Dark Mode getestet': 'Dark mode tested',
      'Release veröffentlichen': 'Publish release'
    }
  },
  'material-split-slider': {
    title: 'Material 3 Expressive Split Slider',
    summary: 'A single percentage custom property --v positions all three layers of Google’s modern slider: the active track stops 6px short of the tall 44px handle via calc(var(--v) - 6px), and the inactive track mirrors the radii (8px outer / 2px inner) with a 4px stop dot at the end. Holding :active narrows the handle tactilely to 2px while an invisible <input type="range"> preserves full keyboard and screen-reader control.',
    tip: 'Tip: Drag the slider or use the arrow keys! That 6px gap on either side of the handle creates the signature Material 3 Expressive split-track look.',
    text: {
      '/* Aktive Spur: 8px außen, 2px innen, endet 6px vor dem Griff */': '/* Active track: 8px outer, 2px inner, stops 6px before the handle */',
      '/* Inaktive Spur: gespiegelte Radien + 4px Stop-Indikator rechts */': '/* Inactive track: mirrored radii + 4px stop indicator on the right */',
      '/* Hoher 4x44px Griff verjüngt sich beim Halten auf 2px */': '/* Tall 4x44px handle narrows to 2px while held */',
      'Lautstärke': 'Volume'
    }
  },
  'tv-intro-clip-reveal': {
    title: 'TV Show Intro Reveal (clip-path: inset)',
    summary: 'At rest, clip-path: inset(50% 0) crops the image from top and bottom down to a horizontal seam while scaling it to 1.15. On hover, clip-path: inset(0) wipes the cinematic bars open in sync with a gentle push-out to scale: 1 — like a video edit in two lines of CSS.',
    tip: 'Tip: Hover over the stage (or check “Keep wipe open” below)! Swap inset(50% 0) for circle(0% at 50% 50%) or polygon(...) for completely different cinema wipes.',
    text: {
      '/* Balken geschlossen */': '/* bars closed */',
      '/* Balken öffnen */': '/* bars open */',
      '/* sanfter Push-Out */': '/* slow push-out */',
      'TV-Intro-Blende öffnen': 'Open TV intro reveal',
      'Blende geöffnet halten': 'Keep wipe open'
    }
  },
  'gliding-pill-anchor-nav': {
    title: 'Gliding Pill Nav (Anchor Positioning)',
    summary: 'With CSS Anchor Positioning, the hovered or active link dynamically claims anchor-name: --pill while a single ::before pseudo-element tethers to its edges via position-anchor: --pill. Because those edges are ordinary inset values, a simple transition: inset turns every jump into a smooth glide — no getBoundingClientRect() needed.',
    tip: 'Tip: Hover across the nav links or click an item to lock it as active! Browsers without anchor positioning automatically fall back to a static active pill.',
    text: {
      '/* Aktiver Link hält --pill, bis ein anderer Link gehovert/fokussiert wird */': '/* Active link holds --pill until another link is hovered or focused */',
      '/* Eine einzige Pill dockt an --pill an und gleitet per transition: inset */': '/* One shared pill tethers to --pill and glides via transition: inset */',
      '/* Fallback für Browser ohne CSS Anchor Positioning */': '/* Fallback for browsers without CSS anchor positioning */',
      'Hauptnavigation': 'Primary navigation',
      'Start': 'Home',
      'Preise': 'Pricing',
      'Über die Links fahren oder klicken': 'Hover or click the links'
    }
  },
  'metaball-goo-filters': {
    title: 'Liquid Metaballs in 2 CSS Filters',
    summary: 'Two plain CSS filters on the container create a WebGL-style liquid metaball effect: blur(16px) melts nearby circles into a soft cloud, and contrast(30) snaps the fuzzy edges right back into a razor-sharp fluid silhouette. Animate the circles inside and droplets stretch and fuse organically — no shaders or JavaScript.',
    tip: 'Tip: Uncheck “Goo filter active” below to reveal the secret — it is literally just 5 plain circles sliding back and forth!',
    text: {
      '/* Erst verschmelzen (blur), dann Kanten hart abschneiden (contrast) */': '/* First melt together (blur), then snap edges crisp (contrast) */',
      'Animierte flüssige Metaball-Tropfen': 'Animated liquid metaball drops',
      'Goo-Filter aktiv': 'Goo filter active',
      'Animation pausieren': 'Pause animation'
    }
  },
  'fx-animations-micro-lib': {
    title: 'Mini Animation Lib: 7 Effects (.fx-*)',
    summary: 'Instead of pulling in a heavy third-party stylesheet, ~2 KB of native CSS covers all 7 classics (Bounce, FadeIn, Flip, Tada, HeartBeat, HeadShake, ZoomIn) as composable utility classes (.fx + .fx-*). Custom properties (--fx-duration, --fx-repeat) control timing and looping centrally while @media (prefers-reduced-motion: reduce) automatically disables motion safely.',
    tip: 'Tip: Click any card to replay its animation individually — or toggle “Infinite loop” and “Pause” below! The standalone reusable stylesheet is ready to copy from css/fx-animations.css.',
    text: {
      '/* Basis-Utility + wiederverwendbare Effektklassen (auch als css/fx-animations.css) */': '/* Base utility + reusable effect classes (also standalone in css/fx-animations.css) */',
      '/* Showcase-Bühne & Steuerung */': '/* Showcase stage & controls */',
      'Alle abspielen': 'Play all',
      'Endlos-Loop': 'Infinite loop',
      'Pausieren': 'Pause'
    }
  },
  'image-box-reflect': {
    title: 'One-Line Image Reflection (-webkit-box-reflect)',
    summary: '-webkit-box-reflect mirrors any element — including its transparent cutout silhouette — directly below itself at a given offset in one CSS declaration, with no duplicate <img>. The trailing linear-gradient acts as an alpha mask (applied before flipping), so the reflection starts crisp right under the tires and fades smoothly downward.',
    tip: 'Tip: Toggle “Reflection active” above or drag the gap down to 0px so the tires meet their reflection directly! Note: -webkit-box-reflect works in Chrome, Edge, and Safari, but not Firefox (use a mirrored clone with scale: 1 -1 and mask-image there).',
    text: {
      '/* Einzeiler: Spiegelt das freigestellte Fahrzeug darunter & blendet per Verlauf aus */': '/* One-liner: mirrors the cutout vehicle below & fades via gradient mask */',
      '/* Genug Platz unterhalb des Motivs, da box-reflect keinen Layout-Raum reserviert */': '/* Reserve space below the subject since box-reflect does not affect layout height */',
      'Spiegelung aktiv': 'Reflection active',
      'Abstand': 'Gap',
      'Freigestellter roter Sportwagen nach links fahrend mit Boden-Spiegelung': 'Cutout crimson sports car facing left with floor reflection'
    }
  },
  'glassmorphism-card-5-lines': {
    title: 'Glassmorphism Card in 5 Lines (backdrop-filter)',
    summary: 'Classic glassmorphism relies on three ingredients: a translucent fill (rgba(255, 255, 255, 0.15)), backdrop-filter: blur(10px) to frost whatever sits behind the panel, and a crisp 1px light edge (rgba(255, 255, 255, 0.3)). Key point: the frosted refraction needs vivid shapes or imagery behind it — over a flat solid background, backdrop-filter disappears.',
    tip: 'Tip: Uncheck “Glassmorphism active” below for an instant before/after comparison — zero JavaScript! Including -webkit-backdrop-filter keeps older Safari builds supported too.',
    text: {
      '/* Das 5-Zeilen-Glassmorphism-Rezept */': '/* The 5-line glassmorphism recipe */',
      '/* Vorher-Zustand zum Vergleich: flache, blickdichte Karte */': '/* Before state for comparison: flat opaque card */',
      '/* Farbige Licht-Orbs hinter der Karte machen blur(10px) erst sichtbar */': '/* Vivid light orbs behind the card make blur(10px) visibly refract */',
      'Ein moderner Milchglas-Effekt in 5 Zeilen CSS.': 'A modern frosted-glass UI effect in 5 lines of CSS.',
      'Mehr erfahren →': 'Learn More →',
      'Glassmorphism aktiv (Vorher / Nachher)': 'Glassmorphism active (Before / After)'
    }
  },
  'liquid-glass-svg-filter': {
    title: 'Liquid Glass with CSS & One SVG Filter (feDisplacementMap)',
    summary: 'For true Liquid Glass edge refraction, backdrop-filter: url(#lens) blur(2px) saturate(160%) pairs three inset rim-light shadows with an SVG <feDisplacementMap> whose red/blue gradients bend only the softly feathered outer rim while keeping the #800080 center flat. Because Safari and Firefox ignore SVG filters inside backdrop-filter (and @supports cannot detect it), a Chromium check adds .no-lens for a clean frosted-glass fallback.',
    tip: 'Tip: Drag the Liquid Glass card across the moon and hills, adjust the “Refraction” slider, or toggle off SVG-Lens to compare! Crucial: never add an outer box-shadow to .glass — only inset shadows keep the lens refraction intact in Chrome.',
    text: {
      '/* Liquid Glass: 3 inset-Lichtkanten + SVG-Linsen-Brechung (kein äußerer box-shadow!) */': '/* Liquid Glass: 3 inset rim lights + SVG lens refraction (no outer box-shadow!) */',
      '/* Safari- & Firefox-Fallback (und manueller Vorher/Nachher-Vergleich) */': '/* Safari & Firefox fallback (and manual before/after comparison) */',
      '/* Mond- und Hügellandschaft dahinter macht die Kantenbrechung sofort sichtbar */': '/* Moonlit hill scene behind the card makes rim refraction immediately visible */',
      '<!-- Unsichtbarer SVG-Linsenfilter: R = X-Versatz, B = Y-Versatz, #800080 = flache Mitte -->': '<!-- Hidden SVG lens filter: R = X offset, B = Y offset, #800080 = flat center -->',
      'Karte ziehen ✥': 'Drag card ✥',
      'CSS + ein SVG-Filter': 'CSS + one SVG filter',
      'Los geht’s': 'Get started',
      'SVG-Lens aktiv (vs. .no-lens)': 'SVG lens active (vs. .no-lens)',
      'Brechung': 'Refraction'
    }
  },
  'image-flip-scale': {
    title: 'Flip Any Image in 1 Line (scaleX(-1) / scale)',
    summary: 'A negative scale factor mirrors any image or icon instantly without exporting a duplicate asset: scale: -1 1 (or transform: scaleX(-1)) flips direction horizontally, and scale: 1 -1 flips vertically. Adding transition: scale even animates the mirror flip smoothly.',
    tip: 'Tip: Toggle “Flip horizontally” below to send the sports car driving the opposite way (EU ↔ UK)! Using the modern scale property keeps rotate and translate independently animatable.',
    text: {
      '/* Einzeiler: negative Skalierung spiegelt das Bild horizontal / vertikal */': '/* One-liner: negative scale mirrors the image horizontally / vertically */',
      'Freigestellter roter Sportwagen zum Spiegeln per scale': 'Cutout crimson sports car ready to mirror via scale',
      'Horizontal spiegeln (': 'Flip horizontally (',
      'Vertikal kippen (': 'Flip vertically ('
    }
  },
  'animated-gradients': {
    title: 'Animated Gradients — Glowing Rotating Blob (conic-gradient + blur)',
    summary: 'A flowing, glowing aurora background with zero WebGL, Canvas, or JavaScript: a spinning conic-gradient (.blob) is clipped into a circle by an inner wrapper (.blob-inner) and heavily blurred by an outer wrapper (.blob-outer). The colors melt together GPU-accelerated into an organic luminous blob.',
    tip: 'Tip: Uncheck “Blur active” below to expose the secret instantly — behind the glow it is just a spinning circular conic-gradient! Original GitHub reference: https://github.com/HemantDutta/Components/tree/main/Vanilla%20JS/Glowing%20Rotating%20Blob',
    text: {
      '/* Bühne mit isoliertem Stacking-Context für den glühenden Hintergrund */': '/* Stage with isolated stacking context for the glowing backdrop */',
      '/* 1. Äußerer Wrapper zeichnet den gesamten Blob extrem weich */': '/* 1. Outer wrapper heavily blurs the whole blob */',
      '/* 2. Runder Clipping-Container schneidet den Verlauf als leuchtenden Orb zu */': '/* 2. Circular clipping container masks the gradient into a glowing orb */',
      '/* 3. Rotierender conic-gradient füllt die Scheibe über scale(2) ohne Ecken */': '/* 3. Spinning conic-gradient fills the disc via scale(2) with no corners */',
      '/* Kontraststarke Vordergrund-Karte über dem animierten Verlauf */': '/* High-contrast foreground card over the animated gradient */',
      '/* Pure-CSS-Steuerung über :has() — 0 Zeilen JavaScript */': '/* Pure-CSS controls via :has() — 0 lines of JavaScript */',
      'Blur aktiv (Trick aufdecken)': 'Blur active (reveal the trick)',
      'Animation pausieren': 'Pause animation',
      'Farbpalette wählen': 'Choose color palette',
      'Tempo': 'Speed',
      'Drehgeschwindigkeit wählen': 'Choose rotation speed'
    }
  },
  'neu-surfaces-flat-convex-concave': {
    title: '4 Base Surfaces: Flat, Convex, Concave & Inset',
    summary: 'Neumorphism works when the element and its backdrop share the exact same base color while two opposing box-shadows (dark bottom-right, light top-left) sculpt the bevel. A subtle 145deg gradient bows the surface outward (Convex) or inward (Concave), while inset presses the entire shape into the material.',
    tip: 'Tip: Toggle Dark and Light Mode in the top-right bar — via light-dark(), all four Soft-UI shapes adapt seamlessly across light (#e6ecf5) and dark (#232734) canvases!',
    text: {
      '/* 1. Flat: gleiche Farbe, zwei äußere Gegenschatten */': '/* 1. Flat: matching base color, two opposing outer shadows */',
      '/* 2. Convex: Verlauf von Hell oben links nach Dunkel unten rechts */': '/* 2. Convex: highlight top-left to shade bottom-right */',
      '/* 3. Concave: umgekehrter Verlauf formt eine weiche Mulde */': '/* 3. Concave: reversed gradient forms a gentle bowl */',
      '/* 4. Inset: beide Schatten nach innen geklappt */': '/* 4. Inset: both shadows flipped inward */'
    }
  },
  'neu-depth-blur-generator': {
    title: 'Soft-UI Generator: Live Depth, Blur & Radius',
    summary: 'Two custom properties (--d for distance, --b for blur) drive both opposing shadows symmetrically via calc(var(--d) * -1) from one source of truth. Dial any card smoothly from flat design to deep Soft-UI relief.',
    tip: 'Tip: Keep blur roughly double the distance (--b ≈ 2 × --d) for the softest, most natural neumorphic shadow!',
    text: {
      '/* Symmetrische Schatten aus --d und --b */': '/* Symmetrical dual shadows from --d and --b */',
      'Tiefe (--d)': 'Depth (--d)',
      'Nach innen (inset)': 'Pressed inward (inset)'
    }
  },
  'neu-tactile-buttons-icons': {
    title: 'Tactile Soft-UI Buttons, Icon Circles & Squishy Press',
    summary: 'On press (:active) or latch (:has(:checked)), outer Soft-UI shadows instantly flip to inset shadows while scale: 0.96 sinks the control into the canvas. That creates physical push-button tactility for round icon buttons and pill CTAs — zero JavaScript.',
    tip: 'Tip: Press and hold the big pill button or toggle the circular icon buttons! Combining scale + inset makes every click feel like a real silicone switch.',
    text: {
      '/* Weicher Squishy-Button mit hoher Rundung */': '/* Soft squishy pill button with full rounding */',
      '/* Gedrückt oder eingerastet: Schatten kippen per inset nach innen */': '/* Pressed or latched: shadows flip inward via inset */',
      'Gefällt mir': 'Like',
      'Lesezeichen': 'Bookmark',
      'Stumm': 'Mute',
      'Teilen': 'Share',
      'Drücken &amp; halten': 'Press &amp; hold'
    }
  },
  'neu-recessed-toggle-checkbox': {
    title: 'Switch & Recessed Checkbox',
    summary: 'A recessed inset groove paired with a raised circular thumb (::after) gives native checkboxes and switches physical depth. With :has(:checked), the thumb glides smoothly across and lights up with a status accent — 0 lines of JavaScript.',
    tip: 'Tip: Both controls use real <input type="checkbox"> elements, preserving full Tab and Space keyboard accessibility!',
    text: {
      '/* Eingelassene Switch-Rinne */': '/* Recessed switch track */',
      '/* Eingedrückte Soft-UI-Checkbox */': '/* Recessed Soft-UI checkbox */',
      'Flugmodus': 'Airplane Mode'
    }
  },
  'neu-pagination-bar': {
    title: 'Pagination Bar',
    summary: 'A raised Soft-UI frame houses all page numbers together; via radio state (:has(:checked)), the active page sinks into an inset well while inactive numbers stay raised. Interactive pagination with zero JavaScript.',
    tip: 'Tip: Click any page number — the active button sinks straight into the surface while the rest stay raised!',
    text: {
      'Seiten-Navigation': 'Page navigation'
    }
  },
  'neu-login-form-glow': {
    title: 'Login Form (Inset Inputs + Glow)',
    summary: 'A raised Soft-UI panel frames deep inset input slots and a tactile submit button — focusing an input deepens its recessed shadow. An optional animated conic-gradient border (@property --angle) blends Soft-UI with modern dark glow.',
    tip: 'Tip: Click into an input field and toggle the animated gradient border below! @property --angle smoothly spins the border around the Soft-UI card.',
    text: {
      '/* Optionaler animierter Gradient-Rahmen hinter der Soft-UI-Karte */': '/* Optional animated gradient border behind the Soft-UI card */',
      'Anmelden': 'Sign In',
      'E-Mail-Adresse': 'Email address',
      'Passwort': 'Password',
      'Gradient-Border aktiv': 'Gradient border active'
    }
  },
  'neu-profile-card-pro': {
    title: 'Soft-UI Profile Card with Light Sweep',
    summary: 'A raised avatar bezel, recessed metric chips, and a diagonal light sheen (::after) on hover combine classic neumorphism with crisp modern polish.',
    tip: 'Tip: Hover over the profile card to watch the diagonal light sheen glide across the Soft-UI surface!',
    text: {
      '/* Subtiler diagonaler Licht-Sweep beim Hover */': '/* Subtle diagonal light sweep on hover */'
    }
  },
  'neu-analog-clock': {
    title: 'Analog Clock (Double Bezel)',
    summary: 'One circle combining outer AND inset shadows sculpts a raised watch bezel with a sunken dial face. Three custom properties (--h, --m, --s) rotate hour, minute, and second hands cleanly via CSS rotate in real time.',
    tip: 'Tip: Notice the four-layer box-shadow on .dial — the outer pair lifts the casing while the inset pair sinks the clock face!',
    text: {
      '/* Äußerer + innerer Schatten auf demselben Kreis = Doppel-Lünette */': '/* Outer + inset shadow on the same circle = double bezel */',
      'Neumorphism Analoguhr': 'Neumorphism analog clock'
    }
  },
  'neu-equalizer-loader': {
    title: 'Equalizer Loader (5 Bars)',
    summary: 'Five recessed vertical inset slots with overflow: hidden clip colorful gradient bars topped with white Soft-UI orbs that glide up and down via staggered animation-delay. A tactile equalizer animation with zero Canvas or JavaScript.',
    tip: 'Tip: Tweak the --i delays in the HTML or pause motion below — overflow: hidden keeps every rising bar neatly nested inside its rounded trough!',
    text: {
      '/* Eingelassene vertikale Soft-UI-Rinne */': '/* Recessed vertical Soft-UI trough */',
      '/* Weiße Soft-UI-Kugel auf der Spitze jedes Balkens */': '/* White Soft-UI orb crowning each bar */',
      'Animierter Neumorphism-Equalizer': 'Animated neumorphism equalizer',
      'Animation pausieren': 'Pause animation'
    }
  },
  'neu-micro-lib-showcase': {
    title: 'Mini-Lib: All Classes (.neu-*)',
    summary: 'All Soft-UI building blocks bundled as composable utility classes (.neu-flat, .neu-inset, .neu-convex, .neu-btn, .neu-input, .neu-pill) in a tiny zero-dependency stylesheet (css/neumorphism.css). Four shared custom properties adapt the entire kit cleanly to light and dark themes via light-dark().',
    tip: 'Tip: Copy css/neumorphism.css straight from the repo into your project! Every piece in the playground below is built solely by combining these utility classes.',
    text: {
      '/* Mini-Lib Tokens (vollständige Datei: css/neumorphism.css) */': '/* Mini-lib tokens (full standalone file: css/neumorphism.css) */',
      '.neu-input — Suche testen…': '.neu-input — try typing…',
      '.neu-btn (aktiv)': '.neu-btn (active)'
    }
  },
  'gradient-oklch-vs-srgb': {
    title: 'Perceptual Gradients Without Gray Dead Zones (in oklch & in oklab)',
    summary: 'Classic sRGB gradients dip through a muddy gray dead zone between opposing hues (such as indigo and yellow). Adding in oklch keeps midtones rich and saturated, while in oklab blends cleanly in-gamut and works reliably with neutrals.',
    tip: 'Tip: Edit --c1 and --c2 in :root — all three comparison bars update live. The @supports trick via --in-oklch falls back to sRGB automatically in older browsers.',
    text: {
      'Klassisch (Grauzone)': 'Classic (gray dead zone)',
      'Perzeptuell &amp; In-Gamut': 'Perceptual &amp; in-gamut',
      'Satt &amp; Lebendig': 'Lush &amp; vivid'
    }
  },
  'gradient-oklch-longer-hue': {
    title: 'Full Rainbow from Just 2 Colors (in oklch longer hue)',
    summary: 'By default polar color spaces like oklch take the shortest path around the hue wheel (shorter hue). Adding longer hue routes around the long arc instead — producing a full vivid spectrum from just two CSS custom properties.',
    tip: 'Tip: Try increasing hue or decreasing hue as well, or pass the same variable twice (--c1, --c1) inside conic-gradient(in oklch longer hue, …) for a full 360° prism ring!',
    text: {
      'Kurzer Weg': 'Short path',
      'Vollspektrum aus 2 Farben': 'Full spectrum from 2 colors',
      '360°-Ring mit nur 1 Farbe (--c1 → --c1)': '360° ring from just 1 color (--c1 → --c1)'
    }
  },
  'gradient-eased-scrim-colormix': {
    title: 'Smooth Eased Scrim Gradients with color-mix() & Variables',
    summary: 'A plain linear transparent-to-dark overlay almost always leaves a visible hard edge where the fade begins. Instead of static rgba() values, a single --scrim custom property drives eased color-mix(in oklab, …) stops for a seamless transition.',
    tip: 'Tip: Always prefer in oklab over in oklch for alpha fades and neutral tints — oklab scales Cartesian coordinates cleanly without any magenta hue drift. Try changing --scrim: #1d103a;!',
    text: {
      '/* Klassisch linear: sichtbare Kante in der Mitte */': '/* Classic linear: visible seam across the middle */',
      '/* Eased Scrim via CSS-Variable + color-mix(in oklab) */': '/* Eased scrim via CSS variable + color-mix(in oklab) */',
      'Harte Übergangskante': 'Harsh transition edge',
      'Nahtloser Verlauf via --scrim': 'Seamless fade via --scrim'
    }
  },
  'showcase-vip-holo-pass': {
    title: 'VIP Holo-Pass 2026 (H30 + H1 + H7 + H3 + G1)',
    supportLabel: 'Combo · Chrome / Safari (+ Fallbacks)',
    summary: 'Combines seven CSS tricks into a floating VIP pass: behind the holographic glass ticket (H1 + H27 + H18) spins the H30 aurora, H26 reflects it on the floor, and the H7 border-area button lets the aurora shine right through — clicking fires H3 confetti.',
    tip: 'Tip: Switch the 3 color moods at the top (pure :has()), hover the ticket for the H18 light sheen, and click the H7 button to trigger the confetti burst!',
    text: {
      '/* Reine CSS-Farbstimmungen per :has() */': '/* Pure CSS mood themes via :has() */',
      '/* H1 + H27 + H18 + H26 + G1: Schwebendes Holo-Glas-Ticket */': '/* H1 + H27 + H18 + H26 + G1: Floating holo glass ticket */',
      '/* H7 Border-Area Spin Button + H3 Konfetti-Burst */': '/* H7 border-area spin button + H3 confetti burst */',
      'Farbstimmung': 'Color mood',
      '✦ VIP-Pass einlösen (H3 Konfetti)': '✦ Claim VIP Pass (H3 Confetti)',
      '✓ Aktiviert! (Nochmal klicken)': '✓ Activated! (Click again)'
    }
  },
  'showcase-keynote-scroll': {
    title: 'Apple-Keynote Scroll Story (H2 + H11 + H5 + H9 + H30)',
    summary: 'A full product keynote in pure CSS: scrolling shrinks the app bar (H11), flies the camera through giant "CSS" typography (H2) into the H30 aurora, illuminates lines of copy (H5), and ends with a horizontal focus carousel (H9).',
    tip: 'Tip: Scroll slowly downward inside the preview — then scroll horizontally through the carousel! All 4 acts run purely on scroll & view timelines with zero JS.',
    text: {
      '/* H11: Schrumpfende App-Bar + B2 Progress */': '/* H11: Collapsing app bar + B2 progress */',
      '/* H2 + H30: Scroll-Zoom durch Riesen-Typo in Aurora */': '/* H2 + H30: Scroll zoom through giant type into aurora */',
      '/* H5: Zeilenweises Scroll-Text-Highlight */': '/* H5: Line-by-line scroll text highlight */',
      '/* H9: Horizontales Fokus-Karussell mit view(inline) */': '/* H9: Horizontal focus carousel with view(inline) */',
      '0 Zeilen Scroll-JS': '0 lines scroll JS',
      'Durch reines CSS geflogen': 'Flown straight through pure CSS',
      'H2 Scroll-Zoom + H30 Aurora — komplett deklarativ auf der GPU.': 'H2 scroll zoom + H30 aurora — 100% declarative on the GPU.',
      '↓ Nach unten scrollen': '↓ Scroll down',
      'Keine WebGL-Engine. Keine Scroll-Listener. Nur modernes CSS — mit 60 fps auf dem Compositor.': 'No WebGL engine. No scroll listeners. Just modern CSS — at 60 fps on the compositor.',
      'Feature-Karussell': 'Feature carousel',
      'Conic-Gradient + Blur = Shader-Look.': 'Conic gradient + blur = shader look.',
      'color-dodge + 3D-Tilt ohne JS.': 'color-dodge + 3D tilt without JS.',
      'border-area mit echtem Durchblick.': 'border-area with true transparency.',
      'multiply-Textmaske beim Scrollen.': 'multiply text mask on scroll.',
      'CSS random() Partikel-Burst.': 'CSS random() particle burst.'
    }
  },
  'showcase-zero-js-showroom': {
    title: 'Zero-JS Product Showroom (H30 + H8 + H26 + H23 + E2)',
    summary: 'A complete product configurator without JavaScript: via :has(), four finishes simultaneously recolor the product (H8 alpha mask or sports car paint) and H30 studio aurora. An H23 anchor pill switches products, H26 adds floor reflection, and E2 opens the specs popover.',
    tip: 'Tip: Use the gliding pill at the top to switch between Headphones (H8 mask keeps steel arms silver!) and Sports Car (H26 reflection), pick colors, and open "Specs"!',
    text: {
      '/* Ein :has() synchronisiert Produktfarbe UND Studio-Aurora */': '/* One :has() syncs product finish AND studio aurora */',
      '/* H23 Anchor-Positioning Gleit-Pill */': '/* H23 anchor-positioning gliding pill */',
      '/* Produkt-Wechsel per :has() */': '/* Product switching via :has() */',
      '/* H8: Exakte Alpha-Maske (nur Schalen & Bügel färben sich!) */': '/* H8: Exact alpha mask (only shells & band recolor!) */',
      '/* H26: Sportwagen mit Live-Lack + Boden-Spiegelung */': '/* H26: Sports car with live paint + floor reflection */',
      '/* E2 Natives Popover im Top-Layer */': '/* E2 native top-layer popover */',
      'Produkt': 'Product',
      'Kopfhörer (H8)': 'Headphones (H8)',
      'Sportwagen (H26)': 'Sports Car (H26)',
      'Studio-Kopfhörer': 'Studio headphones',
      'Sportwagen im Showroom': 'Sports car in showroom',
      '0 Zeilen JavaScript:': '0 lines of JavaScript:',
      'H8 färbt nur die Alpha-Maske, H30 wechselt das Studio-Licht per <code>:has()</code>, H23 animiert die Pill und E2 öffnet dieses Top-Layer-Popover.': 'H8 recolors only the alpha mask, H30 shifts studio lighting via <code>:has()</code>, H23 glides the pill, and E2 opens this top-layer popover.'
    }
  },
  'showcase-xray-exploded-3d': {
    title: 'Layer-by-Layer X-Ray Revealer (Exploded 3D)',
    summary: 'The ultimate live-stage proof: toggle every CSS layer on and off — from a plain gray box to the unblurred H30 conic disc to the finished holo glass card — and fan out every plane along the Z-axis with "Exploded 3D".',
    tip: 'Tip: Toggle "H30 Blur-Filter" off to expose the raw spinning disc — that instant aha moment delights every audience! Click "Fullscreen Stage" top right for the full 7-layer stage view.',
    text: {
      '/* Exploded 3D: Isometrische Kippung + Z-Achsen-Auffächerung */': '/* Exploded 3D: isometric tilt + Z-axis separation */',
      '/* Layer 1 & 2: H30 Roh-Scheibe + Blur */': '/* Layer 1 & 2: H30 raw disc + blur */',
      '/* Layer 3: Nackte graue Box -> H27 Glas */': '/* Layer 3: plain gray box -> H27 glass */',
      '/* Steuer-Leiste rechts (100% Checkbox + :has) */': '/* Right control rack (100% checkboxes + :has) */',
      'NUR CSS.': 'PURE CSS.',
      'KEIN WEBGL · KEIN CANVAS': 'NO WEBGL · NO CANVAS',
      '5 SCHICHTEN': '5 LAYERS',
      '1. H30 Roh-Scheibe': '1. H30 Raw Disc',
      '2. H30 Blur-Filter': '2. H30 Blur Filter',
      '3. H27 Glas-Basis': '3. H27 Glass Base',
      '4. H1 Holo-Folie': '4. H1 Holo Foil',
      '5. H7 Border-Area': '5. H7 Border-Area'
    }
  }
};
