import { LAYOUT_HACKS } from './hacks-layout.js?v=10';
import { MOTION_HACKS, COLOR_HACKS } from './hacks-motion-color.js?v=10';
import { TYPOGRAPHY_HACKS, UI_HACKS } from './hacks-type-ui.js?v=10';
import { SELECTOR_HACKS, NEXT_HACKS } from './hacks-selectors-next.js?v=9';
import { GIMMICK_HACKS } from './hacks-gimmicks.js?v=39';
import { SHOWCASE_HACKS } from './hacks-showcases.js?v=4';
import { NEUMORPHISM_HACKS } from './hacks-neumorphism.js?v=2';
import { GRADIENT_HACKS } from './hacks-gradients.js?v=2';

export const CATEGORIES = [
  {
    id: 'layout',
    code: 'A',
    label: 'Layout & Grid',
    description: 'Alle 10 legendären 1-Line Layouts plus Subgrid, Container Queries, Multiple Columns, Grid Lanes, Gap Decorations & flex-wrap: balance.'
  },
  {
    id: 'motion',
    code: 'B',
    label: 'Animationen & Motion',
    description: 'Scroll-Timelines, Scroll-State-Queries, @starting-style, @property, sibling-index() & 60fps-Effekte.'
  },
  {
    id: 'colors',
    code: 'C',
    label: 'Farben & Theming',
    description: 'CSS Variables (Custom Properties), light-dark(), currentColor, OKLCH, color-mix(), Relative Colors & Auto-Kontrast.'
  },
  {
    id: 'typography',
    code: 'D',
    label: 'Typografie & Text',
    description: 'Ellipsis-Rezepte, Fluid Type, text-fit, text-wrap: balance, margin-trim & Custom Markers.'
  },
  {
    id: 'ui',
    code: 'E',
    label: 'UI ohne JavaScript',
    description: 'Akkordeons, Popovers, Dialoge, stylbares <select>, CSS-Karussell, focusgroup & smarte Validierung.'
  },
  {
    id: 'selectors',
    code: 'F',
    label: 'Selektoren & Architektur',
    description: ':has(), :where(), Natives Nesting, @layer, @scope & content-visibility.'
  },
  {
    id: 'next',
    code: 'G',
    label: 'Modern & Experimental',
    description: 'Die neuesten CSS-Features: corner-shape, shape(), border-shape, attr(), if(), @function, :navigation-source & mehr.'
  },
  {
    id: 'gimmicks',
    code: 'H',
    label: 'Gimmicks',
    description: 'Verspielte CSS-Effekte, Showstopper & visuelle Spielereien ganz ohne JavaScript.'
  },
  {
    id: 'showcases',
    code: 'I',
    label: 'Showcases',
    description: 'Bühnenreife Kombi-Demos (H1 + H7 + H30 & mehr): Mehrere CSS-Tricks vereint zu erstaunlichen Zero-JS-Showstoppern — inklusive Exploded-3D-Entlarver.'
  },
  {
    id: 'neumorphism',
    code: 'J',
    label: 'Neumorphism',
    description: 'Taktile Soft-UI-Oberflächen, Controls, Uhren, Loader & eigenständige Mini-CSS-Lib (css/neumorphism.css).'
  },
  {
    id: 'gradients',
    code: 'K',
    label: 'Gradient-Generator',
    description: 'Moderner CSS-Variablen-Gradient-Generator mit in oklch/oklab, Easing-Kurve via color-mix() & modernen Verlaufs-Rezepten.'
  }
];

export const SOURCES = {
  '1linelayouts': {
    label: '1linelayouts.com',
    url: 'https://1linelayouts.com/'
  },
  'modern-css-60s': {
    label: 'krocon/modern-css-60s',
    url: 'https://github.com/krocon/modern-css-60s'
  },
  'css-cookbook': {
    label: 'krocon/css-cookbook',
    url: 'https://github.com/krocon/css-cookbook'
  },
  'css-playground': {
    label: 'krocon/css-playground',
    url: 'https://github.com/krocon/css-playground'
  },
  'css2': {
    label: 'docs/css2 (16 New CSS)',
    url: 'https://www.youtube.com/watch?v=mUdAoSwJ8Uw'
  },
  'w3schools-multicol': {
    label: 'W3Schools Multiple Columns',
    url: 'https://www.w3schools.com/css/css3_multiple_columns.asp'
  },
  'kulturbanause-currentcolor': {
    label: 'Kulturbanause · currentColor',
    url: 'https://kulturbanause.de/blog/das-currentcolor-keyword-von-css/'
  },
  'mdn-light-dark': {
    label: 'MDN · light-dark()',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark'
  },
  'csstricks-light-dark': {
    label: 'CSS-Tricks · light-dark()',
    url: 'https://css-tricks.com/almanac/functions/l/light-dark/'
  },
  'csstricks-grid-lanes': {
    label: 'CSS-Tricks · Masonry Layout is Now grid-lanes',
    url: 'https://css-tricks.com/masonry-layout-is-now-grid-lanes/'
  },
  'youtube-holo-ticket': {
    label: 'Ania Kubów · Holographic Ticket',
    url: 'https://www.youtube.com/shorts/OZekrwHEHK8'
  },
  'youtube-scroll-air': {
    label: 'Ania Kubów · Scroll Through Text (AIR)',
    url: 'https://www.youtube.com/shorts/QYcBFpxk_Bg'
  },
  'youtube-like-random': {
    label: 'Ania Kubów · CSS random() Confetti Like',
    url: 'https://www.youtube.com/shorts/4gzPdLP3GLI'
  },
  'ania-kubow-scroll-spin': {
    label: 'Ania Kubów · 360° Scroll Spin',
    url: 'https://www.youtube.com/shorts/fnVmxvD5ul0'
  },
  'ania-kubow-scroll-text-highlight': {
    label: 'Ania Kubów · Scroll Text Highlight',
    url: 'https://www.youtube.com/shorts/vvIk0RMghco'
  },
  'crackinterviewai-neon-border': {
    label: 'CrackInterviewAI · Animated Neon Glow Border',
    url: 'https://www.youtube.com/shorts/J6R9XAAgiUc'
  },
  'ania-kubow-border-area': {
    label: 'Ania Kubów · background-clip: border-area',
    url: 'https://www.youtube.com/shorts/KKcBxqhimM4'
  },
  'ania-kubow-product-recolor': {
    label: 'Ania Kubów · Product Recolor (mix-blend-mode + mask)',
    url: 'https://www.youtube.com/shorts/XzpFTYvHJ28'
  },
  'ania-kubow-focus-carousel': {
    label: 'Ania Kubów · Focus Carousel with view(inline)',
    url: 'https://www.youtube.com/shorts/4geIjMgc0So'
  },
  'ania-kubow-floating-label': {
    label: 'Ania Kubów · Material Floating Label',
    url: 'https://www.youtube.com/shorts/GJJl3Xfy0d4'
  },
  'ania-kubow-collapsing-appbar': {
    label: 'Ania Kubów · Collapsing App Bar on Scroll',
    url: 'https://www.youtube.com/shorts/PLCW5JGBBeI'
  },
  'ania-kubow-variable-icon-morph': {
    label: 'Ania Kubów · Variable Font Icon Morph (FILL)',
    url: 'https://www.youtube.com/shorts/tD32KjAR-74'
  },
  'ania-kubow-wavy-progress': {
    label: 'Ania Kubów · Wavy SVG-Mask Progress Bar',
    url: 'https://www.youtube.com/shorts/O_BtJVWxyk4'
  },
  'ania-kubow-tactile-switch': {
    label: 'Ania Kubów · Tactile Material 3 Switch',
    url: 'https://www.youtube.com/shorts/aaoYm6wkjTU'
  },
  'ania-kubow-spring-phone-press': {
    label: 'Ania Kubów · Spring Phone Screen Press',
    url: 'https://www.youtube.com/shorts/nD7LQ7ihGzg'
  },
  'ania-kubow-fab-starting-style': {
    label: 'Ania Kubów · FAB Menu with @starting-style',
    url: 'https://www.youtube.com/shorts/sk_aMAGzFf8'
  },
  'ania-kubow-ambient-glow': {
    label: 'Ania Kubów · Ambient Cover Glow',
    url: 'https://www.youtube.com/shorts/ZIc7-fCgKO8'
  },
  'ania-kubow-sheen-sweep': {
    label: 'Ania Kubów · Hover Light Sheen Sweep',
    url: 'https://www.youtube.com/shorts/RojcPDSd63k'
  },
  'ania-kubow-glass-slider': {
    label: 'Ania Kubów · Dynamic Glass Slider (--g)',
    url: 'https://www.youtube.com/shorts/0XnsUTG2IT4'
  },
  'ania-kubow-self-ticking-checkbox': {
    label: 'Ania Kubów · Self-Ticking SVG Checkbox',
    url: 'https://www.youtube.com/shorts/f9dwY5G9a6g'
  },
  'ania-kubow-modern-sliders': {
    label: 'Ania Kubów · Material 3 Split-Track Slider',
    url: 'https://www.youtube.com/shorts/rtaqbWsttLI'
  },
  'ania-kubow-tv-intro': {
    label: 'Ania Kubów · TV Show Intro Reveal',
    url: 'https://www.youtube.com/shorts/0fafjfUmgIY'
  },
  'ania-kubow-gliding-pill-nav': {
    label: 'Ania Kubów · Gliding Pill Nav (Anchor Positioning)',
    url: 'https://www.youtube.com/shorts/n3hKcTz9Hb4'
  },
  'ania-kubow-metaball-goo': {
    label: 'Ania Kubów · Liquid Metaballs (blur + contrast)',
    url: 'https://www.youtube.com/shorts/ti5cE4-BcTc'
  },
  'talha-fx-animations-lib': {
    label: 'Coding with Talha Sajjad · 7 CSS Animations',
    url: 'https://www.youtube.com/shorts/UYZW5Upwrt0'
  },
  'coding-coney-box-reflect': {
    label: 'Coding Coney · CSS Image Reflection',
    url: 'https://www.youtube.com/shorts/eNqjoy4aKo0'
  },
  'buglaugh-glass-card': {
    label: 'BugLaugh Code · Glassmorphism Card in 5 Lines',
    url: 'https://www.youtube.com/shorts/zDVS0EpA3AI'
  },
  'nt-coding-liquid-glass': {
    label: 'NT Coding · Liquid Glass with CSS & SVG Filter',
    url: 'https://www.youtube.com/watch?v=fnPXuKTr_2w'
  },
  'nt-coding-css-wrapped-2026': {
    label: 'NT Coding · 3 CSS Wrapped 2026 Features',
    url: 'https://www.youtube.com/shorts/Ep0CWDVoCxU'
  },
  'developedbyed-oneliners': {
    label: 'developedbyed · Top 10 CSS One Liners',
    url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE'
  },
  'cssnippets-8-pro-tips': {
    label: 'CSSnippets · 8 CSS PRO Tips & Tricks',
    url: 'https://www.youtube.com/watch?v=gDCDhJTx0iI'
  },
  'josh-gradient-generator': {
    label: 'Josh W. Comeau · Gradient Generator',
    url: 'https://www.joshwcomeau.com/gradient-generator/'
  },
  'kevin-powell-css-2026': {
    label: 'Kevin Powell · The best new CSS of 2026',
    url: 'https://www.youtube.com/watch?v=4tChe14slMs'
  },
  'edge-css-gap-decorations': {
    label: 'Microsoft Edge · CSS Gap Decorations Playground',
    url: 'https://microsoftedge.github.io/Demos/css-gap-decorations/playground.html'
  },
  'mdn-flex-wrap-balance': {
    label: 'MDN · flex-wrap (CSS Flexbox Level 2)',
    url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap'
  },
  'hemant-dutta-animated-gradients': {
    label: 'Hemant Dutta · Animated Gradient Background (YouTube & GitHub)',
    url: 'https://www.youtube.com/watch?v=DuQwzF6NPp8'
  },
  'chrome-css-wrapped-2026': {
    label: 'Chrome for Developers · CSS Wrapped 2026',
    url: 'https://developer.chrome.com/blog/css-wrapped-2026?hl=de'
  }
};

export const HACKS = [
  ...LAYOUT_HACKS,
  ...MOTION_HACKS,
  ...COLOR_HACKS,
  ...TYPOGRAPHY_HACKS,
  ...UI_HACKS,
  ...SELECTOR_HACKS,
  ...NEXT_HACKS,
  ...GIMMICK_HACKS,
  ...SHOWCASE_HACKS,
  ...NEUMORPHISM_HACKS,
  ...GRADIENT_HACKS
];
