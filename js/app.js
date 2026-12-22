import { CATEGORIES as BASE_CATEGORIES, HACKS as BASE_HACKS } from '../data/index.js?v=57';
import { highlightCode } from './syntax.js?v=7';
import { detectLang, storeLang, setCurrentLang, getLang, t, applyStaticI18n, localizeHacks, localizeCategories } from './i18n.js?v=51';
import { createGradientStudio } from './gradient-generator.js?v=15';
import { CATEGORY_OVERVIEWS, OVERVIEW_BY_ID, createCategoryOverview } from './category-overview.js?v=4';

// ==========================================================================
// LANGUAGE (German / English) — content is re-derived from the German source
// ==========================================================================
setCurrentLang(detectLang());
let HACKS = localizeHacks(BASE_HACKS);
let CATEGORIES = localizeCategories(BASE_CATEGORIES);
let categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));

// Stable category-based codes (A1..A17, B1..B6, ..., H1..H25) independent of active filters
const hackCodeMap = new Map();
{
  const catCodeById = new Map(BASE_CATEGORIES.map((c, idx) => [c.id, c.code || String.fromCharCode(65 + idx)]));
  const catCounters = new Map();
  for (const hack of BASE_HACKS) {
    const prefix = catCodeById.get(hack.category) || '?';
    const next = (catCounters.get(hack.category) || 0) + 1;
    catCounters.set(hack.category, next);
    hackCodeMap.set(hack.id, `${prefix}${next}`);
  }
}

function getHackCodeStr(hack) {
  return hackCodeMap.get(hack.id) || '';
}

// ==========================================================================
// STATE
// ==========================================================================
const state = {
  category: 'all',
  support: 'all',
  hideExperimental: false,
  query: '',
  tocQuery: '',
  activeHackId: null,
  edits: new Map(), // hackId -> { css, html }
  filteredHacks: [...HACKS],
  studioIndex: 0,
  studioOpen: false,
  studioClean: false,
};

// ==========================================================================
// DOM REFERENCES
// ==========================================================================
const el = {
  scrollProgress: document.getElementById('scroll-progress'),
  searchInput: document.getElementById('search-input'),
  noExpToggle: document.getElementById('no-experimental-toggle'),
  categoryTabs: document.getElementById('category-tabs'),
  supportFilter: document.getElementById('support-filter'),
  resultCounter: document.getElementById('result-counter'),
  heroCountLabel: document.getElementById('hero-count-label'),
  tocList: document.getElementById('toc-list'),
  tocTopBtn: document.getElementById('toc-collapse-all'),
  tocFilterInput: document.getElementById('toc-filter-input'),
  tocFilterClear: document.getElementById('toc-filter-clear'),
  hacksContainer: document.getElementById('hacks-container'),
  emptyState: document.getElementById('empty-state'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  themeToggleBtn: document.getElementById('theme-toggle-btn'),
  studioOpenBtn: document.getElementById('studio-open-btn'),
  studioDialog: document.getElementById('studio-dialog'),
  studioCounter: document.getElementById('studio-counter'),
  studioCategory: document.getElementById('studio-category'),
  studioTitle: document.getElementById('studio-title'),
  studioOneliner: document.getElementById('studio-oneliner'),
  studioBody: document.getElementById('studio-body'),
  studioTip: document.getElementById('studio-tip'),
  studioPrevBtn: document.getElementById('studio-prev-btn'),
  studioNextBtn: document.getElementById('studio-next-btn'),
  studioCleanBtn: document.getElementById('studio-clean-btn'),
  studioCloseBtn: document.getElementById('studio-close-btn'),
  studioLogoBtn: document.getElementById('studio-logo-btn'),
  showcaseFsDialog: document.getElementById('showcase-fs-dialog'),
  showcaseFsIframe: document.getElementById('showcase-fs-iframe'),
  showcaseFsNative: document.getElementById('showcase-fs-native'),
  showcaseFsExt: document.getElementById('showcase-fs-ext'),
  showcaseFsClose: document.getElementById('showcase-fs-close'),
  toast: document.getElementById('toast'),
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastTimer = null;
let lazyObserver = null;
let tocSpyObserver = null;

// ==========================================================================
// THEME HELPERS (Synced with <meta name="color-scheme"> + Radial View Transition)
// ==========================================================================
function getEffectiveTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]')?.content || 'light dark';
  if (meta === 'dark' || meta === 'light') return meta;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyThemeChange() {
  const current = getEffectiveTheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const systemPref = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="color-scheme"]');

  try {
    if (target === systemPref) {
      localStorage.removeItem('css-hacks-color-scheme');
      meta.content = 'light dark';
    } else {
      localStorage.setItem('css-hacks-color-scheme', target);
      meta.content = target;
    }
  } catch {
    meta.content = target;
  }

  refreshAllHydratedIframes();
  showToast(t(target === 'dark' ? 'darkOn' : 'lightOn'));
}

function toggleTheme(event) {
  const canAnimate = typeof document.startViewTransition === 'function' && !prefersReducedMotion();

  if (!canAnimate) {
    applyThemeChange();
    return;
  }

  const rect = el.themeToggleBtn.getBoundingClientRect();
  const x = event?.clientX || rect.left + rect.width / 2;
  const y = event?.clientY || rect.top + rect.height / 2;
  const maxRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const root = document.documentElement;
  root.style.setProperty('--vt-x', `${Math.round(x)}px`);
  root.style.setProperty('--vt-y', `${Math.round(y)}px`);
  root.style.setProperty('--vt-r', `${Math.ceil(maxRadius)}px`);
  root.classList.add('theme-transitioning');

  const transition = document.startViewTransition(() => {
    applyThemeChange();
  });

  transition.finished.finally(() => {
    root.classList.remove('theme-transitioning');
  });
}

function withViewTransition(updateFn) {
  if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
    document.startViewTransition(updateFn);
  } else {
    updateFn();
  }
}

// ==========================================================================
// PREVIEW IFRAME BUILDER (Isolated, Theme-Aware, Zero Leakage)
// ==========================================================================
function getHackCode(hack) {
  return state.edits.get(hack.id) || { css: hack.css, html: hack.html };
}

const localAssetCache = new Map();
const CSS_ASSET_RE = /url\(\s*(['"]?)(?:\.\/)?assets\/([^'")\s]+)\1\s*\)/gi;
const HTML_ASSET_RE = /\b(src|href)=(['"])(?:\.\/)?assets\/([^'"]+)\2/gi;
const ASSET_MIME = {
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  avif: 'image/avif',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  mp4: 'video/mp4',
  webm: 'video/webm',
};

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function ensureLocalAssetsLoaded(css, html) {
  const files = [
    ...new Set([
      ...[...css.matchAll(CSS_ASSET_RE)].map((m) => m[2]),
      ...[...html.matchAll(HTML_ASSET_RE)].map((m) => m[3]),
    ]),
  ];
  const missing = files.filter((f) => !localAssetCache.has(f));
  if (missing.length === 0) return null;
  const pageIjt = new URLSearchParams(location.search).get('_ijt');
  return Promise.all(
    missing.map(async (file) => {
      try {
        const assetUrl = new URL(`./assets/${file}`, location.href);
        if (pageIjt) assetUrl.searchParams.set('_ijt', pageIjt);
        const res = await fetch(assetUrl, { credentials: 'same-origin' });
        if (!res.ok) return;
        const ext = file.split('.').pop()?.toLowerCase() || '';
        if (ext === 'svg') {
          const text = await res.text();
          localAssetCache.set(file, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`);
        } else {
          const buf = await res.arrayBuffer();
          const mime = ASSET_MIME[ext] || res.headers.get('content-type') || 'application/octet-stream';
          const dataUrl = await blobToDataUrl(new Blob([buf], { type: mime }));
          localAssetCache.set(file, dataUrl);
        }
      } catch {}
    })
  );
}

function buildPreviewSrcdoc(css, html) {
  const theme = getEffectiveTheme();
  const assetsBase = new URL('./assets/', location.href).href;
  const safeCss = css
    .replace(/<\/style/gi, '<\\/style')
    .replace(CSS_ASSET_RE, (_, _q, file) => {
      const resolved = localAssetCache.get(file) || `${assetsBase}${file}`;
      return `url("${resolved}")`;
    });
  const safeHtml = html.replace(
    HTML_ASSET_RE,
    (_, attr, q, file) => `${attr}=${q}${localAssetCache.get(file) || `${assetsBase}${file}`}${q}`
  );
  return `<!DOCTYPE html>
<html lang="${getLang()}" style="color-scheme: ${theme};">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap">
<style>
  *, *::before, *::after { box-sizing: border-box; }
  :root {
    color-scheme: ${theme};
    --surface: light-dark(#ffffff, oklch(16.93% 0.004 285.95));
    --surface-2: light-dark(oklch(97.12% 0.002 325.59), oklch(25.16% 0.008 308.11));
    --text: light-dark(oklch(19.37% 0.006 300.98), oklch(98.81% 0 0));
    --muted: light-dark(oklch(36.98% 0.014 302.71), oklch(84.01% 0.009 308.34));
    --border: light-dark(oklch(91.75% 0.004 301.42), oklch(36.98% 0.014 302.71));
    --accent: light-dark(oklch(53.18% 0.28 296.97), color-mix(in srgb, oklch(53.18% 0.28 296.97), white 70%));
  }
  html, body {
    margin: 0;
    min-block-size: 100%;
    font-family: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    background: var(--surface);
    color: var(--text);
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }
  body {
    padding: 1.2rem;
  }
  h1, h2, h3, h4, p { margin: 0; }
  p + p { margin-block-start: 0.5rem; }
  code {
    font-family: 'DM Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.86em;
    padding: 0.12rem 0.38rem;
    border-radius: 6px;
    background: var(--surface-2);
  }
</style>
<style id="user-css">
${safeCss}
</style>
</head>
<body>
${safeHtml}
</body>
</html>`;
}

function hydrateIframe(iframe, hack) {
  const { css, html } = getHackCode(hack);
  const pending = ensureLocalAssetsLoaded(css, html);
  if (pending) {
    iframe.dataset.hydrated = 'true';
    pending.then(() => {
      const latest = getHackCode(hack);
      iframe.srcdoc = buildPreviewSrcdoc(latest.css, latest.html);
    });
    return;
  }
  iframe.srcdoc = buildPreviewSrcdoc(css, html);
  iframe.dataset.hydrated = 'true';
}

function refreshAllHydratedIframes() {
  document.querySelectorAll('iframe.preview-iframe[data-hydrated="true"]').forEach((iframe) => {
    const hack = HACKS.find((h) => h.id === iframe.dataset.hackId);
    if (hack) hydrateIframe(iframe, hack);
  });
}

// ==========================================================================
// UTILITY: TOAST, ESCAPE, DEBOUNCE, CLIPBOARD
// ==========================================================================
function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function debounce(fn, ms = 90) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

async function copyText(text, label, triggerBtn = null) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(t('copied', { x: label }));
    if (triggerBtn) {
      const original = triggerBtn.dataset.origText || triggerBtn.textContent;
      triggerBtn.dataset.origText = original;
      triggerBtn.textContent = t('copiedBtn');
      triggerBtn.classList.add('is-copied');
      clearTimeout(triggerBtn._copyTimer);
      triggerBtn._copyTimer = setTimeout(() => {
        triggerBtn.textContent = original;
        triggerBtn.classList.remove('is-copied');
      }, 1400);
    }
  } catch {
    showToast(t('copyFailed'));
  }
}

// ==========================================================================
// SHARED PLAYGROUND BUILDER (Used by both Hack Cards & Studio Mode)
// ==========================================================================
function createSplitPlayground(hack, { isStudio = false } = {}) {
  const code = getHackCode(hack);
  const split = document.createElement('div');
  split.className = 'hack-split';

  split.innerHTML = `
    <div class="preview-pane">
      <div class="pane-toolbar">
        <div class="pane-toolbar-left">
          <span class="live-dot" aria-hidden="true"></span>
          <span>${t('liveResult')}</span>
          <span class="width-readout" data-width-readout>— px</span>
        </div>
        <div class="preset-group" role="group" aria-label="${t('previewWidthAria')}">
          <button type="button" class="preset-btn" data-width="300">S</button>
          <button type="button" class="preset-btn" data-width="460">M</button>
          <button type="button" class="preset-btn is-active" data-width="100%">100%</button>
        </div>
      </div>
      <div class="preview-stage">
        <div class="preview-resizable" data-resizable>
          <iframe
            class="preview-iframe"
            title="${escapeHtml(t('livePreview', { t: hack.title }))}"
            sandbox="allow-scripts allow-forms allow-modals"
            data-hack-id="${escapeHtml(hack.id)}"
          ></iframe>
          <div class="resize-handle" data-resize-handle title="${t('dragWidth')}" aria-hidden="true"></div>
        </div>
      </div>
    </div>

    <div class="editor-pane">
      <div class="editor-toolbar">
        <div class="editor-tabs" role="tablist" aria-label="${t('codeViewAria')}">
          <button type="button" class="editor-tab is-active" data-editor-mode="split">Split</button>
          <button type="button" class="editor-tab" data-editor-mode="css">CSS</button>
          <button type="button" class="editor-tab" data-editor-mode="html">HTML</button>
        </div>
        <div class="editor-actions">
          <button type="button" class="code-action-btn" data-action="copy-css" title="${t('copyCss')}">${t('copyCss')}</button>
          <button type="button" class="code-action-btn" data-action="copy-html" title="${t('copyHtml')}">HTML</button>
          <button type="button" class="code-action-btn" data-action="reset" title="${t('resetTitle')}">Reset</button>
        </div>
      </div>

      <div class="editor-panels" data-mode="split">
        <div class="code-block-wrap" data-panel="css">
          <span class="code-block-label">${t('cssEditable')}</span>
          <div class="code-editor-stage">
            <pre class="code-highlight" data-lang="css" aria-hidden="true"><code></code></pre>
            <textarea
              class="code-editor"
              data-lang="css"
              spellcheck="false"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              aria-label="${escapeHtml(t('cssCodeFor', { t: hack.title }))}"
            ></textarea>
          </div>
        </div>
        <div class="code-block-wrap" data-panel="html">
          <span class="code-block-label">${t('htmlEditable')}</span>
          <div class="code-editor-stage">
            <pre class="code-highlight" data-lang="html" aria-hidden="true"><code></code></pre>
            <textarea
              class="code-editor"
              data-lang="html"
              spellcheck="false"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              aria-label="${escapeHtml(t('htmlCodeFor', { t: hack.title }))}"
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  `;

  const iframe = split.querySelector('iframe.preview-iframe');
  const resizable = split.querySelector('[data-resizable]');
  const handle = split.querySelector('[data-resize-handle]');
  const widthReadout = split.querySelector('[data-width-readout]');
  const presetBtns = split.querySelectorAll('.preset-btn');
  const panels = split.querySelector('.editor-panels');
  const cssWrap = split.querySelector('[data-panel="css"]');
  const htmlWrap = split.querySelector('[data-panel="html"]');
  const cssArea = split.querySelector('textarea[data-lang="css"]');
  const htmlArea = split.querySelector('textarea[data-lang="html"]');
  const cssPre = split.querySelector('pre.code-highlight[data-lang="css"]');
  const htmlPre = split.querySelector('pre.code-highlight[data-lang="html"]');
  const cssCodeEl = cssPre.querySelector('code');
  const htmlCodeEl = htmlPre.querySelector('code');

  const syncHighlight = (area, codeEl, lang) => {
    codeEl.innerHTML = highlightCode(area.value, lang);
  };

  cssArea.value = code.css;
  htmlArea.value = code.html;
  syncHighlight(cssArea, cssCodeEl, 'css');
  syncHighlight(htmlArea, htmlCodeEl, 'html');

  cssArea.addEventListener('scroll', () => {
    cssPre.scrollTop = cssArea.scrollTop;
    cssPre.scrollLeft = cssArea.scrollLeft;
  });
  htmlArea.addEventListener('scroll', () => {
    htmlPre.scrollTop = htmlArea.scrollTop;
    htmlPre.scrollLeft = htmlArea.scrollLeft;
  });

  if (isStudio) {
    hydrateIframe(iframe, hack);
  } else if (lazyObserver) {
    lazyObserver.observe(iframe);
  } else {
    hydrateIframe(iframe, hack);
  }

  // Live width readout
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.round(entry.contentRect.width);
        if (w > 0) widthReadout.textContent = `${w}px`;
      }
    });
    ro.observe(resizable);
  }

  // Preset widths
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.width;
      resizable.style.inlineSize = val === '100%' ? '100%' : `${val}px`;
      presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  // Smooth horizontal drag resize
  let dragging = false;
  let startX = 0;
  let startWidth = 0;

  handle.addEventListener('pointerdown', (e) => {
    dragging = true;
    startX = e.clientX;
    startWidth = resizable.getBoundingClientRect().width;
    handle.classList.add('is-dragging');
    resizable.classList.add('is-dragging');
    widthReadout.classList.add('is-active');
    iframe.style.pointerEvents = 'none';
    handle.setPointerCapture(e.pointerId);
    presetBtns.forEach((b) => b.classList.remove('is-active'));
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const parentWidth = resizable.parentElement.getBoundingClientRect().width;
    const nextWidth = Math.max(240, Math.min(parentWidth, startWidth + (e.clientX - startX)));
    resizable.style.inlineSize = `${Math.round(nextWidth)}px`;
  });

  const stopDrag = () => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('is-dragging');
    resizable.classList.remove('is-dragging');
    widthReadout.classList.remove('is-active');
    iframe.style.pointerEvents = '';
  };
  handle.addEventListener('pointerup', stopDrag);
  handle.addEventListener('pointercancel', stopDrag);

  // Editor mode switching (Split / CSS / HTML)
  const editorTabs = split.querySelectorAll('.editor-tab');
  editorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.editorMode;
      editorTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      panels.dataset.mode = mode;
      cssWrap.hidden = mode === 'html';
      htmlWrap.hidden = mode === 'css';
    });
  });

  // Live code update
  const updatePreview = debounce(() => {
    state.edits.set(hack.id, { css: cssArea.value, html: htmlArea.value });
    hydrateIframe(iframe, hack);
    document.querySelectorAll(`iframe[data-hack-id="${CSS.escape(hack.id)}"]`).forEach((other) => {
      if (other !== iframe && other.dataset.hydrated === 'true') {
        hydrateIframe(other, hack);
      }
    });
  }, 85);

  const handleTabKey = (e) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const area = e.target;
    const start = area.selectionStart;
    const end = area.selectionEnd;
    area.value = `${area.value.slice(0, start)}  ${area.value.slice(end)}`;
    area.selectionStart = area.selectionEnd = start + 2;
    const lang = area.dataset.lang;
    syncHighlight(area, lang === 'html' ? htmlCodeEl : cssCodeEl, lang);
    updatePreview();
  };

  cssArea.addEventListener('input', () => {
    syncHighlight(cssArea, cssCodeEl, 'css');
    updatePreview();
  });
  htmlArea.addEventListener('input', () => {
    syncHighlight(htmlArea, htmlCodeEl, 'html');
    updatePreview();
  });
  cssArea.addEventListener('keydown', handleTabKey);
  htmlArea.addEventListener('keydown', handleTabKey);

  // Editor action buttons
  const copyCssBtn = split.querySelector('[data-action="copy-css"]');
  const copyHtmlBtn = split.querySelector('[data-action="copy-html"]');
  copyCssBtn.addEventListener('click', () => copyText(cssArea.value, 'CSS', copyCssBtn));
  copyHtmlBtn.addEventListener('click', () => copyText(htmlArea.value, 'HTML', copyHtmlBtn));

  split.querySelector('[data-action="reset"]').addEventListener('click', () => {
    state.edits.delete(hack.id);
    cssArea.value = hack.css;
    htmlArea.value = hack.html;
    syncHighlight(cssArea, cssCodeEl, 'css');
    syncHighlight(htmlArea, htmlCodeEl, 'html');
    hydrateIframe(iframe, hack);
    showToast(t('codeReset'));
  });

  return { split, resizable, cssArea, htmlArea, iframe };
}

// ==========================================================================
// RENDER FILTERS, TOC, SCROLL-SPY & HACK CARDS
// ==========================================================================
function initFilterControls() {
  el.heroCountLabel.textContent = t('heroCount', { n: HACKS.length });

  renderCategoryTabs();
}

function renderCategoryTabs() {
  const visiblePool = state.hideExperimental
    ? HACKS.filter((h) => h.support !== 'experimental')
    : HACKS;
  const counts = new Map();
  visiblePool.forEach((h) => counts.set(h.category, (counts.get(h.category) || 0) + 1));

  const tabsHtml = [
    `<button type="button" class="cat-tab ${state.category === 'all' ? 'is-active' : ''}" data-cat="all" role="tab" aria-selected="${state.category === 'all'}">
      <span>${t('all')}</span><span class="tab-count">${visiblePool.length}</span>
    </button>`,
    ...CATEGORIES.map(
      (cat) => `<button type="button" class="cat-tab ${state.category === cat.id ? 'is-active' : ''}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">
        <span class="tab-code">${escapeHtml(cat.code || '')}</span>
        <span>${escapeHtml(cat.label)}</span>
        <span class="tab-count">${counts.get(cat.id) || 0}</span>
      </button>`
    ),
  ].join('');

  el.categoryTabs.innerHTML = tabsHtml;
  el.categoryTabs.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.category === btn.dataset.cat) return;
      withViewTransition(() => {
        state.category = btn.dataset.cat;
        renderCategoryTabs();
        applyFiltersAndRender();
      });
    });
  });
}

function filterHacks() {
  const q = state.query.trim().toLowerCase();
  const exactCode = q.match(/^#?([a-z]\d+)$/i)?.[1]?.toLowerCase() || null;
  return HACKS.filter((hack) => {
    if (state.category !== 'all' && hack.category !== state.category) return false;
    if (state.hideExperimental && hack.support === 'experimental') return false;
    if (state.support !== 'all' && hack.support !== state.support) return false;
    if (!q) return true;

    const codeStr = getHackCodeStr(hack).toLowerCase();
    if (exactCode) return codeStr === exactCode;

    const cat = categoryMap.get(hack.category);
    const haystack = [
      codeStr,
      `#${codeStr}`,
      hack.title,
      hack.summary,
      hack.oneliner,
      hack.tip,
      hack.warning?.title || '',
      hack.warning?.text || '',
      hack.css,
      hack.searchExtra || '',
      ...(hack.tags || []),
      cat?.label || '',
    ]
      .join(' ')
      .toLowerCase();

    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}

function setupLazyObserver() {
  if (lazyObserver) lazyObserver.disconnect();
  if (!('IntersectionObserver' in window)) return;

  lazyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const iframe = entry.target;
        if (iframe.dataset.hydrated === 'true') return;
        const hack = HACKS.find((h) => h.id === iframe.dataset.hackId);
        if (hack) hydrateIframe(iframe, hack);
        lazyObserver.unobserve(iframe);
      });
    },
    { rootMargin: '450px 0px' }
  );
}

function syncTocLinkTooltip(link) {
  if (!link) return;
  if (link.scrollWidth > link.clientWidth + 1) {
    link.title = link.textContent;
  } else {
    link.removeAttribute('title');
  }
}

function syncTocTooltips(root = el.tocList) {
  if (!root) return;
  root.querySelectorAll('.toc-link').forEach(syncTocLinkTooltip);
}

function renderTocSidebar() {
  const list = state.filteredHacks;
  const q = state.tocQuery.trim().toLowerCase();
  el.tocList.innerHTML = '';

  if (el.tocFilterClear) {
    el.tocFilterClear.hidden = q.length === 0;
  }

  if (list.length === 0) return;

  // Build flat indexed items matching the main stage numbering
  const grouped = new Map();
  CATEGORIES.forEach((cat) => grouped.set(cat.id, []));
  list.forEach((hack) => {
    if (!grouped.has(hack.category)) grouped.set(hack.category, []);
    grouped.get(hack.category).push(hack);
  });

  const orderedItems = [];
  for (const cat of CATEGORIES) {
    const items = grouped.get(cat.id);
    if (!items || items.length === 0) continue;
    for (const hack of items) {
      orderedItems.push({ hack, cat, numStr: getHackCodeStr(hack) });
    }
  }

  // FLAT LIST MODE when sidebar filter input has text
  if (q.length > 0) {
    const exactCode = q.match(/^#?([a-z]\d+)$/i)?.[1]?.toLowerCase() || null;
    const terms = q.split(/\s+/);
    const presentCats = new Set(orderedItems.map((i) => i.cat.id));
    const overviewMatches = [];
    for (const cat of CATEGORIES) {
      const cfg = CATEGORY_OVERVIEWS[cat.id];
      if (!cfg || !presentCats.has(cat.id)) continue;
      const codeLower = cfg.code.toLowerCase();
      const hay = `${codeLower} #${codeLower} ${t(cfg.tocKey)} ${cfg.searchKeywords}`.toLowerCase();
      const hit = exactCode ? exactCode === codeLower : terms.every((term) => hay.includes(term));
      if (hit) overviewMatches.push(cfg);
    }
    const hasGradientsCat = presentCats.has('gradients');
    const studioMatches =
      hasGradientsCat &&
      (exactCode
        ? exactCode === 'j0'
        : terms.every((term) =>
            `j0 #j0 ${t('gradTocLabel')} gradient generator studio oklch oklab color-mix css variables`
              .toLowerCase()
              .includes(term)
          ));
    const matches = orderedItems.filter(({ hack, cat, numStr }) => {
      if (exactCode) return numStr.toLowerCase() === exactCode;
      const hay = [numStr, `#${numStr}`, hack.title, hack.summary, hack.oneliner, ...(hack.tags || []), cat.label]
        .join(' ')
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    });

    if (overviewMatches.length === 0 && !studioMatches && matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'toc-empty';
      empty.textContent = t('tocEmpty');
      el.tocList.appendChild(empty);
      return;
    }

    for (const cfg of overviewMatches) {
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = `#${cfg.id}`;
      link.textContent = `${cfg.code}. ${t(cfg.tocKey)}`;
      if (state.activeHackId === cfg.id) link.classList.add('is-active');
      el.tocList.appendChild(link);
    }

    if (studioMatches) {
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = '#gradient-studio';
      link.textContent = `J0. ${t('gradTocLabel')}`;
      if (state.activeHackId === 'gradient-studio') link.classList.add('is-active');
      el.tocList.appendChild(link);
    }

    for (const { hack, numStr } of matches) {
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = `#hack-${hack.id}`;
      link.dataset.hackId = hack.id;
      link.textContent = `${numStr}. ${hack.title}`;
      if (state.activeHackId === `hack-${hack.id}`) link.classList.add('is-active');
      el.tocList.appendChild(link);
    }
    requestAnimationFrame(() => syncTocTooltips(el.tocList));
    return;
  }

  // ACCORDION MODE when sidebar filter is empty (only 1 category open -> no scrollbar!)
  let activeCatId = null;
  if (OVERVIEW_BY_ID.has(state.activeHackId)) {
    activeCatId = OVERVIEW_BY_ID.get(state.activeHackId).categoryId;
  } else if (state.activeHackId === 'gradient-studio') {
    activeCatId = 'gradients';
  } else if (state.activeHackId) {
    const activeMatch = orderedItems.find((i) => `hack-${i.hack.id}` === state.activeHackId);
    if (activeMatch) activeCatId = activeMatch.cat.id;
  }

  let openedOne = false;
  for (const cat of CATEGORIES) {
    const catItems = orderedItems.filter((i) => i.cat.id === cat.id);
    if (catItems.length === 0) continue;

    const details = document.createElement('details');
    details.className = 'toc-accordion';
    details.name = 'toc-acc';
    details.dataset.catId = cat.id;

    const shouldOpen = activeCatId ? cat.id === activeCatId : !openedOne;
    if (shouldOpen) {
      details.open = true;
      openedOne = true;
    }

    const summary = document.createElement('summary');
    summary.className = 'toc-accordion-summary';
    summary.innerHTML = `<span class="toc-cat-code">${escapeHtml(cat.code || '')}</span><span>${escapeHtml(cat.label)}</span><span class="toc-accordion-count">${catItems.length}</span>`;
    details.appendChild(summary);

    const wrap = document.createElement('div');
    wrap.className = 'toc-accordion-items';
    const overviewCfg = CATEGORY_OVERVIEWS[cat.id];
    if (overviewCfg) {
      const overviewLink = document.createElement('a');
      overviewLink.className = 'toc-link';
      overviewLink.href = `#${overviewCfg.id}`;
      overviewLink.textContent = `${overviewCfg.code}. ${t(overviewCfg.tocKey)}`;
      if (state.activeHackId === overviewCfg.id) overviewLink.classList.add('is-active');
      wrap.appendChild(overviewLink);
    }
    if (cat.id === 'gradients') {
      const studioLink = document.createElement('a');
      studioLink.className = 'toc-link';
      studioLink.href = '#gradient-studio';
      studioLink.textContent = `J0. ${t('gradTocLabel')}`;
      if (state.activeHackId === 'gradient-studio') studioLink.classList.add('is-active');
      wrap.appendChild(studioLink);
    }
    for (const { hack, numStr } of catItems) {
      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = `#hack-${hack.id}`;
      link.dataset.hackId = hack.id;
      link.textContent = `${numStr}. ${hack.title}`;
      if (state.activeHackId === `hack-${hack.id}`) link.classList.add('is-active');
      wrap.appendChild(link);
    }

    details.appendChild(wrap);
    details.addEventListener('toggle', () => {
      if (details.open) syncTocTooltips(details);
    });
    el.tocList.appendChild(details);
  }
  requestAnimationFrame(() => syncTocTooltips(el.tocList));
}

function setupTocScrollSpy() {
  if (tocSpyObserver) tocSpyObserver.disconnect();
  if (!('IntersectionObserver' in window)) return;

  tocSpyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const targetId = entry.target.id;
        if (state.activeHackId === targetId) continue;
        state.activeHackId = targetId;

        el.tocList.querySelectorAll('.toc-link.is-active').forEach((l) => l.classList.remove('is-active'));
        const activeLink = el.tocList.querySelector(`.toc-link[href="#${CSS.escape(targetId)}"]`);
        if (activeLink) {
          activeLink.classList.add('is-active');
          const parentAccordion = activeLink.closest('details.toc-accordion');
          if (parentAccordion && !parentAccordion.open) {
            parentAccordion.open = true;
          }
        }
      }
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: 0 }
  );

  el.hacksContainer.querySelectorAll('.hack-card, .layout-overview, #gradient-studio').forEach((card) => {
    tocSpyObserver.observe(card);
  });
}

function createWarningBanner(hack, { compact = false } = {}) {
  if (!hack.warning) return null;
  const aside = document.createElement('aside');
  aside.className = `hack-warning${compact ? ' is-compact' : ''}`;
  aside.setAttribute('role', 'note');
  aside.setAttribute('aria-label', t('warningLabel'));
  const linkHtml = hack.warning.url
    ? `<a class="hack-warning-link" href="${escapeHtml(hack.warning.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(hack.warning.linkLabel || hack.warning.url)} <span aria-hidden="true">↗</span></a>`
    : '';
  aside.innerHTML = `
    <span class="hack-warning-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/>
        <path d="M12 9v4"/>
        <path d="M12 17h.01"/>
      </svg>
    </span>
    <div class="hack-warning-body">
      <strong class="hack-warning-title">${escapeHtml(hack.warning.title)}</strong>
      <p class="hack-warning-text">${escapeHtml(hack.warning.text)}</p>
      ${linkHtml}
    </div>
  `;
  return aside;
}

function attachCardSpotlight(headerEl) {
  if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
  headerEl.addEventListener('pointermove', (e) => {
    const rect = headerEl.getBoundingClientRect();
    headerEl.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
    headerEl.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
  });
}

function applyFiltersAndRender() {
  state.filteredHacks = filterHacks();
  const list = state.filteredHacks;

  el.resultCounter.textContent = `${list.length} / ${HACKS.length}`;
  el.hacksContainer.innerHTML = '';
  el.tocList.innerHTML = '';

  if (list.length === 0) {
    el.emptyState.hidden = false;
    return;
  }
  el.emptyState.hidden = true;

  setupLazyObserver();

  const grouped = new Map();
  CATEGORIES.forEach((cat) => grouped.set(cat.id, []));
  list.forEach((hack) => {
    if (!grouped.has(hack.category)) grouped.set(hack.category, []);
    grouped.get(hack.category).push(hack);
  });

  let globalIndex = 0;

  for (const cat of CATEGORIES) {
    const items = grouped.get(cat.id);
    if (!items || items.length === 0) continue;

    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = `cat-${cat.id}`;
    section.setAttribute('aria-labelledby', `heading-${cat.id}`);
    section.innerHTML = `
      <div class="category-heading-bar">
        <h2 class="category-heading" id="heading-${cat.id}">
          <span class="cat-code">${escapeHtml(cat.code || '')}</span>
          <span>${escapeHtml(cat.label)}</span>
        </h2>
        <p class="category-desc">${escapeHtml(cat.description)}</p>
      </div>
    `;

    if (CATEGORY_OVERVIEWS[cat.id]) {
      const overviewEl = createCategoryOverview({ categoryId: cat.id, items, getHackCodeStr });
      if (overviewEl) section.appendChild(overviewEl);
    }

    if (cat.id === 'gradients') {
      section.appendChild(createGradientStudio({ copyText, showToast }));
    }

    for (const hack of items) {
      globalIndex += 1;
      const codeStr = getHackCodeStr(hack);
      const filteredIdx = globalIndex - 1;

      const card = document.createElement('article');
      card.className = 'hack-card';
      card.id = `hack-${hack.id}`;

      card.innerHTML = `
        <header class="hack-header">
          <div class="hack-title-group">
            <div class="hack-badges">
              <span class="hack-num">${escapeHtml(codeStr)}</span>
              <span class="badge-support" data-level="${escapeHtml(hack.support)}">${escapeHtml(hack.supportLabel)}</span>
            </div>
            <h3 class="hack-title">${escapeHtml(hack.title)}</h3>
            <p class="hack-summary">${escapeHtml(hack.summary)}</p>
            <div class="hack-oneliner-bar">
              <code class="hack-oneliner">${escapeHtml(hack.oneliner)}</code>
            </div>
          </div>

          <div class="hack-header-actions">
            ${hack.stageUrl ? `<button type="button" class="mini-btn is-stage" data-open-showcase-fs="${escapeHtml((hack.stageUrl.split('#')[1]) || 'panel-1')}" title="${escapeHtml(t('stageBtnTitle'))}">${escapeHtml(t('stageBtn'))}</button>` : ''}
            <button type="button" class="mini-btn is-accent" data-present-idx="${filteredIdx}" title="${t('presentTitle')}">
              ${t('present')}
            </button>
            <button type="button" class="mini-btn" data-share-id="${escapeHtml(hack.id)}" title="${t('linkTitle')}">
              Link
            </button>
          </div>
        </header>
      `;

      attachCardSpotlight(card.querySelector('.hack-header'));

      const warningBanner = createWarningBanner(hack);
      if (warningBanner) card.appendChild(warningBanner);

      const { split } = createSplitPlayground(hack);
      card.appendChild(split);

      const footer = document.createElement('footer');
      footer.className = 'hack-footer';
      const sourceHtml = hack.sourceLink
        ? `<div class="hack-source">${escapeHtml(t('sourceLabel'))}: <strong>${escapeHtml(hack.sourceLink.label)}</strong> — <a href="${escapeHtml(hack.sourceLink.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(hack.sourceLink.url)} <span aria-hidden="true">↗</span></a></div>`
        : '';
      footer.innerHTML = `
        <div class="hack-footer-copy">
          <div class="hack-tip">${escapeHtml(hack.tip)}</div>
          ${sourceHtml}
        </div>
        <div class="hack-tags">
          ${(hack.tags || [])
            .slice(0, 5)
            .map((t) => `<span class="hack-tag">#${escapeHtml(t)}</span>`)
            .join('')}
        </div>
      `;
      card.appendChild(footer);

      card.querySelector('[data-present-idx]').addEventListener('click', () => {
        openStudio(filteredIdx);
      });

      const shareBtn = card.querySelector('[data-share-id]');
      shareBtn.addEventListener('click', () => {
        const url = `${location.origin}${location.pathname}#hack-${hack.id}`;
        history.replaceState(null, '', `#hack-${hack.id}`);
        copyText(url, t('directLink'), shareBtn);
      });

      section.appendChild(card);
    }

    el.hacksContainer.appendChild(section);
  }

  renderTocSidebar();
  setupTocScrollSpy();
}

// ==========================================================================
// YOUTUBE / STUDIO PRESENTATION MODE
// ==========================================================================
let currentStudioPlayground = null;

function openStudio(index = 0) {
  if (state.filteredHacks.length === 0) return;
  state.studioIndex = Math.max(0, Math.min(index, state.filteredHacks.length - 1));
  state.studioOpen = true;
  renderStudioSlide(0);
  if (!el.studioDialog.open) {
    el.studioDialog.showModal();
  }
}

function closeStudio() {
  state.studioOpen = false;
  if (el.studioDialog.open) {
    el.studioDialog.close();
  }
}

function renderStudioSlide(direction = 0) {
  const list = state.filteredHacks;
  const hack = list[state.studioIndex];
  if (!hack) return;

  const cat = categoryMap.get(hack.category);
  const codeStr = getHackCodeStr(hack);
  el.studioCounter.textContent = `${codeStr} · ${String(state.studioIndex + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  el.studioCategory.textContent = cat ? cat.label : hack.category;
  el.studioTitle.textContent = hack.title;
  el.studioOneliner.textContent = hack.oneliner;
  el.studioTip.textContent = hack.tip;

  el.studioBody.classList.remove('anim-next', 'anim-prev');
  el.studioBody.innerHTML = '';
  const studioWarning = createWarningBanner(hack, { compact: true });
  if (studioWarning) el.studioBody.appendChild(studioWarning);
  currentStudioPlayground = createSplitPlayground(hack, { isStudio: true });
  el.studioBody.appendChild(currentStudioPlayground.split);

  if (direction > 0) {
    el.studioBody.classList.add('anim-next');
  } else if (direction < 0) {
    el.studioBody.classList.add('anim-prev');
  }

  document.querySelectorAll('[data-studio-width]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.studioWidth === '100%');
  });
}

function stepStudio(delta) {
  const len = state.filteredHacks.length;
  if (len === 0) return;
  state.studioIndex = (state.studioIndex + delta + len) % len;
  renderStudioSlide(delta);
}

function toggleStudioClean() {
  state.studioClean = !state.studioClean;
  el.studioDialog.classList.toggle('is-clean', state.studioClean);
  el.studioCleanBtn.textContent = t(state.studioClean ? 'studioShowUi' : 'studioClean');
}

// ==========================================================================
// SCROLL PROGRESS FALLBACK (Only when CSS animation-timeline: scroll() unsupported)
// ==========================================================================
function initScrollProgressFallback() {
  if (!el.scrollProgress) return;
  if (CSS.supports('animation-timeline', 'scroll()') || prefersReducedMotion()) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    el.scrollProgress.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
}

// ==========================================================================
// EVENT LISTENERS & KEYBOARD SHORTCUTS
// ==========================================================================
function bindEvents() {
  el.searchInput.addEventListener(
    'input',
    debounce((e) => {
      state.query = e.target.value;
      applyFiltersAndRender();
    }, 120)
  );

  el.supportFilter.addEventListener('change', (e) => {
    withViewTransition(() => {
      state.support = e.target.value;
      if (state.support === 'experimental' && state.hideExperimental) {
        state.hideExperimental = false;
        if (el.noExpToggle) el.noExpToggle.checked = false;
        renderCategoryTabs();
      }
      applyFiltersAndRender();
    });
  });

  if (el.noExpToggle) {
    el.noExpToggle.addEventListener('change', (e) => {
      withViewTransition(() => {
        state.hideExperimental = e.target.checked;
        if (state.hideExperimental && state.support === 'experimental') {
          state.support = 'all';
          el.supportFilter.value = 'all';
        }
        renderCategoryTabs();
        applyFiltersAndRender();
      });
    });
  }

  el.resetFiltersBtn.addEventListener('click', () => {
    withViewTransition(() => {
      state.category = 'all';
      state.support = 'all';
      state.hideExperimental = false;
      state.query = '';
      el.searchInput.value = '';
      el.supportFilter.value = 'all';
      if (el.noExpToggle) el.noExpToggle.checked = false;
      renderCategoryTabs();
      applyFiltersAndRender();
    });
  });

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query || '';
      withViewTransition(() => {
        state.category = 'all';
        state.support = 'all';
        state.query = q;
        el.searchInput.value = q;
        el.supportFilter.value = 'all';
        renderCategoryTabs();
        applyFiltersAndRender();
      });
      document.getElementById('hacks-stage').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  });

  el.tocTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  const syncHoveredTocLink = (e) => {
    const link = e.target.closest?.('.toc-link');
    if (link) syncTocLinkTooltip(link);
  };
  el.tocList?.addEventListener('pointerover', syncHoveredTocLink);
  el.tocList?.addEventListener('focusin', syncHoveredTocLink);

  if (el.tocFilterInput) {
    el.tocFilterInput.addEventListener('input', (e) => {
      state.tocQuery = e.target.value;
      renderTocSidebar();
    });
  }

  if (el.tocFilterClear) {
    el.tocFilterClear.addEventListener('click', () => {
      state.tocQuery = '';
      if (el.tocFilterInput) {
        el.tocFilterInput.value = '';
        el.tocFilterInput.focus();
      }
      renderTocSidebar();
    });
  }

  el.themeToggleBtn.addEventListener('click', (e) => toggleTheme(e));

  // Studio controls
  el.studioOpenBtn.addEventListener('click', () => openStudio(0));
  el.studioCloseBtn.addEventListener('click', closeStudio);
  el.studioLogoBtn?.addEventListener('click', closeStudio);
  el.studioPrevBtn.addEventListener('click', () => stepStudio(-1));
  el.studioNextBtn.addEventListener('click', () => stepStudio(1));
  el.studioCleanBtn.addEventListener('click', toggleStudioClean);

  el.studioDialog.addEventListener('close', () => {
    state.studioOpen = false;
  });

  // Fullscreen Showcase Mode (100% pure Showcase without HTML/CSS code)
  const FS_PANELS = ['panel-1', 'panel-2', 'panel-3', 'panel-4'];
  let activeFsPanel = 'panel-1';

  function syncFsHud(panelId) {
    activeFsPanel = FS_PANELS.includes(panelId) ? panelId : 'panel-1';
    el.showcaseFsDialog?.querySelectorAll('.showcase-fs-pill').forEach((btn) => {
      const isActive = btn.dataset.fsPanel === activeFsPanel;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    if (el.showcaseFsExt) {
      el.showcaseFsExt.href = `./super-demos.html#${activeFsPanel}`;
    }
  }

  function loadFsPanel(panelId) {
    syncFsHud(panelId);
    const iframe = el.showcaseFsIframe;
    if (!iframe) return;
    const targetUrl = `./super-demos.html?embed=1#${activeFsPanel}`;
    try {
      if (iframe.getAttribute('src')?.startsWith('./super-demos.html?embed=1') && iframe.contentWindow?.location) {
        iframe.contentWindow.location.hash = `#${activeFsPanel}`;
        return;
      }
    } catch {}
    iframe.src = targetUrl;
  }

  function openShowcaseFullscreen(panelId = 'panel-1') {
    if (!el.showcaseFsDialog) return;
    loadFsPanel(panelId);
    if (!el.showcaseFsDialog.open) {
      el.showcaseFsDialog.showModal();
    }
  }

  function closeShowcaseFullscreen() {
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch {}
    }
    if (el.showcaseFsDialog?.open) {
      el.showcaseFsDialog.close();
    }
  }

  async function toggleNativeShowcaseFullscreen() {
    if (!el.showcaseFsDialog || !document.fullscreenEnabled) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.showcaseFsDialog.requestFullscreen();
      }
    } catch {}
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-showcase-fs]');
    if (!trigger) return;
    e.preventDefault();
    openShowcaseFullscreen(trigger.dataset.openShowcaseFs || 'panel-1');
  });

  el.showcaseFsDialog?.querySelectorAll('.showcase-fs-pill').forEach((btn) => {
    btn.addEventListener('click', () => loadFsPanel(btn.dataset.fsPanel));
  });
  el.showcaseFsNative?.addEventListener('click', toggleNativeShowcaseFullscreen);
  el.showcaseFsClose?.addEventListener('click', closeShowcaseFullscreen);
  el.showcaseFsDialog?.addEventListener('close', () => {
    if (document.fullscreenElement) {
      try { document.exitFullscreen(); } catch {}
    }
    if (el.showcaseFsIframe) {
      el.showcaseFsIframe.removeAttribute('src');
    }
  });

  document.querySelectorAll('[data-studio-width]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentStudioPlayground) return;
      const val = btn.dataset.studioWidth;
      currentStudioPlayground.resizable.style.inlineSize = val === '100%' ? '100%' : `${val}px`;
      document.querySelectorAll('[data-studio-width]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
    });
  });

  // Language switch
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => switchLang(btn.dataset.lang));
  });

  // Sync theme changes across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === 'css-hacks-color-scheme') {
      const meta = document.querySelector('meta[name="color-scheme"]');
      meta.content = e.newValue || 'light dark';
      refreshAllHydratedIframes();
    }
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;

    if (!isTyping && e.key === '/') {
      e.preventDefault();
      el.searchInput.focus();
      el.searchInput.select();
      return;
    }

    if (el.showcaseFsDialog?.open && !isTyping) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIdx = (FS_PANELS.indexOf(activeFsPanel) + 1) % FS_PANELS.length;
        loadFsPanel(FS_PANELS[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIdx = (FS_PANELS.indexOf(activeFsPanel) - 1 + FS_PANELS.length) % FS_PANELS.length;
        loadFsPanel(FS_PANELS[prevIdx]);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleNativeShowcaseFullscreen();
      }
      return;
    }

    if (!isTyping && (e.key === 'p' || e.key === 'P') && !state.studioOpen) {
      e.preventDefault();
      openStudio(0);
      return;
    }

    if (state.studioOpen && !isTyping) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepStudio(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepStudio(-1);
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        toggleStudioClean();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        const hack = state.filteredHacks[state.studioIndex];
        if (hack) {
          state.edits.delete(hack.id);
          renderStudioSlide(0);
          showToast(t('slideReset'));
        }
      }
    }
  });
}

function updateLangButtons() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === getLang()));
  });
}

function switchLang(lang) {
  if (lang === getLang()) return;
  setCurrentLang(lang);
  storeLang(lang);
  HACKS = localizeHacks(BASE_HACKS);
  CATEGORIES = localizeCategories(BASE_CATEGORIES);
  categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));
  applyStaticI18n();
  updateLangButtons();
  initFilterControls();
  const scrollY = window.scrollY;
  applyFiltersAndRender();
  window.scrollTo(0, scrollY);
  el.studioCleanBtn.textContent = t(state.studioClean ? 'studioShowUi' : 'studioClean');
  if (state.studioOpen) renderStudioSlide(0);
}

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
applyStaticI18n();
updateLangButtons();
initFilterControls();
bindEvents();
initScrollProgressFallback();
applyFiltersAndRender();

// Support deep-link to a specific hack, category overview, or gradient studio on load
if (
  location.hash.startsWith('#hack-') ||
  OVERVIEW_BY_ID.has(location.hash.slice(1)) ||
  location.hash === '#gradient-studio'
) {
  const target = document.querySelector(location.hash);
  if (target) {
    setTimeout(() => target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' }), 120);
  }
}
