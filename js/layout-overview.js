// ==========================================================================
// LAYOUT & GRID OVERVIEW (Section A0 — Visual Thumbnail Grid & Jump Links)
// Lightweight inline SVG schematic thumbnails for every Layout & Grid hack,
// styled purely via design tokens so Light & Dark mode stay razor-sharp.
// ==========================================================================
import { t } from './i18n.js?v=47';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const THUMBS = {
  'super-centered': `
    <rect class="lo-frame" x="14" y="12" width="132" height="76" rx="8"/>
    <line class="lo-dash" x1="80" y1="12" x2="80" y2="88"/>
    <line class="lo-dash" x1="14" y1="50" x2="146" y2="50"/>
    <rect class="lo-fill-v" x="58" y="30" width="44" height="40" rx="8"/>
    <circle class="lo-dot-light" cx="80" cy="50" r="3.5"/>`,

  'deconstructed-pancake': `
    <rect class="lo-frame" x="10" y="14" width="140" height="72" rx="8"/>
    <rect class="lo-fill-v" x="18" y="24" width="38" height="52" rx="6"/>
    <rect class="lo-fill-p" x="61" y="24" width="38" height="52" rx="6"/>
    <rect class="lo-fill-b" x="104" y="24" width="38" height="52" rx="6"/>`,

  'sidebar-says': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-fill-p" x="16" y="18" width="34" height="64" rx="5"/>
    <rect class="lo-fill-v-soft" x="56" y="18" width="88" height="64" rx="5"/>
    <rect class="lo-line-s" x="64" y="28" width="44" height="5" rx="2.5"/>
    <rect class="lo-line-m" x="64" y="39" width="70" height="4" rx="2"/>
    <rect class="lo-line-m" x="64" y="48" width="58" height="4" rx="2"/>`,

  'pancake-stack': `
    <rect class="lo-frame" x="14" y="10" width="132" height="80" rx="8"/>
    <rect class="lo-fill-p" x="20" y="16" width="120" height="13" rx="4"/>
    <rect class="lo-fill-v-soft" x="20" y="33" width="120" height="34" rx="5"/>
    <rect class="lo-line-s" x="30" y="47" width="48" height="5" rx="2.5"/>
    <rect class="lo-fill-v" x="20" y="71" width="120" height="13" rx="4"/>`,

  'classic-holy-grail': `
    <rect class="lo-frame" x="10" y="10" width="140" height="80" rx="8"/>
    <rect class="lo-fill-p" x="16" y="16" width="128" height="12" rx="3.5"/>
    <rect class="lo-fill-b-soft" x="16" y="32" width="24" height="36" rx="4"/>
    <rect class="lo-fill-v-soft" x="44" y="32" width="72" height="36" rx="4"/>
    <rect class="lo-fill-c-soft" x="120" y="32" width="24" height="36" rx="4"/>
    <rect class="lo-fill-v" x="16" y="72" width="128" height="12" rx="3.5"/>`,

  '12-span-grid': `
    <g class="lo-col-guides">
      <rect x="12" y="12" width="8" height="76" rx="1.5"/>
      <rect x="24" y="12" width="8" height="76" rx="1.5"/>
      <rect x="36" y="12" width="8" height="76" rx="1.5"/>
      <rect x="48" y="12" width="8" height="76" rx="1.5"/>
      <rect x="60" y="12" width="8" height="76" rx="1.5"/>
      <rect x="72" y="12" width="8" height="76" rx="1.5"/>
      <rect x="84" y="12" width="8" height="76" rx="1.5"/>
      <rect x="96" y="12" width="8" height="76" rx="1.5"/>
      <rect x="108" y="12" width="8" height="76" rx="1.5"/>
      <rect x="120" y="12" width="8" height="76" rx="1.5"/>
      <rect x="132" y="12" width="8" height="76" rx="1.5"/>
      <rect x="144" y="12" width="8" height="76" rx="1.5"/>
    </g>
    <rect class="lo-fill-v" x="12" y="16" width="140" height="15" rx="4"/>
    <rect class="lo-fill-p" x="12" y="36" width="68" height="15" rx="4"/>
    <rect class="lo-fill-b" x="84" y="36" width="68" height="15" rx="4"/>
    <rect class="lo-fill-c" x="12" y="56" width="44" height="15" rx="4"/>
    <rect class="lo-fill-v-soft" x="60" y="56" width="92" height="15" rx="4"/>`,

  'ram-auto-fit': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-fill-v" x="18" y="20" width="28" height="27" rx="5"/>
    <rect class="lo-fill-p" x="50" y="20" width="28" height="27" rx="5"/>
    <rect class="lo-fill-b" x="82" y="20" width="28" height="27" rx="5"/>
    <rect class="lo-fill-c" x="114" y="20" width="28" height="27" rx="5"/>
    <rect class="lo-fill-b-soft" x="18" y="53" width="28" height="27" rx="5"/>
    <rect class="lo-fill-v-soft" x="50" y="53" width="28" height="27" rx="5"/>
    <rect class="lo-fill-p-soft" x="82" y="53" width="28" height="27" rx="5"/>
    <rect class="lo-fill-c-soft" x="114" y="53" width="28" height="27" rx="5"/>`,

  'line-up': `
    <rect class="lo-card-bg" x="10" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-line-s" x="16" y="19" width="24" height="4" rx="2"/>
    <rect class="lo-fill-v" x="16" y="61" width="30" height="20" rx="4"/>

    <rect class="lo-card-bg" x="59" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-line-s" x="65" y="19" width="30" height="4" rx="2"/>
    <rect class="lo-line-m" x="65" y="27" width="28" height="3.5" rx="1.75"/>
    <rect class="lo-line-m" x="65" y="34" width="22" height="3.5" rx="1.75"/>
    <rect class="lo-fill-p" x="65" y="61" width="30" height="20" rx="4"/>

    <rect class="lo-card-bg" x="108" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-line-s" x="114" y="19" width="26" height="4" rx="2"/>
    <rect class="lo-line-m" x="114" y="27" width="30" height="3.5" rx="1.75"/>
    <rect class="lo-fill-b" x="114" y="61" width="30" height="20" rx="4"/>

    <line class="lo-dash-accent" x1="8" y1="61" x2="152" y2="61"/>`,

  'clamping-my-style': `
    <line class="lo-dash" x1="18" y1="16" x2="18" y2="84"/>
    <line class="lo-dash" x1="142" y1="16" x2="142" y2="84"/>
    <rect class="lo-fill-v-soft" x="34" y="22" width="92" height="56" rx="8"/>
    <rect class="lo-fill-v" x="48" y="34" width="64" height="32" rx="6"/>
    <path class="lo-stroke-accent" d="M22 50h10m-7-4-4 4 4 4M138 50h-10m7-4 4 4-4 4"/>
    <text class="lo-txt-light" x="80" y="53" text-anchor="middle">clamp()</text>`,

  'respect-for-aspect': `
    <rect class="lo-frame" x="16" y="14" width="128" height="72" rx="8"/>
    <rect class="lo-fill-v-soft" x="22" y="20" width="116" height="60" rx="6"/>
    <line class="lo-dash-accent" x1="22" y1="80" x2="138" y2="20"/>
    <rect class="lo-fill-v" x="56" y="40" width="48" height="20" rx="999"/>
    <text class="lo-txt-light" x="80" y="53" text-anchor="middle">16 / 9</text>`,

  'css-subgrid': `
    <rect class="lo-card-bg" x="10" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-card-bg" x="59" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-card-bg" x="108" y="12" width="42" height="76" rx="6"/>
    <rect class="lo-fill-v" x="15" y="18" width="32" height="12" rx="3"/>
    <rect class="lo-fill-v" x="64" y="18" width="32" height="12" rx="3"/>
    <rect class="lo-fill-v" x="113" y="18" width="32" height="12" rx="3"/>
    <rect class="lo-line-m" x="15" y="39" width="32" height="4" rx="2"/>
    <rect class="lo-line-m" x="64" y="39" width="32" height="4" rx="2"/>
    <rect class="lo-line-m" x="64" y="47" width="24" height="4" rx="2"/>
    <rect class="lo-line-m" x="113" y="39" width="28" height="4" rx="2"/>
    <rect class="lo-fill-p" x="15" y="68" width="32" height="13" rx="3.5"/>
    <rect class="lo-fill-p" x="64" y="68" width="32" height="13" rx="3.5"/>
    <rect class="lo-fill-p" x="113" y="68" width="32" height="13" rx="3.5"/>
    <line class="lo-dash-accent" x1="6" y1="34" x2="154" y2="34"/>
    <line class="lo-dash-accent" x1="6" y1="63" x2="154" y2="63"/>`,

  'container-queries': `
    <rect class="lo-frame-dash" x="10" y="10" width="140" height="80" rx="9"/>
    <rect class="lo-card-bg" x="20" y="28" width="120" height="52" rx="7"/>
    <rect class="lo-fill-v" x="28" y="36" width="36" height="36" rx="6"/>
    <rect class="lo-line-s" x="72" y="41" width="48" height="5" rx="2.5"/>
    <rect class="lo-line-m" x="72" y="51" width="58" height="4" rx="2"/>
    <rect class="lo-line-m" x="72" y="60" width="40" height="4" rx="2"/>
    <line class="lo-stroke-accent" x1="20" y1="20" x2="140" y2="20"/>
    <text class="lo-txt-accent" x="80" y="17.5" text-anchor="middle">@container</text>`,

  'multicol-count-gap': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-fill-v-soft" x="52" y="18" width="10" height="64" rx="2"/>
    <rect class="lo-fill-v-soft" x="98" y="18" width="10" height="64" rx="2"/>
    <g class="lo-line-s">
      <rect x="18" y="21" width="30" height="4" rx="2"/><rect x="18" y="30" width="26" height="4" rx="2"/><rect x="18" y="39" width="30" height="4" rx="2"/><rect x="18" y="48" width="24" height="4" rx="2"/><rect x="18" y="57" width="30" height="4" rx="2"/><rect x="18" y="66" width="22" height="4" rx="2"/>
      <rect x="65" y="21" width="30" height="4" rx="2"/><rect x="65" y="30" width="28" height="4" rx="2"/><rect x="65" y="39" width="25" height="4" rx="2"/><rect x="65" y="48" width="30" height="4" rx="2"/><rect x="65" y="57" width="27" height="4" rx="2"/><rect x="65" y="66" width="30" height="4" rx="2"/>
      <rect x="112" y="21" width="30" height="4" rx="2"/><rect x="112" y="30" width="24" height="4" rx="2"/><rect x="112" y="39" width="30" height="4" rx="2"/><rect x="112" y="48" width="28" height="4" rx="2"/><rect x="112" y="57" width="20" height="4" rx="2"/>
    </g>`,

  'multicol-rule': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <line class="lo-rule-v" x1="57" y1="20" x2="57" y2="80"/>
    <line class="lo-rule-v" x1="103" y1="20" x2="103" y2="80"/>
    <g class="lo-line-m">
      <rect x="18" y="22" width="31" height="4" rx="2"/><rect x="18" y="32" width="27" height="4" rx="2"/><rect x="18" y="42" width="31" height="4" rx="2"/><rect x="18" y="52" width="25" height="4" rx="2"/><rect x="18" y="62" width="29" height="4" rx="2"/><rect x="18" y="72" width="22" height="4" rx="2"/>
      <rect x="65" y="22" width="30" height="4" rx="2"/><rect x="65" y="32" width="28" height="4" rx="2"/><rect x="65" y="42" width="26" height="4" rx="2"/><rect x="65" y="52" width="30" height="4" rx="2"/><rect x="65" y="62" width="24" height="4" rx="2"/><rect x="65" y="72" width="28" height="4" rx="2"/>
      <rect x="111" y="22" width="31" height="4" rx="2"/><rect x="111" y="32" width="26" height="4" rx="2"/><rect x="111" y="42" width="30" height="4" rx="2"/><rect x="111" y="52" width="24" height="4" rx="2"/><rect x="111" y="62" width="20" height="4" rx="2"/>
    </g>`,

  'multicol-span': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-fill-v" x="18" y="19" width="124" height="15" rx="4"/>
    <g class="lo-line-m">
      <rect x="18" y="42" width="34" height="4" rx="2"/><rect x="18" y="51" width="30" height="4" rx="2"/><rect x="18" y="60" width="34" height="4" rx="2"/><rect x="18" y="69" width="24" height="4" rx="2"/>
      <rect x="63" y="42" width="34" height="4" rx="2"/><rect x="63" y="51" width="32" height="4" rx="2"/><rect x="63" y="60" width="28" height="4" rx="2"/><rect x="63" y="69" width="34" height="4" rx="2"/>
      <rect x="108" y="42" width="34" height="4" rx="2"/><rect x="108" y="51" width="28" height="4" rx="2"/><rect x="108" y="60" width="32" height="4" rx="2"/><rect x="108" y="69" width="20" height="4" rx="2"/>
    </g>`,

  'multicol-width': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-fill-b-soft" x="18" y="28" width="36" height="52" rx="4"/>
    <rect class="lo-fill-b-soft" x="62" y="28" width="36" height="52" rx="4"/>
    <rect class="lo-fill-b-soft" x="106" y="28" width="36" height="52" rx="4"/>
    <path class="lo-stroke-accent" d="M18 22h36M18 19v6M54 19v6"/>
    <text class="lo-txt-accent" x="36" y="18.5" text-anchor="middle">145px</text>`,

  'multicol-masonry-break': `
    <rect class="lo-frame" x="10" y="10" width="140" height="80" rx="8"/>
    <rect class="lo-fill-v" x="17" y="17" width="38" height="34" rx="5"/>
    <rect class="lo-fill-b-soft" x="17" y="56" width="38" height="27" rx="5"/>
    <rect class="lo-fill-p" x="61" y="17" width="38" height="22" rx="5"/>
    <rect class="lo-fill-v-soft" x="61" y="44" width="38" height="39" rx="5"/>
    <rect class="lo-fill-c" x="105" y="17" width="38" height="40" rx="5"/>
    <rect class="lo-fill-p-soft" x="105" y="62" width="38" height="21" rx="5"/>`,

  'object-fit-image-control': `
    <rect class="lo-card-bg" x="12" y="14" width="62" height="72" rx="7"/>
    <rect class="lo-fill-v" x="15" y="17" width="56" height="66" rx="5"/>
    <circle class="lo-dot-light" cx="32" cy="34" r="6"/>
    <path class="lo-fill-p" d="M15 72l18-20 13 13 10-10 15 17v6a5 5 0 0 1-5 5H20a5 5 0 0 1-5-5z"/>

    <rect class="lo-card-bg" x="86" y="14" width="62" height="72" rx="7"/>
    <rect class="lo-fill-b-soft" x="90" y="31" width="54" height="38" rx="4"/>
    <circle class="lo-fill-b" cx="104" cy="43" r="4.5"/>
    <path class="lo-fill-b" d="M90 65l16-14 11 10 9-8 18 12v4H90z"/>`,

  'dynamic-viewport-units': `
    <rect class="lo-frame" x="48" y="8" width="64" height="84" rx="11"/>
    <rect class="lo-line-m" x="54" y="14" width="52" height="8" rx="3"/>
    <rect class="lo-fill-v" x="54" y="25" width="52" height="48" rx="5"/>
    <rect class="lo-line-m" x="54" y="76" width="52" height="10" rx="3"/>
    <text class="lo-txt-light" x="80" y="52" text-anchor="middle">100dvh</text>`,

  'css-grid-lanes': `
    <rect class="lo-frame" x="10" y="10" width="140" height="80" rx="8"/>
    <rect class="lo-fill-v" x="16" y="16" width="29" height="24" rx="4"/>
    <rect class="lo-fill-c" x="16" y="44" width="29" height="40" rx="4"/>
    <rect class="lo-fill-p" x="49" y="16" width="29" height="42" rx="4"/>
    <rect class="lo-fill-b-soft" x="49" y="62" width="29" height="22" rx="4"/>
    <rect class="lo-fill-b" x="82" y="16" width="29" height="28" rx="4"/>
    <rect class="lo-fill-v-soft" x="82" y="48" width="29" height="36" rx="4"/>
    <rect class="lo-fill-o" x="115" y="16" width="29" height="36" rx="4"/>
    <rect class="lo-fill-p-soft" x="115" y="56" width="29" height="28" rx="4"/>`,

  'css-gap': `
    <rect class="lo-frame" x="10" y="12" width="140" height="76" rx="8"/>
    <rect class="lo-card-bg" x="16" y="18" width="38" height="28" rx="4"/>
    <rect class="lo-card-bg" x="61" y="18" width="38" height="28" rx="4"/>
    <rect class="lo-card-bg" x="106" y="18" width="38" height="28" rx="4"/>
    <rect class="lo-card-bg" x="16" y="54" width="38" height="28" rx="4"/>
    <rect class="lo-card-bg" x="61" y="54" width="38" height="28" rx="4"/>
    <rect class="lo-card-bg" x="106" y="54" width="38" height="28" rx="4"/>
    <line class="lo-rule-solid-v" x1="16" y1="50" x2="144" y2="50"/>
    <line class="lo-rule-solid-b" x1="57.5" y1="18" x2="57.5" y2="82"/>
    <line class="lo-rule-solid-b" x1="102.5" y1="18" x2="102.5" y2="82"/>`,

  'flex-wrap-balance': `
    <rect class="lo-frame" x="10" y="14" width="140" height="72" rx="8"/>
    <rect class="lo-fill-v" x="20" y="27" width="36" height="17" rx="8.5"/>
    <rect class="lo-fill-p" x="62" y="27" width="36" height="17" rx="8.5"/>
    <rect class="lo-fill-b" x="104" y="27" width="36" height="17" rx="8.5"/>
    <rect class="lo-fill-b-soft" x="20" y="54" width="36" height="17" rx="8.5"/>
    <rect class="lo-fill-v-soft" x="62" y="54" width="36" height="17" rx="8.5"/>
    <rect class="lo-fill-p-soft" x="104" y="54" width="36" height="17" rx="8.5"/>`
};

const FALLBACK_THUMB = `
  <rect class="lo-frame" x="12" y="12" width="136" height="76" rx="8"/>
  <rect class="lo-fill-v" x="20" y="20" width="56" height="60" rx="5"/>
  <rect class="lo-fill-p-soft" x="84" y="20" width="56" height="27" rx="5"/>
  <rect class="lo-fill-b-soft" x="84" y="53" width="56" height="27" rx="5"/>`;

export function createLayoutOverview({ items, getHackCodeStr }) {
  const section = document.createElement('section');
  section.className = 'layout-overview';
  section.id = 'layout-overview';
  section.setAttribute('aria-labelledby', 'layout-overview-title');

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

  section.innerHTML = `
    <div class="lo-header">
      <div class="lo-header-copy">
        <div class="lo-eyebrow">
          <span class="hack-num">A0</span>
          <span class="lo-count-pill">${escapeHtml(t('layoutOverviewCount', { n: items.length }))}</span>
        </div>
        <h3 class="lo-heading" id="layout-overview-title">${escapeHtml(t('layoutOverviewTitle'))}</h3>
        <p class="lo-lead">${escapeHtml(t('layoutOverviewLead'))}</p>
      </div>
    </div>
    <nav class="lo-grid" aria-label="${escapeHtml(t('layoutOverviewTitle'))}">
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
