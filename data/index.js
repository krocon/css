import { LAYOUT_HACKS } from './hacks-layout.js?v=5';
import { MOTION_HACKS, COLOR_HACKS } from './hacks-motion-color.js?v=4';
import { TYPOGRAPHY_HACKS, UI_HACKS } from './hacks-type-ui.js?v=4';
import { SELECTOR_HACKS, NEXT_HACKS } from './hacks-selectors-next.js?v=4';
import { GIMMICK_HACKS } from './hacks-gimmicks.js?v=23';

export const CATEGORIES = [
  {
    id: 'layout',
    label: 'Layout & Grid',
    description: 'Alle 10 legendären 1-Line Layouts plus Subgrid, Container Queries & Multiple Columns.'
  },
  {
    id: 'motion',
    label: 'Animationen & Motion',
    description: 'Scroll-Timelines, @starting-style, @property, sibling-index() & 60fps-Effekte.'
  },
  {
    id: 'colors',
    label: 'Farben & Theming',
    description: 'CSS Variables (Custom Properties), light-dark(), currentColor, OKLCH, color-mix(), Relative Colors & Auto-Kontrast.'
  },
  {
    id: 'typography',
    label: 'Typografie & Text',
    description: 'Ellipsis-Rezepte, Fluid Type, text-wrap: balance, margin-trim & Custom Markers.'
  },
  {
    id: 'ui',
    label: 'UI ohne JavaScript',
    description: 'Akkordeons, Popovers, Dialoge, Auto-Grow-Textareas & smarte Form-Validierung.'
  },
  {
    id: 'selectors',
    label: 'Selektoren & Architektur',
    description: ':has(), :where(), Natives Nesting, @layer, @scope & content-visibility.'
  },
  {
    id: 'next',
    label: 'Modern & Experimental',
    description: 'Die neuesten CSS-Features aus dem CSS2-Video: corner-shape, shape(), random() & mehr.'
  },
  {
    id: 'gimmicks',
    label: 'Gimmicks',
    description: 'Verspielte CSS-Effekte, Showstopper & visuelle Spielereien ganz ohne JavaScript.'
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
  ...GIMMICK_HACKS
];
