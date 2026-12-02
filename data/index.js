import { LAYOUT_HACKS } from './hacks-layout.js?v=2';
import { MOTION_HACKS, COLOR_HACKS } from './hacks-motion-color.js?v=2';
import { TYPOGRAPHY_HACKS, UI_HACKS } from './hacks-type-ui.js?v=2';
import { SELECTOR_HACKS, NEXT_HACKS } from './hacks-selectors-next.js?v=2';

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
  }
};

export const HACKS = [
  ...LAYOUT_HACKS,
  ...MOTION_HACKS,
  ...COLOR_HACKS,
  ...TYPOGRAPHY_HACKS,
  ...UI_HACKS,
  ...SELECTOR_HACKS,
  ...NEXT_HACKS
];
