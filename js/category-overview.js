// ==========================================================================
// CATEGORY VISUAL OVERVIEWS (Sections A0, E0, G0, H0, I0, J0)
// Thumbnail wall & jump links for visual CSS categories.
// ==========================================================================
import { t } from './i18n.js?v=50';
import { THUMBS, FALLBACK_THUMB } from './overview-thumbs.js?v=2';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const CATEGORY_OVERVIEWS = {
  layout: {
    id: 'layout-overview',
    code: 'A0',
    tocKey: 'layoutOverviewToc',
    titleKey: 'layoutOverviewTitle',
    leadKey: 'layoutOverviewLead',
    countKey: 'layoutOverviewCount',
    searchKeywords: 'layout grid übersicht overview thumbs vorschau',
  },
  ui: {
    id: 'ui-overview',
    code: 'E0',
    tocKey: 'uiOverviewToc',
    titleKey: 'uiOverviewTitle',
    leadKey: 'uiOverviewLead',
    countKey: 'uiOverviewCount',
    searchKeywords: 'ui ohne javascript without js popover dialog accordion select carousel übersicht overview thumbs vorschau',
  },
  next: {
    id: 'next-overview',
    code: 'G0',
    tocKey: 'nextOverviewToc',
    titleKey: 'nextOverviewTitle',
    leadKey: 'nextOverviewLead',
    countKey: 'nextOverviewCount',
    searchKeywords: 'modern experimental next css 2026 shape if function attr übersicht overview thumbs vorschau',
  },
  gimmicks: {
    id: 'gimmicks-overview',
    code: 'H0',
    tocKey: 'gimmicksOverviewToc',
    titleKey: 'gimmicksOverviewTitle',
    leadKey: 'gimmicksOverviewLead',
    countKey: 'gimmicksOverviewCount',
    searchKeywords: 'gimmicks effekte effects glass glow neon metaball scroll übersicht overview thumbs vorschau',
  },
  showcases: {
    id: 'showcases-overview',
    code: 'I0',
    tocKey: 'showcasesOverviewToc',
    titleKey: 'showcasesOverviewTitle',
    leadKey: 'showcasesOverviewLead',
    countKey: 'showcasesOverviewCount',
    stageUrl: './super-demos.html',
    stageLabelKey: 'showcasesStageAll',
    searchKeywords: 'showcases super demos kombi holo pass keynote scroll showroom x-ray exploded 3d bühne stage übersicht overview',
  },
  neumorphism: {
    id: 'neumorphism-overview',
    code: 'J0',
    tocKey: 'neumorphismOverviewToc',
    titleKey: 'neumorphismOverviewTitle',
    leadKey: 'neumorphismOverviewLead',
    countKey: 'neumorphismOverviewCount',
    searchKeywords: 'neumorphism soft ui shadow inset convex concave clock loader übersicht overview thumbs vorschau',
  },
};

export const OVERVIEW_BY_ID = new Map(
  Object.entries(CATEGORY_OVERVIEWS).map(([categoryId, cfg]) => [cfg.id, { categoryId, ...cfg }])
);

export function createCategoryOverview({ categoryId, items, getHackCodeStr }) {
  const cfg = CATEGORY_OVERVIEWS[categoryId];
  if (!cfg) return null;

  const titleId = `${cfg.id}-title`;
  const section = document.createElement('section');
  section.className = 'layout-overview';
  section.id = cfg.id;
  section.dataset.overviewCategory = categoryId;
  section.setAttribute('aria-labelledby', titleId);

  const cardsHtml = items
    .map((hack) => {
      const code = getHackCodeStr(hack);
      const svgInner = THUMBS[hack.id] || FALLBACK_THUMB;
      return `
        <a class="lo-card" href="#hack-${escapeHtml(hack.id)}" data-target-hack="${escapeHtml(hack.id)}">
          <div class="lo-thumb" aria-hidden="true">
            <svg viewBox="0 0 160 100" width="160" height="100" focusable="false">
              ${svgInner}
            </svg>
          </div>
          <div class="lo-meta">
            <div class="lo-meta-top">
              <span class="lo-code">${escapeHtml(code)}</span>
              <span class="lo-support-dot" data-level="${escapeHtml(hack.support)}" title="${escapeHtml(hack.supportLabel)}"></span>
              <span class="lo-jump" aria-hidden="true">↓</span>
            </div>
            <strong class="lo-title">${escapeHtml(hack.title)}</strong>
            <code class="lo-oneliner">${escapeHtml(hack.oneliner)}</code>
          </div>
        </a>
      `;
    })
    .join('');

  const stageActionHtml = cfg.stageUrl
    ? `<button type="button" class="lo-stage-btn" data-open-showcase-fs="panel-1">${escapeHtml(t(cfg.stageLabelKey || 'showcasesStageAll'))}</button>`
    : '';

  section.innerHTML = `
    <div class="lo-header">
      <div class="lo-header-copy">
        <div class="lo-eyebrow">
          <span class="hack-num">${escapeHtml(cfg.code)}</span>
          <span class="lo-count-pill">${escapeHtml(t(cfg.countKey, { n: items.length }))}</span>
        </div>
        <h3 class="lo-heading" id="${escapeHtml(titleId)}">${escapeHtml(t(cfg.titleKey))}</h3>
        <p class="lo-lead">${escapeHtml(t(cfg.leadKey))}</p>
      </div>
      ${stageActionHtml}
    </div>
    <nav class="lo-grid" aria-label="${escapeHtml(t(cfg.titleKey))}">
      ${cardsHtml}
    </nav>
  `;

  // Smooth jump + brief highlight pulse on target card
  section.addEventListener('click', (e) => {
    const link = e.target.closest('a.lo-card[data-target-hack]');
    if (!link) return;
    const targetId = `hack-${link.dataset.targetHack}`;
    const target = document.getElementById(targetId);
    if (!target) return;
    e.preventDefault();
    history.replaceState(null, '', `#${targetId}`);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    target.classList.remove('is-jump-highlight');
    void target.offsetWidth;
    target.classList.add('is-jump-highlight');
    clearTimeout(target._jumpTimer);
    target._jumpTimer = setTimeout(() => target.classList.remove('is-jump-highlight'), 1400);
  });

  return section;
}
