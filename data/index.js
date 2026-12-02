import { LAYOUT_HACKS } from './hacks-layout.js';
import { MOTION_HACKS, COLOR_HACKS } from './hacks-motion-color.js';
import { TYPOGRAPHY_HACKS, UI_HACKS } from './hacks-type-ui.js';
import { SELECTOR_HACKS, NEXT_HACKS } from './hacks-selectors-next.js';

export const CATEGORIES = [
  {
    id: 'layout',
    label: 'Layout & Grid',
    icon: '📐',
    description: 'Alle 10 legendären 1-Line Layouts plus Subgrid & Container Queries.'
  },
  {
    id: 'motion',
    label: 'Animationen & Motion',
    icon: '✨',
    description: 'Scroll-Timelines, @starting-style, @property, sibling-index() & 60fps-Effekte.'
  },
  {
    id: 'colors',
    label: 'Farben & Theming',
    icon: '🎨',
    description: 'OKLCH, color-mix(), Relative Colors, light-dark(), Gradient-Borders & Auto-Kontrast.'
  },
  {
    id: 'typography',
    label: 'Typografie & Text',
    icon: '✍️',
    description: 'Ellipsis-Rezepte, Fluid Type, text-wrap: balance, margin-trim & Custom Markers.'
  },
  {
    id: 'ui',
    label: 'UI ohne JavaScript',
    icon: '🧩',
    description: 'Akkordeons, Popovers, Dialoge, Auto-Grow-Textareas & smarte Form-Validierung.'
  },
  {
    id: 'selectors',
    label: 'Selektoren & Architektur',
    icon: '🎯',
    description: ':has(), :where(), Natives Nesting, @layer, @scope & content-visibility.'
  },
  {
    id: 'next',
    label: 'Modern & Experimental',
    icon: '🚀',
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
