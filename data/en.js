// English overlay for the CSS hacks.
// German is the source language (data/hacks-*.js). Every entry here replaces
// title / summary / tip, and `text` swaps German text nodes, attribute values
// and CSS comments inside the demo HTML/CSS (see localizeCode in js/i18n.js).

export const CATEGORIES_EN = {
  layout: {
    label: 'Layout & Grid',
    description: 'All 10 legendary one-line layouts plus subgrid, container queries & multiple columns.'
  },
  motion: {
    label: 'Animation & Motion',
    description: 'Scroll timelines, @starting-style, @property, sibling-index() & 60fps effects.'
  },
  colors: {
    label: 'Color & Theming',
    description: 'CSS variables (custom properties), light-dark(), currentColor, OKLCH, color-mix(), relative colors & auto contrast.'
  },
  typography: {
    label: 'Typography & Text',
    description: 'Ellipsis recipes, fluid type, text-wrap: balance, margin-trim & custom markers.'
  },
  ui: {
    label: 'UI without JavaScript',
    description: 'Accordions, popovers, dialogs, auto-grow textareas & smart form validation.'
  },
  selectors: {
    label: 'Selectors & Architecture',
    description: ':has(), :where(), native nesting, @layer, @scope & content-visibility.'
  },
  next: {
    label: 'Modern & Experimental',
    description: 'The newest CSS features from the CSS2 video: corner-shape, shape(), random() & more.'
  },
  gimmicks: {
    label: 'Gimmicks',
    description: 'Playful CSS effects, showstoppers & visual tricks with zero JavaScript.'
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
    summary: '::after parks a diagonal translucent light band (linear-gradient(115deg, #0000 38%, #fff5 50%, #0000 62%)) just off the left edge (translate: -100% 0), clipped invisibly by overflow: hidden. On hover, translate: 100% 0 sweeps the sheen smoothly across the card on the compositor — no extra markup or JavaScript.',
    tip: 'Tip: Hover over either card (or Tab to focus it)! Four-digit hex colors #0000 (0% alpha) and #fff5 (~33% white) keep the gradient ultra-compact.',
    text: {
      '/* Schräger Lichtstreifen wartet links außerhalb (-100% 0) */': '/* Diagonal light strip waits off the left edge (-100% 0) */',
      '/* Gleitet bei Hover oder Tastatur-Fokus quer über die Karte */': '/* Sweeps across the card on hover or keyboard focus */',
      'Gebürstetes Finish': 'Brushed finish',
      'Diagonaler Glanz-Sweep': 'Diagonal sheen sweep',
      'Über eine Karte fahren (oder per Tab fokussieren)': 'Hover a card (or Tab to focus it)'
    }
  }
};
