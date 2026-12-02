import { CATEGORIES, SOURCES, HACKS } from '../data/index.js';

// ==========================================================================
// STATE
// ==========================================================================
const state = {
  category: 'all',
  source: 'all',
  support: 'all',
  query: '',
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
  searchInput: document.getElementById('search-input'),
  categoryTabs: document.getElementById('category-tabs'),
  sourceFilter: document.getElementById('source-filter'),
  supportFilter: document.getElementById('support-filter'),
  resultCounter: document.getElementById('result-counter'),
  heroCountLabel: document.getElementById('hero-count-label'),
  tocList: document.getElementById('toc-list'),
  tocTopBtn: document.getElementById('toc-collapse-all'),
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
  toast: document.getElementById('toast'),
};

const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));
let toastTimer = null;
let lazyObserver = null;

// ==========================================================================
// THEME HELPERS (Synced with <meta name="color-scheme">)
// ==========================================================================
function getEffectiveTheme() {
  const meta = document.querySelector('meta[name="color-scheme"]')?.content || 'light dark';
  if (meta === 'dark' || meta === 'light') return meta;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function toggleTheme() {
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
  showToast(target === 'dark' ? 'Dark Mode aktiviert' : 'Light Mode aktiviert');
}

// ==========================================================================
// PREVIEW IFRAME BUILDER (Isolated, Theme-Aware, Zero Leakage)
// ==========================================================================
function getHackCode(hack) {
  return state.edits.get(hack.id) || { css: hack.css, html: hack.html };
}

function buildPreviewSrcdoc(css, html) {
  const theme = getEffectiveTheme();
  const safeCss = css.replace(/<\/style/gi, '<\\/style');
  return `<!DOCTYPE html>
<html lang="de" style="color-scheme: ${theme};">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  *, *::before, *::after { box-sizing: border-box; }
  :root {
    color-scheme: ${theme};
    --surface: light-dark(#ffffff, #121722);
    --surface-2: light-dark(#f1f5f9, #1b2334);
    --text: light-dark(#0f172a, #f1f5f9);
    --muted: light-dark(#475569, #94a3b8);
    --border: light-dark(rgba(15, 23, 42, 0.14), rgba(148, 163, 184, 0.22));
    --accent: light-dark(#4f46e5, #818cf8);
  }
  html, body {
    margin: 0;
    min-block-size: 100%;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: var(--surface);
    color: var(--text);
    line-height: 1.5;
  }
  body {
    padding: 1.15rem;
  }
  h1, h2, h3, h4, p { margin: 0; }
  p + p { margin-block-start: 0.5rem; }
  code {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 0.88em;
    padding: 0.1rem 0.35rem;
    border-radius: 5px;
    background: var(--surface-2);
  }
</style>
<style id="user-css">
${safeCss}
</style>
</head>
<body>
${html}
</body>
</html>`;
}

function hydrateIframe(iframe, hack) {
  const { css, html } = getHackCode(hack);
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
  }, 2100);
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

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} kopiert!`);
  } catch {
    showToast('Kopieren nicht möglich');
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
          <span>Live-Ergebnis</span>
          <span class="width-readout" data-width-readout>— px</span>
        </div>
        <div class="preset-group" role="group" aria-label="Vorschaubreite wählen">
          <button type="button" class="preset-btn" data-width="300">S</button>
          <button type="button" class="preset-btn" data-width="460">M</button>
          <button type="button" class="preset-btn is-active" data-width="100%">100%</button>
        </div>
      </div>
      <div class="preview-stage">
        <div class="preview-resizable" data-resizable>
          <iframe
            class="preview-iframe"
            title="Live-Vorschau: ${escapeHtml(hack.title)}"
            sandbox="allow-scripts allow-forms allow-modals"
            data-hack-id="${escapeHtml(hack.id)}"
          ></iframe>
          <div class="resize-handle" data-resize-handle title="Breite stufenlos ziehen" aria-hidden="true"></div>
        </div>
      </div>
    </div>

    <div class="editor-pane">
      <div class="editor-toolbar">
        <div class="editor-tabs" role="tablist" aria-label="Code-Ansicht">
          <button type="button" class="editor-tab is-active" data-editor-mode="split">Split</button>
          <button type="button" class="editor-tab" data-editor-mode="css">CSS</button>
          <button type="button" class="editor-tab" data-editor-mode="html">HTML</button>
        </div>
        <div class="editor-actions">
          <button type="button" class="code-action-btn" data-action="copy-css" title="CSS kopieren">CSS kopieren</button>
          <button type="button" class="code-action-btn" data-action="copy-html" title="HTML kopieren">HTML</button>
          <button type="button" class="code-action-btn" data-action="reset" title="Auf Original zurücksetzen">Reset</button>
        </div>
      </div>

      <div class="editor-panels" data-mode="split">
        <div class="code-block-wrap" data-panel="css">
          <span class="code-block-label">CSS (live editierbar)</span>
          <textarea
            class="code-editor"
            data-lang="css"
            spellcheck="false"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            aria-label="CSS Code für ${escapeHtml(hack.title)}"
          ></textarea>
        </div>
        <div class="code-block-wrap" data-panel="html">
          <span class="code-block-label">HTML (live editierbar)</span>
          <textarea
            class="code-editor"
            data-lang="html"
            spellcheck="false"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            aria-label="HTML Code für ${escapeHtml(hack.title)}"
          ></textarea>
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

  cssArea.value = code.css;
  htmlArea.value = code.html;

  // Hydrate immediately in Studio mode, or lazily via IntersectionObserver on main page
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
    iframe.style.pointerEvents = 'none';
    handle.setPointerCapture(e.pointerId);
    presetBtns.forEach((b) => b.classList.remove('is-active'));
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const parentWidth = resizable.parentElement.getBoundingClientRect().width - 32;
    const nextWidth = Math.max(240, Math.min(parentWidth, startWidth + (e.clientX - startX)));
    resizable.style.inlineSize = `${Math.round(nextWidth)}px`;
  });

  const stopDrag = () => {
    if (!dragging) return;
    dragging = false;
    handle.classList.remove('is-dragging');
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
    // Sync any other open preview of the same hack (e.g. main page <-> studio)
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
    updatePreview();
  };

  cssArea.addEventListener('input', updatePreview);
  htmlArea.addEventListener('input', updatePreview);
  cssArea.addEventListener('keydown', handleTabKey);
  htmlArea.addEventListener('keydown', handleTabKey);

  // Editor action buttons
  split.querySelector('[data-action="copy-css"]').addEventListener('click', () => {
    copyText(cssArea.value, 'CSS');
  });
  split.querySelector('[data-action="copy-html"]').addEventListener('click', () => {
    copyText(htmlArea.value, 'HTML');
  });
  split.querySelector('[data-action="reset"]').addEventListener('click', () => {
    state.edits.delete(hack.id);
    cssArea.value = hack.css;
    htmlArea.value = hack.html;
    hydrateIframe(iframe, hack);
    showToast('Code zurückgesetzt');
  });

  return { split, resizable, cssArea, htmlArea, iframe };
}

// ==========================================================================
// RENDER FILTERS, TOC & HACK CARDS
// ==========================================================================
function initFilterControls() {
  el.heroCountLabel.textContent = `${HACKS.length} interaktive CSS-Hacks`;

  // Populate Source Dropdown
  Object.entries(SOURCES).forEach(([key, meta]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = meta.label;
    el.sourceFilter.appendChild(opt);
  });

  renderCategoryTabs();
}

function renderCategoryTabs() {
  const counts = new Map();
  HACKS.forEach((h) => counts.set(h.category, (counts.get(h.category) || 0) + 1));

  const tabsHtml = [
    `<button type="button" class="cat-tab ${state.category === 'all' ? 'is-active' : ''}" data-cat="all" role="tab" aria-selected="${state.category === 'all'}">
      <span>Alle</span><span class="tab-count">${HACKS.length}</span>
    </button>`,
    ...CATEGORIES.map(
      (cat) => `<button type="button" class="cat-tab ${state.category === cat.id ? 'is-active' : ''}" data-cat="${cat.id}" role="tab" aria-selected="${state.category === cat.id}">
        <span aria-hidden="true">${cat.icon}</span>
        <span>${escapeHtml(cat.label)}</span>
        <span class="tab-count">${counts.get(cat.id) || 0}</span>
      </button>`
    ),
  ].join('');

  el.categoryTabs.innerHTML = tabsHtml;
  el.categoryTabs.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      renderCategoryTabs();
      applyFiltersAndRender();
    });
  });
}

function filterHacks() {
  const q = state.query.trim().toLowerCase();
  return HACKS.filter((hack) => {
    if (state.category !== 'all' && hack.category !== state.category) return false;
    if (state.source !== 'all' && hack.source !== state.source) return false;
    if (state.support !== 'all' && hack.support !== state.support) return false;
    if (!q) return true;

    const cat = categoryMap.get(hack.category);
    const src = SOURCES[hack.source];
    const haystack = [
      hack.title,
      hack.summary,
      hack.oneliner,
      hack.tip,
      hack.css,
      ...(hack.tags || []),
      cat?.label || '',
      src?.label || '',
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

function applyFiltersAndRender() {
  state.filteredHacks = filterHacks();
  const list = state.filteredHacks;

  el.resultCounter.textContent = `${list.length} / ${HACKS.length} Tipps`;
  el.hacksContainer.innerHTML = '';
  el.tocList.innerHTML = '';

  if (list.length === 0) {
    el.emptyState.hidden = false;
    return;
  }
  el.emptyState.hidden = true;

  setupLazyObserver();

  // Group filtered hacks by category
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

    // Sidebar TOC Group
    const tocGroup = document.createElement('div');
    tocGroup.className = 'toc-group';
    tocGroup.innerHTML = `<div class="toc-group-title"><span>${cat.icon}</span><span>${escapeHtml(cat.label)}</span></div>`;

    // Main Category Section
    const section = document.createElement('section');
    section.className = 'category-section';
    section.id = `cat-${cat.id}`;
    section.setAttribute('aria-labelledby', `heading-${cat.id}`);
    section.innerHTML = `
      <div class="category-heading-bar">
        <h2 class="category-heading" id="heading-${cat.id}">
          <span aria-hidden="true">${cat.icon}</span>
          <span>${escapeHtml(cat.label)}</span>
        </h2>
        <p class="category-desc">${escapeHtml(cat.description)}</p>
      </div>
    `;

    for (const hack of items) {
      globalIndex += 1;
      const numStr = String(globalIndex).padStart(2, '0');
      const srcMeta = SOURCES[hack.source] || { label: hack.source };
      const filteredIdx = globalIndex - 1;

      // TOC link
      const tocLink = document.createElement('a');
      tocLink.className = 'toc-link';
      tocLink.href = `#hack-${hack.id}`;
      tocLink.textContent = `${numStr}. ${hack.title}`;
      tocGroup.appendChild(tocLink);

      // Hack Card
      const card = document.createElement('article');
      card.className = 'hack-card';
      card.id = `hack-${hack.id}`;

      card.innerHTML = `
        <header class="hack-header">
          <div class="hack-title-group">
            <div class="hack-badges">
              <span class="hack-num">#${numStr}</span>
              <span class="badge-source">${escapeHtml(srcMeta.label)}</span>
              <span class="badge-support" data-level="${escapeHtml(hack.support)}">${escapeHtml(hack.supportLabel)}</span>
            </div>
            <h3 class="hack-title">${escapeHtml(hack.title)}</h3>
            <p class="hack-summary">${escapeHtml(hack.summary)}</p>
            <div class="hack-oneliner-bar">
              <code class="hack-oneliner">${escapeHtml(hack.oneliner)}</code>
            </div>
          </div>

          <div class="hack-header-actions">
            <button type="button" class="mini-btn is-accent" data-present-idx="${filteredIdx}" title="Im YouTube-Studio-Modus präsentieren">
              ▶ Präsentieren
            </button>
            <button type="button" class="mini-btn" data-share-id="${escapeHtml(hack.id)}" title="Direktlink kopieren">
              🔗 Link
            </button>
          </div>
        </header>
      `;

      const { split } = createSplitPlayground(hack);
      card.appendChild(split);

      const footer = document.createElement('footer');
      footer.className = 'hack-footer';
      footer.innerHTML = `
        <div class="hack-tip">${escapeHtml(hack.tip)}</div>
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

      card.querySelector('[data-share-id]').addEventListener('click', () => {
        const url = `${location.origin}${location.pathname}#hack-${hack.id}`;
        history.replaceState(null, '', `#hack-${hack.id}`);
        copyText(url, 'Direktlink');
      });

      section.appendChild(card);
    }

    el.tocList.appendChild(tocGroup);
    el.hacksContainer.appendChild(section);
  }
}

// ==========================================================================
// YOUTUBE / STUDIO PRESENTATION MODE
// ==========================================================================
let currentStudioPlayground = null;

function openStudio(index = 0) {
  if (state.filteredHacks.length === 0) return;
  state.studioIndex = Math.max(0, Math.min(index, state.filteredHacks.length - 1));
  state.studioOpen = true;
  renderStudioSlide();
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

function renderStudioSlide() {
  const list = state.filteredHacks;
  const hack = list[state.studioIndex];
  if (!hack) return;

  const cat = categoryMap.get(hack.category);
  el.studioCounter.textContent = `${String(state.studioIndex + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
  el.studioCategory.textContent = cat ? `${cat.icon} ${cat.label}` : hack.category;
  el.studioTitle.textContent = hack.title;
  el.studioOneliner.textContent = hack.oneliner;
  el.studioTip.textContent = hack.tip;

  el.studioBody.innerHTML = '';
  currentStudioPlayground = createSplitPlayground(hack, { isStudio: true });
  el.studioBody.appendChild(currentStudioPlayground.split);

  // Sync studio width preset buttons
  document.querySelectorAll('[data-studio-width]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.studioWidth === '100%');
  });
}

function stepStudio(delta) {
  const len = state.filteredHacks.length;
  if (len === 0) return;
  state.studioIndex = (state.studioIndex + delta + len) % len;
  renderStudioSlide();
}

function toggleStudioClean() {
  state.studioClean = !state.studioClean;
  el.studioDialog.classList.toggle('is-clean', state.studioClean);
  el.studioCleanBtn.textContent = state.studioClean ? 'UI zeigen' : 'Clean';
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

  el.sourceFilter.addEventListener('change', (e) => {
    state.source = e.target.value;
    applyFiltersAndRender();
  });

  el.supportFilter.addEventListener('change', (e) => {
    state.support = e.target.value;
    applyFiltersAndRender();
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.category = 'all';
    state.source = 'all';
    state.support = 'all';
    state.query = '';
    el.searchInput.value = '';
    el.sourceFilter.value = 'all';
    el.supportFilter.value = 'all';
    renderCategoryTabs();
    applyFiltersAndRender();
  });

  document.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.query || '';
      state.category = 'all';
      state.source = 'all';
      state.support = 'all';
      state.query = q;
      el.searchInput.value = q;
      el.sourceFilter.value = 'all';
      el.supportFilter.value = 'all';
      renderCategoryTabs();
      applyFiltersAndRender();
      document.getElementById('hacks-stage').scrollIntoView({ behavior: 'smooth' });
    });
  });

  el.tocTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  el.themeToggleBtn.addEventListener('click', toggleTheme);

  // Studio controls
  el.studioOpenBtn.addEventListener('click', () => openStudio(0));
  el.studioCloseBtn.addEventListener('click', closeStudio);
  el.studioPrevBtn.addEventListener('click', () => stepStudio(-1));
  el.studioNextBtn.addEventListener('click', () => stepStudio(1));
  el.studioCleanBtn.addEventListener('click', toggleStudioClean);

  el.studioDialog.addEventListener('close', () => {
    state.studioOpen = false;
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
          renderStudioSlide();
          showToast('Slide zurückgesetzt');
        }
      }
    }
  });
}

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
function syncStickyOffsets() {
  const filterBar = document.querySelector('.filter-bar');
  if (!filterBar || !('ResizeObserver' in window)) return;
  const update = () => {
    const h = Math.ceil(filterBar.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--filter-h', `${h}px`);
  };
  new ResizeObserver(update).observe(filterBar);
  update();
}

initFilterControls();
bindEvents();
syncStickyOffsets();
applyFiltersAndRender();

// Support deep-link to a specific hack on load (#hack-...)
if (location.hash.startsWith('#hack-')) {
  const target = document.querySelector(location.hash);
  if (target) {
    setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 120);
  }
}
