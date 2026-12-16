// Sektion J: Gradient-Generator — Moderne CSS-Verläufe mit Custom Properties, OKLCH/OKLAB & color-mix()

export const GRADIENT_HACKS = [
  {
    id: 'gradient-oklch-vs-srgb',
    title: 'Perzeptuelle Verläufe ohne Grauzone (in oklch & in oklab)',
    category: 'gradients',
    source: 'josh-gradient-generator',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: linear-gradient(90deg in oklch, var(--c1), var(--c2));',
    summary:
      'Klassische sRGB-Verläufe rutschen zwischen Gegenfarben (z. B. Indigo und Gelb) in der Mitte durch eine schmutzige Grauzone. Mit dem Interpolations-Farbraum in oklch bleibt die Sättigung voll erhalten, während in oklab besonders sauber im darstellbaren Farbraum (in-gamut) und bei Neutraltönen mischt.',
    tip: 'Tipp: Ändere --c1 und --c2 in :root — alle drei Vergleichsbalken aktualisieren sich live. Mit dem @supports-Trick über --in-oklch erhalten ältere Browser automatisch sRGB als Fallback.',
    tags: ['gradient', 'generator', 'oklch', 'oklab', 'css variables', 'srgb', 'color-space', 'fallback'],
    css: `:root {
  --c1: #2b0078;
  --c2: #ffe033;
  --in-oklch: ;
  --in-oklab: ;
}

@supports (background: linear-gradient(in oklch, #000, #fff)) {
  :root {
    --in-oklch: in oklch;
    --in-oklab: in oklab;
  }
}

.compare-stack {
  display: grid;
  gap: 0.75rem;
  inline-size: 100%;
  max-inline-size: 460px;
  margin-inline: auto;
}

.swatch {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  min-block-size: 62px;
  border-radius: 14px;
  border: 1px solid rgb(255 255 255 / 0.16);
}

.swatch span,
.swatch code {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
  background: rgb(12 14 22 / 0.62);
  color: #ffffff;
  backdrop-filter: blur(6px);
}

.swatch.srgb {
  background: linear-gradient(90deg in srgb, var(--c1), var(--c2));
}

.swatch.oklab {
  background: linear-gradient(90deg var(--in-oklab), var(--c1), var(--c2));
}

.swatch.oklch {
  background: linear-gradient(90deg var(--in-oklch), var(--c1), var(--c2));
}`,
    html: `<div class="compare-stack">
  <div class="swatch srgb">
    <span>Klassisch (Grauzone)</span>
    <code>in srgb</code>
  </div>
  <div class="swatch oklab">
    <span>Perzeptuell &amp; In-Gamut</span>
    <code>in oklab</code>
  </div>
  <div class="swatch oklch">
    <span>Satt &amp; Lebendig</span>
    <code>in oklch</code>
  </div>
</div>`,
  },
  {
    id: 'gradient-oklch-longer-hue',
    title: 'Regenbogen aus nur 2 Farben (in oklch longer hue)',
    category: 'gradients',
    source: 'josh-gradient-generator',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: linear-gradient(90deg in oklch longer hue, var(--c1), var(--c2));',
    summary:
      'Normalerweise wählt CSS bei polaren Farbräumen wie oklch den kürzesten Weg um den Farbkreis (shorter hue). Der Zusatz longer hue erzwingt den großen Umweg — so reichen exakt zwei CSS-Variablen für ein leuchtendes Vollspektrum ganz ohne manuelle Zwischen-Stops.',
    tip: 'Tipp: Probiere auch increasing hue oder decreasing hue aus, oder setze --c1 und --c2 auf fast dieselbe Farbe für einen kompletten 360°-Regenbogenring!',
    tags: ['gradient', 'oklch', 'longer hue', 'rainbow', 'conic-gradient', 'css variables'],
    css: `:root {
  --c1: #ff2e93;
  --c2: #00e5ff;
}

.hue-demo {
  display: grid;
  gap: 0.9rem;
  inline-size: 100%;
  max-inline-size: 460px;
  margin-inline: auto;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-block-size: 58px;
  padding: 0.7rem 0.95rem;
  border-radius: 14px;
}

.bar code,
.bar span {
  font-size: 0.76rem;
  font-weight: 600;
  padding: 0.18rem 0.5rem;
  border-radius: 999px;
  background: rgb(12 14 22 / 0.62);
  color: #ffffff;
}

.shorter {
  background: linear-gradient(90deg in oklch shorter hue, var(--c1), var(--c2));
}

.longer {
  background: linear-gradient(90deg in oklch longer hue, var(--c1), var(--c2));
}

.ring-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0.95rem;
  border-radius: 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
}

.prism-ring {
  inline-size: 56px;
  aspect-ratio: 1;
  border-radius: 50%;
  flex-shrink: 0;
  background: conic-gradient(in oklch longer hue, var(--c1), var(--c1));
  mask: radial-gradient(circle, transparent 54%, #000 56%);
}

.ring-copy {
  display: grid;
  gap: 0.15rem;
  font-size: 0.8rem;
}

.ring-copy small {
  color: var(--muted);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.72rem;
}`,
    html: `<div class="hue-demo">
  <div class="bar shorter">
    <span>Kurzer Weg</span>
    <code>shorter hue</code>
  </div>
  <div class="bar longer">
    <span>Vollspektrum aus 2 Farben</span>
    <code>longer hue</code>
  </div>
  <div class="ring-row">
    <div class="prism-ring" aria-hidden="true"></div>
    <div class="ring-copy">
      <strong>360°-Ring mit nur 1 Farbe (--c1 → --c1)</strong>
      <small>conic-gradient(in oklch longer hue, var(--c1), var(--c1))</small>
    </div>
  </div>
</div>`,
  },
  {
    id: 'gradient-eased-scrim-colormix',
    title: 'Weiche Eased Scrim-Gradients mit color-mix() & Variablen',
    category: 'gradients',
    source: 'josh-gradient-generator',
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'color-mix(in oklab, var(--scrim) 44%, transparent) 64%',
    summary:
      'Ein linearer Overlay-Verlauf von transparent nach Schwarz erzeugt am Startpunkt fast immer eine sichtbare harte Kante. Statt statischer rgba()-Werte steuert eine einzelne --scrim-Variable über gestaffelte color-mix(in oklab, …)-Stops eine weiche Ease-Kurve ohne Übergangsnaht.',
    tip: 'Tipp: Nutze für Alpha-Fades und Neutraltöne immer in oklab statt in oklch — oklab interpoliert kartesisch ohne Farbton-Drift zu Rot/Magenta. Probiere --scrim: #1d103a; aus!',
    tags: ['gradient', 'scrim', 'easing', 'color-mix', 'oklab', 'css variables', 'overlay'],
    css: `:root {
  --scrim: #0b1024;
  --in-oklab: ;
}

@supports (background: linear-gradient(in oklab, #000, #fff)) {
  :root {
    --in-oklab: in oklab;
  }
}

.cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
  inline-size: 100%;
  max-inline-size: 470px;
  margin-inline: auto;
}

.poster {
  position: relative;
  min-block-size: 240px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 1rem;
  color: #ffffff;
  background:
    radial-gradient(circle at 76% 22%, #fef08a 0%, #fda4af 36%, transparent 68%),
    linear-gradient(170deg var(--in-oklab), #bae6fd 0%, #f0f9ff 52%, #fde68a 100%);
}

.poster::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* Klassisch linear: sichtbare Kante in der Mitte */
.poster.linear::after {
  background: linear-gradient(
    to bottom var(--in-oklab),
    transparent 50%,
    color-mix(in oklab, var(--scrim) 94%, transparent) 100%
  );
}

/* Eased Scrim via CSS-Variable + color-mix(in oklab) */
.poster.eased::after {
  background: linear-gradient(
    to bottom var(--in-oklab),
    transparent 16%,
    color-mix(in oklab, var(--scrim) 3%, transparent) 28%,
    color-mix(in oklab, var(--scrim) 11%, transparent) 40%,
    color-mix(in oklab, var(--scrim) 25%, transparent) 52%,
    color-mix(in oklab, var(--scrim) 44%, transparent) 64%,
    color-mix(in oklab, var(--scrim) 64%, transparent) 76%,
    color-mix(in oklab, var(--scrim) 82%, transparent) 88%,
    color-mix(in oklab, var(--scrim) 94%, transparent) 100%
  );
}

.poster-copy {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 0.2rem;
}

.poster-copy strong {
  font-size: 0.95rem;
}

.poster-copy small {
  font-size: 0.74rem;
  opacity: 0.88;
}`,
    html: `<div class="cards">
  <article class="poster linear">
    <div class="poster-copy">
      <strong>Linear Scrim</strong>
      <small>Harte Übergangskante</small>
    </div>
  </article>
  <article class="poster eased">
    <div class="poster-copy">
      <strong>Eased color-mix()</strong>
      <small>Nahtloser Verlauf via --scrim</small>
    </div>
  </article>
</div>`,
  },
];
