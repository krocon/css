// German / English switch, same rules as krocon.de/angular-signals:
// a stored choice wins, otherwise English on krocon.com, otherwise the browser language if it starts with "de", otherwise English.
import { CATEGORIES_EN, HACKS_EN } from '../data/en.js?v=47';

const STORAGE_KEY = 'css-hacks-lang';

export function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'de' || saved === 'en') return saved;
  } catch {}
  if (/(^|\.)krocon\.com$/i.test(location.hostname)) return 'en';
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
  return /^de\b/i.test(nav) ? 'de' : 'en';
}

export function storeLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
}

// --------------------------------------------------------------------------
// UI strings: [German, English]
// --------------------------------------------------------------------------
const UI = {
  docTitle: ['CSS Hacks — Interaktive Live-Referenz & Studio', 'CSS Hacks — Interactive Live Reference & Studio'],
  docDescription: [
    'Die interaktive CSS-Hacks-Sammlung: Links das laufende Ergebnis, rechts editierbares CSS & HTML. Inspiriert von 1linelayouts.com, modern-css-60s, css-cookbook, css-playground & CSS2.',
    'The interactive CSS hacks collection: the live result on the left, editable CSS & HTML on the right. Inspired by 1linelayouts.com, modern-css-60s, css-cookbook, css-playground & CSS2.'
  ],
  skipLink: ['Direkt zu den CSS-Hacks springen', 'Skip to the CSS hacks'],
  brandHome: ['CSS Hacks Startseite', 'CSS Hacks home'],
  brandSub: ['Live-Labor & Studio', 'Live lab & studio'],
  searchPlaceholder: ['Hack suchen … z. B. zentrieren, clamp, :has, oklch, popover', 'Search hacks … e.g. center, clamp, :has, oklch, popover'],
  searchLabel: ['CSS-Hacks durchsuchen', 'Search CSS hacks'],
  noExpLabel: ['Keine experimentellen Features', 'No experimental features'],
  noExpTitle: ['Experimentelle Features ausblenden', 'Hide experimental features'],
  studioOpenTitle: ['YouTube-Präsentationsmodus starten (Taste P)', 'Start YouTube presentation mode (key P)'],
  themeToggle: ['Hell / Dunkel umschalten', 'Toggle light / dark'],
  toLight: ['Zum hellen Layout wechseln', 'Switch to light layout'],
  toDark: ['Zum dunklen Layout wechseln', 'Switch to dark layout'],
  language: ['Sprache', 'Language'],
  heroCount: ['{n} interaktive CSS-Hacks', '{n} interactive CSS hacks'],
  heroEditable: ['100% live editierbar', '100% live editable'],
  heroTitle: [
    'Moderne <span class="hero-accent">CSS Hacks</span><br>zum Anfassen, Testen &amp; <span class="hero-italic">Präsentieren.</span>',
    'Modern <span class="hero-accent">CSS hacks</span><br>to touch, test &amp; <span class="hero-italic">present.</span>'
  ],
  heroLead: [
    'Links das <strong>laufende Ergebnis</strong> (stufenlos skalierbar), rechts <strong>CSS &amp; HTML</strong> direkt zum Bearbeiten.',
    'The <strong>live result</strong> on the left (resizable), <strong>CSS &amp; HTML</strong> on the right, ready to edit.'
  ],
  quickLabel: ['Schnell-Tipp', 'Quick picks'],
  quickAria: ['Schnellsuche nach Problem', 'Quick search by problem'],
  quickCenter: ['Perfekt zentrieren', 'Center perfectly'],
  quickGrid: ['Responsive Grid', 'Responsive grid'],
  quickEllipsis: ['Text abschneiden', 'Truncate text'],
  quickNoJs: ['Ohne JavaScript', 'Without JavaScript'],
  quickOklch: ['Moderne Farben', 'Modern colors'],
  quickVars: ['CSS Variables', 'CSS variables'],
  quickCurrent: ['currentColor', 'currentColor'],
  quickScroll: ['Scroll-Animation', 'Scroll animation'],
  quickHas: [':has() Selektor', ':has() selector'],
  filterAria: ['Kategorien und Browser-Support filtern', 'Filter categories and browser support'],
  categoriesAria: ['Kategorien', 'Categories'],
  supportFilter: ['Browser-Support filtern', 'Filter browser support'],
  supportFilterAria: ['Nach Browser-Support filtern', 'Filter by browser support'],
  supportAll: ['Alle Support-Stufen', 'All support levels'],
  supportExperimental: ['Experimental / Next', 'Experimental / Next'],
  all: ['Alle', 'All'],
  tocAria: ['Inhaltsverzeichnis', 'Table of contents'],
  tocTitle: ['Inhaltsverzeichnis', 'Contents'],
  tocTop: ['↑ Top', '↑ Top'],
  tocTopTitle: ['Nach oben', 'Back to top'],
  tocFilter: ['Liste filtern …', 'Filter list …'],
  tocFilterAria: ['Inhaltsverzeichnis filtern', 'Filter table of contents'],
  tocFilterClear: ['Filter leeren', 'Clear filter'],
  tocEmpty: ['Keine Treffer', 'No matches'],
  imprint: ['Impressum', 'Imprint'],
  emptyTitle: ['Kein CSS-Hack gefunden', 'No CSS hack found'],
  emptyText: ['Versuche einen anderen Suchbegriff oder setze die aktiven Filter zurück.', 'Try another search term or reset the active filters.'],
  resetFilters: ['Filter zurücksetzen', 'Reset filters'],
  resourcesTitle: ['Wichtige CSS-Links', 'Key CSS links'],
  resourcesDesc: ['Referenzen, Browser-Support und aktuelle Spezifikationen zum Nachschlagen.', 'References, browser support and current specifications to look things up.'],
  resCaniuse: ['Browser-Support für CSS- &amp; Web-Features prüfen', 'Check browser support for CSS &amp; web features'],
  resMdn: ['Offizielle CSS-Referenz, Beispiele &amp; Guides', 'Official CSS reference, examples &amp; guides'],
  resBaseline: ['Status für Widely &amp; Newly Available Features', 'Status of widely &amp; newly available features'],
  resW3c: ['Aktuelle CSS-Spezifikationen &amp; Working Drafts', 'Current CSS specifications &amp; working drafts'],
  resTricks: ['Kompakte Spickzettel zu Grid, Flexbox &amp; mehr', 'Compact cheat sheets for grid, flexbox &amp; more'],
  resChrome: ['Artikel &amp; Demos zu neuen CSS- und UI-APIs', 'Articles &amp; demos on new CSS and UI APIs'],
  studioExit: ['Studio-Modus beenden (Esc)', 'Exit studio mode (Esc)'],
  studioExitAria: ['Studio-Modus beenden', 'Exit studio mode'],
  studioWidthAria: ['Vorschaubreite', 'Preview width'],
  studioPrev: ['← Zurück', '← Back'],
  studioPrevTitle: ['Vorheriger Hack (←)', 'Previous hack (←)'],
  studioNext: ['Weiter →', 'Next →'],
  studioNextTitle: ['Nächster Hack (→)', 'Next hack (→)'],
  studioCleanTitle: ['Clean Recording View umschalten (C)', 'Toggle clean recording view (C)'],
  studioClean: ['Clean', 'Clean'],
  studioShowUi: ['UI zeigen', 'Show UI'],
  studioClose: ['Schließen (Esc)', 'Close (Esc)'],
  studioCloseAria: ['Studio schließen', 'Close studio'],
  studioShortcuts: [
    '<kbd>←</kbd><kbd>→</kbd> Slide · <kbd>R</kbd> Reset · <kbd>C</kbd> Clean · <kbd>Esc</kbd> Beenden',
    '<kbd>←</kbd><kbd>→</kbd> Slide · <kbd>R</kbd> Reset · <kbd>C</kbd> Clean · <kbd>Esc</kbd> Exit'
  ],
  liveResult: ['Live-Ergebnis', 'Live result'],
  previewWidthAria: ['Vorschaubreite wählen', 'Choose preview width'],
  livePreview: ['Live-Vorschau: {t}', 'Live preview: {t}'],
  dragWidth: ['Breite stufenlos ziehen', 'Drag to resize'],
  codeViewAria: ['Code-Ansicht', 'Code view'],
  copyCss: ['CSS kopieren', 'Copy CSS'],
  copyHtml: ['HTML kopieren', 'Copy HTML'],
  resetTitle: ['Auf Original zurücksetzen', 'Reset to original'],
  cssEditable: ['CSS · live editierbar', 'CSS · live editable'],
  htmlEditable: ['HTML · live editierbar', 'HTML · live editable'],
  cssCodeFor: ['CSS Code für {t}', 'CSS code for {t}'],
  htmlCodeFor: ['HTML Code für {t}', 'HTML code for {t}'],
  present: ['▶ Präsentieren', '▶ Present'],
  presentTitle: ['Im YouTube-Studio-Modus präsentieren', 'Present in YouTube studio mode'],
  linkTitle: ['Direktlink kopieren', 'Copy direct link'],
  directLink: ['Direktlink', 'Direct link'],
  copied: ['{x} kopiert!', '{x} copied!'],
  copiedBtn: ['✓ Kopiert', '✓ Copied'],
  copyFailed: ['Kopieren nicht möglich', 'Copying not possible'],
  codeReset: ['Code zurückgesetzt', 'Code reset'],
  slideReset: ['Slide zurückgesetzt', 'Slide reset'],
  darkOn: ['Dark Mode aktiviert', 'Dark mode on'],
  lightOn: ['Light Mode aktiviert', 'Light mode on'],
  sourceLabel: ['Quelle', 'Source'],
  warningLabel: ['Browser-Support-Warnung', 'Browser support warning'],
  layoutOverviewToc: ['Layout & Grid Übersicht', 'Layout & Grid Overview'],
  layoutOverviewTitle: ['Layout & Grid — Visuelle Übersicht', 'Layout & Grid — Visual Overview'],
  layoutOverviewLead: [
    'Alle Layout-Rezepte auf einen Blick: Klicke ein Vorschaubild, um direkt zur Live-Demo zu springen.',
    'Every layout recipe at a glance: click any thumbnail to jump straight to its live playground.'
  ],
  layoutOverviewCount: ['{n} Layouts · Schnell-Sprung', '{n} layouts · Quick jump'],
  uiOverviewToc: ['UI ohne JS Übersicht', 'Zero-JS UI Overview'],
  uiOverviewTitle: ['UI ohne JavaScript — Visuelle Übersicht', 'Zero-JS UI — Visual Overview'],
  uiOverviewLead: [
    'Alle nativen UI-Komponenten auf einen Blick: Klicke ein Vorschaubild, um direkt zur Live-Demo zu springen.',
    'Every native UI component at a glance: click any thumbnail to jump straight to its live playground.'
  ],
  uiOverviewCount: ['{n} UI-Demos · Schnell-Sprung', '{n} UI demos · Quick jump'],
  nextOverviewToc: ['Modern & Experimental Übersicht', 'Modern & Experimental Overview'],
  nextOverviewTitle: ['Modern & Experimental — Visuelle Übersicht', 'Modern & Experimental — Visual Overview'],
  nextOverviewLead: [
    'Alle neuesten CSS-Features auf einen Blick: Klicke ein Vorschaubild, um direkt zur Live-Demo zu springen.',
    'Every cutting-edge CSS feature at a glance: click any thumbnail to jump straight to its live playground.'
  ],
  nextOverviewCount: ['{n} Features · Schnell-Sprung', '{n} features · Quick jump'],
  gimmicksOverviewToc: ['Gimmicks Übersicht', 'Gimmicks Overview'],
  gimmicksOverviewTitle: ['Gimmicks — Visuelle Übersicht', 'Gimmicks — Visual Overview'],
  gimmicksOverviewLead: [
    'Alle CSS-Showstopper & Effekte auf einen Blick: Klicke ein Vorschaubild, um direkt zur Live-Demo zu springen.',
    'Every CSS showstopper & effect at a glance: click any thumbnail to jump straight to its live playground.'
  ],
  gimmicksOverviewCount: ['{n} Gimmicks · Schnell-Sprung', '{n} gimmicks · Quick jump'],
  showcasesOverviewToc: ['Showcases Übersicht', 'Showcases Overview'],
  showcasesOverviewTitle: ['Showcases — Kombi-Demos für die Bühne', 'Showcases — Stage-Ready Combo Demos'],
  showcasesOverviewLead: [
    'Mehrere CSS-Hacks (H1, H7, H30 & Co.) vereint zu verblüffenden Zero-JS-Erlebnissen: Klicke ein Vorschaubild oder öffne alle 4 direkt auf der Vollbild-Bühne.',
    'Multiple CSS hacks (H1, H7, H30 & more) fused into jaw-dropping zero-JS experiences: click any thumbnail or launch all 4 on the fullscreen stage.'
  ],
  showcasesOverviewCount: ['{n} Kombi-Showcases · Schnell-Sprung', '{n} combo showcases · Quick jump'],
  showcasesStageAll: ['⛶ Vollbild starten', '⛶ Launch Fullscreen'],
  stageBtn: ['⛶ Vollbild', '⛶ Fullscreen'],
  stageBtnTitle: ['Reines Showcase im Vollbild ohne HTML/CSS-Code öffnen', 'Open pure showcase in fullscreen without HTML/CSS code'],
  neumorphismOverviewToc: ['Neumorphism Übersicht', 'Neumorphism Overview'],
  neumorphismOverviewTitle: ['Neumorphism — Visuelle Übersicht', 'Neumorphism — Visual Overview'],
  neumorphismOverviewLead: [
    'Alle Soft-UI-Komponenten auf einen Blick: Klicke ein Vorschaubild, um direkt zur Live-Demo zu springen.',
    'Every Soft-UI component at a glance: click any thumbnail to jump straight to its live playground.'
  ],
  neumorphismOverviewCount: ['{n} Soft-UI Demos · Schnell-Sprung', '{n} Soft-UI demos · Quick jump'],
  gradTocLabel: ['CSS-Variablen Gradient-Generator', 'CSS Variables Gradient Generator'],
  gradTitle: ['Moderner CSS-Variablen Gradient-Generator', 'Modern CSS Variables Gradient Generator'],
  gradLead: [
    'Verläufe ohne Grauzone dank nativem in oklch / in oklab — komplett über CSS-Variablen steuerbar. Aktiviere Ease oder Fun für weiche Übergänge mit dynamischem color-mix().',
    'Lush gradients with zero gray dead zones using native in oklch / in oklab — driven cleanly by CSS custom properties. Switch to Ease or Fun for variable-powered color-mix() easing curves.'
  ],
  gradCompareSrgb: ['vs. sRGB', 'vs. sRGB'],
  gradCompareTitle: ['Direkter Split-Vergleich mit klassischem sRGB (Grauzone sichtbar machen)', 'Split-compare directly against classic sRGB (expose the gray dead zone)'],
  gradPresetsAria: ['Vorgefertigte Verläufe', 'Curated gradient presets'],
  gradWheelTitle: ['Nächstes Preset drehen', 'Roll to next preset'],
  gradColors: ['Farben (CSS-Variablen --grad-c1…c5)', 'Colors (CSS variables --grad-c1…c5)'],
  gradReverse: ['Tauschen', 'Reverse'],
  gradReverseTitle: ['Farbreihenfolge umkehren', 'Reverse color order'],
  gradRandom: ['Zufall', 'Random'],
  gradRandomTitle: ['Harmonischen Zufallsverlauf erzeugen', 'Generate a harmonious random gradient'],
  gradType: ['Verlaufstyp', 'Gradient type'],
  gradColorSpace: ['Farbraum (Interpolation)', 'Color space (interpolation)'],
  gradAngle: ['Winkel', 'Angle'],
  gradQuickAngles: ['Schnellwahl Winkel', 'Quick angle presets'],
  gradOrigin: ['Mittelpunkt (at X% Y%)', 'Origin (at X% Y%)'],
  gradEasing: ['Easing-Kurve', 'Easing curve'],
  gradHandle1: ['Kontrollpunkt 1 ziehen', 'Drag control point 1'],
  gradHandle2: ['Kontrollpunkt 2 ziehen', 'Drag control point 2'],
  gradPrecision: ['Zwischen-Stops', 'Steps'],
  gradNativeOneLine: ['nativ · 0 Extra-Stops', 'native · 0 extra stops'],
  gradCodeFormat: ['CSS-Ausgabeformat', 'CSS output format'],
  gradCompact: ['Kompakt', 'Compact'],
  gradFallbackTitle: ['Progressive Enhancement via @supports + --grad-space ergänzen', 'Include progressive enhancement via @supports + --grad-space'],
  gradNote: ['Tipp: Ändere nur :root --grad-c1 oder --grad-angle — selbst alle color-mix()-Easing-Stops passen sich live im Browser an.', 'Tip: Change just :root --grad-c1 or --grad-angle — even every eased color-mix() stop recalculates live in the browser.'],
  gradInspiredBy: ['Inspiriert von', 'Inspired by'],
  gradStopColorAria: ['Farbe für Stop {n} wählen', 'Pick color for stop {n}'],
  gradStopHexAria: ['Hex-Wert für Stop {n}', 'Hex value for stop {n}'],
  gradStopPosAria: ['Position für Stop {n} in Prozent', 'Position for stop {n} in percent'],
  gradRemoveStop: ['Farbstop entfernen', 'Remove color stop'],
  gradAddStop: ['Farbstop hinzufügen', 'Add color stop'],
  gradAddStopShort: ['Stop', 'Stop']
};

let current = 'de';

export function setCurrentLang(lang) {
  current = lang === 'en' ? 'en' : 'de';
}

export function getLang() {
  return current;
}

export function t(key, vars = {}) {
  const entry = UI[key];
  if (!entry) return key;
  let s = entry[current === 'en' ? 1 : 0];
  for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
  return s;
}

// Static markup: data-i18n (text), data-i18n-html (markup), data-i18n-attr="attr:key;attr:key"
export function applyStaticI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-html]').forEach((node) => {
    node.innerHTML = t(node.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    node.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((x) => x.trim());
      if (attr && key) node.setAttribute(attr, t(key));
    });
  });
  root.querySelectorAll('[data-query-de]').forEach((node) => {
    node.dataset.query = current === 'en' ? node.dataset.queryEn : node.dataset.queryDe;
  });
  document.documentElement.lang = current;
  document.title = t('docTitle');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('docDescription'));
}

// --------------------------------------------------------------------------
// Content
// --------------------------------------------------------------------------
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Swap German text in demo code: whole text nodes, attribute values, CSS comments.
function localizeCode(code, map) {
  if (!map) return code;
  let out = code;
  for (const [de, en] of Object.entries(map)) {
    if (de.startsWith('/*') || de.startsWith('<!--')) {
      out = out.split(de).join(en);
      continue;
    }
    const d = escapeRegExp(de);
    out = out
      .replace(new RegExp(`(>\\s*)${d}(\\s*<)`, 'g'), (_, a, b) => `${a}${en}${b}`)
      .replace(new RegExp(`(="\\s*)${d}(\\s*")`, 'g'), (_, a, b) => `${a}${en}${b}`);
  }
  return out;
}

export function localizeCategories(categories) {
  if (current !== 'en') return categories;
  return categories.map((c) => ({ ...c, ...(CATEGORIES_EN[c.id] || {}) }));
}

export function localizeHacks(hacks) {
  if (current !== 'en') return hacks;
  return hacks.map((h) => {
    const en = HACKS_EN[h.id];
    if (!en) return h;
    return {
      ...h,
      title: en.title || h.title,
      supportLabel: en.supportLabel || h.supportLabel,
      summary: en.summary || h.summary,
      tip: en.tip || h.tip,
      warning: en.warning ? { ...(h.warning || {}), ...en.warning } : h.warning,
      css: localizeCode(h.css, en.text),
      html: localizeCode(h.html, en.text),
      // keep the German words searchable too
      searchExtra: [h.title, h.summary, h.tip, h.warning?.title || '', h.warning?.text || ''].join(' ')
    };
  });
}
