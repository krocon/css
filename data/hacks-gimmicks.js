export const GIMMICK_HACKS = [
  {
    id: 'holographic-effect',
    title: 'Holografischer Effekt',
    category: 'gimmicks',
    source: 'youtube-holo-ticket',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/OZekrwHEHK8'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: repeating-linear-gradient(115deg, #b89a2c, #2ea86c, #2c78b8, #7a3cb8); mix-blend-mode: color-dodge;',
    summary: 'Erzeugt ein schimmerndes Hologramm-Ticket in reinem CSS: Ein 3D-Tilt, ein diagonaler Regenbogen-Verlauf und mix-blend-mode: color-dodge laufen synchron — 0 Zeilen JavaScript.',
    tip: 'Tipp: isolation: isolate begrenzt color-dodge sauber auf das Ticket. Probiere andere Winkel (z. B. 135deg) oder Blend-Modes wie overlay & plus-lighter!',
    tags: ['holografisch', 'holographic', 'foil', 'ticket', 'mix-blend-mode', 'color-dodge', 'gimmicks', 'ohne js'],
    css: `.ticket {
  position: relative;
  inline-size: min(330px, 100%);
  padding: 1.25rem 1.4rem 1.1rem;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 0.16);
  color: #ffffff;
  overflow: hidden;
  isolation: isolate;
  background:
    repeating-linear-gradient(
      -45deg,
      rgb(255 255 255 / 0.03) 0 2px,
      transparent 2px 6px
    ),
    linear-gradient(135deg, #1b1e2e 0%, #2c3148 50%, #151826 100%);
  box-shadow:
    0 22px 44px rgb(0 0 0 / 0.34),
    0 4px 12px rgb(0 0 0 / 0.2),
    inset 0 1px 0 rgb(255 255 255 / 0.22);
  @media (prefers-reduced-motion: no-preference) {
    animation: tilt 6s ease-in-out infinite;
  }
}

/* Holografische Regenbogen-Folie */
.ticket::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: repeating-linear-gradient(
    115deg var(--in-oklch),
    #b89a2c 0%,
    #2ea86c 10%,
    #2c78b8 20%,
    #7a3cb8 30%,
    #b89a2c 40%
  );
  background-size: 260% 260%;
  mix-blend-mode: color-dodge;
  opacity: 0.72;
  @media (prefers-reduced-motion: no-preference) {
    animation: foil 6s ease-in-out infinite;
  }
}

/* Lichtreflex beim Kippen */
.ticket::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 30%,
    rgb(255 255 255 / 0.24) 48%,
    rgb(255 255 255 / 0.06) 56%,
    transparent 70%
  );
  background-size: 240% 240%;
  mix-blend-mode: overlay;
  @media (prefers-reduced-motion: no-preference) {
    animation: foil 6s ease-in-out infinite;
  }
}

@keyframes tilt {
  0%, 100% { transform: rotateX(7deg) rotateY(-14deg); }
  50%      { transform: rotateX(-7deg) rotateY(14deg); }
}

@keyframes foil {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}

.stage {
  min-block-size: 270px;
  display: grid;
  place-items: center;
  gap: 1.15rem;
  perspective: 900px;
}

.ticket-top,
.ticket-stub {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
}

.badge {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.28);
  background: rgb(255 255 255 / 0.1);
}

.serial {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.78rem;
  color: #cbd5e1;
}

.ticket h3 {
  margin-block: 1rem 0.2rem;
  font-size: 1.35rem;
  letter-spacing: 0.08em;
}

.ticket p {
  font-size: 0.85rem;
  color: #d6dbe8;
}

.ticket-stub {
  margin-block-start: 1.05rem;
  padding-block-start: 0.8rem;
  border-block-start: 1px dashed rgb(255 255 255 / 0.28);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.76rem;
  color: #e2e8f0;
}

.motion-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.stage:has(.pause-input:checked) :is(.ticket, .ticket::before, .ticket::after) {
  animation-play-state: paused;
}

:root { --in-oklch: ; }
@supports (background: linear-gradient(in oklch, white, black)) {
  :root { --in-oklch: in oklch; }
}`,
    html: `<div class="stage">
  <article class="ticket">
    <div class="ticket-top">
      <span class="badge">VIP PASS</span>
      <span class="serial">NO. 2026-01</span>
    </div>
    <h3>HOLOGRAPHIC</h3>
    <p>Reines CSS-Foil · 0% JavaScript</p>
    <div class="ticket-stub">
      <span>CSS CONF</span>
      <span>REIHE A · PLATZ 07</span>
    </div>
  </article>

  <label class="motion-toggle">
    <input type="checkbox" class="pause-input">
    <span>Animation pausieren</span>
  </label>
</div>`
  },
  {
    id: 'scroll-text-zoom-mask',
    title: 'Scroll-Zoom durch Text',
    category: 'gimmicks',
    source: 'youtube-scroll-air',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/QYcBFpxk_Bg'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'mix-blend-mode: multiply; animation-timeline: scroll(); /* to { scale: 60; } */',
    summary: 'Fliege beim Scrollen mitten durch den Buchstaben „I“ hindurch in die dahinterliegende Szene: Weißer Text auf schwarzer Wand wird per mix-blend-mode: multiply zum Fenster und zoomt per animation-timeline: scroll() nahtlos auf.',
    tip: 'Tipp: Scrolle in der Vorschau links nach unten! Funktioniert 1:1 auch mit <video src="film.mp4" autoplay muted loop playsinline> statt .scene — wichtig ist ein Buchstabe im Zentrum (wie das „I“ in AIR).',
    tags: ['scroll', 'animation-timeline', 'mix-blend-mode', 'multiply', 'zoom', 'text mask', 'gimmicks', 'ohne js'],
    css: `body { margin: 0; padding: 0; }

.track { block-size: 100vh; }

.stage {
  position: sticky;
  inset-block-start: 0;
  block-size: 100vh;
  overflow: clip;
  isolation: isolate;
}

.scene,
.wall {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  margin: 0;
}

/* Schwarze Wand, weißes Wort — multiply macht Weiß zu Löchern */
.wall {
  display: grid;
  place-items: center;
  background: #000;
  color: #fff;
  font: 900 30vw / 1 system-ui, sans-serif;
  letter-spacing: -0.02em;
  mix-blend-mode: multiply;
}

@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) {
    .track { block-size: 400vh; } /* Scroll-Strecke */

    .wall {
      animation: fly ease-in both;
      animation-timeline: scroll();
    }

    .scene {
      animation: drift ease-out both;
      animation-timeline: scroll();
    }

    .hint {
      animation: fade-hint linear both;
      animation-timeline: scroll();
      animation-range: 0% 18%;
    }
  }
}

/* Wächst aus der Mitte — genau durch das I */
@keyframes fly {
  to { scale: 60; }
}

@keyframes drift {
  from { scale: 1.24; }
  to   { scale: 1; }
}

@keyframes fade-hint {
  to { opacity: 0; translate: 0 8px; }
}

/* Atmosphärische Wolken-Szene (ersetzbar durch <video>) */
.scene {
  background: url(./assets/air-scene.svg) center / cover no-repeat;
}

.hint {
  position: absolute;
  inset-inline: 0;
  inset-block-end: 0.9rem;
  margin-inline: auto;
  inline-size: fit-content;
  padding: 0.28rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.24);
  background: rgb(0 0 0 / 0.55);
  color: #f8fafc;
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  pointer-events: none;
}`,
    html: `<section class="track">
  <div class="stage">
    <!-- Funktioniert 1:1 auch mit <video src="film.mp4" autoplay muted loop playsinline> -->
    <div class="scene" aria-hidden="true"></div>
    <h1 class="wall">AIR</h1>
    <span class="hint" aria-hidden="true">↓ Scrollen</span>
  </div>
</section>`
  },
  {
    id: 'confetti-like-random',
    title: 'Konfetti-Like-Button (CSS random())',
    category: 'gimmicks',
    source: 'youtube-like-random',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/4gzPdLP3GLI'
    },
    support: 'experimental',
    supportLabel: 'CSS random() · + Fallback',
    oneliner: '.like:has(:checked) i { translate: random(-90px, 90px) random(-110px, -20px); animation: pop .7s ...; }',
    summary: 'Der Clou sind drei reine CSS-Bausteine: :has(:checked) zündet die Explosion beim Klick ohne JavaScript, und random() gibt jedem einzelnen <i>-Partikel eigene Zufallskoordinaten und Drehungen. Weil @keyframes pop nur from definiert, animiert der Browser jedes Teilchen automatisch vom Zentrum zu seinem individuellen Zufallsziel — inklusive Ausblenden auf opacity: 0.',
    tip: 'Tipp: Klicke mehrfach auf „Like“ (an/aus), um den Konfetti-Burst erneut zu starten! Die :nth-of-type()-Koordinaten unten dienen nur als Fallback — in Browsern mit CSS random() überschreiben die random()-Zeilen sie automatisch.',
    tags: ['random()', ':has', 'confetti', 'like', 'animation', 'gimmicks', 'ohne js'],
    css: `.like {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-block-size: 44px;
  padding: 0.6rem 1.25rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.like:has(:checked) {
  border-color: var(--accent);
  background: color-mix(in oklab, var(--accent) 16%, var(--surface-2));
}

.like:has(input:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.like input {
  accent-color: var(--accent);
  inline-size: 1.1em;
  aspect-ratio: 1;
  margin: 0;
  cursor: pointer;
}

/* 12 Konfetti-Partikel starten unsichtbar im Zentrum */
.like i {
  position: absolute;
  inset: 50% auto auto 50%;
  inline-size: 7px;
  block-size: 7px;
  border-radius: 2px;
  background: #adc6ff;
  opacity: 0;
  pointer-events: none;
  translate: 0 0;
  rotate: 0deg;
}

.like:has(:checked) i {
  /* Fallback für Browser ohne CSS random() */
  translate: var(--x, 0px) var(--y, -60px);
  rotate: var(--r, 180deg);
  /* Natives CSS random(): individuelle Werte pro <i> */
  translate: random(-90px, 90px) random(-110px, -20px);
  rotate: random(0deg, 360deg);
  @media (prefers-reduced-motion: no-preference) {
    animation: pop 0.7s cubic-bezier(0.2, 0.8, 0.3, 1);
  }
}

/* Ohne to-Keyframe animiert CSS zum jeweiligen Zielwert jedes <i> */
@keyframes pop {
  from { translate: 0 0; rotate: 0deg; opacity: 1; }
}

.stage {
  min-block-size: 260px;
  padding-block-start: 3.5rem;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.9rem;
}

.hint {
  font-size: 0.8rem;
  color: var(--muted);
}

/* Fallback-Ziele + Konfetti-Farben */
.like i:nth-of-type(1)  { --x: -82px; --y: -64px;  --r: 140deg; }
.like i:nth-of-type(2)  { --x: -64px; --y: -96px;  --r: 220deg; background: #e90364; }
.like i:nth-of-type(3)  { --x: -44px; --y: -42px;  --r:  75deg; background: #8514f5; }
.like i:nth-of-type(4)  { --x: -26px; --y: -106px; --r: 310deg; background: #00ad9a; }
.like i:nth-of-type(5)  { --x:  -8px; --y: -78px;  --r: 195deg; }
.like i:nth-of-type(6)  { --x:  12px; --y: -104px; --r:  50deg; background: #e90364; }
.like i:nth-of-type(7)  { --x:  30px; --y: -68px;  --r: 265deg; background: #8514f5; }
.like i:nth-of-type(8)  { --x:  48px; --y: -98px;  --r: 120deg; background: #00ad9a; }
.like i:nth-of-type(9)  { --x:  68px; --y: -52px;  --r: 335deg; }
.like i:nth-of-type(10) { --x:  84px; --y: -78px;  --r: 165deg; background: #e90364; }
.like i:nth-of-type(11) { --x: -54px; --y: -26px;  --r: 290deg; background: #00ad9a; }
.like i:nth-of-type(12) { --x:  56px; --y: -28px;  --r:  95deg; background: #8514f5; }`,
    html: `<div class="stage">
  <label class="like">
    <input type="checkbox"> Like
    <i></i><i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i><i></i>
  </label>
  <p class="hint">Klicke auf „Like“ für den CSS-Konfetti-Burst</p>
</div>`
  },
  {
    id: 'scroll-product-spin',
    title: '360°-Produkt-Spin beim Scrollen',
    category: 'gimmicks',
    source: 'ania-kubow-scroll-spin',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/fnVmxvD5ul0'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: url(./assets/spin.svg) 0 0 / auto 100%; animation: turn steps(35) both; animation-timeline: scroll();',
    summary: 'Ein einziges Sprite-Sheet mit 36 Produktansichten nebeneinander reicht für eine flüssige 360°-Drehung beim Scrollen — ganz ohne 3D-Engine oder JavaScript. animation-timeline: scroll() koppelt den Fortschritt direkt an die Scroll-Position, während steps(35) hart von Frame zu Frame springt, statt das Bild weich durchzuschieben.',
    tip: 'Tipp: Scrolle in der Vorschau links nach unten! Warum steps(35) bei 36 Frames? Frame 1 liegt bei 0 % und Frame 36 bei 100 % — dazwischen liegen exakt 35 diskrete Sprünge.',
    tags: ['scroll', 'steps()', 'sprite', '360°', 'animation-timeline', 'gimmicks', 'ohne js'],
    css: `body { margin: 0; padding: 0; }

.track { block-size: 100vh; }

.product {
  position: sticky;
  inset-block-start: calc(50vh - min(160px, 42vmin));
  margin-inline: auto;
  inline-size: min(320px, 84vmin);
  aspect-ratio: 1;
  background: url(./assets/spin.svg) 0 0 / auto 100% no-repeat;
}

@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) {
    .track { block-size: 400vh; } /* Scroll-Strecke für 360° */

    .product {
      animation: turn steps(35) both;
      animation-timeline: scroll();
    }

    .hint {
      animation: fade-hint linear both;
      animation-timeline: scroll();
      animation-range: 0% 15%;
    }
  }
}

/* 36 Frames nebeneinander: 0% = Frame 1, 100% = Frame 36 */
@keyframes turn {
  to { background-position: 100% 0; }
}

@keyframes fade-hint {
  to { opacity: 0; translate: 0 6px; }
}

.hint {
  position: fixed;
  inset-inline: 0;
  inset-block-end: 0.7rem;
  margin-inline: auto;
  inline-size: fit-content;
  padding: 0.24rem 0.68rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 0.75rem;
  font-weight: 600;
  pointer-events: none;
}`,
    html: `<section class="track">
  <div class="product" role="img" aria-label="360°-Produktansicht einer Kamera"></div>
  <span class="hint" aria-hidden="true">↓ Scrollen zum Drehen</span>
</section>`
  },
  {
    id: 'scroll-text-highlight',
    title: 'Scroll-Text-Highlight',
    category: 'gimmicks',
    source: 'ania-kubow-scroll-text-highlight',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/vvIk0RMghco'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'background: linear-gradient(#fff 0 0) 0 0 / 0% 100% no-repeat #555; background-clip: text; animation-timeline: --para;',
    summary: 'Ein Inline-<span> verteilt seinen Hintergrund als durchgehendes Band über alle umgebrochenen Textzeilen — zusammen mit color: transparent und background-clip: text entsteht eine zeilenweise Leucht-Füllung. view-timeline koppelt das Wachsen von background-size (0 % → 100 %) direkt an die Scroll-Position im Viewport, ganz ohne JavaScript.',
    tip: 'Tipp: Scrolle in der Vorschau links langsam nach unten! Der Trick funktioniert nur auf einem Inline-Element (<span>), weil sich dessen Hintergrund zeilenweise fortsetzt — bei einem Block-Element würde ein Rechteck von links nach rechts füllen.',
    tags: ['scroll', 'view-timeline', 'background-clip', 'text', 'animation-range', 'gimmicks', 'ohne js'],
    css: `:root {
  --lit: light-dark(#151417, #ffffff);
  --dim: light-dark(#c5cad6, #4b5060);
}

body { margin: 0; padding: 0 1.4rem; }

.para {
  max-inline-size: 26ch;
  margin-inline: auto;
  font-size: clamp(1.3rem, 5.2vw, 1.95rem);
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

@supports ((animation-timeline: view()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) {
    .para { view-timeline: --para; }

    /* Inline-<span> lässt den Verlauf zeilenweise über den Text wandern */
    .para span {
      color: transparent;
      background: linear-gradient(var(--lit) 0 0) 0 0 / 0% 100% no-repeat var(--dim);
      -webkit-background-clip: text;
      background-clip: text;
      animation: light linear both;
      animation-timeline: --para;
      animation-range: cover 24% cover 62%;
    }
  }
}

@keyframes light {
  to { background-size: 100% 100%; }
}

.lead {
  block-size: 64vh;
  display: grid;
  place-items: center;
}

.outro {
  block-size: 58vh;
}

.cue {
  padding: 0.28rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  font-size: 0.78rem;
  font-weight: 600;
}`,
    html: `<div class="lead">
  <span class="cue" aria-hidden="true">↓ Scrolle nach unten</span>
</div>

<p class="para"><span>Sound that follows you from room to room. Forty hours on a single charge.</span></p>

<div class="outro" aria-hidden="true"></div>`
  },
  {
    id: 'border-area-spin-button',
    title: 'Animierter Gradient-Border (border-area)',
    category: 'gimmicks',
    source: 'ania-kubow-border-area',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/KKcBxqhimM4'
    },
    support: 'experimental',
    supportLabel: 'Safari 18.2+ / Chrome 150+',
    oneliner: 'border: 2px solid transparent; background: conic-gradient(from var(--angle), ...) border-box; background-clip: border-area;',
    summary: '@property --angle macht die Custom Property als <angle> animierbar, sodass der conic-gradient flüssig um 360deg rotiert. Der Clou ist background-clip: border-area: Es beschränkt den Verlauf exakt auf den transparenten Rahmen, sodass das Innere des Buttons echt durchsichtig bleibt — ganz ohne zweiten Deck-Hintergrund.',
    tip: 'Tipp: Achte auf das Punktraster im Hintergrund — in Browsern mit background-clip: border-area scheint es direkt durch den Button hindurch! Für ältere Browser greift automatisch der padding-box-Fallback.',
    tags: ['border-area', 'background-clip', '@property', 'conic-gradient', 'button', 'gimmicks', 'ohne js'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.btn {
  padding: 0.85rem 2.1rem;
  min-block-size: 44px;
  border: 2px solid transparent;
  border-radius: 999px;
  color: var(--text);
  font: 600 1rem / 1 inherit;
  letter-spacing: 0.01em;
  cursor: pointer;
  background: conic-gradient(
    from var(--angle),
    #6c4dff, #ff3e9a, #ffab2e, #19c9a7, #6c4dff
  ) border-box;
  background-clip: border-area;
  transition: scale 0.18s ease;
  scale: 1;
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 4s linear infinite;
  }
}

.btn:hover { scale: 1.03; }
.btn:active { scale: 0.98; }
.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

@keyframes spin {
  to { --angle: 360deg; }
}

/* Fallback für Browser ohne background-clip: border-area */
@supports not (background-clip: border-area) {
  .btn {
    background:
      linear-gradient(var(--surface), var(--surface)) padding-box,
      conic-gradient(
        from var(--angle),
        #6c4dff, #ff3e9a, #ffab2e, #19c9a7, #6c4dff
      ) border-box;
  }
}

.stage {
  min-block-size: 270px;
  border-radius: 14px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.25rem;
  /* Punktraster macht das echte transparente Innere sichtbar */
  background:
    radial-gradient(circle, color-mix(in oklab, var(--text) 16%, transparent) 1px, transparent 1px) 0 0 / 16px 16px,
    radial-gradient(circle at 50% 45%, color-mix(in oklab, #6c4dff 16%, transparent), transparent 65%);
}

.motion-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.stage:has(.pause-input:checked) .btn {
  animation-play-state: paused;
}`,
    html: `<div class="stage">
  <button type="button" class="btn">Jetzt starten</button>

  <label class="motion-toggle">
    <input type="checkbox" class="pause-input">
    <span>Animation pausieren</span>
  </label>
</div>`
  },
  {
    id: 'product-color-recolor',
    title: 'Produktfarben ohne Extra-Fotos',
    category: 'gimmicks',
    source: 'ania-kubow-product-recolor',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/XzpFTYvHJ28'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: var(--tint); mix-blend-mode: color; mask: url(./assets/body-mask.svg) center / cover;',
    summary: 'Statt für jede Farbvariante ein eigenes Produktfoto zu laden, reicht ein neutrales Graustufenbild plus Maske: ::after legt eine flache --tint-Farbfläche per mix-blend-mode: color darüber und übernimmt Licht, Schatten und Glanz des Fotos, aber den Farbton von --tint. Mit mask wird exakt der Produktkörper eingefärbt und :has(:checked) schaltet die Varianten ohne JavaScript um.',
    tip: 'Tipp: Achte beim Umschalten auf die Edelstahl-Bügel und Scharniere — weil sie in body-mask.svg ausgespart sind, bleiben sie silbern, während Polster und Schalen samt Lichtreflexen die neue Farbe annehmen!',
    tags: ['mix-blend-mode', 'mask', ':has', 'e-commerce', 'color', 'gimmicks', 'ohne js'],
    css: `.shop { --tint: #9a9a9e; }
.shop:has(#rose:checked) { --tint: #e58aa6; }
.shop:has(#blue:checked) { --tint: #4f7fc0; }
.shop:has(#sage:checked) { --tint: #3ea87c; }

.product {
  position: relative;
  inline-size: min(210px, 56vw);
  aspect-ratio: 4 / 5;
  border-radius: 16px;
  overflow: hidden;
  isolation: isolate;
  background: url(./assets/grey-photo.svg) center / cover;
}

/* Flache Farbfläche: Helligkeit vom Foto, Farbton von --tint */
.product::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--tint);
  mix-blend-mode: color;
  /* Nur den Produktkörper einfärben, Metall & Hintergrund aussparen */
  mask: url(./assets/body-mask.svg) center / cover;
  @media (prefers-reduced-motion: no-preference) {
    transition: background-color 0.3s ease;
  }
}

.shop {
  min-block-size: 270px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.4rem;
}

.picker {
  border: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
}

.picker legend {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  margin-block-end: 0.35rem;
}

.swatch {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-block-size: 38px;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}

.swatch input {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  opacity: 0;
}

.swatch:has(:checked) {
  border-color: var(--accent);
  background: color-mix(in oklab, var(--accent) 14%, var(--surface-2));
}

.swatch:has(:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.dot {
  inline-size: 14px;
  block-size: 14px;
  border-radius: 50%;
  background: var(--c);
  border: 1px solid rgb(0 0 0 / 0.18);
}`,
    html: `<div class="shop">
  <div class="product" role="img" aria-label="Studio-Kopfhörer in wählbarer Farbe"></div>

  <fieldset class="picker">
    <legend>Farbe wählen</legend>
    <label class="swatch">
      <input type="radio" name="tint" id="grey" checked>
      <span class="dot" style="--c: #9a9a9e"></span>
      <span>Silber</span>
    </label>
    <label class="swatch">
      <input type="radio" name="tint" id="rose">
      <span class="dot" style="--c: #e58aa6"></span>
      <span>Rosé</span>
    </label>
    <label class="swatch">
      <input type="radio" name="tint" id="blue">
      <span class="dot" style="--c: #4f7fc0"></span>
      <span>Blau</span>
    </label>
    <label class="swatch">
      <input type="radio" name="tint" id="sage">
      <span class="dot" style="--c: #3ea87c"></span>
      <span>Salbei</span>
    </label>
  </fieldset>
</div>`
  },
  {
    id: 'focus-carousel-view-inline',
    title: 'Fokus-Karussell mit view(inline)',
    category: 'gimmicks',
    source: 'ania-kubow-focus-carousel',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/4geIjMgc0So'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'scroll-snap-align: center; animation: focus auto linear both; animation-timeline: view(inline);',
    summary: 'scroll-snap-align: center lässt jede Karte sauber in der Mitte einrasten, während animation-timeline: view(inline) ihren Fortschritt entlang der horizontalen Scroll-Achse misst. So wächst genau die mittlere Karte bei 50 % der Keyframes auf volle Größe und Deckkraft, während Nachbarkarten am Rand weich zurücktreten — 0 Zeilen JavaScript.',
    tip: 'Tipp: Scrolle oder wische horizontal in der Vorschau (oder fokussiere das Karussell per Tab und nutze ← / →)! Das padding-inline sorgt dafür, dass auch die erste und letzte Karte exakt bei 50 % zentriert einrasten.',
    tags: ['carousel', 'view(inline)', 'scroll-snap', 'animation-timeline', 'focus', 'gimmicks', 'ohne js'],
    css: `.carousel {
  --card: min(56vw, 188px);
  display: flex;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 1.25rem calc(50% - var(--card) / 2) 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}

.carousel:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 14px;
}

.item {
  flex: none;
  inline-size: var(--card);
  aspect-ratio: 3 / 4;
  border-radius: 28px;
  padding: 1.1rem;
  display: grid;
  align-content: space-between;
  color: #ffffff;
  scroll-snap-align: center;
  box-shadow: 0 14px 30px rgb(0 0 0 / 0.24);
}

/* Nur bei aktivierter Bewegung & vollem Scroll-Timeline-Support animieren */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    .item {
      animation: focus auto linear both;
      animation-timeline: view(inline);
    }
  }
}

/* 50% = Karte liegt exakt in der Mitte des Scrollers */
@keyframes focus {
  0%, 100% { scale: 0.76; opacity: 0.45; }
  50%      { scale: 1;    opacity: 1; }
}

.item span {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.75rem;
  padding: 0.2rem 0.55rem;
  inline-size: fit-content;
  border-radius: 999px;
  background: rgb(0 0 0 / 0.28);
}

.item strong {
  font-size: 1.25rem;
  letter-spacing: -0.02em;
}

.c1 { background: linear-gradient(155deg var(--in-oklab), #6c4dff, #1b1740); }
.c2 { background: linear-gradient(155deg var(--in-oklab), #e90364, #3d0f2a); }
.c3 { background: linear-gradient(155deg var(--in-oklab), #009c8a, #0b2d30); }
.c4 { background: linear-gradient(155deg var(--in-oklab), #2563eb, #121c44); }
.c5 { background: linear-gradient(155deg var(--in-oklab), #d97706, #3b1c0a); }

.hint {
  margin-block-start: 0.45rem;
  text-align: center;
  font-size: 0.78rem;
  color: var(--muted);
}

:root { --in-oklab: ; }
@supports (background: linear-gradient(in oklab, white, black)) {
  :root { --in-oklab: in oklab; }
}`,
    html: `<ul class="carousel" tabindex="0" aria-label="Fokus-Karussell">
  <li class="item c1"><span>01</span><strong>Aurora</strong></li>
  <li class="item c2"><span>02</span><strong>Solis</strong></li>
  <li class="item c3"><span>03</span><strong>Drift</strong></li>
  <li class="item c4"><span>04</span><strong>Pulse</strong></li>
  <li class="item c5"><span>05</span><strong>Nova</strong></li>
</ul>
<p class="hint" aria-hidden="true">← Horizontal scrollen →</p>`
  },
  {
    id: 'floating-label-material',
    title: 'Material Floating Label ohne JS',
    category: 'gimmicks',
    source: 'ania-kubow-floating-label',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/GJJl3Xfy0d4'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.field:focus-within label, .field:has(input:not(:placeholder-shown)) label { translate: 0 -10px; font-size: 12px; }',
    summary: ':focus-within hebt das <label> beim Fokussieren an, und :has(input:not(:placeholder-shown)) hält es über ein unsichtbares placeholder=" " dauerhaft oben, sobald Text im Feld steht — so bleibt <label> sogar semantisch sauber vor dem <input> im DOM. Gleichzeitig fährt ::after die Material-Fokuslinie per scale: 0 1 → scale: 1 von der Mitte aus auf, ganz ohne JavaScript.',
    tip: 'Tipp: Klicke in das obere Feld „Name“ oder navigiere per Tab! Das Leerzeichen in placeholder=" " ist der Schlüssel — nur so erkennt :not(:placeholder-shown), ob der Nutzer bereits etwas eingetippt hat.',
    tags: ['floating label', ':has', ':focus-within', ':placeholder-shown', 'forms', 'gimmicks', 'ohne js'],
    css: `:root {
  --field-bg: light-dark(#e2e2e9, #262834);
  --field-ink: light-dark(#44474e, #b7bccd);
  --field-focus: light-dark(#415f91, #8fb4ff);
}

.field {
  position: relative;
  background: var(--field-bg);
  border-radius: 4px 4px 0 0;
  box-shadow: inset 0 -1px 0 var(--field-ink);
}

.field label {
  position: absolute;
  inset-inline-start: 16px;
  inset-block-start: 18px;
  color: var(--field-ink);
  font-size: 16px;
  line-height: 1.25;
  pointer-events: none;
  translate: 0 0;
  transition: color 0.2s ease;
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 0.2s ease, font-size 0.2s ease, color 0.2s ease;
  }
}

.field input {
  inline-size: 100%;
  min-block-size: 56px;
  padding: 24px 16px 8px;
  border: 0;
  background: transparent;
  color: var(--text);
  font: inherit;
  font-size: max(1rem, 1em);
}

.field input:focus { outline: none; }

@media (forced-colors: active) {
  .field:focus-within { outline: 2px solid Highlight; }
}

/* Hochfahren bei Fokus ODER sobald Text im Input steht */
.field:focus-within label,
.field:has(input:not(:placeholder-shown)) label {
  translate: 0 -10px;
  font-size: 12px;
}

.field:focus-within label { color: var(--field-focus); }

/* Material-Fokuslinie fährt aus der Mitte nach außen auf */
.field::after {
  content: "";
  position: absolute;
  inset: auto 0 0;
  block-size: 2px;
  background: var(--field-focus);
  scale: 0 1;
  transform-origin: center;
  @media (prefers-reduced-motion: no-preference) {
    transition: scale 0.25s ease;
  }
}

.field:focus-within::after { scale: 1; }

.demo-form {
  min-block-size: 260px;
  inline-size: min(320px, 100%);
  margin-inline: auto;
  display: grid;
  align-content: center;
  gap: 1.15rem;
}`,
    html: `<form class="demo-form" action="#">
  <div class="field">
    <label for="name">Name</label>
    <input id="name" name="name" type="text" placeholder=" " autocomplete="name">
  </div>

  <div class="field">
    <label for="email">E-Mail-Adresse</label>
    <input id="email" name="email" type="email" placeholder=" " value="ada@lovelace.dev" autocomplete="email" autocorrect="off" autocapitalize="none" spellcheck="false">
  </div>
</form>`
  },
  {
    id: 'collapsing-appbar-scroll',
    title: 'Schrumpfende App-Bar beim Scrollen',
    category: 'gimmicks',
    source: 'ania-kubow-collapsing-appbar',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/PLCW5JGBBeI'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'scroll-timeline-name: --page; animation: collapse linear both; animation-timeline: --page; animation-range: 0 100px;',
    summary: 'scroll-timeline-name: --page macht den Scroll-Container selbst zur Timeline für die sticky .appbar, sodass sie beim Scrollen stufenlos von groß auf kompakt schrumpft. Der Clou ist animation-range: 0 100px: Höhe, Schriftgröße und Hintergrund verwandeln sich exakt auf den ersten 100px Scrollweg und bleiben danach dank both kompakt stehen — ganz ohne Scroll-Listener in JavaScript.',
    tip: 'Tipp: Scrolle in der App-Vorschau links nach unten! Über die ersten 100px schrumpft die Kopfzeile von 152px auf 64px und färbt sich ein — danach bleibt sie als kompakte Leiste oben haften.',
    tags: ['scroll-timeline', 'animation-range', 'sticky', 'appbar', 'header', 'gimmicks', 'ohne js'],
    css: `:root {
  --bar-collapsed: light-dark(#e9eef6, #252b3b);
}

.scroller {
  inline-size: min(360px, 100%);
  block-size: 280px;
  margin-inline: auto;
  overflow-y: auto;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface);
  scroll-timeline-name: --page;
}

.scroller:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.appbar {
  position: sticky;
  inset-block-start: 0;
  z-index: 1;
  block-size: 64px;
  display: grid;
  align-content: end;
  padding: 16px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  background: var(--surface);
  border-block-end: 1px solid transparent;
}

@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
  @media (prefers-reduced-motion: no-preference) {
    .appbar {
      block-size: 152px;
      font-size: 32px;
      animation: collapse linear both;
      animation-timeline: --page;
      animation-range: 0 100px;
    }
  }
}

/* Schrumpft exakt innerhalb der ersten 100px Scrollweg */
@keyframes collapse {
  to {
    block-size: 64px;
    font-size: 22px;
    background: var(--bar-collapsed);
    border-block-end-color: var(--border);
  }
}

.feed {
  padding: 12px 16px 20px;
  display: grid;
  gap: 10px;
}

.card {
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.card strong {
  display: block;
  font-size: 0.9rem;
}

.card span {
  font-size: 0.8rem;
  color: var(--muted);
}`,
    html: `<div class="scroller" tabindex="0" aria-label="Posteingang-Vorschau">
  <header class="appbar">Posteingang</header>
  <div class="feed">
    <article class="card"><strong>Design-Review</strong><span>Neue Entwürfe für Q3 sind bereit.</span></article>
    <article class="card"><strong>Release 4.2</strong><span>Scroll-Timelines landen ohne JS-Overhead.</span></article>
    <article class="card"><strong>Team-Standup</strong><span>Morgen um 09:30 Uhr im Studio-Raum.</span></article>
    <article class="card"><strong>CSS-Notizen</strong><span>animation-range: 0 100px begrenzt den Übergang.</span></article>
    <article class="card"><strong>Barrierefreiheit</strong><span>Kontrast &amp; Fokus-Reihenfolge sind geprüft.</span></article>
    <article class="card"><strong>Performance</strong><span>0 Scroll-Listener, 60fps nativ im Browser.</span></article>
    <article class="card"><strong>Archiv</strong><span>Alle abgeschlossenen Sprints im Überblick.</span></article>
  </div>
</div>`
  },
  {
    id: 'variable-icon-fill-morph',
    title: 'Icon-Morph per Variable Font (FILL)',
    category: 'gimmicks',
    source: 'ania-kubow-variable-icon-morph',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/tD32KjAR-74'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: "font-variation-settings: 'FILL' 0, 'wght' 400; transition: font-variation-settings .35s;",
    summary: "Variable Icon-Fonts wie Material Symbols besitzen stufenlose FILL- und wght-Achsen, die CSS direkt per transition: font-variation-settings interpoliert. So morpht ein einziges Icon beim Umschalten von [aria-pressed=\"true\"] nahtlos von Kontur ('FILL' 0) zu gefüllt ('FILL' 1) — ganz ohne zweites SVG.",
    tip: "Tipp: Klicke auf die vier Icons links! Im Google-Fonts-Link muss der Bereich FILL@0..1 (nicht nur 0;1) geladen werden, damit der Browser Zwischenschritte flüssig berechnen kann.",
    tags: ['font-variation-settings', 'variable font', 'material symbols', 'icons', 'aria-pressed', 'gimmicks'],
    css: `@import url("https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,100..700,0..1,0&icon_names=bookmark,favorite,notifications,star&display=swap");

.ms {
  font-family: "Material Symbols Rounded";
  font-size: 30px;
  line-height: 1;
  font-variation-settings: 'FILL' 0, 'wght' 400;
  transition: color 0.25s ease;
  @media (prefers-reduced-motion: no-preference) {
    transition: font-variation-settings 0.35s ease, color 0.25s ease;
  }
}

[aria-pressed="true"] .ms {
  font-variation-settings: 'FILL' 1, 'wght' 500;
}

.stage {
  min-block-size: 260px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.15rem;
}

.bar {
  display: flex;
  gap: 0.75rem;
}

.icon-btn {
  inline-size: 56px;
  block-size: 56px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--muted);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: border-color 0.25s ease, background-color 0.25s ease;
}

.icon-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.icon-btn[aria-pressed="true"] {
  color: var(--active);
  border-color: var(--active);
  background: color-mix(in oklab, var(--active) 14%, var(--surface-2));
}

.like     { --active: light-dark(#d9045e, #ff5ca1); }
.bookmark { --active: light-dark(#5b21b6, #a78bfa); }
.star     { --active: light-dark(#b45309, #fbbf24); }
.bell     { --active: light-dark(#0f766e, #2dd4bf); }

.hint {
  font-size: 0.8rem;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <div class="bar">
    <button type="button" class="icon-btn like" aria-pressed="false" aria-label="Gefällt mir">
      <span class="ms" aria-hidden="true">favorite</span>
    </button>
    <button type="button" class="icon-btn bookmark" aria-pressed="true" aria-label="Merken">
      <span class="ms" aria-hidden="true">bookmark</span>
    </button>
    <button type="button" class="icon-btn star" aria-pressed="false" aria-label="Favorit">
      <span class="ms" aria-hidden="true">star</span>
    </button>
    <button type="button" class="icon-btn bell" aria-pressed="false" aria-label="Benachrichtigungen">
      <span class="ms" aria-hidden="true">notifications</span>
    </button>
  </div>
  <p class="hint">Klicke auf die Icons für den FILL-Morph</p>
</div>

<script>
  document.querySelectorAll('.icon-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(next));
    });
  });
</script>`
  },
  {
    id: 'wavy-progress-bar-mask',
    title: 'Wellen-Fortschrittsbalken (SVG-Maske)',
    category: 'gimmicks',
    source: 'ania-kubow-wavy-progress',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/O_BtJVWxyk4'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'mask: url("data:image/svg+xml,...") 0 0 / 20px 100% repeat-x; @keyframes travel { to { mask-position: 20px 0; } }',
    summary: 'Eine winzige, gekachelte SVG-Sinuswelle (eine Periode = 20px) dient per mask: ... repeat-x als Schablone über einem einfachen farbigen Balken. Weil @keyframes travel lediglich mask-position exakt um eine Periodenlänge (20px) verschiebt, wandert die Welle endlos und völlig nahtlos über den Fortschrittsbalken — ganz ohne Canvas oder JavaScript.',
    tip: 'Tipp: Ändere --v: 60% im CSS-Editor (z. B. auf 30% oder 85%) — die Welle skaliert nahtlos mit, weil sie sich als Kachel wiederholt und .rest den verbleibenden Platz per flex: 1 ausfüllt!',
    tags: ['mask', 'svg', 'progress', 'wave', 'animation', 'gimmicks', 'ohne js'],
    css: `:root {
  --wave: light-dark(#3b66c4, #adc6ff);
  --track: light-dark(#cfd6e4, #3f4759);
}

.bar {
  display: flex;
  align-items: center;
}

.wave {
  block-size: 10px;
  inline-size: var(--v, 60%);
  background: var(--wave);
  /* Eine Sinus-Periode (20px breit) als wiederholte Alpha-Maske */
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 10'%3E%3Cpath d='M0 5 Q5 0 10 5 T20 5' fill='none' stroke='%23000' stroke-width='3.6' stroke-linecap='round'/%3E%3C/svg%3E")
    0 0 / 20px 100% repeat-x;
  @media (prefers-reduced-motion: no-preference) {
    animation: travel 0.6s linear infinite;
  }
}

/* Verschiebung um exakt eine Periode (20px) = nahtlose Endlosschleife */
@keyframes travel {
  to { mask-position: 20px 0; }
}

.rest {
  block-size: 4px;
  background: var(--track);
  border-radius: 2px;
  flex: 1;
  margin-inline-start: 4px;
}

/* Endpunkt-Punkt rechts außen */
.rest::after {
  content: "";
  float: inline-end;
  inline-size: 4px;
  block-size: 4px;
  border-radius: 50%;
  background: var(--wave);
}

.stage {
  min-block-size: 260px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.15rem;
}

.player {
  inline-size: min(330px, 100%);
  padding: 1.2rem 1.3rem;
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  display: grid;
  gap: 0.9rem;
}

.track-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
}

.track-meta strong { font-size: 0.96rem; }
.track-meta span {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.76rem;
  color: var(--muted);
}

.motion-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.stage:has(.pause-input:checked) .wave {
  animation-play-state: paused;
}`,
    html: `<div class="stage">
  <div class="player">
    <div class="track-meta">
      <strong>Midnight Wave</strong>
      <span>2:24 / 4:00</span>
    </div>

    <div class="bar" role="progressbar" aria-label="Wiedergabefortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60">
      <div class="wave"></div>
      <div class="rest"></div>
    </div>
  </div>

  <label class="motion-toggle">
    <input type="checkbox" class="pause-input">
    <span>Welle pausieren</span>
  </label>
</div>`
  },
  {
    id: 'tactile-material-switch',
    title: 'Taktiler Material-3-Switch (:has + :active)',
    category: 'gimmicks',
    source: 'ania-kubow-tactile-switch',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/aaoYm6wkjTU'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.switch:has(:checked)::after { left: 24px; width: 24px; height: 24px; } .switch:active::after { width: 28px; height: 28px; }',
    summary: 'Was einen taktilen Toggle-Switch von einem simplen Schieber unterscheidet, sind lebendige Knopfgrößen: Per :has(:checked) wächst der Daumen von 16px (Aus) auf 24px (An) und dehnt sich beim Gedrückthalten (:active) auf 28px aus. Durch exakt auf beide Halbkreis-Mitten abgestimmte left-Werte (8px, 2px, 24px, 22px) pulsiert der Knopf symmetrisch aus seiner Mitte — komplett ohne JavaScript.',
    tip: 'Tipp: Halte die Maustaste auf einem Switch kurz gedrückt, um den 28px-Press-Effekt (:active) zu sehen! Die Federkurve cubic-bezier(0.3, 1.35, 0.5, 1) verleiht dem Umschalten das typische Material-3-Feedback.',
    tags: ['switch', 'toggle', ':has', ':active', 'material 3', 'gimmicks', 'ohne js'],
    css: `:root {
  --track-off: light-dark(#e6e0e9, #36343b);
  --outline: light-dark(#79747e, #938f99);
  --track-on: light-dark(#415f91, #adc6ff);
  --thumb-on: light-dark(#ffffff, #002e69);
}

.switch {
  position: relative;
  flex: none;
  inline-size: 52px;
  block-size: 32px;
  border-radius: 999px;
  background: var(--track-off);
  box-shadow: inset 0 0 0 2px var(--outline);
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
}

.switch input {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  opacity: 0;
  margin: 0;
}

.switch:has(:focus-visible) {
  outline: 3px solid var(--track-on);
  outline-offset: 3px;
}

/* Aus-Zustand: kleiner 16px-Knopf in der linken Mitte (x = 16px) */
.switch::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 8px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--outline);
  translate: 0 -50%;
  transition: background-color 0.2s ease;
  @media (prefers-reduced-motion: no-preference) {
    transition:
      left 0.24s cubic-bezier(0.3, 1.35, 0.5, 1),
      width 0.2s ease,
      height 0.2s ease,
      background-color 0.2s ease;
  }
}

/* An-Zustand: 24px-Knopf in der rechten Mitte (x = 36px) */
.switch:has(:checked) {
  background: var(--track-on);
  box-shadow: inset 0 0 0 2px var(--track-on);
}

.switch:has(:checked)::after {
  left: 24px;
  width: 24px;
  height: 24px;
  background: var(--thumb-on);
}

/* Gedrückt (:active): Knopf bläht sich symmetrisch auf 28px auf */
.row:active .switch::after,
.switch:active::after {
  width: 28px;
  height: 28px;
  left: 2px;
}

.row:active .switch:has(:checked)::after,
.switch:has(:checked):active::after {
  left: 22px;
}

.stage {
  min-block-size: 260px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.9rem;
}

.panel {
  inline-size: min(300px, 100%);
  padding: 0.5rem 0.75rem;
  border-radius: 18px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  display: grid;
}

.row {
  min-block-size: 48px;
  padding: 0.4rem 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: 0.94rem;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
}

.row + .row { border-block-start: 1px solid var(--border); }

.hint {
  font-size: 0.78rem;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <div class="panel">
    <label class="row">
      <span>WLAN</span>
      <span class="switch"><input type="checkbox" role="switch" checked></span>
    </label>
    <label class="row">
      <span>Bluetooth</span>
      <span class="switch"><input type="checkbox" role="switch"></span>
    </label>
    <label class="row">
      <span>Nicht stören</span>
      <span class="switch"><input type="checkbox" role="switch"></span>
    </label>
  </div>
  <p class="hint">Klicke &amp; halte kurz gedrückt für den 28px-Press-Effekt</p>
</div>`
  },
  {
    id: 'spring-phone-screen-press',
    title: 'Spring-Press Phone-Screen (cubic-bezier)',
    category: 'gimmicks',
    source: 'ania-kubow-spring-phone-press',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/nD7LQ7ihGzg'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.phone:active .screen { scale: .94; border-radius: 40px; } /* cubic-bezier(.34, 1.56, .64, 1) */',
    summary: 'Das Geheimnis dieses iOS-artigen Tiefeneffekts ist das synchrone Animieren von scale: 0.94 und border-radius: 40px innerhalb eines schwarzen .phone-Rahmens (48px), sodass beim Drücken optisch konzentrische Ecken entstehen. Die Federkurve cubic-bezier(0.34, 1.56, 0.64, 1) überschwingt bewusst über 1.0 hinaus und lässt den Screen beim Loslassen organisch zurückfedern — ganz ohne JavaScript.',
    tip: 'Tipp: Klicke und halte direkt auf das Smartphone — oder aktiviere die Checkbox darunter, um den gedrückten Zustand (scale: 0.94 + konzentrischer 40px-Radius) in Ruhe zu vergleichen! Für noch komplexere Federn lässt sich auch CSS linear() einsetzen.',
    tags: ['cubic-bezier', 'spring', 'scale', 'border-radius', ':active', 'gimmicks', 'ohne js'],
    css: `.phone {
  position: relative;
  inline-size: 216px;
  block-size: 244px;
  padding: 0;
  border: 0;
  background: #000000;
  overflow: hidden;
  border-radius: 48px;
  cursor: pointer;
  box-shadow:
    0 18px 38px rgb(0 0 0 / 0.32),
    0 0 0 1px rgb(255 255 255 / 0.16);
}

.phone:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}

.screen {
  inline-size: 100%;
  block-size: 100%;
  padding: 1rem 1.15rem 1.25rem;
  border-radius: 48px;
  scale: 1;
  color: #ffffff;
  display: grid;
  align-content: space-between;
  justify-items: center;
  background:
    radial-gradient(circle at 20% 15%, #ff3e9a 0%, transparent 55%),
    radial-gradient(circle at 82% 80%, #06b6d4 0%, transparent 58%),
    linear-gradient(155deg, #2b1d66 0%, #101528 100%);
  /* Überschwingende Federkurve (y = 1.56 > 1) */
  @media (prefers-reduced-motion: no-preference) {
    transition:
      scale 0.5s cubic-bezier(0.34, 1.56, 0.64, 1),
      border-radius 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
}

/* Zieht den Screen nach innen & passt den Eckenradius konzentrisch an */
.phone:active .screen,
.stage:has(.hold-input:checked) .screen {
  scale: 0.94;
  border-radius: 40px;
}

.island {
  inline-size: 62px;
  block-size: 16px;
  border-radius: 999px;
  background: #000000;
}

.clock {
  text-align: center;
}

.clock strong {
  display: block;
  font-size: 2.35rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.04em;
}

.clock span {
  font-size: 0.76rem;
  color: rgb(255 255 255 / 0.8);
}

.pill {
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.16);
  border: 1px solid rgb(255 255 255 / 0.24);
  font-size: 0.76rem;
  font-weight: 600;
}

.stage {
  min-block-size: 280px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.85rem;
}

.hold-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}`,
    html: `<div class="stage">
  <button type="button" class="phone" aria-label="Smartphone-Screen drücken und halten">
    <div class="screen">
      <div class="island" aria-hidden="true"></div>
      <div class="clock">
        <strong>09:41</strong>
        <span>Dienstag, 15. Dez.</span>
      </div>
      <span class="pill">Drücken &amp; halten</span>
    </div>
  </button>

  <label class="hold-toggle">
    <input type="checkbox" class="hold-input">
    <span>Gedrückt halten</span>
  </label>
</div>`
  },
  {
    id: 'fab-menu-starting-style',
    title: 'FAB-Speed-Dial mit @starting-style',
    category: 'gimmicks',
    source: 'ania-kubow-fab-starting-style',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/sk_aMAGzFf8'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '@starting-style { .fab-menu.open .item { opacity: 0; translate: 0 16px; scale: .8; } }',
    summary: 'Bisher ließen sich Elemente beim Wechsel von display: none nicht per CSS-Transition einblenden, weil der Browser keinen Startzustand kannte. @starting-style liefert genau diese Ausgangswerte (opacity: 0; translate: 0 16px; scale: 0.8), während transition-behavior: allow-discrete auch das sanfte Ausblenden zurück zu display: none ermöglicht.',
    tip: 'Tipp: Klicke auf den runden +-Button unten rechts (oder drücke Esc), um Ein- und Ausblenden direkt aus display: none zu testen! Dank gestaffelter transition-delay-Werte fächern sich die Einträge von unten nach oben auf.',
    tags: ['@starting-style', 'allow-discrete', 'fab', 'menu', 'display none', 'gimmicks'],
    css: `:root {
  --fab-bg: light-dark(#415f91, #adc6ff);
  --fab-ink: light-dark(#ffffff, #002e69);
  --pill-bg: light-dark(#e9eef6, #262c3d);
}

.fab-menu .item {
  display: none;
  opacity: 0;
  translate: 0 16px;
  scale: 0.8;
  transition:
    display,
    opacity ease-out,
    translate cubic-bezier(0.3, 1.35, 0.5, 1),
    scale cubic-bezier(0.3, 1.35, 0.5, 1);
  transition-duration: 0.3s;
  /* Separat nach transition, damit display: none sanft ausblendet */
  transition-behavior: allow-discrete;
}

.fab-menu.open .item {
  display: inline-flex;
  opacity: 1;
  translate: 0 0;
  scale: 1;
}

/* Gestaffeltes Aufpoppen von unten nach oben */
.fab-menu.open .item:nth-child(1) { transition-delay: 80ms; }
.fab-menu.open .item:nth-child(2) { transition-delay: 40ms; }
.fab-menu.open .item:nth-child(3) { transition-delay: 0ms; }

/* Startwerte beim ersten Render aus display: none */
@starting-style {
  .fab-menu.open .item {
    opacity: 0;
    translate: 0 16px;
    scale: 0.8;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fab-menu .item {
    translate: none;
    scale: 1;
    transition-duration: 0.1s;
    transition-delay: 0s;
  }
  @starting-style {
    .fab-menu.open .item {
      translate: none;
      scale: 1;
    }
  }
}

.stage {
  min-block-size: 270px;
  display: grid;
  place-items: end center;
  padding-block-end: 0.5rem;
}

.fab-menu {
  inline-size: 190px;
  display: grid;
  justify-items: end;
  gap: 0.65rem;
}

.items {
  display: grid;
  justify-items: end;
  gap: 0.55rem;
}

.item {
  align-items: center;
  gap: 0.55rem;
  min-block-size: 40px;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--pill-bg);
  color: var(--text);
  font: 600 0.88rem / 1 inherit;
  cursor: pointer;
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.18);
}

.fab {
  inline-size: 56px;
  block-size: 56px;
  border: 0;
  border-radius: 18px;
  background: var(--fab-bg);
  color: var(--fab-ink);
  font-size: 1.75rem;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 10px 24px rgb(0 0 0 / 0.25);
}

.fab span {
  display: block;
  rotate: 0deg;
  @media (prefers-reduced-motion: no-preference) {
    transition: rotate 0.28s cubic-bezier(0.3, 1.35, 0.5, 1);
  }
}

.fab-menu.open .fab span { rotate: 45deg; }

:is(.fab, .item):focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}`,
    html: `<div class="stage">
  <div class="fab-menu open" id="fab-menu">
    <div class="items" id="fab-list" role="menu">
      <button type="button" class="item" role="menuitem">Neue Notiz</button>
      <button type="button" class="item" role="menuitem">Foto hochladen</button>
      <button type="button" class="item" role="menuitem">Termin planen</button>
    </div>

    <button type="button" class="fab" id="fab-btn" aria-expanded="true" aria-controls="fab-list" aria-label="Schnellaktionen umschalten">
      <span aria-hidden="true">+</span>
    </button>
  </div>
</div>

<script>
  const menu = document.getElementById('fab-menu');
  const btn = document.getElementById('fab-btn');
  const toggle = (force) => {
    const open = menu.classList.toggle('open', force);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => toggle());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      toggle(false);
      btn.focus();
    }
  });
</script>`
  },
  {
    id: 'ambient-cover-glow',
    title: 'Ambient-Glow-Schatten (background: inherit)',
    category: 'gimmicks',
    source: 'ania-kubow-ambient-glow',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/ZIc7-fCgKO8'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.cover::before { z-index: -1; background: inherit; filter: blur(40px) saturate(1.8); scale: 1.1; }',
    summary: 'background: inherit spiegelt exakt dasselbe Cover-Motiv automatisch auf das dahinterliegende ::before (z-index: -1) — ganz ohne JavaScript-Farbextraktion oder doppelte Bildangabe. Mit filter: blur(40px) saturate(1.8) und scale: 1.1 verwandelt sich die Kopie in einen mehrfarbigen Ambient-Glow, der sich bei jedem Bildwechsel sofort anpasst.',
    tip: 'Tipp: Wechsle unten zwischen den drei Covern! Wichtig: Setze isolation: isolate auf den Eltern-Container (.stage), nicht auf .cover selbst — sonst malt z-index: -1 über statt hinter dem Cover.',
    tags: ['background: inherit', 'blur', 'saturate', 'glow', 'filter', 'gimmicks', 'ohne js'],
    css: `.cover {
  position: relative;
  inline-size: 168px;
  aspect-ratio: 1;
  border-radius: 22px;
  background: url(./assets/art.svg) center / cover;
}

/* Kopiert das Bild automatisch und weicht es als Farb-Glow auf */
.cover::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: inherit;
  filter: blur(40px) saturate(1.8);
  scale: 1.1;
  opacity: 0.9;
}

/* Zwei weitere Cover: ::before erbt automatisch jede neue Farbe */
.stage:has(#c2:checked) .cover {
  background:
    radial-gradient(circle at 25% 25%, #38bdf8 0%, transparent 56%),
    radial-gradient(circle at 78% 78%, #2dd4bf 0%, transparent 56%),
    linear-gradient(145deg, #0f172a, #1d4ed8);
}

.stage:has(#c3:checked) .cover {
  background:
    radial-gradient(circle at 26% 74%, #facc15 0%, transparent 54%),
    radial-gradient(circle at 76% 24%, #fb7185 0%, transparent 56%),
    linear-gradient(145deg, #4c0519, #ea580c);
}

/* isolation auf dem Parent hält z-index: -1 sauber über dem Hintergrund */
.stage {
  min-block-size: 280px;
  isolation: isolate;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1.85rem;
  padding-block: 1.25rem 0.5rem;
}

.picker {
  display: flex;
  gap: 0.45rem;
  border: 0;
  margin: 0;
  padding: 0;
}

.chip {
  position: relative;
  min-block-size: 36px;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font-size: 0.82rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.chip input {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  opacity: 0;
}

.chip:has(:checked) {
  border-color: var(--accent);
  background: color-mix(in oklab, var(--accent) 16%, var(--surface-2));
}

.chip:has(:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}`,
    html: `<div class="stage">
  <div class="cover" role="img" aria-label="Album-Cover mit farblich passendem Ambient-Glow"></div>

  <div class="picker" role="radiogroup" aria-label="Cover wählen">
    <label class="chip">
      <input type="radio" name="art" id="c1" checked>
      <span>Solaris</span>
    </label>
    <label class="chip">
      <input type="radio" name="art" id="c2">
      <span>Lagoon</span>
    </label>
    <label class="chip">
      <input type="radio" name="art" id="c3">
      <span>Amber</span>
    </label>
  </div>
</div>`
  },
  {
    id: 'card-sheen-hover-sweep',
    title: 'Licht-Glanz-Sweep beim Hover (::after)',
    category: 'gimmicks',
    source: 'ania-kubow-sheen-sweep',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/RojcPDSd63k'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.card::after { background: linear-gradient(115deg, #0000 38%, #fff5 50%, #0000 62%); translate: -100% 0; } .card:hover::after { translate: 100% 0; }',
    summary: '::after parkt einen diagonalen, halbtransparenten Lichtstreifen (linear-gradient(115deg, #0000 38%, #fff5 50%, #0000 62%)) links außerhalb der Karte (translate: -100% 0), während overflow: hidden ihn unsichtbar abschneidet. Beim Hover fährt der Glanz per translate: 100% 0 flüssig auf dem Compositor quer über die Karte — ohne Extra-Markup oder JavaScript.',
    tip: 'Tipp: Fahre mit der Maus über beide Karten (oder fokussiere sie per Tab)! Die 4-stelligen Hex-Farben #0000 (0 % Deckkraft) und #fff5 (~33 % Weiß) halten den Gradienten ultrakompakt.',
    tags: ['sheen', 'shimmer', 'hover', '::after', 'translate', 'gimmicks', 'ohne js'],
    css: `.card {
  position: relative;
  overflow: hidden;
  padding: 1.35rem 1.4rem;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.14);
  color: #ffffff;
  text-align: start;
  cursor: pointer;
  display: grid;
  gap: 0.45rem;
  box-shadow: 0 16px 32px rgb(0 0 0 / 0.24);
}

.card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

/* Schräger Lichtstreifen wartet links außerhalb (-100% 0) */
.card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(115deg, #0000 38%, #fff5 50%, #0000 62%);
  translate: -100% 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 0.8s ease;
  }
}

/* Gleitet bei Hover oder Tastatur-Fokus quer über die Karte */
@media (prefers-reduced-motion: no-preference) {
  .card:is(:hover, :focus-visible)::after {
    translate: 100% 0;
  }
}

.metal {
  background: linear-gradient(145deg, #272b3b 0%, #141722 60%, #1e2230 100%);
}

.pro {
  background: linear-gradient(145deg, #6c4dff 0%, #3b1d8c 55%, #1e1348 100%);
}

.stage {
  min-block-size: 260px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1.15rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 0.9rem;
  inline-size: min(410px, 100%);
}

.badge {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(255 255 255 / 0.72);
}

.card strong { font-size: 1.08rem; }
.card small  { font-size: 0.8rem; color: rgb(255 255 255 / 0.78); }

.hint {
  text-align: center;
  font-size: 0.78rem;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <div class="cards">
    <button type="button" class="card metal">
      <span class="badge">METAL</span>
      <strong>Black Card</strong>
      <small>Gebürstetes Finish</small>
    </button>

    <button type="button" class="card pro">
      <span class="badge">PRO PASS</span>
      <strong>Studio Plus</strong>
      <small>Diagonaler Glanz-Sweep</small>
    </button>
  </div>
  <p class="hint">Über eine Karte fahren (oder per Tab fokussieren)</p>
</div>`
  }
];
