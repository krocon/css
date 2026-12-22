// ==========================================================================
// CATEGORY OVERVIEW THUMBNAILS (A0, E0, G0, H0, I0, J0)
// Lightweight inline SVG schematic thumbnails (160x100 viewBox) styled via
// design tokens so Light & Dark mode stay razor-sharp. Every <defs> id is
// globally unique to avoid cross-SVG collisions in the document.
// ==========================================================================

export const THUMBS = {
  // ========================================================================
  // A0 — LAYOUT & GRID (22)
  // ========================================================================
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
    <rect class="lo-fill-p-soft" x="104" y="54" width="36" height="17" rx="8.5"/>`,

  // ========================================================================
  // E0 — UI OHNE JAVASCRIPT (11)
  // ========================================================================
  'exclusive-accordion': `
    <rect class="lo-card-bg" x="18" y="11" width="124" height="16" rx="4"/>
    <rect class="lo-line-s" x="26" y="17" width="52" height="4" rx="2"/>
    <path class="lo-stroke-m" d="M130 16.5l3.5 2.5-3.5 2.5"/>

    <rect class="lo-fill-v-soft" x="18" y="31" width="124" height="38" rx="5"/>
    <rect class="lo-fill-v" x="18" y="31" width="124" height="15" rx="4"/>
    <rect class="lo-dot-light" x="26" y="36.5" width="56" height="4" rx="2"/>
    <path class="lo-stroke-light" d="M128.5 37l3 3 3-3"/>
    <rect class="lo-line-s" x="26" y="52" width="96" height="3.5" rx="1.75"/>
    <rect class="lo-line-m" x="26" y="59" width="74" height="3.5" rx="1.75"/>

    <rect class="lo-card-bg" x="18" y="73" width="124" height="16" rx="4"/>
    <rect class="lo-line-s" x="26" y="79" width="46" height="4" rx="2"/>
    <path class="lo-stroke-m" d="M130 78.5l3.5 2.5-3.5 2.5"/>`,

  'popover-api': `
    <rect class="lo-frame" x="12" y="12" width="136" height="76" rx="8"/>
    <rect class="lo-line-m" x="22" y="24" width="42" height="4" rx="2"/>
    <rect class="lo-line-m" x="22" y="33" width="32" height="4" rx="2"/>
    <rect class="lo-fill-v" x="22" y="58" width="46" height="20" rx="5"/>
    <text class="lo-txt-light" x="45" y="71" text-anchor="middle">Info</text>
    <rect class="lo-card-bg" x="58" y="16" width="84" height="48" rx="7" stroke="var(--accent)" stroke-width="1.4"/>
    <rect class="lo-fill-v-soft" x="65" y="23" width="46" height="5.5" rx="2.5"/>
    <path class="lo-stroke-m" d="M131 23l5 5m0-5-5 5"/>
    <rect class="lo-line-s" x="65" y="35" width="68" height="4" rx="2"/>
    <rect class="lo-line-m" x="65" y="43" width="54" height="4" rx="2"/>
    <rect class="lo-fill-p" x="65" y="52" width="28" height="6" rx="3"/>`,

  'native-dialog-modal': `
    <rect class="lo-frame" x="10" y="10" width="140" height="80" rx="8"/>
    <rect class="lo-fill-v-soft" x="10" y="10" width="140" height="80" rx="8" opacity="0.65"/>
    <rect class="lo-card-bg" x="30" y="20" width="100" height="60" rx="8" stroke="var(--accent)" stroke-width="1.4"/>
    <rect class="lo-line-s" x="39" y="29" width="46" height="5" rx="2.5"/>
    <path class="lo-stroke-m" d="M116 28.5l5 5m0-5-5 5"/>
    <rect class="lo-line-m" x="39" y="41" width="82" height="4" rx="2"/>
    <rect class="lo-line-m" x="39" y="49" width="64" height="4" rx="2"/>
    <rect class="lo-frame" x="66" y="61" width="26" height="12" rx="4"/>
    <rect class="lo-fill-v" x="96" y="61" width="26" height="12" rx="4"/>`,

  'field-sizing-content': `
    <rect class="lo-frame-dash" x="18" y="14" width="104" height="72" rx="8"/>
    <rect class="lo-card-bg" x="24" y="20" width="92" height="58" rx="6" stroke="var(--accent)" stroke-width="1.3"/>
    <rect class="lo-line-s" x="32" y="29" width="68" height="4.5" rx="2"/>
    <rect class="lo-line-s" x="32" y="39" width="76" height="4.5" rx="2"/>
    <rect class="lo-line-s" x="32" y="49" width="54" height="4.5" rx="2"/>
    <rect class="lo-fill-p" x="89" y="47.5" width="2.5" height="8" rx="1"/>
    <rect class="lo-line-m" x="32" y="59" width="42" height="4.5" rx="2"/>
    <path class="lo-stroke-accent" d="M134 28v44m-4-38 4-6 4 6m-8 32 4 6 4-6"/>`,

  'user-invalid-validation': `
    <rect class="lo-card-bg" x="18" y="16" width="124" height="24" rx="6" stroke="var(--ok)" stroke-width="1.6"/>
    <rect class="lo-line-s" x="28" y="26" width="62" height="4.5" rx="2"/>
    <circle class="lo-fill-ok" cx="128" cy="28" r="7"/>
    <path class="lo-stroke-light" d="M124.8 28.2l2.2 2.2 4.3-4.6"/>

    <rect class="lo-card-bg" x="18" y="50" width="124" height="24" rx="6" stroke="var(--orange)" stroke-width="1.6"/>
    <rect class="lo-line-s" x="28" y="60" width="44" height="4.5" rx="2"/>
    <circle class="lo-fill-o" cx="128" cy="62" r="7"/>
    <path class="lo-stroke-light" d="M128 58.3v4.2m0 2.7v.3"/>
    <rect class="lo-fill-o-soft" x="18" y="79" width="76" height="5" rx="2.5"/>`,

  'accent-color-forms': `
    <rect class="lo-frame" x="12" y="12" width="136" height="76" rx="8"/>
    <rect class="lo-fill-p" x="24" y="23" width="18" height="18" rx="4.5"/>
    <path class="lo-stroke-light" d="M28.5 32.3l3 3 6-6.2"/>
    <rect class="lo-line-s" x="48" y="30" width="32" height="4.5" rx="2"/>

    <circle class="lo-fill-p-soft" cx="102" cy="32" r="9" stroke="var(--pink)" stroke-width="1.8"/>
    <circle class="lo-fill-p" cx="102" cy="32" r="4.5"/>
    <rect class="lo-line-s" x="116" y="30" width="22" height="4.5" rx="2"/>

    <rect class="lo-line-m" x="24" y="55" width="112" height="5" rx="2.5"/>
    <rect class="lo-fill-p" x="24" y="55" width="68" height="5" rx="2.5"/>
    <circle class="lo-fill-p" cx="92" cy="57.5" r="6.5"/>
    <circle class="lo-dot-light" cx="92" cy="57.5" r="2.2"/>

    <rect class="lo-line-m" x="24" y="72" width="112" height="6" rx="3"/>
    <rect class="lo-fill-v" x="24" y="72" width="84" height="6" rx="3"/>`,

  'anchor-positioning-popover': `
    <rect class="lo-fill-v" x="26" y="14" width="74" height="20" rx="6"/>
    <text class="lo-txt-light" x="63" y="27" text-anchor="middle">anchor</text>
    <line class="lo-dash-accent" x1="26" y1="34" x2="26" y2="45"/>
    <line class="lo-dash-accent" x1="100" y1="34" x2="100" y2="45"/>
    <rect class="lo-card-bg" x="26" y="45" width="74" height="40" rx="7" stroke="var(--accent)" stroke-width="1.4"/>
    <rect class="lo-fill-v-soft" x="34" y="53" width="58" height="6" rx="3"/>
    <rect class="lo-line-m" x="34" y="64" width="46" height="4" rx="2"/>
    <rect class="lo-line-m" x="34" y="72" width="54" height="4" rx="2"/>
    <path class="lo-stroke-p" d="M124 24c10 0 12 10 12 24s-2 24-12 24m4-5-5 5 5 5"/>
    <text class="lo-txt-accent" x="124" y="52" text-anchor="middle">flip</text>`,

  'css-resize-handle': `
    <rect class="lo-frame-dash" x="14" y="12" width="132" height="76" rx="8"/>
    <rect class="lo-card-bg" x="18" y="16" width="92" height="58" rx="6" stroke="var(--accent)" stroke-width="1.4"/>
    <rect class="lo-fill-v-soft" x="26" y="24" width="48" height="6" rx="3"/>
    <rect class="lo-line-m" x="26" y="36" width="72" height="4" rx="2"/>
    <rect class="lo-line-m" x="26" y="44" width="58" height="4" rx="2"/>
    <path class="lo-stroke-accent" d="M98 70l8-8m-3 8l3-3"/>
    <path class="lo-stroke-p" d="M115 74l14 10m-1-7 2 8-8-1"/>`,

  'html-focusgroup-toolbar': `
    <rect class="lo-frame" x="12" y="38" width="136" height="32" rx="999"/>
    <rect class="lo-card-bg" x="20" y="44" width="20" height="20" rx="5"/>
    <rect class="lo-card-bg" x="45" y="44" width="20" height="20" rx="5"/>
    <rect class="lo-fill-v" x="70" y="44" width="20" height="20" rx="5"/>
    <rect fill="none" stroke="var(--pink)" stroke-width="2" x="67" y="41" width="26" height="26" rx="7"/>
    <rect class="lo-card-bg" x="95" y="44" width="20" height="20" rx="5"/>
    <rect class="lo-card-bg" x="120" y="44" width="20" height="20" rx="5"/>
    <circle class="lo-dot-light" cx="80" cy="54" r="3"/>
    <path class="lo-stroke-accent" d="M58 24H42m4-4-4 4 4 4M102 24h16m-4-4 4 4-4 4"/>
    <text class="lo-txt-accent" x="80" y="27" text-anchor="middle">← →</text>`,

  'customizable-select': `
    <rect class="lo-card-bg" x="24" y="10" width="112" height="20" rx="6" stroke="var(--accent)" stroke-width="1.3"/>
    <circle class="lo-fill-v" cx="35" cy="20" r="4.5"/>
    <rect class="lo-line-s" x="45" y="17.5" width="52" height="5" rx="2.5"/>
    <path class="lo-stroke-accent" d="M122 18l3.5 4 3.5-4"/>

    <rect class="lo-card-bg" x="24" y="35" width="112" height="55" rx="7" stroke="var(--c-quinary)" stroke-width="1.2"/>
    <rect class="lo-fill-v-soft" x="29" y="40" width="102" height="14" rx="4"/>
    <circle class="lo-fill-v" cx="38" cy="47" r="3.5"/>
    <rect class="lo-line-s" x="46" y="45" width="50" height="4" rx="2"/>
    <path class="lo-stroke-accent" d="M119 47l2.2 2.2 4.3-4.4"/>

    <circle class="lo-fill-p" cx="38" cy="63" r="3.5"/>
    <rect class="lo-line-m" x="46" y="61" width="58" height="4" rx="2"/>
    <circle class="lo-fill-c" cx="38" cy="78" r="3.5"/>
    <rect class="lo-line-m" x="46" y="76" width="44" height="4" rx="2"/>`,

  'css-carousel-markers': `
    <rect class="lo-fill-b-soft" x="6" y="18" width="24" height="52" rx="6"/>
    <rect class="lo-fill-v" x="36" y="14" width="88" height="60" rx="8"/>
    <rect class="lo-dot-light" x="46" y="24" width="44" height="6" rx="3"/>
    <rect class="lo-dot-light" x="46" y="35" width="64" height="4" rx="2" opacity="0.55"/>
    <rect class="lo-fill-p-soft" x="130" y="18" width="24" height="52" rx="6"/>
    <circle class="lo-card-bg" cx="20" cy="44" r="9" stroke="var(--accent)" stroke-width="1.3"/>
    <path class="lo-stroke-accent" d="M21.5 40.5l-3.5 3.5 3.5 3.5"/>
    <circle class="lo-card-bg" cx="140" cy="44" r="9" stroke="var(--accent)" stroke-width="1.3"/>
    <path class="lo-stroke-accent" d="M138.5 40.5l3.5 3.5-3.5 3.5"/>
    <circle class="lo-line-m" cx="65" cy="85" r="3.2"/>
    <rect class="lo-fill-v" x="73" y="81.8" width="14" height="6.4" rx="3.2"/>
    <circle class="lo-line-m" cx="95" cy="85" r="3.2"/>`,

  // ========================================================================
  // G0 — MODERN & EXPERIMENTAL (11)
  // ========================================================================
  'corner-shape-scoop': `
    <path class="lo-fill-v" d="M14 50C14 26 19 21 35 21s21 5 21 29-5 29-21 29-21-5-21-29Z"/>
    <path class="lo-fill-p" d="M71 21h18a9 9 0 0 0 9 9v40a9 9 0 0 0-9 9H71a9 9 0 0 0-9-9V30a9 9 0 0 0 9-9Z"/>
    <polygon class="lo-fill-b" points="116,21 136,21 146,31 146,69 136,79 116,79 106,69 106,31"/>
    <text class="lo-txt-muted" x="35" y="92" text-anchor="middle">squircle</text>
    <text class="lo-txt-muted" x="80" y="92" text-anchor="middle">scoop</text>
    <text class="lo-txt-muted" x="126" y="92" text-anchor="middle">bevel</text>`,

  'css-shape-function': `
    <path class="lo-fill-v-soft" stroke="var(--violet)" stroke-width="1.8" d="M18 20H116L142 50L116 80H18Q34 50 18 20Z"/>
    <circle class="lo-fill-p" cx="18" cy="20" r="3.5"/>
    <circle class="lo-fill-p" cx="116" cy="20" r="3.5"/>
    <circle class="lo-fill-p" cx="142" cy="50" r="3.5"/>
    <circle class="lo-fill-p" cx="116" cy="80" r="3.5"/>
    <circle class="lo-fill-p" cx="18" cy="80" r="3.5"/>
    <text class="lo-txt-accent" x="76" y="53" text-anchor="middle">shape()</text>`,

  'gap-decorations': `
    <rect class="lo-frame" x="12" y="12" width="136" height="76" rx="8"/>
    <rect class="lo-fill-v-soft" x="19" y="18" width="35" height="27" rx="4"/>
    <rect class="lo-fill-p-soft" x="62.5" y="18" width="35" height="27" rx="4"/>
    <rect class="lo-fill-b-soft" x="106" y="18" width="35" height="27" rx="4"/>
    <rect class="lo-fill-c-soft" x="19" y="55" width="35" height="27" rx="4"/>
    <rect class="lo-fill-v-soft" x="62.5" y="55" width="35" height="27" rx="4"/>
    <rect class="lo-fill-p-soft" x="106" y="55" width="35" height="27" rx="4"/>
    <line class="lo-rule-solid-v" x1="19" y1="50" x2="141" y2="50"/>
    <line class="lo-rule-solid-b" x1="58.2" y1="18" x2="58.2" y2="82" stroke-dasharray="4 3"/>
    <line class="lo-rule-solid-b" x1="101.8" y1="18" x2="101.8" y2="82" stroke-dasharray="4 3"/>`,

  'scroll-snap-cards': `
    <line class="lo-dash-accent" x1="80" y1="8" x2="80" y2="92"/>
    <rect class="lo-fill-b-soft" x="4" y="24" width="32" height="52" rx="6"/>
    <rect class="lo-fill-v" x="44" y="18" width="72" height="64" rx="8"/>
    <rect class="lo-dot-light" x="54" y="30" width="36" height="5.5" rx="2.75"/>
    <rect class="lo-dot-light" x="54" y="41" width="50" height="4" rx="2" opacity="0.6"/>
    <rect class="lo-fill-p-soft" x="124" y="24" width="32" height="52" rx="6"/>
    <circle class="lo-fill-p" cx="80" cy="82" r="4"/>`,

  'css-progress-random': `
    <rect class="lo-fill-v-soft" x="18" y="20" width="34" height="30" rx="6" transform="rotate(-11 35 35)"/>
    <rect class="lo-fill-p" x="58" y="16" width="36" height="30" rx="6" transform="rotate(8 76 31)"/>
    <rect class="lo-fill-c" x="104" y="22" width="34" height="30" rx="6" transform="rotate(-6 121 37)"/>
    <rect class="lo-fill-b" x="28" y="54" width="36" height="28" rx="6" transform="rotate(7 46 68)"/>
    <rect class="lo-fill-o" x="96" y="54" width="36" height="28" rx="6" transform="rotate(-9 114 68)"/>
    <rect class="lo-card-bg" x="54" y="42" width="52" height="18" rx="9" stroke="var(--accent)" stroke-width="1.3"/>
    <text class="lo-txt-accent" x="80" y="53.5" text-anchor="middle">random()</text>`,

  'css-progress-function': `
    <rect class="lo-frame" x="12" y="16" width="136" height="68" rx="8"/>
    <text class="lo-txt-muted" x="22" y="33">0</text>
    <text class="lo-txt-accent" x="80" y="33" text-anchor="middle">progress()</text>
    <text class="lo-txt-muted" x="138" y="33" text-anchor="end">1.0</text>
    <rect class="lo-line-m" x="22" y="42" width="116" height="12" rx="6"/>
    <rect class="lo-fill-v" x="22" y="42" width="84" height="12" rx="6"/>
    <line class="lo-dash-accent" x1="106" y1="38" x2="106" y2="58"/>
    <rect class="lo-fill-ok-soft" x="22" y="63" width="60" height="12" rx="6"/>
    <circle class="lo-fill-ok" cx="29" cy="69" r="3"/>
    <rect class="lo-line-s" x="36" y="67" width="38" height="4" rx="2"/>`,

  'border-shape-two-shapes': `
    <defs>
      <mask id="lo-g7-cut">
        <rect x="0" y="0" width="160" height="100" fill="white"/>
        <polygon points="80,29 97,50 80,71 63,50" fill="black"/>
      </mask>
    </defs>
    <rect class="lo-fill-v-soft" x="18" y="14" width="124" height="72" rx="8"/>
    <line class="lo-dash" x1="18" y1="32" x2="142" y2="32"/>
    <line class="lo-dash" x1="18" y1="50" x2="142" y2="50"/>
    <line class="lo-dash" x1="18" y1="68" x2="142" y2="68"/>
    <circle class="lo-fill-p" cx="80" cy="50" r="36" mask="url(#lo-g7-cut)"/>
    <polygon fill="none" stroke="var(--violet)" stroke-width="1.6" points="80,29 97,50 80,71 63,50"/>`,

  'typed-attr-function': `
    <rect class="lo-card-bg" x="16" y="12" width="128" height="22" rx="6" stroke="var(--accent)" stroke-width="1.2"/>
    <text class="lo-txt-accent" x="80" y="26" text-anchor="middle">data-progress="78%"</text>
    <path class="lo-stroke-accent" d="M80 35v10m-3.5-3.5 3.5 3.5 3.5-3.5"/>
    <rect class="lo-frame" x="16" y="49" width="128" height="39" rx="7"/>
    <circle class="lo-fill-ok" cx="30" cy="62" r="6"/>
    <rect class="lo-line-s" x="42" y="59.5" width="46" height="5" rx="2.5"/>
    <rect class="lo-line-m" x="24" y="74" width="112" height="7" rx="3.5"/>
    <rect class="lo-fill-ok" x="24" y="74" width="87" height="7" rx="3.5"/>`,

  'css-if-function': `
    <rect class="lo-fill-v" x="12" y="38" width="42" height="24" rx="7"/>
    <text class="lo-txt-light" x="33" y="53" text-anchor="middle">if()</text>
    <path class="lo-stroke-ok" d="M54 46C68 46 68 23 82 23"/>
    <path class="lo-stroke-o" d="M54 50H82"/>
    <path class="lo-stroke-p" d="M54 54C68 54 68 77 82 77"/>
    <rect class="lo-fill-ok-soft" x="82" y="13" width="66" height="20" rx="6" stroke="var(--ok)" stroke-width="1.3"/>
    <circle class="lo-fill-ok" cx="93" cy="23" r="4"/>
    <rect class="lo-line-s" x="102" y="21" width="36" height="4" rx="2"/>
    <rect class="lo-fill-o-soft" x="82" y="40" width="66" height="20" rx="6" stroke="var(--orange)" stroke-width="1.3"/>
    <circle class="lo-fill-o" cx="93" cy="50" r="4"/>
    <rect class="lo-line-s" x="102" y="48" width="32" height="4" rx="2"/>
    <rect class="lo-fill-p-soft" x="82" y="67" width="66" height="20" rx="6" stroke="var(--pink)" stroke-width="1.3"/>
    <circle class="lo-fill-p" cx="93" cy="77" r="4"/>
    <rect class="lo-line-s" x="102" y="75" width="38" height="4" rx="2"/>`,

  'css-custom-function': `
    <rect class="lo-card-bg" x="12" y="22" width="64" height="56" rx="8" stroke="var(--accent)" stroke-width="1.4"/>
    <text class="lo-txt-accent" x="44" y="42" text-anchor="middle">@function</text>
    <text class="lo-txt-muted" x="44" y="56" text-anchor="middle">--tint()</text>
    <circle class="lo-fill-v" cx="44" cy="68" r="4.5"/>
    <path class="lo-stroke-accent" d="M77 50h14m-4-4 4 4-4 4"/>
    <rect class="lo-fill-v-soft" x="96" y="14" width="52" height="20" rx="5"/>
    <rect class="lo-fill-v" x="96" y="40" width="52" height="20" rx="5" opacity="0.65"/>
    <rect class="lo-fill-v" x="96" y="66" width="52" height="20" rx="5"/>`,

  'css-navigation-source': `
    <rect class="lo-card-bg" x="10" y="20" width="40" height="60" rx="6"/>
    <rect class="lo-line-m" x="16" y="28" width="28" height="20" rx="3"/>
    <rect class="lo-line-m" x="16" y="54" width="22" height="4" rx="2"/>

    <rect class="lo-fill-v-soft" x="58" y="14" width="44" height="72" rx="7" stroke="var(--accent)" stroke-width="1.8"/>
    <rect class="lo-fill-v" x="64" y="21" width="32" height="24" rx="4"/>
    <circle fill="none" stroke="white" stroke-width="1.8" stroke-dasharray="14 6" cx="80" cy="33" r="6"/>
    <rect class="lo-line-s" x="64" y="53" width="28" height="4.5" rx="2"/>
    <rect class="lo-line-m" x="64" y="62" width="20" height="4" rx="2"/>
    <path class="lo-stroke-p" d="M98 20l10-8m-6 0h6v6"/>

    <rect class="lo-card-bg" x="110" y="20" width="40" height="60" rx="6"/>
    <rect class="lo-line-m" x="116" y="28" width="28" height="20" rx="3"/>
    <rect class="lo-line-m" x="116" y="54" width="24" height="4" rx="2"/>`,

  // ========================================================================
  // H0 — GIMMICKS (30)
  // ========================================================================
  'holographic-effect': `
    <defs>
      <linearGradient id="lo-h1-holo" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="28%" stop-color="#2dd4bf"/>
        <stop offset="56%" stop-color="#3b82f6"/>
        <stop offset="80%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#8b5cf6"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="12" y="10" width="136" height="80" rx="10"/>
    <rect x="28" y="18" width="104" height="64" rx="9" fill="url(#lo-h1-holo)" opacity="0.88" transform="rotate(-3 80 50)"/>
    <path fill="white" opacity="0.32" d="M56 16l24-2-28 70-18 1z"/>
    <circle class="lo-dot-light" cx="46" cy="38" r="6"/>
    <rect class="lo-dot-light" x="58" y="34" width="48" height="5" rx="2.5"/>
    <rect class="lo-dot-light" x="58" y="44" width="34" height="4" rx="2" opacity="0.65"/>`,

  'scroll-text-zoom-mask': `
    <defs>
      <linearGradient id="lo-h2-sky" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--cyan)"/>
        <stop offset="55%" stop-color="var(--blue)"/>
        <stop offset="100%" stop-color="var(--violet)"/>
      </linearGradient>
      <clipPath id="lo-h2-clip">
        <text x="80" y="71" text-anchor="middle" font-family="var(--font-display)" font-size="56" font-weight="800" letter-spacing="-2">AIR</text>
      </clipPath>
    </defs>
    <rect class="lo-frame" x="12" y="10" width="136" height="80" rx="8"/>
    <g clip-path="url(#lo-h2-clip)">
      <rect x="12" y="10" width="136" height="80" fill="url(#lo-h2-sky)"/>
      <circle cx="114" cy="34" r="14" fill="var(--pink)" opacity="0.7"/>
      <path d="M12 78l36-26 28 18 32-24 40 32v14H12Z" fill="var(--orange)" opacity="0.55"/>
    </g>
    <text fill="none" stroke="var(--c-quinary)" stroke-width="0.9" x="80" y="71" text-anchor="middle" font-family="var(--font-display)" font-size="56" font-weight="800" letter-spacing="-2">AIR</text>`,

  'confetti-like-random': `
    <circle class="lo-fill-p-soft" cx="80" cy="52" r="21"/>
    <path class="lo-fill-p" d="M80 65l-1.8-1.6C70 56 65 51.4 65 45.8 65 41.2 68.6 38 73 38c2.6 0 5.1 1.2 7 3.2 1.9-2 4.4-3.2 7-3.2 4.4 0 8 3.2 8 7.8 0 5.6-5 10.2-13.2 17.6L80 65Z"/>
    <circle class="lo-fill-v" cx="46" cy="24" r="3.5"/>
    <circle class="lo-fill-c" cx="118" cy="28" r="3.5"/>
    <circle class="lo-fill-o" cx="38" cy="54" r="3"/>
    <circle class="lo-fill-b" cx="122" cy="58" r="3"/>
    <rect class="lo-fill-o" x="64" y="16" width="7" height="3.5" rx="1.5" transform="rotate(-24 67 17)"/>
    <rect class="lo-fill-v" x="96" y="16" width="7" height="3.5" rx="1.5" transform="rotate(28 99 17)"/>
    <rect class="lo-fill-p" x="45" y="74" width="7" height="3.5" rx="1.5" transform="rotate(20 48 75)"/>
    <rect class="lo-fill-ok" x="108" y="74" width="7" height="3.5" rx="1.5" transform="rotate(-22 111 75)"/>`,

  'scroll-product-spin': `
    <ellipse fill="none" stroke="var(--c-quinary)" stroke-width="1.4" stroke-dasharray="4 3" cx="80" cy="64" rx="54" ry="18"/>
    <path class="lo-stroke-accent" d="M126 57c6 3 9 6 8 10-2 7-26 14-54 14s-52-7-54-14c-1-3 2-7 8-10"/>
    <path class="lo-stroke-accent" d="M119 76l7 2-3 6"/>
    <rect class="lo-fill-v" x="58" y="20" width="44" height="36" rx="10" transform="rotate(-8 80 38)"/>
    <rect class="lo-dot-light" x="66" y="34" width="28" height="6" rx="3" transform="rotate(-8 80 38)"/>
    <rect class="lo-fill-p" x="62" y="73" width="36" height="15" rx="7.5"/>
    <text class="lo-txt-light" x="80" y="83" text-anchor="middle">360°</text>`,

  'scroll-text-highlight': `
    <rect class="lo-fill-dark" x="12" y="12" width="136" height="76" rx="8"/>
    <rect class="lo-dot-light" x="24" y="23" width="108" height="7" rx="3.5"/>
    <rect class="lo-dot-light" x="24" y="37" width="96" height="7" rx="3.5"/>
    <rect fill="#4b5563" x="24" y="51" width="112" height="7" rx="3.5"/>
    <rect class="lo-fill-p" x="24" y="51" width="66" height="7" rx="3.5"/>
    <rect fill="#3f4654" x="24" y="65" width="88" height="7" rx="3.5"/>`,

  'neon-glow-border-blur': `
    <defs>
      <linearGradient id="lo-h6-neon" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ec4899"/>
        <stop offset="50%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#06b6d4"/>
      </linearGradient>
      <filter id="lo-h6-blur" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>
    <rect class="lo-fill-dark" x="10" y="10" width="140" height="80" rx="10"/>
    <rect x="34" y="22" width="92" height="56" rx="10" fill="none" stroke="url(#lo-h6-neon)" stroke-width="5" filter="url(#lo-h6-blur)" opacity="0.85"/>
    <rect x="34" y="22" width="92" height="56" rx="10" class="lo-fill-dark" stroke="url(#lo-h6-neon)" stroke-width="2.4"/>
    <rect class="lo-dot-light" x="50" y="42" width="60" height="5" rx="2.5" opacity="0.9"/>
    <rect class="lo-dot-light" x="60" y="53" width="40" height="4" rx="2" opacity="0.45"/>`,

  'border-area-spin-button': `
    <defs>
      <linearGradient id="lo-h7-spin" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#06b6d4"/>
        <stop offset="50%" stop-color="#8b5cf6"/>
        <stop offset="100%" stop-color="#ec4899"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="12" y="12" width="136" height="76" rx="10"/>
    <rect x="28" y="34" width="104" height="32" rx="16" fill="rgb(255 255 255 / 0.06)" stroke="url(#lo-h7-spin)" stroke-width="3"/>
    <text class="lo-txt-light" x="80" y="53" text-anchor="middle">border-area</text>`,

  'product-color-recolor': `
    <rect class="lo-frame" x="12" y="10" width="136" height="58" rx="8"/>
    <path class="lo-fill-p" d="M36 52l10-18c2-3 5-5 9-5h40c4 0 8 2 11 5l14 10c4 2 6 4 6 8v5H32v-5h4Z"/>
    <path class="lo-dot-light" opacity="0.5" d="M54 33h38l8 9H46z"/>
    <circle class="lo-fill-dark" cx="54" cy="56" r="8"/>
    <circle class="lo-dot-light" cx="54" cy="56" r="3"/>
    <circle class="lo-fill-dark" cx="108" cy="56" r="8"/>
    <circle class="lo-dot-light" cx="108" cy="56" r="3"/>
    <circle class="lo-fill-p" cx="52" cy="82" r="6.5" stroke="var(--text-primary)" stroke-width="1.5"/>
    <circle class="lo-fill-v" cx="71" cy="82" r="6"/>
    <circle class="lo-fill-c" cx="90" cy="82" r="6"/>
    <circle class="lo-fill-o" cx="109" cy="82" r="6"/>`,

  'focus-carousel-view-inline': `
    <rect class="lo-fill-b-soft" x="8" y="31" width="18" height="38" rx="4" opacity="0.6"/>
    <rect class="lo-fill-v-soft" x="30" y="23" width="24" height="54" rx="5"/>
    <rect class="lo-fill-v" x="58" y="14" width="44" height="72" rx="7"/>
    <circle class="lo-dot-light" cx="80" cy="40" r="8"/>
    <rect class="lo-dot-light" x="68" y="56" width="24" height="4" rx="2"/>
    <rect class="lo-fill-p-soft" x="106" y="23" width="24" height="54" rx="5"/>
    <rect class="lo-fill-c-soft" x="134" y="31" width="18" height="38" rx="4" opacity="0.6"/>`,

  'floating-label-material': `
    <rect class="lo-card-bg" x="20" y="34" width="120" height="40" rx="7" stroke="var(--accent)" stroke-width="1.7"/>
    <rect fill="var(--page-bg)" x="30" y="26" width="42" height="14" rx="3"/>
    <text class="lo-txt-accent" x="51" y="36" text-anchor="middle">E-Mail</text>
    <rect class="lo-line-s" x="32" y="51" width="66" height="5" rx="2.5"/>
    <rect class="lo-fill-p" x="102" y="46" width="2" height="15" rx="1"/>
    <path class="lo-stroke-p" d="M124 22l-4-6-4 6m4-6v12"/>`,

  'collapsing-appbar-scroll': `
    <rect class="lo-frame" x="12" y="12" width="58" height="76" rx="8"/>
    <rect class="lo-fill-v" x="16" y="16" width="50" height="32" rx="5"/>
    <circle class="lo-dot-light" cx="27" cy="32" r="6"/>
    <rect class="lo-dot-light" x="37" y="29" width="22" height="5" rx="2.5"/>
    <rect class="lo-line-m" x="18" y="55" width="44" height="4" rx="2"/>
    <rect class="lo-line-m" x="18" y="64" width="34" height="4" rx="2"/>

    <path class="lo-stroke-accent" d="M74 50h12m-4-4 4 4-4 4"/>

    <rect class="lo-frame" x="90" y="12" width="58" height="76" rx="8"/>
    <rect class="lo-fill-v" x="94" y="16" width="50" height="14" rx="4"/>
    <circle class="lo-dot-light" cx="102" cy="23" r="3.5"/>
    <rect class="lo-dot-light" x="109" y="21" width="20" height="4" rx="2"/>
    <rect class="lo-line-s" x="96" y="38" width="44" height="4" rx="2"/>
    <rect class="lo-line-m" x="96" y="47" width="38" height="4" rx="2"/>
    <rect class="lo-line-m" x="96" y="56" width="42" height="4" rx="2"/>
    <rect class="lo-line-m" x="96" y="65" width="30" height="4" rx="2"/>`,

  'variable-icon-fill-morph': `
    <rect class="lo-card-bg" x="16" y="22" width="48" height="56" rx="8"/>
    <path fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round" d="M40 34l4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.4L40 55.6l-8.4 4.5 1.6-9.4-6.9-6.7 9.5-1.4Z"/>
    <path class="lo-stroke-p" d="M70 50h20m-4-4 4 4-4 4"/>
    <text class="lo-txt-accent" x="80" y="40" text-anchor="middle">FILL</text>
    <rect class="lo-fill-v-soft" x="96" y="22" width="48" height="56" rx="8" stroke="var(--accent)" stroke-width="1.3"/>
    <path class="lo-fill-v" d="M120 34l4.2 8.6 9.5 1.4-6.9 6.7 1.6 9.4-8.4-4.5-8.4 4.5 1.6-9.4-6.9-6.7 9.5-1.4Z"/>`,

  'wavy-progress-bar-mask': `
    <rect class="lo-frame" x="12" y="24" width="136" height="52" rx="10"/>
    <line stroke="var(--c-senary)" stroke-width="5" stroke-linecap="round" x1="24" y1="50" x2="136" y2="50"/>
    <path fill="none" stroke="var(--violet)" stroke-width="4.5" stroke-linecap="round" d="M24 50q8-10 16 0t16 0 16 0 16 0 16 0"/>
    <circle class="lo-fill-p" cx="104" cy="50" r="5"/>`,

  'tactile-material-switch': `
    <rect class="lo-fill-v" x="34" y="26" width="92" height="48" rx="24"/>
    <rect class="lo-dot-light" x="80" y="32" width="40" height="36" rx="18"/>
    <path class="lo-stroke-v" stroke-width="2.6" d="M93 50.5l4.8 4.8 9.2-9.8"/>`,

  'spring-phone-screen-press': `
    <rect class="lo-frame" x="48" y="8" width="64" height="84" rx="13"/>
    <rect class="lo-fill-v" x="55" y="16" width="50" height="68" rx="12"/>
    <rect class="lo-dot-light" x="72" y="21" width="16" height="3" rx="1.5" opacity="0.6"/>
    <circle class="lo-fill-p" cx="80" cy="50" r="10" opacity="0.9"/>
    <path class="lo-stroke-accent" d="M36 22l6 6m0-6-6 6M124 22l-6 6m0-6 6 6M36 78l6-6m0 6-6-6M124 78l-6-6m0 6 6-6" opacity="0.7"/>`,

  'fab-menu-starting-style': `
    <rect class="lo-frame" x="16" y="10" width="128" height="80" rx="8"/>
    <rect class="lo-line-m" x="26" y="22" width="58" height="5" rx="2.5"/>
    <rect class="lo-line-m" x="26" y="33" width="44" height="4" rx="2"/>
    <line class="lo-dash-accent" x1="118" y1="22" x2="118" y2="66"/>
    <circle class="lo-fill-c" cx="118" cy="22" r="7.5"/>
    <circle class="lo-fill-b" cx="118" cy="39" r="7.5"/>
    <circle class="lo-fill-p" cx="118" cy="56" r="7.5"/>
    <circle class="lo-fill-v" cx="118" cy="75" r="10.5"/>
    <path class="lo-stroke-light" stroke-width="2" d="M118 70.5v9m-4.5-4.5h9"/>`,

  'ambient-cover-glow': `
    <defs>
      <radialGradient id="lo-h17-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ec4899" stop-opacity="0.9"/>
        <stop offset="55%" stop-color="#8b5cf6" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lo-h17-cov" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f97316"/>
        <stop offset="50%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#7c3aed"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="12" y="10" width="136" height="80" rx="10"/>
    <ellipse cx="80" cy="52" rx="46" ry="34" fill="url(#lo-h17-glow)"/>
    <rect x="54" y="23" width="52" height="52" rx="9" fill="url(#lo-h17-cov)"/>
    <circle class="lo-dot-light" cx="80" cy="49" r="10" opacity="0.35"/>`,

  'card-sheen-hover-sweep': `
    <defs>
      <clipPath id="lo-h18-clip"><rect x="26" y="16" width="108" height="68" rx="10"/></clipPath>
      <linearGradient id="lo-h18-beam" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="white" stop-opacity="0"/>
        <stop offset="50%" stop-color="white" stop-opacity="0.65"/>
        <stop offset="100%" stop-color="white" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-v" x="26" y="16" width="108" height="68" rx="10"/>
    <rect class="lo-dot-light" x="38" y="30" width="44" height="6" rx="3" opacity="0.8"/>
    <rect class="lo-dot-light" x="38" y="42" width="66" height="4" rx="2" opacity="0.45"/>
    <g clip-path="url(#lo-h18-clip)">
      <polygon fill="url(#lo-h18-beam)" points="72,10 108,10 82,90 46,90"/>
    </g>`,

  'glass-slider-variable': `
    <rect class="lo-fill-dark" x="12" y="10" width="136" height="80" rx="10"/>
    <circle class="lo-fill-p" cx="56" cy="38" r="18" opacity="0.85"/>
    <circle class="lo-fill-c" cx="104" cy="40" r="18" opacity="0.8"/>
    <rect class="lo-glass" x="34" y="18" width="92" height="44" rx="9"/>
    <rect class="lo-dot-light" x="46" y="32" width="40" height="5" rx="2.5" opacity="0.85"/>
    <rect class="lo-dot-light" x="46" y="42" width="60" height="4" rx="2" opacity="0.5"/>
    <rect fill="rgb(255 255 255 / 0.22)" x="34" y="72" width="92" height="5" rx="2.5"/>
    <rect class="lo-fill-v" x="34" y="72" width="58" height="5" rx="2.5"/>
    <circle class="lo-dot-light" cx="92" cy="74.5" r="5.5"/>`,

  'self-ticking-checkbox': `
    <rect class="lo-fill-v-soft" x="52" y="22" width="56" height="56" rx="14" stroke="var(--violet)" stroke-width="2.2"/>
    <path fill="none" stroke="var(--violet)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M65 51l10 10 21-23"/>
    <circle class="lo-fill-p" cx="96" cy="38" r="3.5"/>`,

  'material-split-slider': `
    <rect class="lo-frame" x="12" y="22" width="136" height="56" rx="10"/>
    <rect class="lo-fill-v" x="22" y="42" width="62" height="16" rx="5"/>
    <rect class="lo-fill-p" x="90" y="31" width="5" height="38" rx="2.5"/>
    <rect class="lo-fill-v-soft" x="101" y="42" width="37" height="16" rx="5"/>`,

  'tv-intro-clip-reveal': `
    <rect class="lo-fill-dark" x="14" y="12" width="132" height="76" rx="8"/>
    <rect class="lo-fill-v" x="20" y="30" width="120" height="40" rx="4"/>
    <rect class="lo-fill-p" x="20" y="30" width="120" height="40" rx="4" opacity="0.4"/>
    <text class="lo-txt-light" x="80" y="53" text-anchor="middle">REVEAL</text>
    <path class="lo-stroke-light" d="M80 26v-9m-3.5 3.5L80 17l3.5 3.5M80 74v9m-3.5-3.5L80 83l3.5-3.5" opacity="0.8"/>`,

  'gliding-pill-anchor-nav': `
    <rect class="lo-frame" x="10" y="32" width="140" height="36" rx="18"/>
    <rect class="lo-fill-v" x="45" y="37" width="36" height="26" rx="13"/>
    <rect class="lo-line-m" x="18" y="48" width="20" height="4" rx="2"/>
    <rect class="lo-dot-light" x="53" y="48" width="20" height="4" rx="2"/>
    <rect class="lo-line-m" x="88" y="48" width="22" height="4" rx="2"/>
    <rect class="lo-line-m" x="118" y="48" width="22" height="4" rx="2"/>
    <path class="lo-stroke-p" d="M63 22h28m-4-4 4 4-4 4"/>`,

  'metaball-goo-filters': `
    <rect class="lo-fill-dark" x="12" y="10" width="136" height="80" rx="10"/>
    <path class="lo-fill-p" d="M56 30a20 20 0 1 0 0 40c9 0 14-7 24-7s15 7 24 7a20 20 0 1 0 0-40c-9 0-14 7-24 7s-15-7-24-7Z"/>
    <circle class="lo-fill-v" cx="56" cy="50" r="14" opacity="0.55"/>
    <circle class="lo-fill-c" cx="104" cy="50" r="14" opacity="0.45"/>`,

  'fx-animations-micro-lib': `
    <rect class="lo-card-bg" x="12" y="14" width="42" height="72" rx="7"/>
    <path class="lo-dash-accent" fill="none" d="M22 64Q33 24 44 64"/>
    <circle class="lo-fill-v" cx="33" cy="36" r="7"/>

    <rect class="lo-card-bg" x="59" y="14" width="42" height="72" rx="7"/>
    <circle fill="none" stroke="var(--pink)" stroke-width="1.3" opacity="0.4" cx="80" cy="50" r="16"/>
    <circle fill="none" stroke="var(--pink)" stroke-width="1.5" opacity="0.7" cx="80" cy="50" r="11"/>
    <circle class="lo-fill-p" cx="80" cy="50" r="6"/>

    <rect class="lo-card-bg" x="106" y="14" width="42" height="72" rx="7"/>
    <path class="lo-stroke-b" stroke-width="1.8" d="M116 50l5-8 6 16 6-16 5 8"/>`,

  'image-box-reflect': `
    <defs>
      <linearGradient id="lo-h26-ref" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="var(--violet)" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="var(--violet)" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-v" x="38" y="12" width="84" height="40" rx="7"/>
    <circle class="lo-dot-light" cx="58" cy="27" r="5"/>
    <path class="lo-fill-p" d="M38 45l20-16 14 11 16-14 34 19v7H38Z"/>
    <line class="lo-dash" x1="22" y1="55" x2="138" y2="55"/>
    <rect x="38" y="58" width="84" height="32" rx="7" fill="url(#lo-h26-ref)"/>`,

  'glassmorphism-card-5-lines': `
    <rect class="lo-fill-dark" x="12" y="10" width="136" height="80" rx="10"/>
    <circle class="lo-fill-p" cx="46" cy="36" r="20"/>
    <circle class="lo-fill-c" cx="114" cy="64" r="20"/>
    <circle class="lo-fill-v" cx="86" cy="28" r="14" opacity="0.8"/>
    <rect class="lo-glass" x="30" y="22" width="100" height="56" rx="10"/>
    <rect class="lo-dot-light" x="42" y="36" width="42" height="5.5" rx="2.75" opacity="0.9"/>
    <rect class="lo-dot-light" x="42" y="48" width="72" height="4" rx="2" opacity="0.55"/>
    <rect class="lo-dot-light" x="42" y="57" width="52" height="4" rx="2" opacity="0.4"/>`,

  'liquid-glass-svg-filter': `
    <defs>
      <linearGradient id="lo-h28-bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--blue)"/>
        <stop offset="50%" stop-color="var(--violet)"/>
        <stop offset="100%" stop-color="var(--pink)"/>
      </linearGradient>
    </defs>
    <rect x="12" y="10" width="136" height="80" rx="10" fill="url(#lo-h28-bg)"/>
    <path fill="none" stroke="rgb(255 255 255 / 0.28)" stroke-width="6" d="M12 30h136M12 50h136M12 70h136"/>
    <rect class="lo-glass" x="30" y="24" width="100" height="52" rx="26" stroke-width="2"/>
    <path fill="none" stroke="white" stroke-width="2.2" stroke-linecap="round" opacity="0.85" d="M48 31h38"/>
    <path fill="none" stroke="var(--cyan)" stroke-width="1.6" stroke-linecap="round" opacity="0.7" d="M74 69h38"/>`,

  'image-flip-scale': `
    <line class="lo-dash-accent" x1="80" y1="12" x2="80" y2="88"/>
    <rect class="lo-card-bg" x="16" y="22" width="54" height="56" rx="7"/>
    <polygon class="lo-fill-v" points="28,36 56,50 28,64 36,50"/>
    <rect class="lo-card-bg" x="90" y="22" width="54" height="56" rx="7"/>
    <polygon class="lo-fill-p" points="132,36 104,50 132,64 124,50"/>
    <path class="lo-stroke-accent" d="M68 17h24m-4-3.5 4 3.5-4 3.5M72 13.5 68 17l4 3.5"/>`,

  'animated-gradients': `
    <defs>
      <radialGradient id="lo-h30-a" cx="35%" cy="35%" r="55%">
        <stop offset="0%" stop-color="#06b6d4"/>
        <stop offset="60%" stop-color="#6366f1" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="lo-h30-b" cx="68%" cy="62%" r="55%">
        <stop offset="0%" stop-color="#f97316"/>
        <stop offset="50%" stop-color="#ec4899" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#ec4899" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="lo-h30-c" cx="62%" cy="32%" r="45%">
        <stop offset="0%" stop-color="#a3e635" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#a3e635" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect class="lo-fill-dark" x="10" y="10" width="140" height="80" rx="10"/>
    <circle cx="62" cy="44" r="34" fill="url(#lo-h30-a)"/>
    <circle cx="100" cy="56" r="34" fill="url(#lo-h30-b)"/>
    <circle cx="94" cy="34" r="24" fill="url(#lo-h30-c)"/>`,

  // ========================================================================
  // I0 — SHOWCASES (4)
  // ========================================================================
  'showcase-vip-holo-pass': `
    <defs>
      <radialGradient id="lo-sc1-au" cx="50%" cy="46%" r="52%">
        <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.75"/>
        <stop offset="55%" stop-color="#ec4899" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="lo-sc1-holo" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="35%" stop-color="#a855f7"/>
        <stop offset="70%" stop-color="#f472b6"/>
        <stop offset="100%" stop-color="#fbbf24"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="8" y="8" width="144" height="84" rx="10"/>
    <ellipse cx="80" cy="48" rx="54" ry="34" fill="url(#lo-sc1-au)"/>
    <rect x="38" y="18" width="84" height="44" rx="8" fill="url(#lo-sc1-holo)" opacity="0.88" stroke="#fff" stroke-opacity="0.45"/>
    <rect x="48" y="34" width="40" height="4" rx="2" fill="#fff" opacity="0.85"/>
    <rect x="48" y="42" width="24" height="3" rx="1.5" fill="#fff" opacity="0.5"/>
    <rect x="46" y="70" width="68" height="14" rx="7" fill="none" stroke="url(#lo-sc1-holo)" stroke-width="2"/>`,

  'showcase-keynote-scroll': `
    <defs>
      <linearGradient id="lo-sc2-bar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#ec4899"/>
        <stop offset="100%" stop-color="#34d399"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="8" y="8" width="144" height="84" rx="10"/>
    <rect x="16" y="16" width="128" height="3" rx="1.5" fill="url(#lo-sc2-bar)"/>
    <text x="80" y="54" text-anchor="middle" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="-1">CSS</text>
    <rect x="26" y="66" width="26" height="18" rx="4" fill="#334155" opacity="0.65"/>
    <rect x="60" y="62" width="40" height="24" rx="5" fill="#4f46e5" stroke="#93c5fd" stroke-width="1.2"/>
    <rect x="108" y="66" width="26" height="18" rx="4" fill="#334155" opacity="0.65"/>`,

  'showcase-zero-js-showroom': `
    <defs>
      <radialGradient id="lo-sc3-glow" cx="50%" cy="44%" r="48%">
        <stop offset="0%" stop-color="#ec4899" stop-opacity="0.72"/>
        <stop offset="65%" stop-color="#6366f1" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#6366f1" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect class="lo-fill-dark" x="8" y="8" width="144" height="84" rx="10"/>
    <circle cx="80" cy="45" r="36" fill="url(#lo-sc3-glow)"/>
    <path d="M58 54v-8a22 22 0 0 1 44 0v8" fill="none" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
    <rect x="52" y="46" width="12" height="22" rx="6" fill="#f472b6"/>
    <rect x="96" y="46" width="12" height="22" rx="6" fill="#f472b6"/>
    <circle cx="62" cy="80" r="4" fill="#4f86ff"/>
    <circle cx="74" cy="80" r="4" fill="#f472b6" stroke="#fff" stroke-width="1.2"/>
    <circle cx="86" cy="80" r="4" fill="#34d399"/>
    <circle cx="98" cy="80" r="4" fill="#fbbf24"/>`,

  'showcase-xray-exploded-3d': `
    <defs>
      <linearGradient id="lo-sc4-foil" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#a855f7"/>
        <stop offset="100%" stop-color="#fbbf24"/>
      </linearGradient>
    </defs>
    <rect class="lo-fill-dark" x="8" y="8" width="144" height="84" rx="10"/>
    <polygon points="80,58 124,72 80,86 36,72" fill="#6366f1" opacity="0.35"/>
    <polygon points="80,44 124,58 80,72 36,58" fill="#1e293b" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="80,30 124,44 80,58 36,44" fill="url(#lo-sc4-foil)" opacity="0.72"/>
    <polygon points="80,16 124,30 80,44 36,30" fill="none" stroke="url(#lo-sc4-foil)" stroke-width="2"/>`,

  // ========================================================================
  // J0 — NEUMORPHISM (10)
  // ========================================================================
  'neu-surfaces-flat-convex-concave': `
    <defs>
      <linearGradient id="lo-i1-convex" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--lo-neu-light)"/>
        <stop offset="100%" stop-color="var(--lo-neu-dark)"/>
      </linearGradient>
      <linearGradient id="lo-i1-concave" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--lo-neu-dark)"/>
        <stop offset="100%" stop-color="var(--lo-neu-light)"/>
      </linearGradient>
    </defs>
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="18" y="12" width="54" height="32" rx="9"/>
    <rect x="88" y="12" width="54" height="32" rx="9" fill="url(#lo-i1-convex)" class="lo-neu-shadow"/>
    <rect x="18" y="56" width="54" height="32" rx="9" fill="url(#lo-i1-concave)" class="lo-neu-shadow"/>
    <rect class="lo-neu-inset" x="88" y="56" width="54" height="32" rx="9"/>`,

  'neu-depth-blur-generator': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="48" y="14" width="64" height="40" rx="11"/>
    <circle class="lo-fill-v" cx="80" cy="34" r="6"/>
    <rect class="lo-neu-inset" x="24" y="66" width="112" height="7" rx="3.5"/>
    <rect class="lo-fill-v" x="24" y="66" width="68" height="7" rx="3.5"/>
    <circle class="lo-neu-raised" cx="92" cy="69.5" r="5.5"/>
    <rect class="lo-neu-inset" x="24" y="81" width="112" height="7" rx="3.5"/>
    <rect class="lo-fill-p" x="24" y="81" width="46" height="7" rx="3.5"/>
    <circle class="lo-neu-raised" cx="70" cy="84.5" r="5.5"/>`,

  'neu-tactile-buttons-icons': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <circle class="lo-neu-raised" cx="38" cy="34" r="16"/>
    <polygon class="lo-fill-v" points="35,28 45,34 35,40"/>
    <circle class="lo-neu-inset" cx="80" cy="34" r="16"/>
    <path class="lo-fill-p" d="M80 41l-6-5.5a4 4 0 0 1 6-5.2 4 4 0 0 1 6 5.2Z"/>
    <circle class="lo-neu-raised" cx="122" cy="34" r="16"/>
    <path class="lo-stroke-accent" stroke-width="2" d="M122 28v12m-6-6h12"/>
    <rect class="lo-neu-raised" x="34" y="64" width="92" height="22" rx="11"/>
    <rect class="lo-fill-v" x="58" y="72.5" width="44" height="5" rx="2.5"/>`,

  'neu-recessed-toggle-checkbox': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-inset" x="20" y="34" width="68" height="32" rx="16"/>
    <circle class="lo-fill-ok" cx="36" cy="50" r="4"/>
    <circle class="lo-neu-raised" cx="70" cy="50" r="12"/>
    <circle class="lo-fill-v" cx="70" cy="50" r="4"/>
    <rect class="lo-neu-inset" x="106" y="34" width="32" height="32" rx="9"/>
    <path class="lo-stroke-v" stroke-width="3" d="M115 50.5l5 5 9-10"/>`,

  'neu-pagination-bar': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="14" y="30" width="132" height="40" rx="14"/>
    <text class="lo-txt-muted" x="32" y="53" text-anchor="middle">1</text>
    <text class="lo-txt-muted" x="56" y="53" text-anchor="middle">2</text>
    <rect class="lo-neu-inset" x="68" y="38" width="24" height="24" rx="7"/>
    <text class="lo-txt-accent" x="80" y="53" text-anchor="middle">3</text>
    <text class="lo-txt-muted" x="104" y="53" text-anchor="middle">4</text>
    <text class="lo-txt-muted" x="128" y="53" text-anchor="middle">5</text>`,

  'neu-login-form-glow': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="28" y="10" width="104" height="80" rx="12" stroke="var(--accent)" stroke-width="1.2"/>
    <rect class="lo-neu-inset" x="40" y="22" width="80" height="16" rx="8"/>
    <rect class="lo-line-m" x="50" y="28" width="40" height="4" rx="2"/>
    <rect class="lo-neu-inset" x="40" y="44" width="80" height="16" rx="8"/>
    <circle class="lo-line-m" cx="52" cy="52" r="2"/>
    <circle class="lo-line-m" cx="60" cy="52" r="2"/>
    <circle class="lo-line-m" cx="68" cy="52" r="2"/>
    <circle class="lo-line-m" cx="76" cy="52" r="2"/>
    <rect class="lo-fill-v" x="48" y="67" width="64" height="15" rx="7.5"/>`,

  'neu-profile-card-pro': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="24" y="10" width="112" height="80" rx="12"/>
    <circle class="lo-neu-raised" cx="80" cy="33" r="14"/>
    <circle class="lo-fill-v" cx="80" cy="33" r="9"/>
    <rect class="lo-line-s" x="56" y="53" width="48" height="5" rx="2.5"/>
    <rect class="lo-neu-inset" x="34" y="65" width="26" height="16" rx="6"/>
    <rect class="lo-neu-inset" x="67" y="65" width="26" height="16" rx="6"/>
    <rect class="lo-neu-inset" x="100" y="65" width="26" height="16" rx="6"/>`,

  'neu-analog-clock': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <circle class="lo-neu-raised" cx="80" cy="50" r="38"/>
    <circle class="lo-neu-inset" cx="80" cy="50" r="29"/>
    <line class="lo-stroke-m" stroke-width="1.6" x1="80" y1="25" x2="80" y2="29"/>
    <line class="lo-stroke-m" stroke-width="1.6" x1="80" y1="71" x2="80" y2="75"/>
    <line class="lo-stroke-m" stroke-width="1.6" x1="55" y1="50" x2="59" y2="50"/>
    <line class="lo-stroke-m" stroke-width="1.6" x1="101" y1="50" x2="105" y2="50"/>
    <line class="lo-stroke-v" stroke-width="2.6" x1="80" y1="50" x2="80" y2="33"/>
    <line class="lo-stroke-b" stroke-width="2" x1="80" y1="50" x2="94" y2="44"/>
    <line class="lo-stroke-p" stroke-width="1.4" x1="80" y1="54" x2="66" y2="62"/>
    <circle class="lo-fill-p" cx="80" cy="50" r="3"/>`,

  'neu-equalizer-loader': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-inset" x="26" y="14" width="16" height="72" rx="8"/>
    <rect class="lo-fill-v" x="28.5" y="44" width="11" height="39.5" rx="5.5"/>
    <circle class="lo-dot-light" cx="34" cy="49" r="3.5"/>

    <rect class="lo-neu-inset" x="49" y="14" width="16" height="72" rx="8"/>
    <rect class="lo-fill-p" x="51.5" y="28" width="11" height="55.5" rx="5.5"/>
    <circle class="lo-dot-light" cx="57" cy="33" r="3.5"/>

    <rect class="lo-neu-inset" x="72" y="14" width="16" height="72" rx="8"/>
    <rect class="lo-fill-b" x="74.5" y="54" width="11" height="29.5" rx="5.5"/>
    <circle class="lo-dot-light" cx="80" cy="59" r="3.5"/>

    <rect class="lo-neu-inset" x="95" y="14" width="16" height="72" rx="8"/>
    <rect class="lo-fill-c" x="97.5" y="22" width="11" height="61.5" rx="5.5"/>
    <circle class="lo-dot-light" cx="103" cy="27" r="3.5"/>

    <rect class="lo-neu-inset" x="118" y="14" width="16" height="72" rx="8"/>
    <rect class="lo-fill-o" x="120.5" y="38" width="11" height="45.5" rx="5.5"/>
    <circle class="lo-dot-light" cx="126" cy="43" r="3.5"/>`,

  'neu-micro-lib-showcase': `
    <rect class="lo-neu-bg" x="0" y="0" width="160" height="100"/>
    <rect class="lo-neu-raised" x="14" y="14" width="60" height="34" rx="9"/>
    <text class="lo-txt-accent" x="44" y="34" text-anchor="middle">.neu-*</text>
    <rect class="lo-neu-inset" x="82" y="14" width="64" height="34" rx="9"/>
    <rect class="lo-line-m" x="92" y="29" width="44" height="4.5" rx="2"/>
    <circle class="lo-neu-raised" cx="30" cy="70" r="14"/>
    <circle class="lo-fill-v" cx="30" cy="70" r="5"/>
    <rect class="lo-neu-raised" x="52" y="58" width="52" height="24" rx="12"/>
    <rect class="lo-fill-p" x="64" y="67.5" width="28" height="5" rx="2.5"/>
    <rect class="lo-neu-inset" x="112" y="58" width="34" height="24" rx="12"/>
    <circle class="lo-neu-raised" cx="134" cy="70" r="8"/>`,
};

export const FALLBACK_THUMB = `
  <rect class="lo-frame" x="12" y="12" width="136" height="76" rx="8"/>
  <rect class="lo-fill-v" x="20" y="20" width="56" height="60" rx="5"/>
  <rect class="lo-fill-p-soft" x="84" y="20" width="56" height="27" rx="5"/>
  <rect class="lo-fill-b-soft" x="84" y="53" width="56" height="27" rx="5"/>`;
