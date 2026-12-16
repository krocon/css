// ==========================================================================
// MODERN CSS GRADIENT GENERATOR (Section J Workbench)
// Inspired by Josh W. Comeau's Gradient Generator, reimagined around native
// CSS Custom Properties, `in oklch` / `in oklab` interpolation, `@property`,
// and variable-driven `color-mix()` easing curves.
// ==========================================================================
import { highlightCss } from './syntax.js?v=6';
import { t, getLang } from './i18n.js?v=38';

const PRESETS = [
  {
    id: 'lush-sunset',
    name: { de: 'Lush Sunset', en: 'Lush Sunset' },
    type: 'linear',
    space: 'oklch',
    angle: 45,
    posX: 50,
    posY: 50,
    easing: 'ease',
    cp: [0.42, 0.0, 0.58, 1.0],
    precision: 6,
    stops: [
      { color: '#2b0078', pos: 0 },
      { color: '#ffe033', pos: 100 },
    ],
  },
  {
    id: 'prism-detour',
    name: { de: 'Prism Loop', en: 'Prism Loop' },
    type: 'linear',
    space: 'oklch longer hue',
    angle: 115,
    posX: 50,
    posY: 50,
    easing: 'linear',
    cp: [0.25, 0.25, 0.75, 0.75],
    precision: 5,
    stops: [
      { color: '#ff2e93', pos: 0 },
      { color: '#00e5ff', pos: 100 },
    ],
  },
  {
    id: 'aurora',
    name: { de: 'Aurora', en: 'Aurora' },
    type: 'linear',
    space: 'oklch',
    angle: 135,
    posX: 50,
    posY: 50,
    easing: 'linear',
    cp: [0.25, 0.25, 0.75, 0.75],
    precision: 5,
    stops: [
      { color: '#0ea5e9', pos: 0 },
      { color: '#7c3aed', pos: 50 },
      { color: '#ec4899', pos: 100 },
    ],
  },
  {
    id: 'ocean-oklab',
    name: { de: 'Deep Ocean', en: 'Deep Ocean' },
    type: 'linear',
    space: 'oklab',
    angle: 160,
    posX: 50,
    posY: 50,
    easing: 'ease',
    cp: [0.42, 0.0, 0.58, 1.0],
    precision: 6,
    stops: [
      { color: '#03152e', pos: 0 },
      { color: '#0284c7', pos: 52 },
      { color: '#5eead4', pos: 100 },
    ],
  },
  {
    id: 'ember-fun',
    name: { de: 'Ember Glow', en: 'Ember Glow' },
    type: 'linear',
    space: 'oklch',
    angle: 35,
    posX: 50,
    posY: 50,
    easing: 'fun',
    cp: [0.85, 0.08, 0.18, 0.92],
    precision: 7,
    stops: [
      { color: '#1b0429', pos: 0 },
      { color: '#e11d48', pos: 52 },
      { color: '#fbbf24', pos: 100 },
    ],
  },
  {
    id: 'radial-velvet',
    name: { de: 'Velvet Orb', en: 'Velvet Orb' },
    type: 'radial',
    space: 'oklch',
    angle: 45,
    posX: 28,
    posY: 26,
    easing: 'ease',
    cp: [0.42, 0.0, 0.58, 1.0],
    precision: 6,
    stops: [
      { color: '#ff5ea8', pos: 0 },
      { color: '#5b21b6', pos: 52 },
      { color: '#090d1f', pos: 100 },
    ],
  },
  {
    id: 'holo-conic',
    name: { de: 'Holo Conic', en: 'Holo Conic' },
    type: 'conic',
    space: 'oklch',
    angle: 30,
    posX: 50,
    posY: 50,
    easing: 'linear',
    cp: [0.25, 0.25, 0.75, 0.75],
    precision: 5,
    stops: [
      { color: '#6c4dff', pos: 0 },
      { color: '#ff3e9a', pos: 25 },
      { color: '#ffab2e', pos: 50 },
      { color: '#19c9a7', pos: 75 },
      { color: '#6c4dff', pos: 100 },
    ],
  },
];

const COLOR_SPACES = [
  { id: 'oklch', label: 'OKLCH', code: 'in oklch' },
  { id: 'oklab', label: 'OKLAB', code: 'in oklab' },
  { id: 'oklch longer hue', label: 'Longer Hue', code: 'in oklch longer hue' },
  { id: 'hsl', label: 'HSL', code: 'in hsl' },
  { id: 'srgb', label: 'sRGB', code: 'in srgb' },
];

const EASING_PRESETS = {
  linear: [0.25, 0.25, 0.75, 0.75],
  ease: [0.42, 0.0, 0.58, 1.0],
  fun: [0.85, 0.08, 0.18, 0.92],
};

const COMPASS_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

const NEW_STOP_PALETTE = ['#ff3e9a', '#06b6d4', '#f59e0b', '#10b981', '#8b5cf6', '#f43f5e'];

// Persistent singleton state across language switches & re-renders
const studioState = {
  presetIdx: 0,
  type: PRESETS[0].type,
  space: PRESETS[0].space,
  angle: PRESETS[0].angle,
  posX: PRESETS[0].posX,
  posY: PRESETS[0].posY,
  easing: PRESETS[0].easing, // 'linear' | 'ease' | 'fun' | 'custom'
  cp: [...PRESETS[0].cp],
  precision: PRESETS[0].precision,
  stops: PRESETS[0].stops.map((s) => ({ ...s })),
  compareSrgb: false,
  codeMode: 'vars', // 'vars' | 'property' | 'compact'
  fallbackWrap: false,
  wheelTicks: 0,
};

// ==========================================================================
// CUBIC BEZIER MATH (x(t) -> solve t -> y(t))
// ==========================================================================
function cubicVal(a1, a2, tVal) {
  const mt = 1 - tVal;
  return 3 * mt * mt * tVal * a1 + 3 * mt * tVal * tVal * a2 + tVal * tVal * tVal;
}

function cubicDeriv(a1, a2, tVal) {
  const mt = 1 - tVal;
  return 3 * mt * mt * a1 + 6 * mt * tVal * (a2 - a1) + 3 * tVal * tVal * (1 - a2);
}

function evaluateCubicBezier(x, x1, y1, x2, y2) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let u = x;
  for (let i = 0; i < 6; i++) {
    const err = cubicVal(x1, x2, u) - x;
    if (Math.abs(err) < 1e-5) break;
    const d = cubicDeriv(x1, x2, u);
    if (Math.abs(d) < 1e-6) break;
    u = Math.max(0, Math.min(1, u - err / d));
  }
  return Math.max(0, Math.min(1, cubicVal(y1, y2, u)));
}

function isLinearCurve(state) {
  if (state.easing === 'linear') return true;
  const [x1, y1, x2, y2] = state.cp;
  return Math.abs(x1 - y1) < 0.025 && Math.abs(x2 - y2) < 0.025;
}

function distributeStopPositions(stops) {
  const n = stops.length;
  if (n <= 1) return;
  stops.forEach((s, i) => {
    s.pos = Math.round((i / (n - 1)) * 100);
  });
}

function hslToHex(h, s, l) {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l / 100 - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function normalizeHex(val, fallback) {
  const cleaned = String(val || '').trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cleaned)) return cleaned.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(cleaned)) {
    return (
      '#' +
      cleaned
        .slice(1)
        .split('')
        .map((c) => c + c)
        .join('')
        .toLowerCase()
    );
  }
  return fallback;
}

function fmtPct(val) {
  const r = Math.round(val * 10) / 10;
  return Number.isInteger(r) ? `${r}%` : `${r.toFixed(1)}%`;
}

// ==========================================================================
// GRADIENT EXPRESSION & CODE GENERATORS (100% CSS-Variable Powered!)
// ==========================================================================
function buildColorMixSpace(space) {
  // color-mix() accepts oklch/oklab/hsl/srgb (and optional hue method for polar spaces)
  return `in ${space}`;
}

function buildStopList(state, { useVars = true, overrideSpace = null } = {}) {
  const stops = state.stops;
  const linear = isLinearCurve(state);
  const space = overrideSpace || state.space;

  if (linear) {
    return stops.map((s, i) => {
      const col = useVars ? `var(--grad-c${i + 1})` : s.color;
      return `${col} ${fmtPct(s.pos)}`;
    });
  }

  // Eased transitions via CSS color-mix()!
  // Because each intermediate stop references var(--grad-cN), editing a single
  // root custom property dynamically updates every eased midpoint in the browser.
  const mixSpace = buildColorMixSpace(space);
  const steps = Math.max(2, Math.min(10, Number(state.precision) || 6));
  const [x1, y1, x2, y2] = state.cp;
  const out = [];

  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    const colA = useVars ? `var(--grad-c${i + 1})` : a.color;
    const colB = useVars ? `var(--grad-c${i + 2})` : b.color;

    if (i === 0) {
      out.push(`${colA} ${fmtPct(a.pos)}`);
    }

    for (let step = 1; step < steps; step++) {
      const frac = step / steps;
      const eased = evaluateCubicBezier(frac, x1, y1, x2, y2);
      const pos = a.pos + (b.pos - a.pos) * frac;
      const weightB = Math.round(eased * 1000) / 10;
      if (weightB <= 0.1) {
        out.push(`${colA} ${fmtPct(pos)}`);
      } else if (weightB >= 99.9) {
        out.push(`${colB} ${fmtPct(pos)}`);
      } else {
        out.push(`color-mix(${mixSpace}, ${colA}, ${colB} ${fmtPct(weightB)}) ${fmtPct(pos)}`);
      }
    }

    out.push(`${colB} ${fmtPct(b.pos)}`);
  }

  return out;
}

function buildGradientExpression(state, { useVars = true, overrideSpace = null, multiline = true, useSpaceVar = false } = {}) {
  const space = overrideSpace || state.space;
  const spaceClause = useSpaceVar ? ' var(--grad-space)' : ` in ${space}`;
  const stops = buildStopList(state, { useVars, overrideSpace });
  const sep = multiline ? ',\n    ' : ', ';
  const lead = multiline ? '\n    ' : '';
  const tail = multiline ? '\n  ' : '';

  if (state.type === 'radial') {
    const pos = useVars ? 'at var(--grad-x) var(--grad-y)' : `at ${state.posX}% ${state.posY}%`;
    const head = `circle ${pos}${spaceClause}`;
    return `radial-gradient(${lead}${head},${multiline ? '\n    ' : ' '}${stops.join(sep)}${tail})`;
  }

  if (state.type === 'conic') {
    const from = useVars ? 'from var(--grad-angle)' : `from ${state.angle}deg`;
    const pos = useVars ? 'at var(--grad-x) var(--grad-y)' : `at ${state.posX}% ${state.posY}%`;
    const head = `${from} ${pos}${spaceClause}`;
    return `conic-gradient(${lead}${head},${multiline ? '\n    ' : ' '}${stops.join(sep)}${tail})`;
  }

  // linear
  const ang = useVars ? 'var(--grad-angle)' : `${state.angle}deg`;
  const head = `${ang}${spaceClause}`;
  return `linear-gradient(${lead}${head},${multiline ? '\n    ' : ' '}${stops.join(sep)}${tail})`;
}

function buildCssCodeOutput(state) {
  const stops = state.stops;
  const isCompact = state.codeMode === 'compact';
  const isProperty = state.codeMode === 'property';
  const linear = isLinearCurve(state);

  if (isCompact) {
    const expr = buildGradientExpression(state, { useVars: false, multiline: !linear || stops.length > 2 });
    return `.gradient {\n  background-image: ${expr};\n}`;
  }

  const lines = [];

  if (isProperty) {
    if (state.type !== 'radial') {
      lines.push(
        `@property --grad-angle {\n  syntax: "<angle>";\n  initial-value: ${state.angle}deg;\n  inherits: false;\n}`
      );
    }
    stops.forEach((s, i) => {
      lines.push(
        `@property --grad-c${i + 1} {\n  syntax: "<color>";\n  initial-value: ${s.color};\n  inherits: false;\n}`
      );
    });
    lines.push('');
  }

  const rootVars = [];
  if (state.type !== 'radial') {
    rootVars.push(`  --grad-angle: ${state.angle}deg;`);
  }
  if (state.type !== 'linear') {
    rootVars.push(`  --grad-x: ${state.posX}%;`);
    rootVars.push(`  --grad-y: ${state.posY}%;`);
  }
  stops.forEach((s, i) => {
    rootVars.push(`  --grad-c${i + 1}: ${s.color};`);
  });

  if (state.fallbackWrap) {
    rootVars.push(`  --grad-space: ; /* Fallback: sRGB */`);
  }

  lines.push(`:root {\n${rootVars.join('\n')}\n}`);

  if (state.fallbackWrap) {
    lines.push('');
    lines.push(
      `@supports (background: linear-gradient(in ${state.space}, #000, #fff)) {\n  :root {\n    --grad-space: in ${state.space};\n  }\n}`
    );
  }

  lines.push('');
  const expr = buildGradientExpression(state, {
    useVars: true,
    multiline: true,
    useSpaceVar: state.fallbackWrap,
  });

  const transitionHint = isProperty
    ? `\n  transition: ${state.type !== 'radial' ? '--grad-angle 0.6s ease, ' : ''}--grad-c1 0.5s ease, --grad-c2 0.5s ease;`
    : '';

  lines.push(`.gradient {\n  background-image: ${expr};${transitionHint}\n}`);
  return lines.join('\n');
}

// ==========================================================================
// DOM COMPONENT BUILDER
// ==========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createGradientStudio({ copyText, showToast }) {
  const lang = getLang();
  const root = document.createElement('section');
  root.className = 'grad-studio';
  root.id = 'gradient-studio';
  root.setAttribute('aria-labelledby', 'grad-studio-title');

  // Build 18 vertical bars for Josh-Comeau-inspired 3D knurled thumbwheel
  const wheelBars = Array.from({ length: 18 }, (_, i) => {
    const norm = (i / 17) * 2 - 1; // -1 .. +1
    const scale = Math.max(0.22, Math.cos(norm * (Math.PI / 2.25)));
    const opacity = (0.18 + scale * 0.82).toFixed(2);
    return `<span class="grad-wheel-bar" style="--bar-scale:${scale.toFixed(2)};--bar-op:${opacity}"></span>`;
  }).join('');

  root.innerHTML = `
    <div class="grad-studio-grid">
      <!-- LEFT COLUMN: STICKY LIVE PREVIEW -->
      <div class="grad-preview-col">
        <div class="grad-preview-card">
          <div class="grad-preview-bar">
            <span class="grad-preview-badge">
              <span class="live-dot" aria-hidden="true"></span>
              <span data-role="preview-summary">linear · in oklch · 45deg</span>
            </span>
            <div class="grad-preview-actions">
              <button type="button" class="mini-btn" data-action="compare-srgb" aria-pressed="${studioState.compareSrgb}" title="${escapeHtml(t('gradCompareTitle'))}">
                ${escapeHtml(t('gradCompareSrgb'))}
              </button>
              <button type="button" class="mini-btn" data-action="share-studio" title="${escapeHtml(t('linkTitle'))}">
                Link
              </button>
            </div>
          </div>

          <div class="grad-stage-frame">
            <div class="grad-stage-surface" data-role="preview-main"></div>
            <div class="grad-stage-compare" data-role="preview-compare" hidden>
              <span class="grad-compare-tag is-modern" data-role="compare-label-modern">in oklch</span>
              <div class="grad-compare-srgb" data-role="preview-srgb">
                <span class="grad-compare-tag is-legacy">in srgb (classic)</span>
              </div>
            </div>
          </div>

          <!-- Curated Presets Strip -->
          <div class="grad-presets-strip" role="group" aria-label="${escapeHtml(t('gradPresetsAria'))}">
            ${PRESETS.map(
              (p, idx) => `
              <button
                type="button"
                class="grad-preset-pill ${idx === studioState.presetIdx ? 'is-active' : ''}"
                data-preset-idx="${idx}"
                title="${escapeHtml(p.name[lang] || p.name.de)}"
              >
                <span class="grad-preset-dot" style="background:linear-gradient(135deg in ${p.space}, ${p.stops.map((s) => s.color).join(', ')})"></span>
                <span>${escapeHtml(p.name[lang] || p.name.de)}</span>
              </button>`
            ).join('')}
          </div>
        </div>
      </div>

      <!-- RIGHT COLUMN: CONTROLS + LIVE CSS VARIABLES CODE -->
      <div class="grad-controls-col">
        <header class="grad-controls-head">
          <button type="button" class="grad-thumbwheel" data-action="next-preset" title="${escapeHtml(t('gradWheelTitle'))}" aria-label="${escapeHtml(t('gradWheelTitle'))}">
            <span class="grad-wheel-track" data-role="wheel-track">${wheelBars}</span>
          </button>
          <div class="grad-head-copy">
            <div class="grad-head-eyebrow">
              <span class="hack-num">J0</span>
              <span class="badge-support" data-level="newly">Baseline Newly · CSS Variables</span>
            </div>
            <h3 id="grad-studio-title" class="grad-studio-title">${escapeHtml(t('gradTitle'))}</h3>
            <p class="grad-studio-lead">${escapeHtml(t('gradLead'))}</p>
          </div>
        </header>

        <!-- 1. COLORS (5-Slot Swatch Row + Actions) -->
        <div class="grad-group">
          <div class="grad-group-head">
            <span class="grad-label">${escapeHtml(t('gradColors'))}</span>
            <div class="grad-inline-actions">
              <button type="button" class="mini-btn" data-action="reverse-stops" title="${escapeHtml(t('gradReverseTitle'))}">⇄ ${escapeHtml(t('gradReverse'))}</button>
              <button type="button" class="mini-btn" data-action="randomize" title="${escapeHtml(t('gradRandomTitle'))}">✦ ${escapeHtml(t('gradRandom'))}</button>
            </div>
          </div>
          <div class="grad-slots" data-role="color-slots"></div>
        </div>

        <!-- 2. GRADIENT TYPE & COLOR INTERPOLATION SPACE -->
        <div class="grad-row-type-space">
          <div class="grad-group">
            <div class="grad-group-head">
              <span class="grad-label">${escapeHtml(t('gradType'))}</span>
            </div>
            <div class="grad-seg-group" role="radiogroup" aria-label="${escapeHtml(t('gradType'))}" data-role="type-group">
              <button type="button" class="grad-seg-btn" data-type="linear" role="radio" aria-checked="false">Linear</button>
              <button type="button" class="grad-seg-btn" data-type="radial" role="radio" aria-checked="false">Radial</button>
              <button type="button" class="grad-seg-btn" data-type="conic" role="radio" aria-checked="false">Conic</button>
            </div>
          </div>

          <div class="grad-group">
            <div class="grad-group-head">
              <span class="grad-label">${escapeHtml(t('gradColorSpace'))}</span>
              <span class="grad-value-pill" data-role="space-hint">in oklch</span>
            </div>
            <div class="grad-space-grid" role="radiogroup" aria-label="${escapeHtml(t('gradColorSpace'))}" data-role="space-group">
              ${COLOR_SPACES.map(
                (sp) => `
                <button type="button" class="grad-space-btn" data-space="${escapeHtml(sp.id)}" role="radio" aria-checked="false">
                  ${escapeHtml(sp.label)}
                </button>`
              ).join('')}
            </div>
          </div>
        </div>

        <!-- 3. ANGLE DIAL / ORIGIN PAD + CUBIC-BEZIER EASING CURVE -->
        <div class="grad-row-geometry">
          <!-- Angle Dial (Linear/Conic) & Origin Pad (Radial/Conic) -->
          <div class="grad-group grad-geom-card">
            <div class="grad-group-head">
              <span class="grad-label" data-role="geom-label">${escapeHtml(t('gradAngle'))}</span>
              <span class="grad-value-pill" data-role="geom-readout">45deg</span>
            </div>

            <div class="grad-dial-wrap" data-role="dial-wrap">
              <div
                class="grad-dial"
                data-role="angle-dial"
                role="slider"
                tabindex="0"
                aria-label="${escapeHtml(t('gradAngle'))}"
                aria-valuemin="0"
                aria-valuemax="360"
                aria-valuenow="${studioState.angle}"
              >
                <span class="grad-dial-ring"></span>
                <span class="grad-dial-cross" aria-hidden="true"></span>
                <span class="grad-dial-needle" data-role="dial-needle"></span>
                <span class="grad-dial-dot" aria-hidden="true"></span>
              </div>
              <div class="grad-compass-row" role="group" aria-label="${escapeHtml(t('gradQuickAngles'))}">
                ${COMPASS_ANGLES.map(
                  (deg) => `<button type="button" class="grad-tick-btn" data-angle="${deg}">${deg}°</button>`
                ).join('')}
              </div>
            </div>

            <div class="grad-origin-wrap" data-role="origin-wrap" hidden>
              <div class="grad-origin-pad" data-role="origin-pad" tabindex="0" role="application" aria-label="${escapeHtml(t('gradOrigin'))}">
                <span class="grad-origin-handle" data-role="origin-handle"></span>
              </div>
              <div class="grad-origin-presets">
                <button type="button" class="grad-tick-btn" data-origin="50,50">Center</button>
                <button type="button" class="grad-tick-btn" data-origin="25,25">Top-Left</button>
                <button type="button" class="grad-tick-btn" data-origin="75,25">Top-Right</button>
                <button type="button" class="grad-tick-btn" data-origin="50,85">Bottom</button>
              </div>
            </div>
          </div>

          <!-- Cubic-Bezier Easing Curve via color-mix() -->
          <div class="grad-group grad-geom-card">
            <div class="grad-group-head">
              <span class="grad-label">${escapeHtml(t('gradEasing'))}</span>
              <span class="grad-value-pill" data-role="easing-badge">color-mix()</span>
            </div>

            <div class="grad-curve-box" data-role="curve-box">
              <svg class="grad-curve-svg" viewBox="0 0 140 140" aria-hidden="true">
                <line class="grad-curve-diag" x1="12" y1="128" x2="128" y2="12" />
                <line class="grad-curve-tangent" data-role="tan-1" x1="12" y1="128" x2="60" y2="128" />
                <line class="grad-curve-tangent" data-role="tan-2" x1="128" y1="12" x2="80" y2="12" />
                <path class="grad-curve-path" data-role="curve-path" d="M 12 128 C 60 128, 80 12, 128 12" />
              </svg>
              <button type="button" class="grad-curve-handle" data-handle="1" aria-label="${escapeHtml(t('gradHandle1'))}"></button>
              <button type="button" class="grad-curve-handle" data-handle="2" aria-label="${escapeHtml(t('gradHandle2'))}"></button>
            </div>

            <div class="grad-easing-presets" role="group" aria-label="${escapeHtml(t('gradEasing'))}">
              <button type="button" class="grad-tick-btn" data-easing="linear">Linear</button>
              <button type="button" class="grad-tick-btn" data-easing="ease">Ease</button>
              <button type="button" class="grad-tick-btn" data-easing="fun">Fun</button>
            </div>

            <label class="grad-precision-row" data-role="precision-row">
              <span>${escapeHtml(t('gradPrecision'))}</span>
              <input type="range" min="2" max="10" step="1" value="${studioState.precision}" data-role="precision-slider">
              <strong data-role="precision-val">${studioState.precision}</strong>
            </label>
          </div>
        </div>

        <!-- 4. GENERATED CSS CODE OUTPUT -->
        <div class="grad-code-panel">
          <div class="grad-code-bar">
            <div class="grad-code-tabs" role="tablist" aria-label="${escapeHtml(t('gradCodeFormat'))}">
              <button type="button" class="editor-tab" data-code-mode="vars" role="tab">CSS Variables</button>
              <button type="button" class="editor-tab" data-code-mode="property" role="tab">@property</button>
              <button type="button" class="editor-tab" data-code-mode="compact" role="tab">${escapeHtml(t('gradCompact'))}</button>
            </div>
            <div class="grad-code-actions">
              <label class="grad-fallback-toggle" data-role="fallback-wrap-label" title="${escapeHtml(t('gradFallbackTitle'))}">
                <input type="checkbox" data-role="fallback-check" ${studioState.fallbackWrap ? 'checked' : ''}>
                <span>@supports</span>
              </label>
              <button type="button" class="mini-btn is-accent" data-action="copy-grad-css">${escapeHtml(t('copyCss'))}</button>
            </div>
          </div>
          <pre class="grad-code-pre"><code data-role="code-output"></code></pre>
        </div>

        <footer class="grad-studio-footer">
          <span class="grad-studio-note">${escapeHtml(t('gradNote'))}</span>
          <span class="hack-source">
            ${escapeHtml(t('gradInspiredBy'))}: <strong>Josh W. Comeau</strong> —
            <a href="https://www.joshwcomeau.com/gradient-generator/" target="_blank" rel="noopener noreferrer">
              https://www.joshwcomeau.com/gradient-generator/ <span aria-hidden="true">↗</span>
            </a>
          </span>
        </footer>
      </div>
    </div>
  `;

  // ========================================================================
  // REFERENCES
  // ========================================================================
  const refs = {
    previewMain: root.querySelector('[data-role="preview-main"]'),
    previewCompare: root.querySelector('[data-role="preview-compare"]'),
    previewSrgb: root.querySelector('[data-role="preview-srgb"]'),
    compareLabelModern: root.querySelector('[data-role="compare-label-modern"]'),
    previewSummary: root.querySelector('[data-role="preview-summary"]'),
    compareBtn: root.querySelector('[data-action="compare-srgb"]'),
    shareBtn: root.querySelector('[data-action="share-studio"]'),
    wheelBtn: root.querySelector('[data-action="next-preset"]'),
    wheelTrack: root.querySelector('[data-role="wheel-track"]'),
    colorSlots: root.querySelector('[data-role="color-slots"]'),
    typeBtns: root.querySelectorAll('[data-type]'),
    spaceBtns: root.querySelectorAll('[data-space]'),
    spaceHint: root.querySelector('[data-role="space-hint"]'),
    geomLabel: root.querySelector('[data-role="geom-label"]'),
    geomReadout: root.querySelector('[data-role="geom-readout"]'),
    dialWrap: root.querySelector('[data-role="dial-wrap"]'),
    angleDial: root.querySelector('[data-role="angle-dial"]'),
    dialNeedle: root.querySelector('[data-role="dial-needle"]'),
    angleTickBtns: root.querySelectorAll('[data-angle]'),
    originWrap: root.querySelector('[data-role="origin-wrap"]'),
    originPad: root.querySelector('[data-role="origin-pad"]'),
    originHandle: root.querySelector('[data-role="origin-handle"]'),
    originPresetBtns: root.querySelectorAll('[data-origin]'),
    curveBox: root.querySelector('[data-role="curve-box"]'),
    curvePath: root.querySelector('[data-role="curve-path"]'),
    tan1: root.querySelector('[data-role="tan-1"]'),
    tan2: root.querySelector('[data-role="tan-2"]'),
    handle1: root.querySelector('[data-handle="1"]'),
    handle2: root.querySelector('[data-handle="2"]'),
    easingBtns: root.querySelectorAll('[data-easing]'),
    easingBadge: root.querySelector('[data-role="easing-badge"]'),
    precisionRow: root.querySelector('[data-role="precision-row"]'),
    precisionSlider: root.querySelector('[data-role="precision-slider"]'),
    precisionVal: root.querySelector('[data-role="precision-val"]'),
    codeModeBtns: root.querySelectorAll('[data-code-mode]'),
    fallbackLabel: root.querySelector('[data-role="fallback-wrap-label"]'),
    fallbackCheck: root.querySelector('[data-role="fallback-check"]'),
    copyCssBtn: root.querySelector('[data-action="copy-grad-css"]'),
    codeOutput: root.querySelector('[data-role="code-output"]'),
    presetBtns: root.querySelectorAll('[data-preset-idx]'),
  };

  let lastGeneratedCss = '';

  // ========================================================================
  // RENDER FUNCTIONS
  // ========================================================================
  function applyPreviewVariables() {
    const s = studioState;
    // Set actual live CSS Custom Properties directly on the preview surface!
    const targets = [refs.previewMain, refs.previewSrgb];
    targets.forEach((node) => {
      node.style.setProperty('--grad-angle', `${s.angle}deg`);
      node.style.setProperty('--grad-x', `${s.posX}%`);
      node.style.setProperty('--grad-y', `${s.posY}%`);
      for (let i = 0; i < 5; i++) {
        if (s.stops[i]) {
          node.style.setProperty(`--grad-c${i + 1}`, s.stops[i].color);
        } else {
          node.style.removeProperty(`--grad-c${i + 1}`);
        }
      }
    });

    const modernExpr = buildGradientExpression(s, { useVars: true, multiline: false });
    refs.previewMain.style.backgroundImage = modernExpr;

    // Classic sRGB comparison (linear stops, in srgb — shows the classic Gray Dead Zone!)
    const srgbExpr = buildGradientExpression(
      { ...s, easing: 'linear', cp: EASING_PRESETS.linear },
      { useVars: true, overrideSpace: 'srgb', multiline: false }
    );
    refs.previewSrgb.style.backgroundImage = srgbExpr;
    refs.compareLabelModern.textContent = `in ${s.space}${isLinearCurve(s) ? '' : ' · color-mix()'}`;

    const geomSummary =
      s.type === 'radial'
        ? `at ${s.posX}% ${s.posY}%`
        : s.type === 'conic'
          ? `${s.angle}deg · at ${s.posX}% ${s.posY}%`
          : `${s.angle}deg`;
    refs.previewSummary.textContent = `${s.type} · in ${s.space} · ${geomSummary}`;
  }

  function renderColorSlots() {
    const stops = studioState.stops;
    const canDelete = stops.length > 2;
    const html = [];

    for (let i = 0; i < 5; i++) {
      const stop = stops[i];
      if (stop) {
        html.push(`
          <div class="grad-slot is-filled" data-stop-idx="${i}">
            <div class="grad-swatch-wrap" style="--swatch-color:${escapeHtml(stop.color)}">
              <input
                type="color"
                class="grad-color-native"
                value="${escapeHtml(stop.color)}"
                data-stop-color="${i}"
                aria-label="${escapeHtml(t('gradStopColorAria', { n: i + 1 }))}"
              >
              <span class="grad-swatch-var">--grad-c${i + 1}</span>
              ${
                canDelete
                  ? `<button type="button" class="grad-slot-remove" data-remove-stop="${i}" aria-label="${escapeHtml(t('gradRemoveStop'))}" title="${escapeHtml(t('gradRemoveStop'))}">×</button>`
                  : ''
              }
            </div>
            <input
              type="text"
              class="grad-hex-input"
              value="${escapeHtml(stop.color.toUpperCase())}"
              maxlength="7"
              spellcheck="false"
              data-stop-hex="${i}"
              aria-label="${escapeHtml(t('gradStopHexAria', { n: i + 1 }))}"
            >
            <div class="grad-pos-mini">
              <input
                type="range"
                min="0"
                max="100"
                value="${stop.pos}"
                data-stop-pos="${i}"
                aria-label="${escapeHtml(t('gradStopPosAria', { n: i + 1 }))}"
              >
              <span>${stop.pos}%</span>
            </div>
          </div>
        `);
      } else if (i === stops.length) {
        html.push(`
          <button type="button" class="grad-slot grad-slot-add" data-action="add-stop" aria-label="${escapeHtml(t('gradAddStop'))}" title="${escapeHtml(t('gradAddStop'))}">
            <span class="grad-slot-plus" aria-hidden="true">+</span>
            <span class="grad-slot-add-label">${escapeHtml(t('gradAddStopShort'))}</span>
          </button>
        `);
      } else {
        html.push(`<div class="grad-slot is-empty" aria-hidden="true"></div>`);
      }
    }

    refs.colorSlots.innerHTML = html.join('');
  }

  function updateCurveVisual() {
    const [x1, y1, x2, y2] = studioState.cp;
    // Map [0..1] into SVG viewBox [12..128] (y inverted: 0 at bottom 128, 1 at top 12)
    const pad = 12;
    const span = 116;
    const sx1 = pad + x1 * span;
    const sy1 = pad + (1 - y1) * span;
    const sx2 = pad + x2 * span;
    const sy2 = pad + (1 - y2) * span;

    refs.curvePath.setAttribute('d', `M ${pad} ${pad + span} C ${sx1.toFixed(1)} ${sy1.toFixed(1)}, ${sx2.toFixed(1)} ${sy2.toFixed(1)}, ${pad + span} ${pad}`);
    refs.tan1.setAttribute('x2', sx1.toFixed(1));
    refs.tan1.setAttribute('y2', sy1.toFixed(1));
    refs.tan2.setAttribute('x2', sx2.toFixed(1));
    refs.tan2.setAttribute('y2', sy2.toFixed(1));

    refs.handle1.style.left = `${(sx1 / 140) * 100}%`;
    refs.handle1.style.top = `${(sy1 / 140) * 100}%`;
    refs.handle2.style.left = `${(sx2 / 140) * 100}%`;
    refs.handle2.style.top = `${(sy2 / 140) * 100}%`;

    const linear = isLinearCurve(studioState);
    refs.easingBadge.textContent = linear ? t('gradNativeOneLine') : `color-mix() · ${studioState.precision}×`;
    refs.precisionSlider.disabled = linear;
    refs.precisionRow.classList.toggle('is-disabled', linear);
    refs.precisionVal.textContent = linear ? '—' : String(studioState.precision);

    refs.easingBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.easing === studioState.easing);
    });
  }

  function updateGeometryVisual() {
    const s = studioState;
    const isRadial = s.type === 'radial';
    refs.dialWrap.hidden = isRadial;
    refs.originWrap.hidden = !isRadial;

    if (isRadial) {
      refs.geomLabel.textContent = t('gradOrigin');
      refs.geomReadout.textContent = `at ${s.posX}% ${s.posY}%`;
      refs.originHandle.style.left = `${s.posX}%`;
      refs.originHandle.style.top = `${s.posY}%`;
    } else {
      refs.geomLabel.textContent = t('gradAngle');
      refs.geomReadout.textContent = `${s.angle}deg`;
      refs.dialNeedle.style.transform = `rotate(${s.angle}deg)`;
      refs.angleDial.setAttribute('aria-valuenow', String(s.angle));
      refs.angleTickBtns.forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.angle) === s.angle);
      });
    }
  }

  function updateCodeOutput() {
    lastGeneratedCss = buildCssCodeOutput(studioState);
    refs.codeOutput.innerHTML = highlightCss(lastGeneratedCss);

    refs.codeModeBtns.forEach((btn) => {
      const active = btn.dataset.codeMode === studioState.codeMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const isCompact = studioState.codeMode === 'compact';
    refs.fallbackLabel.hidden = isCompact;
    refs.fallbackCheck.checked = studioState.fallbackWrap;
  }

  function syncAll({ rebuildSlots = false } = {}) {
    if (rebuildSlots) renderColorSlots();

    refs.typeBtns.forEach((btn) => {
      const active = btn.dataset.type === studioState.type;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    refs.spaceBtns.forEach((btn) => {
      const active = btn.dataset.space === studioState.space;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });
    refs.spaceHint.textContent = `in ${studioState.space}`;

    refs.presetBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.presetIdx) === studioState.presetIdx);
    });

    refs.previewCompare.hidden = !studioState.compareSrgb;
    refs.compareBtn.classList.toggle('is-accent', studioState.compareSrgb);
    refs.compareBtn.setAttribute('aria-pressed', String(studioState.compareSrgb));

    updateGeometryVisual();
    updateCurveVisual();
    applyPreviewVariables();
    updateCodeOutput();
  }

  function loadPreset(idx) {
    const p = PRESETS[((idx % PRESETS.length) + PRESETS.length) % PRESETS.length];
    studioState.presetIdx = PRESETS.indexOf(p);
    studioState.type = p.type;
    studioState.space = p.space;
    studioState.angle = p.angle;
    studioState.posX = p.posX;
    studioState.posY = p.posY;
    studioState.easing = p.easing;
    studioState.cp = [...p.cp];
    studioState.precision = p.precision;
    studioState.stops = p.stops.map((s) => ({ ...s }));
    syncAll({ rebuildSlots: true });
  }

  // ========================================================================
  // EVENT HANDLERS
  // ========================================================================
  // 1. Thumbwheel cycles presets
  refs.wheelBtn.addEventListener('click', () => {
    studioState.wheelTicks += 1;
    refs.wheelTrack.style.setProperty('--wheel-shift', `${(studioState.wheelTicks % 3) * -4}px`);
    refs.wheelBtn.classList.remove('is-spinning');
    void refs.wheelBtn.offsetWidth;
    refs.wheelBtn.classList.add('is-spinning');
    loadPreset((studioState.presetIdx + 1) % PRESETS.length);
  });

  // 2. Preset pills
  refs.presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      loadPreset(Number(btn.dataset.presetIdx));
    });
  });

  // 3. Compare sRGB toggle
  refs.compareBtn.addEventListener('click', () => {
    studioState.compareSrgb = !studioState.compareSrgb;
    syncAll();
  });

  // 4. Share direct link to #gradient-studio
  refs.shareBtn.addEventListener('click', () => {
    const url = `${location.origin}${location.pathname}#gradient-studio`;
    history.replaceState(null, '', '#gradient-studio');
    copyText(url, t('directLink'), refs.shareBtn);
  });

  // 5. Color slot delegation (native picker, hex text, position slider, add, remove)
  refs.colorSlots.addEventListener('input', (e) => {
    const colorInput = e.target.closest('[data-stop-color]');
    if (colorInput) {
      const idx = Number(colorInput.dataset.stopColor);
      const val = colorInput.value.toLowerCase();
      studioState.stops[idx].color = val;
      studioState.presetIdx = -1;
      const slot = colorInput.closest('.grad-slot');
      slot?.querySelector('.grad-swatch-wrap')?.style.setProperty('--swatch-color', val);
      const hexInput = slot?.querySelector('[data-stop-hex]');
      if (hexInput) hexInput.value = val.toUpperCase();
      applyPreviewVariables();
      updateCodeOutput();
      refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
      return;
    }

    const hexInput = e.target.closest('[data-stop-hex]');
    if (hexInput) {
      const idx = Number(hexInput.dataset.stopHex);
      const candidate = normalizeHex(hexInput.value, null);
      if (candidate) {
        studioState.stops[idx].color = candidate;
        studioState.presetIdx = -1;
        const slot = hexInput.closest('.grad-slot');
        slot?.querySelector('.grad-swatch-wrap')?.style.setProperty('--swatch-color', candidate);
        const nativeInput = slot?.querySelector('[data-stop-color]');
        if (nativeInput) nativeInput.value = candidate;
        applyPreviewVariables();
        updateCodeOutput();
        refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
      }
      return;
    }

    const posInput = e.target.closest('[data-stop-pos]');
    if (posInput) {
      const idx = Number(posInput.dataset.stopPos);
      const val = Number(posInput.value);
      studioState.stops[idx].pos = val;
      studioState.presetIdx = -1;
      const labelSpan = posInput.parentElement?.querySelector('span');
      if (labelSpan) labelSpan.textContent = `${val}%`;
      applyPreviewVariables();
      updateCodeOutput();
      refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
    }
  });

  refs.colorSlots.addEventListener('change', (e) => {
    const hexInput = e.target.closest('[data-stop-hex]');
    if (hexInput) {
      const idx = Number(hexInput.dataset.stopHex);
      hexInput.value = studioState.stops[idx].color.toUpperCase();
    }
  });

  refs.colorSlots.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-stop]');
    if (removeBtn) {
      if (studioState.stops.length <= 2) return;
      const idx = Number(removeBtn.dataset.removeStop);
      studioState.stops.splice(idx, 1);
      distributeStopPositions(studioState.stops);
      studioState.presetIdx = -1;
      syncAll({ rebuildSlots: true });
      return;
    }

    const addBtn = e.target.closest('[data-action="add-stop"]');
    if (addBtn) {
      if (studioState.stops.length >= 5) return;
      const nextColor = NEW_STOP_PALETTE[studioState.stops.length % NEW_STOP_PALETTE.length];
      studioState.stops.push({ color: nextColor, pos: 100 });
      distributeStopPositions(studioState.stops);
      studioState.presetIdx = -1;
      syncAll({ rebuildSlots: true });
    }
  });

  // 6. Reverse & Randomize
  root.querySelector('[data-action="reverse-stops"]').addEventListener('click', () => {
    studioState.stops.reverse();
    studioState.stops.forEach((s) => {
      s.pos = 100 - s.pos;
    });
    studioState.presetIdx = -1;
    syncAll({ rebuildSlots: true });
  });

  root.querySelector('[data-action="randomize"]').addEventListener('click', () => {
    const baseHue = Math.floor(Math.random() * 360);
    const spread = 85 + Math.floor(Math.random() * 120);
    const count = Math.random() > 0.55 ? 3 : 2;
    const stops = [];
    for (let i = 0; i < count; i++) {
      const h = (baseHue + i * spread) % 360;
      const s = 74 + Math.floor(Math.random() * 20);
      const l = i === 0 ? 22 + Math.floor(Math.random() * 24) : 52 + Math.floor(Math.random() * 26);
      stops.push({ color: hslToHex(h, s, l), pos: Math.round((i / (count - 1)) * 100) });
    }
    studioState.stops = stops;
    studioState.angle = COMPASS_ANGLES[Math.floor(Math.random() * COMPASS_ANGLES.length)];
    studioState.space = Math.random() > 0.2 ? 'oklch' : 'oklab';
    studioState.presetIdx = -1;
    syncAll({ rebuildSlots: true });
  });

  // 7. Type & Space segmented radios
  refs.typeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.type = btn.dataset.type;
      studioState.presetIdx = -1;
      syncAll();
    });
  });

  refs.spaceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.space = btn.dataset.space;
      studioState.presetIdx = -1;
      syncAll();
    });
  });

  // 8. Interactive Angle Dial (pointer drag + keyboard arrows)
  function updateAngleFromPointer(clientX, clientY) {
    const rect = refs.angleDial.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // CSS gradient angle: 0deg = up (north), 90deg = right (east)
    const rad = Math.atan2(clientX - cx, -(clientY - cy));
    let deg = Math.round((rad * 180) / Math.PI);
    if (deg < 0) deg += 360;
    studioState.angle = deg % 360;
    studioState.presetIdx = -1;
    updateGeometryVisual();
    applyPreviewVariables();
    updateCodeOutput();
    refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
  }

  let dialDragging = false;
  refs.angleDial.addEventListener('pointerdown', (e) => {
    dialDragging = true;
    refs.angleDial.setPointerCapture(e.pointerId);
    updateAngleFromPointer(e.clientX, e.clientY);
  });
  refs.angleDial.addEventListener('pointermove', (e) => {
    if (!dialDragging) return;
    updateAngleFromPointer(e.clientX, e.clientY);
  });
  const stopDial = () => {
    dialDragging = false;
  };
  refs.angleDial.addEventListener('pointerup', stopDial);
  refs.angleDial.addEventListener('pointercancel', stopDial);

  refs.angleDial.addEventListener('keydown', (e) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      studioState.angle = (studioState.angle + step) % 360;
      syncAll();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      studioState.angle = (studioState.angle - step + 360) % 360;
      syncAll();
    }
  });

  refs.angleTickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.angle = Number(btn.dataset.angle);
      studioState.presetIdx = -1;
      syncAll();
    });
  });

  // 9. Interactive Radial Origin Pad
  function updateOriginFromPointer(clientX, clientY) {
    const rect = refs.originPad.getBoundingClientRect();
    const x = Math.round(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
    const y = Math.round(Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)));
    studioState.posX = x;
    studioState.posY = y;
    studioState.presetIdx = -1;
    updateGeometryVisual();
    applyPreviewVariables();
    updateCodeOutput();
    refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
  }

  let originDragging = false;
  refs.originPad.addEventListener('pointerdown', (e) => {
    originDragging = true;
    refs.originPad.setPointerCapture(e.pointerId);
    updateOriginFromPointer(e.clientX, e.clientY);
  });
  refs.originPad.addEventListener('pointermove', (e) => {
    if (!originDragging) return;
    updateOriginFromPointer(e.clientX, e.clientY);
  });
  const stopOrigin = () => {
    originDragging = false;
  };
  refs.originPad.addEventListener('pointerup', stopOrigin);
  refs.originPad.addEventListener('pointercancel', stopOrigin);

  refs.originPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const [x, y] = btn.dataset.origin.split(',').map(Number);
      studioState.posX = x;
      studioState.posY = y;
      studioState.presetIdx = -1;
      syncAll();
    });
  });

  // 10. Interactive Cubic-Bezier Curve Handles & Presets
  let activeHandle = null;
  function updateCurveFromPointer(clientX, clientY) {
    const rect = refs.curveBox.getBoundingClientRect();
    const padRatio = 12 / 140;
    const spanRatio = 116 / 140;
    const rawX = ((clientX - rect.left) / rect.width - padRatio) / spanRatio;
    const rawY = 1 - ((clientY - rect.top) / rect.height - padRatio) / spanRatio;
    const cx = Math.round(Math.max(0.02, Math.min(0.98, rawX)) * 100) / 100;
    const cy = Math.round(Math.max(0, Math.min(1, rawY)) * 100) / 100;
    if (activeHandle === 1) {
      studioState.cp[0] = cx;
      studioState.cp[1] = cy;
    } else if (activeHandle === 2) {
      studioState.cp[2] = cx;
      studioState.cp[3] = cy;
    }
    studioState.easing = 'custom';
    studioState.presetIdx = -1;
    updateCurveVisual();
    applyPreviewVariables();
    updateCodeOutput();
    refs.presetBtns.forEach((b) => b.classList.remove('is-active'));
  }

  [refs.handle1, refs.handle2].forEach((handleEl) => {
    handleEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      activeHandle = Number(handleEl.dataset.handle);
      handleEl.setPointerCapture(e.pointerId);
      handleEl.classList.add('is-dragging');
    });
    handleEl.addEventListener('pointermove', (e) => {
      if (!activeHandle) return;
      updateCurveFromPointer(e.clientX, e.clientY);
    });
    const stopHandle = () => {
      activeHandle = null;
      handleEl.classList.remove('is-dragging');
    };
    handleEl.addEventListener('pointerup', stopHandle);
    handleEl.addEventListener('pointercancel', stopHandle);
  });

  refs.easingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.easing;
      studioState.easing = mode;
      studioState.cp = [...EASING_PRESETS[mode]];
      studioState.presetIdx = -1;
      syncAll();
    });
  });

  refs.precisionSlider.addEventListener('input', (e) => {
    studioState.precision = Number(e.target.value);
    studioState.presetIdx = -1;
    updateCurveVisual();
    applyPreviewVariables();
    updateCodeOutput();
  });

  // 11. Code Output Format Tabs & Copy
  refs.codeModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.codeMode = btn.dataset.codeMode;
      updateCodeOutput();
    });
  });

  refs.fallbackCheck.addEventListener('change', (e) => {
    studioState.fallbackWrap = e.target.checked;
    updateCodeOutput();
  });

  refs.copyCssBtn.addEventListener('click', () => {
    copyText(lastGeneratedCss, 'CSS', refs.copyCssBtn);
    if (showToast && !refs.copyCssBtn) showToast(t('copied', { x: 'CSS' }));
  });

  // Initial sync
  syncAll({ rebuildSlots: true });

  return root;
}
