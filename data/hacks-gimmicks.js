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
    id: 'neon-glow-border-blur',
    title: 'Animierter Neon-Glow-Border (::before + blur)',
    category: 'gimmicks',
    source: 'crackinterviewai-neon-border',
    sourceLink: {
      label: 'CrackInterviewAI',
      url: 'https://www.youtube.com/shorts/J6R9XAAgiUc'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: '.card::before, .card::after { inset: -3px; z-index: -1; background: conic-gradient(from var(--angle), ...); } .card::after { filter: blur(26px); }',
    summary: 'Zwei Pseudo-Elemente legen denselben per @property --angle rotierenden Regenbogen-conic-gradient hinter eine dunkle Karte (z-index: -1): ::before formt als 3px größerer Rahmen die scharfe Neon-Kante, während ::after denselben Verlauf per filter: blur(26px) als weichen Halo aufglühen lässt. Damit liefert diese Technik den klassischen, voll deckenden Vorläufer zum transparenten background-clip: border-area direkt darunter.',
    tip: 'Tipp: Schalte unten den Blur-Glow an/aus, um scharfe Rahmen-Ebene (::before) und weiche Aura (::after) getrennt zu sehen! Dank isolation: isolate auf .stage bleibt z-index: -1 auch im Light Mode sauber sichtbar.',
    tags: ['border', 'glow', 'blur', '@property', 'conic-gradient', '::before', 'gimmicks', 'ohne js'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.neon-card {
  position: relative;
  inline-size: min(250px, 100%);
  block-size: 148px;
  padding: 1rem;
  border-radius: 15px;
  background: #090b12;
  color: #ffffff;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 0.3rem;
  text-align: center;
}

/* ::before zeichnet die scharfe Neon-Kante, ::after den weichen Blur-Glow */
.neon-card::before,
.neon-card::after {
  content: "";
  position: absolute;
  inset: -3px;
  z-index: -1;
  border-radius: 18px;
  background: conic-gradient(
    from var(--angle),
    #ff2a85, #ff8a00, #ffe600, #00f59b, #00d4ff, #6c4dff, #ff2a85
  );
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 3s linear infinite;
  }
}

.neon-card::after {
  inset: -2px;
  filter: blur(26px);
  opacity: 0.85;
}

@keyframes spin {
  to { --angle: 360deg; }
}

.neon-card strong {
  font-size: 1.05rem;
  letter-spacing: -0.01em;
}

.neon-card small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.74rem;
  color: rgb(255 255 255 / 0.68);
}

/* isolation auf dem Parent hält z-index: -1 sicher über der Bühne */
.stage {
  min-block-size: 270px;
  isolation: isolate;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1.4rem;
  padding-block: 1.2rem 0.4rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.stage:has(.glow-toggle:not(:checked)) .neon-card::after { opacity: 0; }
.stage:has(.pause-input:checked) .neon-card::before,
.stage:has(.pause-input:checked) .neon-card::after { animation-play-state: paused; }`,
    html: `<div class="stage">
  <div class="neon-card">
    <strong>Animated Border</strong>
    <small>blur(26px) + conic-gradient</small>
  </div>

  <div class="controls">
    <label class="ctrl">
      <input type="checkbox" class="glow-toggle" checked>
      <span>Blur-Glow aktiv</span>
    </label>
    <label class="ctrl">
      <input type="checkbox" class="pause-input">
      <span>Animation pausieren</span>
    </label>
  </div>
</div>`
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

/* Material-3-Haken im aktiven Knopf (per SVG-Maske in Track-Farbe) */
.switch::before {
  content: "";
  position: absolute;
  top: 50%;
  left: 36px;
  z-index: 1;
  width: 15px;
  height: 15px;
  translate: -50% -50%;
  scale: 0;
  opacity: 0;
  background: var(--track-on);
  mask: url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M5 12.5 9.5 17 19 7.5' fill='none' stroke='%23000' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/></svg>") center / contain no-repeat;
  pointer-events: none;
  transition: opacity 0.16s ease;
  @media (prefers-reduced-motion: no-preference) {
    transition:
      opacity 0.16s ease,
      scale 0.24s cubic-bezier(0.3, 1.35, 0.5, 1);
  }
}

.switch:has(:checked)::before {
  scale: 1;
  opacity: 1;
}

.stage {
  min-block-size: 260px;
  display: grid;
  align-content: center;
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
  background: url(./assets/cover-aurora.webp) center / cover;
}

.stage:has(#c3:checked) .cover {
  background: url(./assets/cover-ember.webp) center / cover;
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
      <span>Aurora</span>
    </label>
    <label class="chip">
      <input type="radio" name="art" id="c3">
      <span>Ember</span>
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
    oneliner: '.card::after { background: linear-gradient(115deg, #0000 34%, #fff4 50%, #0000 66%); translate: -100% 0; } .card:hover::after { translate: 100% 0; }',
    summary: '::after parkt einen diagonalen, halbtransparenten Lichtstreifen (linear-gradient(115deg, #0000 34%, #fff4 50%, #0000 66%)) links außerhalb der Karte (translate: -100% 0), während overflow: hidden ihn unsichtbar abschneidet. Beim Hover fährt der Glanz per translate: 100% 0 flüssig auf dem Compositor quer über die gebürstete Metall-Karte — ohne Extra-Markup oder JavaScript.',
    tip: 'Tipp: Fahre mit der Maus über die Noir-Metal-Karte (oder fokussiere sie per Tab)! Die 4-stelligen Hex-Farben #0000 (0 % Deckkraft) und #fff4 (~27 % Weiß) halten den Licht-Gradienten ultrakompakt.',
    tags: ['sheen', 'shimmer', 'hover', '::after', 'translate', 'gimmicks', 'ohne js'],
    css: `.card {
  position: relative;
  overflow: hidden;
  inline-size: min(334px, 100%);
  aspect-ratio: 1.586 / 1;
  padding: 1.25rem 1.45rem 1.2rem;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.16);
  color: #f4f4f6;
  text-align: start;
  cursor: pointer;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  align-content: space-between;
  background:
    repeating-linear-gradient(90deg, rgb(255 255 255 / 0.028) 0 1px, transparent 1px 3px),
    radial-gradient(ellipse at 24% 10%, rgb(255 255 255 / 0.14) 0%, transparent 52%),
    linear-gradient(135deg, #25272e 0%, #111216 44%, #1c1e25 72%, #0b0c0f 100%);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.24),
    inset 0 -1px 0 rgb(0 0 0 / 0.65),
    0 22px 44px rgb(0 0 0 / 0.42);
}

.card:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

/* Schräger Lichtstreifen wartet links außerhalb (-100% 0) */
.card::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(115deg, #0000 34%, #fff4 50%, #0000 66%);
  translate: -100% 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 0.85s ease;
  }
}

/* Gleitet bei Hover oder Tastatur-Fokus quer über die Karte */
@media (prefers-reduced-motion: no-preference) {
  .card:is(:hover, :focus-visible)::after {
    translate: 100% 0;
  }
}

.card-top,
.card-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font: italic 600 1.65rem / 1 Georgia, 'Times New Roman', serif;
  letter-spacing: -0.01em;
}

.tier {
  font: 500 0.72rem / 1 'DM Mono', ui-monospace, monospace;
  letter-spacing: 0.26em;
  color: rgb(255 255 255 / 0.65);
}

.chip-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-block-start: 0.55rem;
}

.emv-chip {
  inline-size: 42px;
  block-size: 30px;
  border-radius: 6px;
  display: block;
  background: linear-gradient(135deg, #faeaab 0%, #d4a64a 38%, #f2d982 58%, #ab7c26 100%);
  box-shadow:
    inset 0 1px 1px rgb(255 255 255 / 0.65),
    0 1px 4px rgb(0 0 0 / 0.55);
}

.nfc {
  inline-size: 20px;
  block-size: 20px;
  color: rgb(255 255 255 / 0.72);
}

.card-number {
  align-self: end;
  margin-block-end: 0.7rem;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  font: 500 1.02rem / 1 'DM Mono', ui-monospace, monospace;
  letter-spacing: 0.14em;
}

.dots {
  font-size: 0.82rem;
  letter-spacing: 0.2em;
  color: rgb(255 255 255 / 0.88);
}

.holder {
  font: 500 0.75rem / 1 'DM Mono', ui-monospace, monospace;
  letter-spacing: 0.2em;
  color: rgb(255 255 255 / 0.78);
}

.disc {
  inline-size: 32px;
  block-size: 32px;
  border-radius: 50%;
  background: conic-gradient(
    from 20deg,
    #262830, #7a8090, #1e2026, #8f96a8, #1b1d23, #6a707e, #262830
  );
  box-shadow:
    inset 0 1px 1px rgb(255 255 255 / 0.35),
    0 3px 8px rgb(0 0 0 / 0.55);
}

.stage {
  min-block-size: 270px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1.05rem;
}

.hint {
  text-align: center;
  font-size: 0.78rem;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <button type="button" class="card" aria-label="Noir Metal Kreditkarte mit Glanz-Effekt beim Hover">
    <span class="card-top">
      <span class="brand">Noir</span>
      <span class="tier">METAL</span>
    </span>

    <span class="chip-row" aria-hidden="true">
      <svg class="emv-chip" viewBox="0 0 42 30" fill="none">
        <path d="M0 10H14M28 10H42M0 20H14M28 20H42M14 0V30M28 0V30" stroke="rgb(92 61 14 / 0.55)" stroke-width="1"/>
        <rect x="14" y="8" width="14" height="14" rx="2.5" stroke="rgb(92 61 14 / 0.55)" stroke-width="1"/>
      </svg>
      <svg class="nfc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
        <path d="M8.5 9.5a4 4 0 0 1 0 5"/>
        <path d="M12 7a7.5 7.5 0 0 1 0 10"/>
        <path d="M15.5 4.5a11 11 0 0 1 0 15"/>
      </svg>
    </span>

    <span class="card-number">
      <span class="dots">••••</span>
      <span class="dots">••••</span>
      <span class="dots">••••</span>
      <span>2604</span>
    </span>

    <span class="card-bottom">
      <span class="holder">ANIA KUBOW</span>
      <span class="disc" aria-hidden="true"></span>
    </span>
  </button>

  <p class="hint">Über die Karte fahren (oder per Tab fokussieren)</p>
</div>`
  },
  {
    id: 'glass-slider-variable',
    title: 'Dynamischer Glas-Slider (--g + backdrop-filter)',
    category: 'gimmicks',
    source: 'ania-kubow-glass-slider',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/0XnsUTG2IT4'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'backdrop-filter: blur(calc(2px + var(--g) * 22px)); background: rgb(255 255 255 / calc(.06 + var(--g) * .36));',
    summary: 'Alle Glas-Elemente lesen eine einzige CSS-Variable --g (0 bis 1), die ein Range-Slider per Einzeiler auf :root setzt. Sowohl die Unschärfe (blur) als auch die weiße Tönung berechnen sich über calc() aus --g, sodass alle Panels synchron von klarem Glas bis Milchglas wechseln.',
    tip: 'Tipp: Ziehe den Regler von 0.00 (klares Glas) bis 1.00 (dichtes Milchglas)! Weil keine Komponente eigene Werte hartcodiert, reagieren alle Glas-Flächen im gesamten UI sofort mit.',
    tags: ['backdrop-filter', 'glassmorphism', 'calc()', 'css variables', 'slider', 'gimmicks'],
    css: `:root {
  --g: 0.45;
}

.glass {
  backdrop-filter: blur(calc(2px + var(--g) * 22px));
  -webkit-backdrop-filter: blur(calc(2px + var(--g) * 22px));
  background: rgb(255 255 255 / calc(0.06 + var(--g) * 0.36));
  border: 1px solid rgb(255 255 255 / calc(0.18 + var(--g) * 0.28));
  color: #ffffff;
  text-shadow: 0 1px 10px rgb(0 0 0 / 0.55), 0 0 2px rgb(0 0 0 / 0.35);
}

.wallpaper {
  min-block-size: 270px;
  padding: 1.1rem;
  border-radius: 18px;
  background: url(./assets/art.svg) center / cover;
  display: grid;
  align-content: space-between;
  gap: 0.85rem;
}

.widgets {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.tile {
  padding: 0.85rem 1rem;
  border-radius: 16px;
  display: grid;
  gap: 0.2rem;
}

.tile small {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.85;
}

.tile strong { font-size: 1.15rem; }

.dock {
  padding: 0.7rem 1rem;
  border-radius: 16px;
  display: grid;
  gap: 0.4rem;
}

.dock-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  font-weight: 600;
}

.dock output {
  font-family: 'DM Mono', ui-monospace, monospace;
}

.dock input[type="range"] {
  inline-size: 100%;
  accent-color: #ffffff;
  cursor: pointer;
}`,
    html: `<div class="wallpaper">
  <div class="widgets">
    <div class="glass tile">
      <small>Wetter</small>
      <strong>21° Klar</strong>
    </div>
    <div class="glass tile">
      <small>Audio</small>
      <strong>Solaris</strong>
    </div>
  </div>

  <label class="glass dock">
    <span class="dock-head">
      <span>Glas-Intensität (--g)</span>
      <output id="g-out">0.45</output>
    </span>
    <input id="g-range" type="range" min="0" max="1" step="0.01" value="0.45">
  </label>
</div>

<script>
  const range = document.getElementById('g-range');
  const out = document.getElementById('g-out');
  range.addEventListener('input', () => {
    document.documentElement.style.setProperty('--g', range.value);
    out.textContent = Number(range.value).toFixed(2);
  });
</script>`
  },
  {
    id: 'self-ticking-checkbox',
    title: 'Selbst-zeichnende Checkbox (SVG stroke-dashoffset)',
    category: 'gimmicks',
    source: 'ania-kubow-self-ticking-checkbox',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/f9dwY5G9a6g'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.cb svg path { stroke-dasharray: 24; stroke-dashoffset: 24; } .cb:has(:checked) svg path { stroke-dashoffset: 0; }',
    summary: 'Der Haken ist ein winziger SVG-Pfad mit stroke-dasharray: 24 und stroke-dashoffset: 24 — die Strichlücke schiebt ihn unsichtbar aus dem Pfad. Beim Abhaken (:checked) animiert stroke-dashoffset: 0 den Haken wie von Hand gezeichnet von links nach rechts, begleitet von einem Material-State-Layer — 0 Zeilen JavaScript.',
    tip: 'Tipp: Klicke die Aufgaben an und achte beim Gedrückthalten auf den sanften runden State-Layer hinter der Box! Es bleibt eine echte native Checkbox mit voller Tastatur-Bedienung.',
    tags: ['checkbox', 'svg', 'stroke-dashoffset', ':has', 'material', 'gimmicks', 'ohne js'],
    css: `:root {
  --cb-accent: light-dark(#415f91, #adc6ff);
  --cb-tick: light-dark(#ffffff, #002e69);
  --cb-border: light-dark(#6b7280, #94a3b8);
}

.cb {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-block-size: 46px;
  padding: 0.35rem 0.6rem;
  font-size: 0.94rem;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
}

.cb input {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  opacity: 0;
  margin: 0;
}

.box {
  position: relative;
  flex: none;
  inline-size: 22px;
  block-size: 22px;
  border-radius: 5px;
  border: 2px solid var(--cb-border);
  display: grid;
  place-items: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, border-radius 0.2s ease;
}

/* Material State Layer blüht bei Hover & Press hinter der Box auf */
.box::before {
  content: "";
  position: absolute;
  inset: -11px;
  border-radius: 50%;
  background: color-mix(in oklab, var(--cb-accent) 18%, transparent);
  scale: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: scale 0.2s ease;
  }
}

.cb:hover .box::before  { scale: 0.85; }
.cb:active .box::before { scale: 1.05; }

.cb:has(:focus-visible) .box {
  outline: 2px solid var(--cb-accent);
  outline-offset: 4px;
}

/* Haken per stroke-dasharray + stroke-dashoffset komplett versteckt */
.cb svg {
  inline-size: 15px;
  block-size: 15px;
  overflow: visible;
}

.cb svg path {
  fill: none;
  stroke: var(--cb-tick);
  stroke-width: 2.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 24;
  stroke-dashoffset: 24;
  @media (prefers-reduced-motion: no-preference) {
    transition: stroke-dashoffset 0.28s cubic-bezier(0.2, 0.8, 0.3, 1) 0.06s;
  }
}

.cb:has(:checked) .box {
  background: var(--cb-accent);
  border-color: var(--cb-accent);
  border-radius: 6px;
}

/* Zeichnet den Haken von links nach rechts ein */
.cb:has(:checked) svg path {
  stroke-dashoffset: 0;
}

.stage {
  min-block-size: 260px;
  display: grid;
  align-content: center;
  justify-items: center;
}

.list {
  inline-size: min(300px, 100%);
  padding: 0.5rem 0.65rem;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  display: grid;
}

.cb + .cb { border-block-start: 1px solid var(--border); }`,
    html: `<div class="stage">
  <div class="list">
    <label class="cb">
      <input type="checkbox" checked>
      <span class="box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L9.5 17.5 L19.5 7"/></svg>
      </span>
      <span>CSS-Variablen geprüft</span>
    </label>

    <label class="cb">
      <input type="checkbox">
      <span class="box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L9.5 17.5 L19.5 7"/></svg>
      </span>
      <span>Dark Mode getestet</span>
    </label>

    <label class="cb">
      <input type="checkbox">
      <span class="box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5 L9.5 17.5 L19.5 7"/></svg>
      </span>
      <span>Release veröffentlichen</span>
    </label>
  </div>
</div>`
  },
  {
    id: 'material-split-slider',
    title: 'Material-3-Expressive Split-Slider',
    category: 'gimmicks',
    source: 'ania-kubow-modern-sliders',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/rtaqbWsttLI'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.active-track { width: calc(var(--v) - 6px); border-radius: 8px 2px 2px 8px; } .handle { left: var(--v); width: 4px; height: 44px; }',
    summary: 'Eine einzige Prozent-Variable --v positioniert alle drei Ebenen des modernen Google-Sliders: Die aktive Spur endet per calc(var(--v) - 6px) exakt 6px vor dem 44px hohen Griff, und die inaktive Spur spiegelt die Eckenradien (8px außen / 2px innen) samt 4px-Endpunkt. Beim Ziehen verjüngt sich der Griff taktil auf 2px, während ein unsichtbares <input type="range"> volle Tastatur-Bedienung liefert.',
    tip: 'Tipp: Ziehe den Slider oder bediene ihn per Pfeiltasten! Durch den 6px-Abstand links und rechts vom Griff entsteht die charakteristische gespaltene Material-3-Optik.',
    tags: ['slider', 'range', 'material 3', 'calc()', 'css variables', 'gimmicks'],
    css: `:root {
  --m3-primary: light-dark(#415f91, #adc6ff);
  --m3-track: light-dark(#dce3f2, #323846);
}

.slider {
  --v: 62%;
  position: relative;
  inline-size: min(320px, 100%);
  block-size: 44px;
  display: flex;
  align-items: center;
}

.active-track,
.inactive-track {
  position: absolute;
  block-size: 16px;
  pointer-events: none;
}

/* Aktive Spur: 8px außen, 2px innen, endet 6px vor dem Griff */
.active-track {
  inset-inline-start: 0;
  inline-size: max(0px, calc(var(--v) - 6px));
  border-radius: 8px 2px 2px 8px;
  background: var(--m3-primary);
}

/* Inaktive Spur: gespiegelte Radien + 4px Stop-Indikator rechts */
.inactive-track {
  inset-inline-end: 0;
  inline-size: max(0px, calc(100% - var(--v) - 6px));
  border-radius: 2px 8px 8px 2px;
  background: var(--m3-track);
}

.inactive-track::after {
  content: "";
  position: absolute;
  inset-inline-end: 6px;
  inset-block-start: 50%;
  translate: 0 -50%;
  inline-size: 4px;
  block-size: 4px;
  border-radius: 50%;
  background: var(--m3-primary);
}

/* Hoher 4x44px Griff verjüngt sich beim Halten auf 2px */
.handle {
  position: absolute;
  inset-inline-start: var(--v);
  inset-block-start: 50%;
  translate: -50% -50%;
  inline-size: 4px;
  block-size: 44px;
  border-radius: 999px;
  background: var(--m3-primary);
  pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    transition: inline-size 0.16s ease;
  }
}

.slider:active .handle { inline-size: 2px; }

.slider input[type="range"] {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.slider:has(:focus-visible) {
  outline: 2px solid var(--m3-primary);
  outline-offset: 4px;
  border-radius: 12px;
}

.stage {
  min-block-size: 260px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.9rem;
}

.meta {
  inline-size: min(320px, 100%);
  display: flex;
  justify-content: space-between;
  font-size: 0.86rem;
  font-weight: 600;
}

.meta output {
  font-family: 'DM Mono', ui-monospace, monospace;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <div class="meta">
    <label for="m3-range">Lautstärke</label>
    <output id="m3-out" for="m3-range">62%</output>
  </div>

  <div class="slider" id="m3-slider">
    <div class="active-track" aria-hidden="true"></div>
    <div class="inactive-track" aria-hidden="true"></div>
    <div class="handle" aria-hidden="true"></div>
    <input id="m3-range" type="range" min="0" max="100" value="62">
  </div>
</div>

<script>
  const slider = document.getElementById('m3-slider');
  const range = document.getElementById('m3-range');
  const out = document.getElementById('m3-out');
  range.addEventListener('input', () => {
    slider.style.setProperty('--v', range.value + '%');
    out.textContent = range.value + '%';
  });
</script>`
  },
  {
    id: 'tv-intro-clip-reveal',
    title: 'TV-Intro-Reveal (clip-path: inset)',
    category: 'gimmicks',
    source: 'ania-kubow-tv-intro',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/0fafjfUmgIY'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.show .frame { clip-path: inset(50% 0); scale: 1.15; } .show:hover .frame { clip-path: inset(0); scale: 1; }',
    summary: 'Im Ruhezustand schneidet clip-path: inset(50% 0) das Motiv von oben und unten auf eine horizontale Linie zu und zoomt es per scale: 1.15 heran. Beim Hover öffnet clip-path: inset(0) die Blende synchron zum sanften Push-Out auf scale: 1 — wie ein kinoreifer TV-Intro-Schnitt in zwei Zeilen CSS.',
    tip: 'Tipp: Fahre über die Bühne (oder aktiviere „Blende öffnen“ darunter)! Ändere inset(50% 0) z. B. zu circle(0% at 50% 50%) oder polygon(...) für komplett andere Kino-Übergänge.',
    tags: ['clip-path', 'inset()', 'reveal', 'hover', 'scale', 'gimmicks', 'ohne js'],
    css: `.show {
  position: relative;
  inline-size: min(350px, 100%);
  aspect-ratio: 16 / 10;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.14);
  background: #080912;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  display: grid;
  place-items: center;
  box-shadow: 0 18px 36px rgb(0 0 0 / 0.3);
}

.show:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.frame {
  position: absolute;
  inset: 0;
  background: url(./assets/air-scene.svg) center / cover;
  clip-path: inset(50% 0); /* Balken geschlossen */
  scale: 1.15;
  @media (prefers-reduced-motion: no-preference) {
    transition:
      clip-path 0.75s cubic-bezier(0.22, 1, 0.36, 1),
      scale 0.85s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

.show:is(:hover, :focus-visible) .frame,
.stage:has(.open-input:checked) .frame {
  clip-path: inset(0); /* Balken öffnen */
  scale: 1;            /* sanfter Push-Out */
}

.title-card {
  position: relative;
  z-index: 1;
  text-align: center;
  color: #ffffff;
  pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 0.35s ease, scale 0.35s ease;
  }
}

.title-card small {
  display: block;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  color: #fbbf24;
  margin-block-end: 0.35rem;
}

.title-card strong {
  font-size: 1.5rem;
  letter-spacing: 0.18em;
}

.show:is(:hover, :focus-visible) .title-card,
.stage:has(.open-input:checked) .title-card {
  opacity: 0;
  scale: 0.92;
}

.stage {
  min-block-size: 270px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.85rem;
}

.toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}`,
    html: `<div class="stage">
  <button type="button" class="show" aria-label="TV-Intro-Blende öffnen">
    <div class="frame" aria-hidden="true"></div>
    <div class="title-card">
      <small>EPISODE 01</small>
      <strong>HORIZON</strong>
    </div>
  </button>

  <label class="toggle">
    <input type="checkbox" class="open-input">
    <span>Blende geöffnet halten</span>
  </label>
</div>`
  },
  {
    id: 'gliding-pill-anchor-nav',
    title: 'Gleitende Nav-Pill (Anchor Positioning)',
    category: 'gimmicks',
    source: 'ania-kubow-gliding-pill-nav',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/n3hKcTz9Hb4'
    },
    support: 'newly',
    supportLabel: 'Baseline Newly',
    oneliner: 'nav a:hover { anchor-name: --pill; } nav::before { position-anchor: --pill; inset: anchor(top) anchor(right) anchor(bottom) anchor(left); }',
    summary: 'Mit CSS Anchor Positioning übernimmt der gehoverte oder aktive Link dynamisch anchor-name: --pill, während ein einzelnes ::before per position-anchor: --pill exakt an dessen Kanten andockt. Weil die Kanten normale inset-Werte sind, macht eine einfache transition: inset aus jedem Sprung ein weiches Gleiten — ganz ohne getBoundingClientRect().',
    tip: 'Tipp: Fahre mit der Maus über die Nav-Links oder klicke einen Eintrag an, um ihn als aktiv zu fixieren! In Browsern ohne Anchor-Positioning-Support greift automatisch ein statischer Aktiv-Pill-Fallback.',
    tags: ['anchor positioning', 'anchor-name', 'position-anchor', 'nav', 'pill', 'gimmicks'],
    css: `:root {
  --pill-fill: light-dark(#e3e9f6, #283148);
  --pill-border: light-dark(#c5d1ec, #3d4d73);
}

.pill-nav {
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.35rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.pill-nav a {
  position: relative;
  z-index: 1;
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  color: var(--muted);
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.pill-nav a:is([aria-current="page"], :hover, :focus-visible) {
  color: var(--text);
}

.pill-nav a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* Aktiver Link hält --pill, bis ein anderer Link gehovert/fokussiert wird */
.pill-nav:not(:has(a:is(:hover, :focus-visible))) a[aria-current="page"],
.pill-nav a:is(:hover, :focus-visible) {
  anchor-name: --pill;
}

/* Eine einzige Pill dockt an --pill an und gleitet per transition: inset */
.pill-nav::before {
  content: "";
  position: absolute;
  z-index: 0;
  position-anchor: --pill;
  inset: anchor(top) anchor(right) anchor(bottom) anchor(left);
  border-radius: 999px;
  background: var(--pill-fill);
  border: 1px solid var(--pill-border);
  pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    transition: inset 0.26s cubic-bezier(0.3, 1.2, 0.5, 1);
  }
  @media (forced-colors: active) {
    background: Highlight;
  }
}

/* Fallback für Browser ohne CSS Anchor Positioning */
@supports not (position-anchor: --pill) {
  .pill-nav::before { content: none; }
  .pill-nav a[aria-current="page"] {
    background: var(--pill-fill);
    border: 1px solid var(--pill-border);
  }
}

.stage {
  min-block-size: 260px;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1rem;
}

.hint {
  font-size: 0.78rem;
  color: var(--muted);
}`,
    html: `<div class="stage">
  <nav class="pill-nav" aria-label="Hauptnavigation">
    <a href="#start" aria-current="page">Start</a>
    <a href="#features">Features</a>
    <a href="#preise">Preise</a>
    <a href="#docs">Docs</a>
  </nav>
  <p class="hint">Über die Links fahren oder klicken</p>
</div>

<script>
  const links = document.querySelectorAll('.pill-nav a');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach((l) => l.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'page');
    });
  });
</script>`
  },
  {
    id: 'metaball-goo-filters',
    title: 'Flüssige Metaballs in 2 CSS-Filtern',
    category: 'gimmicks',
    source: 'ania-kubow-metaball-goo',
    sourceLink: {
      label: 'Ania Kubów',
      url: 'https://www.youtube.com/shorts/ti5cE4-BcTc'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.goo { background: #000; filter: blur(16px) contrast(30); }',
    summary: 'Zwei einfache CSS-Filter auf dem Container genügen für einen WebGL-artigen Liquid-Metaball-Effekt: blur(16px) verschmilzt sich nähernde Kreise zu einer weichen Wolke, und contrast(30) schneidet die verwaschenen Ränder wieder zu einer gestochen scharfen, flüssigen Kontur zurück. Sobald sich die Kreise bewegen, fließen sie wie echte Quecksilber-Tropfen ineinander — ohne Shader oder JavaScript.',
    tip: 'Tipp: Deaktiviere unten kurz den Goo-Filter, um das Geheimnis dahinter zu sehen — es sind tatsächlich nur 5 normale Kreise, die horizontal hin- und hergleiten!',
    tags: ['filter', 'blur', 'contrast', 'metaball', 'gooey', 'gimmicks', 'ohne js'],
    css: `.goo-frame {
  position: relative;
  inline-size: min(340px, 100%);
  block-size: 160px;
  border-radius: 18px;
  background: #000000;
  border: 1px solid light-dark(#cbd5e1, #272b3a);
  overflow: hidden;
}

.goo {
  position: absolute;
  inset: -24px;
  background: #000000;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Erst verschmelzen (blur), dann Kanten hart abschneiden (contrast) */
  filter: blur(16px) contrast(30);
}

.dot {
  position: absolute;
  inline-size: 46px;
  block-size: 46px;
  border-radius: 50%;
  background: #ffffff;
  translate: var(--x, 0px) 0;
}

.d1 { --x: -56px; }
.d2 { --x: 0px; inline-size: 54px; block-size: 54px; }
.d3 { --x: 56px; }

.orbit {
  inline-size: 38px;
  block-size: 38px;
  @media (prefers-reduced-motion: no-preference) {
    animation: swing 2.6s ease-in-out infinite alternate;
  }
}

.orbit-2 {
  inline-size: 32px;
  block-size: 32px;
  @media (prefers-reduced-motion: no-preference) {
    animation: swing 2.1s ease-in-out -1.1s infinite alternate-reverse;
  }
}

@keyframes swing {
  from { translate: -102px 0; }
  to   { translate: 102px 0; }
}

.stage {
  min-block-size: 270px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}

.stage:has(.goo-toggle:not(:checked)) .goo { filter: none; }
.stage:has(.pause-input:checked) .dot { animation-play-state: paused; }`,
    html: `<div class="stage">
  <div class="goo-frame" role="img" aria-label="Animierte flüssige Metaball-Tropfen">
    <div class="goo">
      <span class="dot d1"></span>
      <span class="dot d2"></span>
      <span class="dot d3"></span>
      <span class="dot orbit"></span>
      <span class="dot orbit-2"></span>
    </div>
  </div>

  <div class="controls">
    <label class="ctrl">
      <input type="checkbox" class="goo-toggle" checked>
      <span>Goo-Filter aktiv</span>
    </label>
    <label class="ctrl">
      <input type="checkbox" class="pause-input">
      <span>Animation pausieren</span>
    </label>
  </div>
</div>`
  },
  {
    id: 'fx-animations-micro-lib',
    title: 'Mini-Animations-Lib: 7 Effekte (.fx-*)',
    category: 'gimmicks',
    source: 'talha-fx-animations-lib',
    sourceLink: {
      label: 'Coding with Talha Sajjad',
      url: 'https://www.youtube.com/shorts/UYZW5Upwrt0'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.fx { animation: var(--fx-duration, 1s) both var(--fx-repeat, 1); } .fx-bounce { animation-name: fx-bounce; }',
    summary: 'Statt einer schweren externen Bibliothek reichen rund 2 KB natives CSS für alle 7 Klassiker (Bounce, FadeIn, Flip, Tada, HeartBeat, HeadShake, ZoomIn) als kombinierbare Utility-Klassen (.fx + .fx-*). Custom Properties (--fx-duration, --fx-repeat) steuern Tempo und Endlos-Loop zentral, während @media (prefers-reduced-motion: reduce) automatisch barrierefrei abschaltet.',
    tip: 'Tipp: Klicke jede Karte an, um die Animation einzeln auszulösen — oder schalte unten „Endlos-Loop“ bzw. „Pausieren“ um! Die komplette, direkt wiederverwendbare Datei liegt als css/fx-animations.css im Projekt.',
    tags: ['animations', 'library', 'keyframes', 'utility classes', 'bounce', 'tada', 'gimmicks'],
    css: `:root {
  --fx-duration: 1s;
  --fx-repeat: 1;
}

/* Basis-Utility + wiederverwendbare Effektklassen (auch als css/fx-animations.css) */
.fx {
  display: inline-block;
  animation-duration: var(--fx-duration);
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  animation-iteration-count: var(--fx-repeat);
  animation-fill-mode: both;
}

.fx-bounce    { animation-name: fx-bounce; transform-origin: center bottom; }
.fx-fade-in   { animation-name: fx-fade-in; }
.fx-flip      { animation-name: fx-flip; backface-visibility: visible; }
.fx-tada      { animation-name: fx-tada; }
.fx-heartbeat { animation-name: fx-heartbeat; animation-timing-function: ease-in-out; }
.fx-headshake { animation-name: fx-headshake; animation-timing-function: ease-in-out; }
.fx-zoom-in   { animation-name: fx-zoom-in; }

@keyframes fx-bounce {
  0%, 20%, 53%, 100% { translate: 0 0; }
  40%, 43% { translate: 0 -16px; }
  70% { translate: 0 -8px; }
  85% { translate: 0 -3px; }
}

@keyframes fx-fade-in {
  from { opacity: 0; translate: 0 8px; }
  to   { opacity: 1; translate: 0 0; }
}

@keyframes fx-flip {
  0%   { transform: perspective(420px) rotate3d(0, 1, 0, -360deg); }
  45%  { transform: perspective(420px) translate3d(0, 0, 50px) rotate3d(0, 1, 0, -180deg) scale(1.06); }
  100% { transform: perspective(420px) rotate3d(0, 1, 0, 0deg); }
}

@keyframes fx-tada {
  0%, 100% { scale: 1; rotate: 0deg; }
  15%      { scale: 0.92; rotate: -4deg; }
  30%, 50%, 70%, 90% { scale: 1.09; rotate: 4deg; }
  40%, 60%, 80%      { scale: 1.09; rotate: -4deg; }
}

@keyframes fx-heartbeat {
  0%, 28%, 70%, 100% { scale: 1; }
  14%, 42%           { scale: 1.22; }
}

@keyframes fx-headshake {
  0%, 50%, 100% { translate: 0 0; rotate: 0deg; }
  10% { translate: -7px 0; rotate: -5deg; }
  22% { translate: 6px 0;  rotate: 4deg; }
  34% { translate: -4px 0; rotate: -2deg; }
  44% { translate: 2px 0;  rotate: 1deg; }
}

@keyframes fx-zoom-in {
  from { opacity: 0; scale: 0.35; }
  55%  { opacity: 1; }
  to   { opacity: 1; scale: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .fx { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
}

/* Showcase-Bühne & Steuerung */
.stage {
  min-block-size: 270px;
  display: grid;
  align-content: center;
  gap: 0.9rem;
}

.fx-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
  gap: 0.55rem;
}

.fx-card {
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 0.72rem 0.5rem 0.62rem;
  background: var(--surface-2);
  color: var(--text);
  display: grid;
  place-items: center;
  gap: 0.35rem;
  cursor: pointer;
  transition: border-color 0.2s ease, translate 0.15s ease;
}

.fx-card:hover { border-color: var(--accent); }
.fx-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

.fx-card .fx {
  font-size: 0.95rem;
  font-weight: 700;
  color: light-dark(#4f46e5, #c4b5fd);
}

.fx-card:nth-child(even) .fx {
  color: light-dark(#be185d, #f9a8d4);
}

.fx-card code {
  font-size: 0.68rem;
  color: var(--muted);
  background: transparent;
  padding: 0;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem 1rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--muted);
  cursor: pointer;
}

.play-all {
  padding: 0.32rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text);
  font: 600 0.76rem / 1 inherit;
  cursor: pointer;
}

.play-all:hover { border-color: var(--accent); }

.stage:has(.loop-input:checked) .fx { --fx-repeat: infinite; }
.stage:has(.pause-input:checked) .fx { animation-play-state: paused; }`,
    html: `<div class="stage">
  <div class="fx-grid">
    <button type="button" class="fx-card" data-fx="fx-bounce">
      <span class="fx fx-bounce">Bounce</span>
      <code>.fx-bounce</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-fade-in">
      <span class="fx fx-fade-in">FadeIn</span>
      <code>.fx-fade-in</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-flip">
      <span class="fx fx-flip">Flip</span>
      <code>.fx-flip</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-tada">
      <span class="fx fx-tada">Tada</span>
      <code>.fx-tada</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-heartbeat">
      <span class="fx fx-heartbeat">HeartBeat</span>
      <code>.fx-heartbeat</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-headshake">
      <span class="fx fx-headshake">HeadShake</span>
      <code>.fx-headshake</code>
    </button>
    <button type="button" class="fx-card" data-fx="fx-zoom-in">
      <span class="fx fx-zoom-in">ZoomIn</span>
      <code>.fx-zoom-in</code>
    </button>
  </div>

  <div class="controls">
    <button type="button" class="play-all" id="fx-replay">Alle abspielen</button>
    <label class="ctrl">
      <input type="checkbox" class="loop-input" checked>
      <span>Endlos-Loop</span>
    </label>
    <label class="ctrl">
      <input type="checkbox" class="pause-input">
      <span>Pausieren</span>
    </label>
  </div>
</div>

<script>
  const replay = (card) => {
    const el = card.querySelector('.fx');
    const cls = card.dataset.fx;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  };
  document.querySelectorAll('.fx-card').forEach((card) => {
    card.addEventListener('click', () => replay(card));
  });
  document.getElementById('fx-replay').addEventListener('click', () => {
    document.querySelectorAll('.fx-card').forEach((card, i) => {
      setTimeout(() => replay(card), i * 80);
    });
  });
</script>`
  },
  {
    id: 'image-box-reflect',
    title: 'Bild-Spiegelung per Einzeiler (-webkit-box-reflect)',
    category: 'gimmicks',
    source: 'coding-coney-box-reflect',
    sourceLink: {
      label: 'Coding Coney',
      url: 'https://www.youtube.com/shorts/eNqjoy4aKo0'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge / Safari',
    oneliner: 'img { -webkit-box-reflect: below 4px linear-gradient(to bottom, transparent 15%, rgb(0 0 0 / 0.48)); }',
    summary: '-webkit-box-reflect spiegelt jedes Element — inklusive transparenter Freisteller-Kontur — mit einer einzigen CSS-Zeile direkt unterhalb (below) im definierten Abstand, ohne doppeltes <img>. Der angehängte linear-gradient wirkt als Alpha-Maske (vor dem Spiegeln), sodass die Reflexion direkt unter den Reifen kräftig startet und weich nach unten ausläuft.',
    tip: 'Tipp: Schalte oben „Spiegelung aktiv“ um oder ziehe den Abstand bis auf 0px, sodass sich Reifen und Spiegelbild direkt berühren! Hinweis: -webkit-box-reflect läuft in Chrome, Edge und Safari, aber nicht in Firefox (dort spiegelt man eine Kopie per scale: 1 -1 + mask-image).',
    tags: ['-webkit-box-reflect', 'reflection', 'image', 'mask', 'linear-gradient', 'gimmicks', 'ohne js'],
    css: `:root {
  --gap: 4px;
}

.car {
  inline-size: min(320px, 100%);
  block-size: auto;
  display: block;
}

/* Einzeiler: Spiegelt das freigestellte Fahrzeug darunter & blendet per Verlauf aus */
.stage:has(.reflect-toggle:checked) .car {
  -webkit-box-reflect: below var(--gap)
    linear-gradient(to bottom, transparent 15%, rgb(0 0 0 / 0.48));
}

/* Genug Platz unterhalb des Motivs, da box-reflect keinen Layout-Raum reserviert */
.stage {
  min-block-size: 280px;
  display: grid;
  align-content: start;
  justify-items: center;
  gap: 1.25rem;
  padding-block: 0.4rem 6.5rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem 1.25rem;
  font-size: 0.8rem;
  color: var(--muted);
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  cursor: pointer;
}

.ctrl output {
  font-family: 'DM Mono', ui-monospace, monospace;
  min-inline-size: 3ch;
}

.ctrl input[type="range"] {
  inline-size: 92px;
  accent-color: var(--accent);
  cursor: pointer;
}`,
    html: `<div class="stage">
  <div class="controls">
    <label class="ctrl">
      <input type="checkbox" class="reflect-toggle" checked>
      <span>Spiegelung aktiv</span>
    </label>
    <label class="ctrl">
      <span>Abstand</span>
      <input id="gap-range" type="range" min="0" max="20" value="4">
      <output id="gap-out">4px</output>
    </label>
  </div>

  <img class="car" src="./assets/sports-car.webp" alt="Freigestellter roter Sportwagen nach links fahrend mit Boden-Spiegelung">
</div>

<script>
  const range = document.getElementById('gap-range');
  const out = document.getElementById('gap-out');
  range.addEventListener('input', () => {
    document.documentElement.style.setProperty('--gap', range.value + 'px');
    out.textContent = range.value + 'px';
  });
</script>`
  },
  {
    id: 'glassmorphism-card-5-lines',
    title: 'Glassmorphism-Karte in 5 Zeilen (backdrop-filter)',
    category: 'gimmicks',
    source: 'buglaugh-glass-card',
    sourceLink: {
      label: 'BugLaugh Code',
      url: 'https://www.youtube.com/shorts/zDVS0EpA3AI'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: '.glass { background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 16px; }',
    summary: 'Das klassische Glassmorphism-Rezept braucht genau drei Zutaten: einen halbtransparenten Hintergrund (rgba(255, 255, 255, 0.15)), backdrop-filter: blur(10px) zum Weichzeichnen der dahinterliegenden Farben und eine helle 1px-Lichtkante (rgba(255, 255, 255, 0.3)). Wichtig: Der Milchglas-Effekt lebt von kräftigen Formen oder Bildern dahinter — auf einer einfarbigen Fläche bleibt die Brechung unsichtbar.',
    tip: 'Tipp: Deaktiviere unten kurz „Glassmorphism aktiv“ für den direkten Vorher/Nachher-Vergleich — komplett ohne JavaScript! Mit -webkit-backdrop-filter bleibt der Effekt auch in älteren Safari-Versionen stabil.',
    tags: ['glassmorphism', 'backdrop-filter', 'blur', 'card', 'rgba', 'gimmicks', 'ohne js'],
    css: `/* Das 5-Zeilen-Glassmorphism-Rezept */
.glass {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
}

.card {
  position: relative;
  z-index: 1;
  inline-size: min(252px, 100%);
  padding: 1.35rem 1.25rem 1.2rem;
  color: #ffffff;
  text-align: center;
  display: grid;
  justify-items: center;
  gap: 0.55rem;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    0 20px 44px rgba(0, 0, 0, 0.38);
  transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}

/* Vorher-Zustand zum Vergleich: flache, blickdichte Karte */
.stage:has(.glass-toggle:not(:checked)) .card {
  background: #ffffff;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border-color: #e2e8f0;
  color: #0f172a;
}

.stage:has(.glass-toggle:not(:checked)) .card p {
  color: #475569;
}

.stage:has(.glass-toggle:not(:checked)) .cta {
  background: #0f172a;
  border-color: #0f172a;
  color: #ffffff;
}

.icon {
  inline-size: 32px;
  block-size: 32px;
}

.card h3 {
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.card p {
  font-size: 0.8rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.86);
}

.cta {
  margin-block-start: 0.3rem;
  padding: 0.48rem 1.1rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.38);
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
  font: 600 0.78rem / 1 inherit;
  cursor: pointer;
}

.cta:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

/* Farbige Licht-Orbs hinter der Karte machen blur(10px) erst sichtbar */
.scene {
  position: relative;
  overflow: hidden;
  min-block-size: 238px;
  inline-size: min(370px, 100%);
  padding: 1.3rem;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 18% 76%, #f97316 0%, transparent 44%),
    radial-gradient(circle at 82% 22%, #c026d3 0%, transparent 48%),
    radial-gradient(circle at 24% 26%, #2563eb 0%, transparent 48%),
    linear-gradient(145deg, #0b1026 0%, #151136 55%, #090d1f 100%);
}

.stage {
  min-block-size: 270px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.85rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  color: var(--muted);
  cursor: pointer;
}`,
    html: `<div class="stage">
  <div class="scene">
    <div class="glass card">
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3 3 8l9 5 9-5-9-5Z"/>
        <path d="m3 12 9 5 9-5"/>
        <path d="m3 16 9 5 9-5"/>
      </svg>
      <h3>Glass Card</h3>
      <p>Ein moderner Milchglas-Effekt in 5 Zeilen CSS.</p>
      <button type="button" class="cta">Mehr erfahren →</button>
    </div>
  </div>

  <label class="ctrl">
    <input type="checkbox" class="glass-toggle" checked>
    <span>Glassmorphism aktiv (Vorher / Nachher)</span>
  </label>
</div>`
  },
  {
    id: 'liquid-glass-svg-filter',
    title: 'Liquid Glass mit CSS & einem SVG-Filter (feDisplacementMap)',
    category: 'gimmicks',
    source: 'nt-coding-liquid-glass',
    sourceLink: {
      label: 'NT Coding',
      url: 'https://www.youtube.com/watch?v=fnPXuKTr_2w'
    },
    support: 'experimental',
    supportLabel: 'Chrome / Edge (+ Fallback)',
    oneliner: '.glass { backdrop-filter: url(#lens) blur(2px) saturate(160%); }',
    summary: 'Für echtes Liquid Glass mit optischer Rand-Brechung kombiniert backdrop-filter: url(#lens) blur(2px) saturate(160%) drei innere Lichtkanten-Schatten mit einem SVG-<feDisplacementMap>-Filter, dessen Rot-/Blau-Verläufe nur den weich ausgeblendeten Rand verzerren und die Mitte (#800080) ruhig halten. Weil Safari und Firefox SVG-Filter in backdrop-filter ignorieren (und @supports das nicht erkennt), setzt ein 3-Zeilen-Check auf navigator.userAgentData dort automatisch .no-lens als Milchglas-Fallback.',
    tip: 'Tipp: Ziehe die Liquid-Glass-Karte mit der Maus über Mond und Hügel, drehe an „Brechung (scale)“ oder deaktiviere die SVG-Lens zum Vergleich! Wichtig: Setze auf .glass niemals einen äußeren box-shadow — nur inset-Schatten erhalten die Linsen-Brechung in Chrome.',
    tags: ['liquid glass', 'backdrop-filter', 'svg filter', 'feDisplacementMap', 'glassmorphism', 'gimmicks'],
    css: `/* Liquid Glass: 3 inset-Lichtkanten + SVG-Linsen-Brechung (kein äußerer box-shadow!) */
.glass {
  position: relative;
  z-index: 2;
  inline-size: 264px;
  block-size: 156px;
  padding: 1.15rem 1.35rem;
  border-radius: 28px;
  background: rgb(255 255 255 / 0.12);
  border: 1px solid rgb(255 255 255 / 0.35);
  box-shadow:
    inset 0 1.5px 0 rgb(255 255 255 / 0.65),
    inset 0 -1px 0 rgb(255 255 255 / 0.2),
    inset 0 0 22px rgb(255 255 255 / 0.18);
  backdrop-filter: url(#lens) blur(2px) saturate(160%);
  color: #ffffff;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 0.3rem;
  cursor: grab;
  user-select: none;
  touch-action: none;
  translate: var(--gx, -14px) var(--gy, 14px);
}

.glass:active {
  cursor: grabbing;
}

/* Safari- & Firefox-Fallback (und manueller Vorher/Nachher-Vergleich) */
.no-lens .glass,
.stage:has(.lens-toggle:not(:checked)) .glass {
  backdrop-filter: blur(12px) saturate(160%);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
}

.glass h3 {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-shadow: 0 1px 10px rgb(15 10 42 / 0.35);
}

.glass p {
  font-size: 0.78rem;
  color: rgb(255 255 255 / 0.88);
  margin: 0;
}

.cta {
  margin-block-start: 0.45rem;
  padding: 0.42rem 0.95rem;
  border-radius: 999px;
  border: 0;
  background: #ffffff;
  color: #1e1646;
  font: 600 0.76rem / 1 inherit;
  cursor: pointer;
}

.cta:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 2px;
}

/* Mond- und Hügellandschaft dahinter macht die Kantenbrechung sofort sichtbar */
.scene {
  position: relative;
  overflow: hidden;
  inline-size: min(400px, 100%);
  block-size: 248px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 73% 30%, rgb(254 243 199 / 0.45) 0%, rgb(139 92 246 / 0.22) 26%, transparent 56%),
    linear-gradient(180deg, #1b1448 0%, #37287d 56%, #24195c 100%);
}

.landscape {
  position: absolute;
  inset: 0;
  inline-size: 100%;
  block-size: 100%;
  pointer-events: none;
}

.drag-hint {
  position: absolute;
  inset-block-start: 0.65rem;
  inset-inline-start: 0.75rem;
  z-index: 1;
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.68rem;
  padding: 0.16rem 0.48rem;
  border-radius: 999px;
  background: rgb(15 12 36 / 0.55);
  color: rgb(255 255 255 / 0.82);
  pointer-events: none;
}

.stage {
  min-block-size: 292px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.8rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.7rem 1.2rem;
  font-size: 0.79rem;
  color: var(--muted);
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  cursor: pointer;
}

.ctrl input[type="range"] {
  inline-size: 86px;
  accent-color: var(--accent);
  cursor: pointer;
}

.ctrl output {
  font-family: 'DM Mono', ui-monospace, monospace;
  min-inline-size: 4ch;
}`,
    html: `<div class="stage">
  <div class="scene" id="lg-scene">
    <svg class="landscape" viewBox="0 0 400 248" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <circle cx="288" cy="76" r="34" fill="#fef3c7"/>
      <path d="M0 156 Q85 112 185 142 T400 132 L400 248 L0 248 Z" fill="#463598" opacity="0.72"/>
      <path d="M0 182 Q125 144 245 178 T400 166 L400 248 L0 248 Z" fill="#2d1f6f"/>
      <path d="M0 210 Q140 180 278 208 T400 198 L400 248 L0 248 Z" fill="#1b124a"/>
    </svg>

    <span class="drag-hint">Karte ziehen ✥</span>

    <div class="glass" id="lg-card">
      <h3>Liquid Glass</h3>
      <p>CSS + ein SVG-Filter</p>
      <button type="button" class="cta">Los geht’s</button>
    </div>
  </div>

  <!-- Unsichtbarer SVG-Linsenfilter: R = X-Versatz, B = Y-Versatz, #800080 = flache Mitte -->
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <filter id="lens" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage href="./assets/lens.svg" result="map" width="264" height="156" preserveAspectRatio="none"/>
      <feDisplacementMap id="lg-disp" in="SourceGraphic" in2="map" scale="-80" xChannelSelector="R" yChannelSelector="B"/>
    </filter>
  </svg>

  <div class="controls">
    <label class="ctrl">
      <input type="checkbox" class="lens-toggle" checked>
      <span>SVG-Lens aktiv (vs. .no-lens)</span>
    </label>
    <label class="ctrl">
      <span>Brechung</span>
      <input id="lg-scale" type="range" min="-150" max="0" value="-80">
      <output id="lg-out">-80</output>
    </label>
  </div>
</div>

<script>
  // Browser-Check (mit Fallback für sandboxed iframes ohne userAgentData)
  const ua = navigator.userAgentData;
  const isChromium = ua
    ? ua.brands.some((b) => b.brand === 'Chromium')
    : /\\b(Chrome|Chromium|Edg)\\//.test(navigator.userAgent);
  if (!isChromium) {
    document.documentElement.classList.add('no-lens');
  }

  // Interaktiver Brechungs-Regler & verschiebbare Linse
  const disp = document.getElementById('lg-disp');
  const range = document.getElementById('lg-scale');
  const out = document.getElementById('lg-out');
  range.addEventListener('input', () => {
    disp.setAttribute('scale', range.value);
    out.textContent = range.value;
  });

  const scene = document.getElementById('lg-scene');
  const card = document.getElementById('lg-card');
  let drag = null;
  card.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    const cs = getComputedStyle(card);
    drag = {
      sx: e.clientX,
      sy: e.clientY,
      ox: parseFloat(cs.getPropertyValue('--gx')) || -14,
      oy: parseFloat(cs.getPropertyValue('--gy')) || 14,
    };
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const maxX = Math.max(20, (scene.clientWidth - card.clientWidth) / 2);
    const maxY = Math.max(16, (scene.clientHeight - card.clientHeight) / 2);
    const nx = Math.max(-maxX, Math.min(maxX, drag.ox + (e.clientX - drag.sx)));
    const ny = Math.max(-maxY, Math.min(maxY, drag.oy + (e.clientY - drag.sy)));
    card.style.setProperty('--gx', Math.round(nx) + 'px');
    card.style.setProperty('--gy', Math.round(ny) + 'px');
  });
  const endDrag = () => { drag = null; };
  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);
</script>`
  },
  {
    id: 'image-flip-scale',
    title: 'Bild spiegeln in 1 Zeile (scaleX(-1) / scale)',
    category: 'gimmicks',
    source: 'developedbyed-oneliners',
    sourceLink: {
      label: 'developedbyed',
      url: 'https://www.youtube.com/watch?v=Xc6G3oV24yE&t=123s'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'img { scale: -1 1; } /* transform: scaleX(-1) */',
    summary: 'Ein negativer Skalierungsfaktor spiegelt jedes Bild oder Icon augenblicklich ohne zweites Asset in Photoshop: scale: -1 1 (bzw. transform: scaleX(-1)) dreht die Blickrichtung horizontal um, scale: 1 -1 kippt vertikal. Dank transition: scale gleitet sogar das Spiegeln geschmeidig mit.',
    tip: 'Tipp: Klicke unten auf „Horizontal spiegeln“ — schon fährt der Sportwagen in die Gegenrichtung (EU ↔ UK)! Mit der modernen Property scale bleiben rotate und translate unabhängig animierbar.',
    tags: ['scale', 'scaleX(-1)', 'flip', 'mirror', 'image', 'gimmicks', 'ohne js', 'developedbyed'],
    css: `.stage {
  min-block-size: 260px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 1.15rem;
}

.car {
  inline-size: min(300px, 100%);
  block-size: auto;
  display: block;
  scale: 1 1;
  @media (prefers-reduced-motion: no-preference) {
    transition: scale 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

/* Einzeiler: negative Skalierung spiegelt das Bild horizontal / vertikal */
.stage:has(.flip-x:checked) .car { scale: -1 1; }
.stage:has(.flip-y:checked) .car { scale: 1 -1; }
.stage:has(.flip-x:checked):has(.flip-y:checked) .car { scale: -1 -1; }

.controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 1.2rem;
}

.ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: var(--muted);
  cursor: pointer;
}`,
    html: `<div class="stage">
  <img class="car" src="./assets/sports-car.webp" alt="Freigestellter roter Sportwagen zum Spiegeln per scale">

  <div class="controls">
    <label class="ctrl">
      <input type="checkbox" class="flip-x">
      <span>Horizontal spiegeln (<code>-1 1</code>)</span>
    </label>
    <label class="ctrl">
      <input type="checkbox" class="flip-y">
      <span>Vertikal kippen (<code>1 -1</code>)</span>
    </label>
  </div>
</div>`
  },
  {
    id: 'animated-gradients',
    title: 'Animated Gradients — Glowing Rotating Blob (conic-gradient + blur)',
    category: 'gimmicks',
    source: 'hemant-dutta-animated-gradients',
    sourceLink: {
      label: 'Hemant Dutta · Animated Gradient Background (YouTube & GitHub)',
      url: 'https://www.youtube.com/watch?v=DuQwzF6NPp8'
    },
    support: 'widely',
    supportLabel: 'Baseline Widely',
    oneliner: 'background: conic-gradient(from 0deg, #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f); animation: spinBlob 8s linear infinite;',
    summary: 'Ein fließender, leuchtender Aurora-Hintergrund komplett ohne WebGL, Canvas oder JavaScript: Ein rotierender conic-gradient (.blob) wird im inneren Container rund ausgeschnitten (.blob-inner) und vom äußeren Wrapper mit starkem filter: blur() weichgezeichnet (.blob-outer). So verschmelzen die Farben GPU-beschleunigt zu einem organischen Licht-Blob.',
    tip: 'Tipp: Deaktiviere unten „Blur aktiv“, um den Trick sofort zu entlarven — dahinter dreht sich eine simple runde conic-gradient-Scheibe! Original-Vorlage auf GitHub: https://github.com/HemantDutta/Components/tree/main/Vanilla%20JS/Glowing%20Rotating%20Blob',
    tags: ['animated gradients', 'conic-gradient', 'glowing rotating blob', 'blob', 'aurora', 'blur', 'background', 'gimmicks', 'ohne js', 'hemant dutta'],
    css: `:root {
  --in-oklab: ;
}

@supports (background: conic-gradient(from 0deg in oklab, red, blue)) {
  :root { --in-oklab: in oklab; }
}

body {
  min-block-size: 100dvh;
  padding: 0.85rem;
  display: grid;
}

.demo {
  --blob-blur: clamp(44px, 11vmin, 88px);
  --blob-speed: 8s;
  --blob-gradient: conic-gradient(
    from 0deg var(--in-oklab),
    #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f
  );
  display: grid;
  grid-template-rows: minmax(235px, 1fr) auto;
  gap: 0.65rem;
}

/* Bühne mit isoliertem Stacking-Context für den glühenden Hintergrund */
.stage {
  position: relative;
  display: grid;
  place-items: center;
  padding: 1.25rem;
  border-radius: 14px;
  background: #07080d;
  overflow: hidden;
  isolation: isolate;
}

/* 1. Äußerer Wrapper zeichnet den gesamten Blob extrem weich */
.blob-outer {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  filter: blur(var(--blob-blur));
  transition: filter 0.35s ease;
  pointer-events: none;
  z-index: 0;
}

/* 2. Runder Clipping-Container schneidet den Verlauf als leuchtenden Orb zu */
.blob-inner {
  inline-size: min(84%, clamp(210px, 72vmin, 520px));
  aspect-ratio: 1;
  border-radius: calc(infinity * 1px);
  overflow: hidden;
  background: #fff;
  transform: scale(0.84);
}

/* 3. Rotierender conic-gradient füllt die Scheibe über scale(2) ohne Ecken */
.blob {
  inline-size: 100%;
  block-size: 100%;
  background: var(--blob-gradient);
  animation: spinBlob var(--blob-speed) linear infinite;
}

@keyframes spinBlob {
  from { transform: rotate(0deg) scale(2); }
  to   { transform: rotate(1turn) scale(2); }
}

@media (prefers-reduced-motion: reduce) {
  .blob { animation-play-state: paused; }
}

/* Kontraststarke Vordergrund-Karte über dem animierten Verlauf */
.hero-card {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: center;
  gap: 0.3rem;
  padding: 0.9rem 1.35rem;
  border-radius: 12px;
  background: rgb(10 12 18 / 0.76);
  border: 1px solid rgb(255 255 255 / 0.16);
  backdrop-filter: blur(10px);
  color: #ffffff;
  text-align: center;
}

.eyebrow {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #67e8f9;
}

.hero-card strong {
  font-size: 1.15rem;
  letter-spacing: -0.02em;
}

.hero-card small {
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.7rem;
  color: rgb(255 255 255 / 0.8);
}

/* Pure-CSS-Steuerung über :has() — 0 Zeilen JavaScript */
.demo:not(:has(.toggle-blur:checked)) { --blob-blur: 0px; }
.demo:has(.toggle-pause:checked) .blob { animation-play-state: paused; }

.demo:has(input[name="pal"][value="aurora"]:checked) {
  --blob-gradient: conic-gradient(
    from 0deg var(--in-oklab),
    #00f5d4, #00bbf9, #9b5de5, #f15bb5, #00f5d4
  );
}

.demo:has(input[name="pal"][value="sunset"]:checked) {
  --blob-gradient: conic-gradient(
    from 0deg var(--in-oklab),
    #ff006e, #fb5607, #ffbe0b, #8338ec, #ff006e
  );
}

.demo:has(input[name="spd"][value="fast"]:checked) { --blob-speed: 3s; }
.demo:has(input[name="spd"][value="slow"]:checked) { --blob-speed: 16s; }

.controls {
  display: grid;
  gap: 0.48rem;
  padding: 0.68rem 0.78rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-2);
}

.ctrl-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.65rem;
}

.ctrl-label {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--muted);
  min-inline-size: 56px;
}

.check-ctrl {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}

.check-ctrl input,
.pill input {
  margin: 0;
  accent-color: var(--accent);
  cursor: pointer;
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.28rem;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.26rem;
  padding: 0.16rem 0.48rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-family: 'DM Mono', ui-monospace, monospace;
  font-size: 0.69rem;
  cursor: pointer;
}

.pill:has(input:checked) {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  font-weight: 600;
}

.pill:has(input:focus-visible),
.check-ctrl:has(input:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 6px;
}

.ref-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.9rem;
  font-size: 0.72rem;
  color: var(--muted);
}

.ref-links a {
  color: var(--accent);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}`,
    html: `<div class="demo">
  <div class="stage">
    <div class="blob-outer" aria-hidden="true">
      <div class="blob-inner">
        <div class="blob"></div>
      </div>
    </div>

    <div class="hero-card">
      <span class="eyebrow">CSS Only · 0% JS</span>
      <strong>Animated Gradients</strong>
      <small>conic-gradient · rotate(1turn) · blur()</small>
    </div>
  </div>

  <div class="controls">
    <div class="ctrl-row">
      <label class="check-ctrl">
        <input type="checkbox" class="toggle-blur" checked>
        <span>Blur aktiv (Trick aufdecken)</span>
      </label>
      <label class="check-ctrl">
        <input type="checkbox" class="toggle-pause">
        <span>Animation pausieren</span>
      </label>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label">Palette</span>
      <div class="radio-group" role="radiogroup" aria-label="Farbpalette wählen">
        <label class="pill"><input type="radio" name="pal" value="original" checked>Original</label>
        <label class="pill"><input type="radio" name="pal" value="aurora">Aurora</label>
        <label class="pill"><input type="radio" name="pal" value="sunset">Sunset</label>
      </div>
    </div>

    <div class="ctrl-row">
      <span class="ctrl-label">Tempo</span>
      <div class="radio-group" role="radiogroup" aria-label="Drehgeschwindigkeit wählen">
        <label class="pill"><input type="radio" name="spd" value="normal" checked>8s</label>
        <label class="pill"><input type="radio" name="spd" value="fast">3s</label>
        <label class="pill"><input type="radio" name="spd" value="slow">16s</label>
      </div>
    </div>

    <div class="ref-links">
      <a href="https://github.com/HemantDutta/Components/tree/main/Vanilla%20JS/Glowing%20Rotating%20Blob" target="_blank" rel="noopener noreferrer">GitHub: Glowing Rotating Blob ↗</a>
      <a href="https://www.youtube.com/watch?v=DuQwzF6NPp8" target="_blank" rel="noopener noreferrer">YouTube: Animated Gradient Background ↗</a>
    </div>
  </div>
</div>`
  }
];
