// ==========================================================================
// SHOWCASES — 4 Kombi-Demos (H1 + H7 + H30 & Co., 0 Zeilen JavaScript)
// ==========================================================================

export const SHOWCASE_HACKS = [
  {
    id: 'showcase-vip-holo-pass',
    title: 'VIP Holo-Pass 2026 (H30 + H1 + H7 + H3 + G1)',
    category: 'showcases',
    stageUrl: './super-demos.html#panel-1',
    support: 'experimental',
    supportLabel: 'Kombi · Chrome / Safari (+ Fallbacks)',
    oneliner: '/* H30 Aurora + H1 color-dodge + H7 border-area + H3 random() Konfetti + G1 corner-shape: scoop — 0 JS */',
    summary: 'Kombiniert sieben CSS-Tricks zu einem schwebenden VIP-Pass: Hinter der holografischen Glas-Karte (H1 + H27 + H18) dreht sich die H30-Aurora, darunter spiegelt H26 auf dem Boden, und der H7-Button (background-clip: border-area) lässt die Aurora echt hindurchleuchten — Klick zündet H3-Konfetti.',
    tip: 'Tipp: Schalte oben die 3 Farbstimmungen durch (reines :has()), fahre über das Ticket für den H18-Licht-Sweep und klicke den H7-Button für die Konfetti-Explosion!',
    tags: ['showcase', 'holografisch', 'aurora', 'border-area', 'confetti', 'corner-shape', 'ohne js'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

body {
  margin: 0;
  padding: 0;
  background: #070910;
  color: #f4f6fb;
}

.stage {
  --aurora: conic-gradient(from 0deg, #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f);
  --foil: repeating-linear-gradient(115deg, #d4b43a 0%, #2ec985 12%, #3692ff 24%, #9f52ff 36%, #d4b43a 48%);
  --ring: conic-gradient(from var(--angle), #6c4dff, #ff3e9a, #ffab2e, #19c9a7, #6c4dff);
  position: relative;
  min-block-size: 370px;
  padding: 1rem 1rem 1.35rem;
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 1rem;
  overflow: hidden;
  isolation: isolate;
}

/* Reine CSS-Farbstimmungen per :has() */
.stage:has([value="gold"]:checked) {
  --aurora: conic-gradient(from 0deg, #ffbe2e, #ff4e7a, #fff0a6, #d96b00, #8a1f52, #ffbe2e);
  --foil: repeating-linear-gradient(115deg, #ffd43b 0%, #ff7b54 15%, #fff3b0 28%, #ff4d8d 40%, #ffd43b 50%);
  --ring: conic-gradient(from var(--angle), #ffd43b, #ff5f8a, #fff0a8, #f77f00, #ffd43b);
}
.stage:has([value="emerald"]:checked) {
  --aurora: conic-gradient(from 0deg, #00f5a0, #00d9f5, #a7ff83, #0077ff, #009b72, #00f5a0);
  --foil: repeating-linear-gradient(115deg, #3ef2b2 0%, #36d1ff 15%, #c9ff8a 28%, #4f7cff 40%, #3ef2b2 50%);
  --ring: conic-gradient(from var(--angle), #00f5a0, #00d9f5, #a7ff83, #3b82f6, #00f5a0);
}

/* H30: Glowing Rotating Aurora Blob */
.aurora {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  filter: blur(52px);
  pointer-events: none;
  z-index: 0;
}
.aurora-disc {
  inline-size: 280px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--aurora);
  opacity: 0.85;
  @media (prefers-reduced-motion: no-preference) {
    animation: spinBlob 8s linear infinite;
  }
}

.moods {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.moods label {
  padding: 0.28rem 0.72rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.16);
  background: rgb(10 14 26 / 0.62);
  backdrop-filter: blur(10px);
  font-size: 0.74rem;
  font-weight: 600;
  color: #aeb8d4;
  cursor: pointer;
}
.moods input { position: absolute; opacity: 0; pointer-events: none; }
.moods label:has(:checked) {
  color: #fff;
  border-color: rgb(255 255 255 / 0.45);
  background: rgb(255 255 255 / 0.14);
}

/* H1 + H27 + H18 + G1: Schwebendes Holo-Glas-Ticket + gegenläufige Spiegelung */
.card-zone {
  position: relative;
  z-index: 2;
  perspective: 800px;
  display: grid;
  justify-items: center;
}
.ticket {
  position: relative;
  z-index: 2;
  inline-size: min(310px, 86vw);
  padding: 1.05rem 1.25rem;
  border-radius: 18px;
  border: 1px solid rgb(255 255 255 / 0.24);
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(135deg, rgb(22 28 48 / 0.65), rgb(12 16 30 / 0.46));
  backdrop-filter: blur(18px) saturate(165%);
  box-shadow: 0 22px 48px rgb(0 0 0 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.35);
  @media (prefers-reduced-motion: no-preference) {
    animation: tilt 6s ease-in-out infinite;
  }
}
.reflect-clip {
  block-size: 56px;
  overflow: hidden;
  pointer-events: none;
  perspective: 800px;
  margin-block-start: 4px;
  -webkit-mask-image: linear-gradient(to bottom, rgb(0 0 0 / 0.44), transparent 95%);
  mask-image: linear-gradient(to bottom, rgb(0 0 0 / 0.44), transparent 95%);
}
.ticket-reflect {
  box-shadow: none;
  filter: blur(0.8px);
  transform: scaleY(-1);
  @media (prefers-reduced-motion: no-preference) {
    animation: tiltReflect 6s ease-in-out infinite;
  }
}
@supports (corner-shape: scoop) {
  .ticket { corner-shape: scoop; border-radius: 15px; }
}
.ticket::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--foil);
  background-size: 250% 250%;
  mix-blend-mode: color-dodge;
  opacity: 0.72;
  pointer-events: none;
  @media (prefers-reduced-motion: no-preference) {
    animation: foil 6s ease-in-out infinite;
  }
}
.sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, #0000 30%, rgb(255 255 255 / 0.38) 50%, #0000 70%);
  translate: -120% 0;
  pointer-events: none;
  z-index: 3;
  transition: translate 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}
.ticket:hover .sheen { translate: 120% 0; }

.top, .meta { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; }
.badge { font: 600 0.64rem/1 'DM Mono', monospace; padding: 0.2rem 0.5rem; border-radius: 999px; background: rgb(255 255 255 / 0.14); }
.ticket h3 { position: relative; z-index: 2; margin: 0.7rem 0 0.15rem; font-size: 1.2rem; letter-spacing: 0.02em; }
.ticket p { position: relative; z-index: 2; margin: 0 0 0.75rem; font-size: 0.68rem; letter-spacing: 0.14em; opacity: 0.78; }
.meta { padding-block-start: 0.6rem; border-block-start: 1px dashed rgb(255 255 255 / 0.24); font-size: 0.72rem; }

/* H7 Border-Area Spin Button + H3 Konfetti-Burst */
.claim {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  padding: 0.7rem 1.45rem;
  border: 2.5px solid transparent;
  border-radius: 999px;
  font: 600 0.84rem/1 inherit;
  color: #fff;
  cursor: pointer;
  user-select: none;
  background: var(--ring) border-box;
  background-clip: border-area;
  transition: scale 0.18s ease;
  @media (prefers-reduced-motion: no-preference) {
    animation: spinAngle 3.5s linear infinite;
  }
}
.claim:hover { scale: 1.04; }
.claim input { position: absolute; opacity: 0; pointer-events: none; }
.claim .on { display: none; color: #9bf7d6; }
.claim:has(:checked) .off { display: none; }
.claim:has(:checked) .on { display: inline; }
@supports not (background-clip: border-area) {
  .claim { background: linear-gradient(rgb(12 16 28 / 0.7), rgb(12 16 28 / 0.7)) padding-box, var(--ring) border-box; }
}

.claim i {
  position: absolute;
  inset: 50% auto auto 50%;
  inline-size: 7px;
  block-size: 7px;
  border-radius: 2px;
  opacity: 0;
  pointer-events: none;
}
.claim i:nth-of-type(1)  { --x: -92px; --y: -64px; background: #ff5ca8; }
.claim i:nth-of-type(2)  { --x: -55px; --y: -95px; background: #ffd43b; }
.claim i:nth-of-type(3)  { --x: -10px; --y: -98px; background: #45e6b0; }
.claim i:nth-of-type(4)  { --x: 34px;  --y: -92px; background: #66a8ff; }
.claim i:nth-of-type(5)  { --x: 82px;  --y: -68px; background: #b17cff; }
.claim i:nth-of-type(6)  { --x: -100px;--y: -16px; background: #5ce1e6; }
.claim i:nth-of-type(7)  { --x: 100px; --y: -14px; background: #ff8e4f; }
.claim i:nth-of-type(8)  { --x: -64px; --y: 30px;  background: #ffd43b; }
.claim i:nth-of-type(9)  { --x: 68px;  --y: 28px;  background: #45e6b0; }
.claim i:nth-of-type(10) { --x: 0px;   --y: -74px; background: #ffffff; }

.claim:has(:checked) i {
  translate: var(--x) var(--y);
  rotate: 220deg;
  @media (prefers-reduced-motion: no-preference) {
    animation: pop 0.8s cubic-bezier(0.14, 0.85, 0.25, 1) forwards;
  }
}
@supports (translate: random(-90px, 90px) random(-100px, -10px)) {
  .claim:has(:checked) i {
    translate: random(-110px, 110px) random(-110px, 20px);
    rotate: random(-300deg, 300deg);
  }
}

@keyframes spinBlob { to { rotate: 360deg; } }
@keyframes spinAngle { to { --angle: 360deg; } }
@keyframes tilt {
  0%, 100% { transform: rotateY(-10deg) rotateX(5deg) translateY(0); }
  50% { transform: rotateY(10deg) rotateX(-4deg) translateY(-8px); }
}
@keyframes tiltReflect {
  0%, 100% { transform: translateY(0) scaleY(-1) rotateY(-10deg) rotateX(5deg); opacity: 0.9; }
  50% { transform: translateY(8px) scaleY(-1) rotateY(10deg) rotateX(-4deg); opacity: 0.52; }
}
@keyframes foil {
  0%, 100% { background-position: 0% 20%; }
  50% { background-position: 100% 80%; }
}
@keyframes pop {
  from { translate: 0 0; rotate: 0deg; opacity: 1; scale: 1.2; }
  70% { opacity: 1; }
  to { opacity: 0; scale: 0.4; }
}`,
    html: `<div class="stage">
  <div class="aurora" aria-hidden="true"><div class="aurora-disc"></div></div>

  <div class="moods" role="radiogroup" aria-label="Farbstimmung">
    <label><input type="radio" name="mood" value="cyber" checked> Cyber</label>
    <label><input type="radio" name="mood" value="gold"> Gold VIP</label>
    <label><input type="radio" name="mood" value="emerald"> Emerald</label>
  </div>

  <div class="card-zone">
    <article class="ticket">
      <div class="sheen" aria-hidden="true"></div>
      <div class="top">
        <span class="badge">PURE CSS · 0 JS</span>
        <span class="badge">#001</span>
      </div>
      <h3>CSS CONF 2026</h3>
      <p>BACKSTAGE · ALL ACCESS</p>
      <div class="meta">
        <span>H30 + H1 + H7</span>
        <strong>GPU Compositor</strong>
      </div>
    </article>
    <div class="reflect-clip" aria-hidden="true">
      <div class="ticket ticket-reflect">
        <div class="top"><span class="badge">PURE CSS · 0 JS</span><span class="badge">#001</span></div>
        <h3>CSS CONF 2026</h3>
        <p>BACKSTAGE · ALL ACCESS</p>
        <div class="meta"><span>H30 + H1 + H7</span><strong>GPU Compositor</strong></div>
      </div>
    </div>
  </div>

  <label class="claim">
    <input type="checkbox">
    <span class="off">✦ VIP-Pass einlösen (H3 Konfetti)</span>
    <span class="on">✓ Aktiviert! (Nochmal klicken)</span>
    <i></i><i></i><i></i><i></i><i></i>
    <i></i><i></i><i></i><i></i><i></i>
  </label>
</div>`
  },

  {
    id: 'showcase-keynote-scroll',
    title: 'Apple-Keynote Scroll-Story (H2 + H11 + H5 + H9 + H30)',
    category: 'showcases',
    stageUrl: './super-demos.html#panel-2',
    support: 'newly',
    supportLabel: 'Baseline Newly (Scroll-Driven)',
    oneliner: 'scroll-timeline-name: --keynote; view-timeline-name: --zoom; animation-timeline: view(inline);',
    summary: 'Eine komplette Produkt-Keynote in reinem CSS: Beim Scrollen schrumpft die App-Bar (H11), die Kamera fliegt durch das Riesenwort „CSS“ (H2) in die H30-Aurora, Textzeilen leuchten auf (H5) und unten wartet ein horizontales Fokus-Karussell (H9).',
    tip: 'Tipp: Scrolle in der Vorschau langsam nach unten — und danach im Karussell horizontal! Alle 4 Akte laufen synchron per Scroll- & View-Timelines ohne 1 Zeile JS.',
    tags: ['showcase', 'scroll-driven', 'animation-timeline', 'view()', 'keynote', 'carousel', 'ohne js'],
    css: `body {
  margin: 0;
  padding: 0;
  background: #05070e;
  color: #f4f6fb;
}

.scroller {
  block-size: 370px;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-timeline-name: --keynote;
  position: relative;
}

/* H11: Schrumpfende App-Bar + B2 Progress */
.appbar {
  position: sticky;
  inset-block-start: 0;
  z-index: 10;
  block-size: 46px;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgb(7 10 18 / 0.85);
  backdrop-filter: blur(12px);
  border-block-end: 1px solid rgb(255 255 255 / 0.1);
  font-weight: 700;
}
.progress {
  position: absolute;
  inset-block-end: 0;
  inset-inline: 0;
  block-size: 2.5px;
  transform-origin: 0 50%;
  transform: scaleX(0);
  background: linear-gradient(90deg, #08f, #ff3e9a, #ffd43b, #00f5a0);
}

/* H2 + H30: Scroll-Zoom durch Riesen-Typo in Aurora */
.zoom-track {
  position: relative;
  block-size: 330px;
}
.zoom-sticky {
  position: sticky;
  inset-block-start: 0;
  block-size: 298px;
  overflow: clip;
  isolation: isolate;
  display: grid;
}
.scene, .wall {
  grid-area: 1 / 1;
  display: grid;
  place-items: center;
  text-align: center;
}
.scene {
  position: relative;
  padding: 1.5rem;
  background: #070a15;
  overflow: hidden;
}
.scene::before {
  content: "";
  position: absolute;
  inline-size: 260px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(#08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f);
  filter: blur(50px);
  opacity: 0.78;
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 9s linear infinite;
  }
}
.scene-copy { position: relative; z-index: 2; max-inline-size: 34ch; }
.scene-copy h2 { font-size: 1.45rem; margin-block-end: 0.4rem; }
.scene-copy p { font-size: 0.84rem; color: rgb(255 255 255 / 0.8); }

.wall {
  background: #000;
  color: #fff;
  mix-blend-mode: multiply;
  pointer-events: none;
}
.word {
  font-size: clamp(5rem, 24vw, 9.5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 0.9;
}
.cue {
  position: absolute;
  inset-block-end: 1.5rem;
  font-size: 0.74rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.55);
}

/* H5: Zeilenweises Scroll-Text-Highlight */
.story {
  min-block-size: 260px;
  padding: 3rem 1.25rem;
  display: grid;
  place-items: center;
  text-align: center;
}
.para {
  max-inline-size: 24ch;
  font-size: clamp(1.15rem, 4.2vw, 1.6rem);
  font-weight: 700;
  line-height: 1.3;
}

/* H9 + E11: Horizontales Fokus-Karussell ohne Scrollbar + weiche Kanten + Scroll-Marker */
.rail {
  list-style: none;
  margin: 0;
  padding: 2rem calc(50% - 95px) 2.4rem;
  display: flex;
  gap: 0.9rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  scroll-marker-group: after;
}
.rail::-webkit-scrollbar { display: none; }
.rail::scroll-marker-group {
  display: flex;
  justify-content: center;
  gap: 0.38rem;
  margin-block-start: -1rem;
  padding-block-end: 1.2rem;
}
.rail li::scroll-marker {
  content: "";
  inline-size: 7px;
  block-size: 7px;
  border-radius: 999px;
  border: 0;
  background: rgb(255 255 255 / 0.25);
  cursor: pointer;
  transition: inline-size 0.2s ease, background-color 0.2s ease;
}
.rail li::scroll-marker:target-current {
  inline-size: 20px;
  background: #7aa2ff;
}
.rail li {
  flex: 0 0 190px;
  scroll-snap-align: center;
  padding: 1rem;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 0.18);
  background: linear-gradient(145deg, #1a2138, #0e1322);
  font-size: 0.8rem;
}
.rail strong { display: block; font-size: 0.95rem; margin-block-end: 0.25rem; color: #9ec0ff; }

@supports ((animation-timeline: view()) and (animation-range: entry)) {
  @media (prefers-reduced-motion: no-preference) {
    .appbar {
      block-size: 72px;
      animation: collapse linear both;
      animation-timeline: --keynote;
      animation-range: 0 140px;
    }
    .progress {
      animation: grow linear both;
      animation-timeline: --keynote;
    }
    .zoom-track {
      block-size: 680px;
      view-timeline-name: --zoom;
    }
    .wall {
      animation: fly ease-in both;
      animation-timeline: --zoom;
      animation-range: contain 0% contain 92%;
    }
    .para { view-timeline-name: --para; }
    .para span {
      color: transparent;
      background: linear-gradient(#fff 0 0) 0 0 / 0% 100% no-repeat #3d445d;
      -webkit-background-clip: text;
      background-clip: text;
      animation: lit linear both;
      animation-timeline: --para;
      animation-range: cover 18% cover 65%;
    }
    .rail li {
      animation: focusCard auto linear both;
      animation-timeline: view(inline);
    }
  }
}

@supports not ((animation-timeline: view()) and (animation-range: entry)) {
  .wall { display: none; }
}

@keyframes spin { to { rotate: 360deg; } }
@keyframes collapse { to { block-size: 44px; } }
@keyframes grow { to { transform: scaleX(1); } }
@keyframes fly {
  0% { transform: scale(1); opacity: 1; }
  75% { transform: scale(26); opacity: 1; }
  100% { transform: scale(42); opacity: 0; }
}
@keyframes lit { to { background-size: 100% 100%; } }
@keyframes focusCard {
  0%, 100% { scale: 0.85; opacity: 0.45; }
  50% { scale: 1.06; opacity: 1; border-color: #7aa2ff; }
}`,
    html: `<div class="scroller" tabindex="0" aria-label="CSS Keynote Scroll">
  <header class="appbar">
    <span>CSS Keynote 2026</span>
    <small style="opacity:.7">0 Zeilen Scroll-JS</small>
    <div class="progress" aria-hidden="true"></div>
  </header>

  <div class="zoom-track">
    <div class="zoom-sticky">
      <div class="scene">
        <div class="scene-copy">
          <h2>Durch reines CSS geflogen</h2>
          <p>H2 Scroll-Zoom + H30 Aurora — komplett deklarativ auf der GPU.</p>
        </div>
      </div>
      <div class="wall" aria-hidden="true">
        <span class="word">CSS</span>
        <span class="cue">↓ Nach unten scrollen</span>
      </div>
    </div>
  </div>

  <section class="story">
    <p class="para">
      <span>Keine WebGL-Engine. Keine Scroll-Listener. Nur modernes CSS — mit 60 fps auf dem Compositor.</span>
    </p>
  </section>

  <ul class="rail" tabindex="0" aria-label="Feature-Karussell">
    <li><strong>H30 · Aurora</strong>Conic-Gradient + Blur = Shader-Look.</li>
    <li><strong>H1 · Holo</strong>color-dodge + 3D-Tilt ohne JS.</li>
    <li><strong>H7 · Border</strong>border-area mit echtem Durchblick.</li>
    <li><strong>H2 · Zoom</strong>multiply-Textmaske beim Scrollen.</li>
    <li><strong>H3 · Konfetti</strong>CSS random() Partikel-Burst.</li>
  </ul>
</div>`
  },

  {
    id: 'showcase-zero-js-showroom',
    title: 'Zero-JS Produkt-Showroom (H30 + H8 + H26 + H23 + E2)',
    category: 'showcases',
    stageUrl: './super-demos.html#panel-3',
    support: 'newly',
    supportLabel: 'Chrome / Edge / Safari 26+',
    oneliner: '.showroom:has([value="rose"]:checked) { --tint: #e86b99; --aurora: conic-gradient(...); }',
    summary: 'Ein kompletter Produkt-Konfigurator ohne JavaScript: Per :has() steuern 4 Farbfinishes gleichzeitig Produktfarbe (H8 Alpha-Maske bzw. Sportwagen-Lack) und H30-Studio-Aurora. Eine H23-Anchor-Pill wechselt das Produkt, H26 spiegelt am Boden und E2 öffnet das Specs-Popover.',
    tip: 'Tipp: Wechsle oben per gleitender Pill zwischen Kopfhörer (H8-Maske: Edelstahl bleibt silber!) und Sportwagen (H26-Spiegelung), klicke die Farben durch und öffne „Specs“!',
    tags: ['showcase', 'recolor', 'mask', 'aurora', 'anchor-positioning', 'popover', 'ohne js'],
    css: `body {
  margin: 0;
  padding: 0;
  background: #070910;
  color: #f4f6fb;
}

.showroom {
  --tint: #4f86ff;
  --hue: 215deg;
  --aurora: conic-gradient(#1e6bff, #00d9ff, #4c00ff, #5ec2ff, #1e6bff);
  position: relative;
  min-block-size: 375px;
  padding: 0.9rem 1rem 1.1rem;
  display: grid;
  justify-items: center;
  align-content: space-between;
  gap: 0.75rem;
  overflow: hidden;
  isolation: isolate;
}

/* Ein :has() synchronisiert Produktfarbe UND Studio-Aurora */
.showroom:has([value="rose"]:checked) {
  --tint: #e86b99;
  --hue: 332deg;
  --aurora: conic-gradient(#ff4e8a, #ff99c8, #9d174d, #ff70a6, #ff4e8a);
}
.showroom:has([value="emerald"]:checked) {
  --tint: #28c796;
  --hue: 148deg;
  --aurora: conic-gradient(#00e699, #00c2d1, #0a7a5c, #80ffdb, #00e699);
}
.showroom:has([value="amber"]:checked) {
  --tint: #eb9820;
  --hue: 38deg;
  --aurora: conic-gradient(#ffb703, #fb5607, #ffea8a, #b54500, #ffb703);
}

/* H30 Studio-Aurora */
.aurora {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  filter: blur(52px);
  pointer-events: none;
  z-index: 0;
}
.aurora::before {
  content: "";
  inline-size: 270px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--aurora);
  opacity: 0.8;
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 9s linear infinite;
  }
}

/* H23 Anchor-Positioning Gleit-Pill */
.pill {
  position: relative;
  z-index: 2;
  isolation: isolate;
  display: inline-flex;
  padding: 0.22rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.16);
  background: rgb(10 14 26 / 0.72);
}
.pill label {
  position: relative;
  z-index: 1;
  padding: 0.36rem 0.8rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  color: #9ba5c2;
  cursor: pointer;
}
.pill input { position: absolute; opacity: 0; pointer-events: none; }
.pill label:has(:checked) { color: #fff; anchor-name: --mode; }
.pill::before {
  content: "";
  position: absolute;
  z-index: 0;
  position-anchor: --mode;
  inset-block-start: anchor(self-start);
  inset-block-end: anchor(self-end);
  inset-inline-start: anchor(self-start);
  inset-inline-end: anchor(self-end);
  border-radius: 999px;
  background: rgb(255 255 255 / 0.16);
  @media (prefers-reduced-motion: no-preference) {
    transition: inset 0.24s cubic-bezier(0.25, 1.1, 0.4, 1);
  }
}
@supports not (position-anchor: --mode) {
  .pill::before { content: none; }
  .pill label:has(:checked) { background: rgb(255 255 255 / 0.16); }
}

/* Produkt-Wechsel per :has() */
.stage {
  position: relative;
  z-index: 2;
  min-block-size: 225px;
  display: grid;
  place-items: center;
}
.unit { display: grid; justify-items: center; }
.showroom:has([value="hp"]:checked) .unit-car { display: none; }
.showroom:has([value="car"]:checked) .unit-hp { display: none; }

/* H8: Exakte Alpha-Maske (nur Schalen & Bügel färben sich!) */
.hp {
  position: relative;
  z-index: 2;
  inline-size: 138px;
  aspect-ratio: 4 / 5;
  border-radius: 16px;
  overflow: hidden;
  isolation: isolate;
  background: url(./assets/grey-photo.svg) center / cover;
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.5);
  @media (prefers-reduced-motion: no-preference) {
    animation: floatUp 4.2s ease-in-out infinite;
  }
}
.hp::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--tint);
  mix-blend-mode: color;
  -webkit-mask: url(./assets/body-mask.svg) center / cover;
  mask: url(./assets/body-mask.svg) center / cover;
  transition: background-color 0.3s ease;
}

/* Sportwagen mit Live-Lack + gegenläufiger Spiegelung (scaleY(-1) + mask-image) */
.car {
  position: relative;
  z-index: 2;
  inline-size: min(295px, 84vw);
  block-size: auto;
  display: block;
  filter: hue-rotate(var(--hue)) saturate(1.18);
  transition: filter 0.3s ease;
  @media (prefers-reduced-motion: no-preference) {
    animation: floatUp 4.2s ease-in-out infinite;
  }
}

.floor-shadow {
  inline-size: 72%;
  block-size: 10px;
  margin-block: 2px -4px;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgb(0 0 0 / 0.7), transparent 72%);
  filter: blur(4px);
  @media (prefers-reduced-motion: no-preference) {
    animation: floorShadow 4.2s ease-in-out infinite;
  }
}

/* Feste Boden-Maske: Objekt schwebt HOCH, Spiegelung sinkt RUNTER & verblasst */
.mirror-clip {
  block-size: 62px;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, rgb(0 0 0 / 0.5), transparent 95%);
  mask-image: linear-gradient(to bottom, rgb(0 0 0 / 0.5), transparent 95%);
}
.hp-reflect, .car-reflect {
  scale: 1 -1;
  box-shadow: none;
  @media (prefers-reduced-motion: no-preference) {
    animation: floatReflect 4.2s ease-in-out infinite;
  }
}
.hp-reflect { filter: blur(0.8px); }
.car-reflect { filter: hue-rotate(var(--hue)) saturate(1.18) blur(0.8px); }

.controls {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
}
.sw {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.16);
  background: rgb(10 14 26 / 0.72);
  font-size: 0.74rem;
  font-weight: 600;
  color: #aeb8d4;
  cursor: pointer;
}
.sw input { position: absolute; opacity: 0; pointer-events: none; }
.sw i { inline-size: 10px; block-size: 10px; border-radius: 50%; background: var(--c); }
.sw:has(:checked) { color: #fff; border-color: var(--tint); background: color-mix(in oklab, var(--tint) 20%, #0b0f1c); }

.specs-btn {
  padding: 0.34rem 0.75rem;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.26);
  background: rgb(255 255 255 / 0.1);
  color: #fff;
  font: 600 0.74rem/1 inherit;
  cursor: pointer;
}

/* E2 Natives Popover im Top-Layer */
[popover] {
  margin: auto;
  max-inline-size: 310px;
  padding: 1rem 1.15rem;
  border-radius: 16px;
  border: 1px solid rgb(255 255 255 / 0.22);
  background: rgb(14 19 34 / 0.96);
  color: #f4f6fb;
  font-size: 0.8rem;
  line-height: 1.45;
  box-shadow: 0 20px 55px rgb(0 0 0 / 0.65);
}
[popover]::backdrop { background: rgb(0 0 0 / 0.55); backdrop-filter: blur(4px); }

@keyframes spin { to { rotate: 360deg; } }
@keyframes floatUp {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -10px; }
}
@keyframes floatReflect {
  0%, 100% { translate: 0 0; opacity: 0.92; }
  50% { translate: 0 10px; opacity: 0.48; }
}
@keyframes floorShadow {
  0%, 100% { scale: 1; opacity: 0.7; }
  50% { scale: 0.84; opacity: 0.32; }
}`,
    html: `<div class="showroom">
  <div class="aurora" aria-hidden="true"></div>

  <div class="pill" role="radiogroup" aria-label="Produkt">
    <label><input type="radio" name="prod" value="hp" checked> Kopfhörer (H8)</label>
    <label><input type="radio" name="prod" value="car"> Sportwagen</label>
  </div>

  <div class="stage">
    <div class="unit unit-hp">
      <div class="hp" role="img" aria-label="Studio-Kopfhörer"></div>
      <div class="floor-shadow" aria-hidden="true"></div>
      <div class="mirror-clip" aria-hidden="true"><div class="hp hp-reflect"></div></div>
    </div>
    <div class="unit unit-car">
      <img class="car" src="./assets/sports-car.webp" alt="Sportwagen im Showroom">
      <div class="floor-shadow" aria-hidden="true"></div>
      <div class="mirror-clip" aria-hidden="true"><img class="car car-reflect" src="./assets/sports-car.webp" alt=""></div>
    </div>
  </div>

  <div class="controls">
    <label class="sw"><input type="radio" name="col" value="cobalt" checked><i style="--c:#4f86ff"></i> Cobalt</label>
    <label class="sw"><input type="radio" name="col" value="rose"><i style="--c:#f06595"></i> Rose</label>
    <label class="sw"><input type="radio" name="col" value="emerald"><i style="--c:#2dd4a0"></i> Emerald</label>
    <label class="sw"><input type="radio" name="col" value="amber"><i style="--c:#f59f00"></i> Solar</label>
    <button type="button" class="specs-btn" popovertarget="specs-pop">Specs (E2)</button>
  </div>

  <div id="specs-pop" popover>
    <strong>0 Zeilen JavaScript:</strong><br>
    H8 färbt nur die Alpha-Maske, H30 wechselt das Studio-Licht per <code>:has()</code>, H23 animiert die Pill und E2 öffnet dieses Top-Layer-Popover.
  </div>
</div>`
  },

  {
    id: 'showcase-xray-exploded-3d',
    title: 'Schicht-für-Schicht X-Ray Entlarver (Exploded 3D)',
    category: 'showcases',
    stageUrl: './super-demos.html#panel-4',
    support: 'widely',
    supportLabel: 'Baseline Widely (+ border-area)',
    oneliner: '.lab:has(.x-explode:checked) .stack { transform: rotateX(52deg) rotateZ(-26deg); } /* + translateZ() pro Layer */',
    summary: 'Der ultimative Live-Bühnen-Beweis: Schalte alle CSS-Schichten per Checkbox einzeln ein und aus — von der nackten grauen Box über die unblurred H30-Conic-Pizza bis zur fertigen Holo-Glas-Karte — und fächere mit „Exploded 3D“ alle Ebenen im Raum auf.',
    tip: 'Tipp: Deaktiviere „Blur“ und schaue auf die Roh-Scheibe — genau dieser Aha-Moment („Das ist nur eine drehende bunte Scheibe!“) begeistert jedes Publikum! Für den Vollbild-Bühnenmodus rechts oben auf „Vollbild-Bühne“ klicken.',
    tags: ['showcase', '3d', 'preserve-3d', 'x-ray', 'aurora', 'holografisch', 'ohne js'],
    css: `@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

body {
  margin: 0;
  padding: 0;
  background: #070910;
  color: #f4f6fb;
}

.lab {
  min-block-size: 365px;
  padding: 0.8rem 0.85rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 168px;
  gap: 0.7rem;
  align-items: center;
  background: radial-gradient(circle at 35% 50%, #12172a, #070910 72%);
  overflow: hidden;
}

.scene {
  display: grid;
  place-items: center;
  perspective: 900px;
  min-block-size: 295px;
}

.stack {
  position: relative;
  inline-size: min(195px, 46vw);
  block-size: 126px;
  transform-style: preserve-3d;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }
}

/* Exploded 3D: Isometrische Kippung + Z-Achsen-Auffächerung */
.lab:has(.sw-explode:checked) .stack {
  transform: translate(-6px, 10px) scale(0.84) rotateX(52deg) rotateZ(-28deg);
}

.layer {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  transform-style: preserve-3d;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
  }
}
.lab:has(.sw-explode:checked) .layer { outline: 1px dashed rgb(122 162 255 / 0.42); outline-offset: 2px; }
.lab:has(.sw-explode:checked) .l-aurora { transform: translateZ(-65px); }
.lab:has(.sw-explode:checked) .l-glass  { transform: translateZ(0px); }
.lab:has(.sw-explode:checked) .l-foil   { transform: translateZ(52px); }
.lab:has(.sw-explode:checked) .l-ring   { transform: translateZ(104px); }

/* Layer 1 & 2: H30 Roh-Scheibe + Blur */
.l-aurora { inset: -34px; display: grid; place-items: center; opacity: 0; }
.lab:has(.sw-disc:checked) .l-aurora { opacity: 1; }
.disc-wrap { inline-size: 195px; aspect-ratio: 1; border-radius: 50%; overflow: hidden; filter: blur(0px); transition: filter 0.45s ease; }
.lab:has(.sw-blur:checked) .disc-wrap { filter: blur(40px); }
.disc {
  inline-size: 100%;
  block-size: 100%;
  background: conic-gradient(#08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f);
  @media (prefers-reduced-motion: no-preference) {
    animation: spin 7s linear infinite;
  }
}

/* Layer 3: Nackte graue Box -> H27 Glas */
.card {
  block-size: 100%;
  padding: 0.9rem 1rem;
  border-radius: 16px;
  border: 1px solid #444a5c;
  background: #222634;
  display: grid;
  align-content: space-between;
  transition: background-color 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease;
}
.lab:has(.sw-glass:checked) .card {
  background: linear-gradient(135deg, rgb(25 32 54 / 0.52), rgb(14 18 32 / 0.36));
  border-color: rgb(255 255 255 / 0.25);
  backdrop-filter: blur(16px) saturate(160%);
  box-shadow: 0 18px 40px rgb(0 0 0 / 0.45), inset 0 1px 0 rgb(255 255 255 / 0.36);
}
.card small { font: 600 0.62rem/1 'DM Mono', monospace; color: #9ab3ef; }
.card h3 { font-size: 1.05rem; letter-spacing: 0.02em; }
.card p { font-size: 0.68rem; color: #9ea8c4; }

/* Layer 4: H1 Holo-Folie */
.l-foil { pointer-events: none; opacity: 0; mix-blend-mode: color-dodge; }
.lab:has(.sw-explode:checked) .l-foil { mix-blend-mode: normal; }
.lab:has(.sw-foil:checked) .l-foil { opacity: 0.78; }
.foil-sheet {
  inline-size: 100%;
  block-size: 100%;
  border-radius: 16px;
  background: repeating-linear-gradient(115deg, #d4b43a 0%, #2ec985 12%, #3692ff 24%, #9f52ff 36%, #d4b43a 48%);
  background-size: 250% 250%;
  @media (prefers-reduced-motion: no-preference) {
    animation: foil 6s ease-in-out infinite;
  }
}

/* Layer 5: H7 Border-Area Spin */
.l-ring { pointer-events: none; opacity: 0; }
.lab:has(.sw-ring:checked) .l-ring { opacity: 1; }
.ring-sheet {
  inline-size: 100%;
  block-size: 100%;
  border-radius: 16px;
  border: 2.5px solid transparent;
  background: conic-gradient(from var(--angle), #6c4dff, #ff3e9a, #ffab2e, #19c9a7, #6c4dff) border-box;
  background-clip: border-area;
  @media (prefers-reduced-motion: no-preference) {
    animation: spinAngle 3.2s linear infinite;
  }
}
@supports not (background-clip: border-area) {
  .ring-sheet { border-color: #7aa2ff; background: transparent; }
}

/* Steuer-Leiste rechts (100% Checkbox + :has) */
.rack {
  display: grid;
  gap: 0.38rem;
  font-size: 0.74rem;
}
.rack label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.42rem 0.62rem;
  border-radius: 9px;
  border: 1px solid rgb(255 255 255 / 0.1);
  background: rgb(255 255 255 / 0.04);
  cursor: pointer;
}
.rack label.hero {
  border-color: rgb(122 162 255 / 0.55);
  background: rgb(122 162 255 / 0.16);
  font-weight: 700;
}
.rack input { accent-color: #7aa2ff; margin: 0; cursor: pointer; }

@keyframes spin { to { rotate: 360deg; } }
@keyframes spinAngle { to { --angle: 360deg; } }
@keyframes foil {
  0%, 100% { background-position: 0% 20%; }
  50% { background-position: 100% 80%; }
}

@media (max-width: 390px) {
  .lab { grid-template-columns: 1fr; }
}`,
    html: `<div class="lab">
  <div class="scene">
    <div class="stack">
      <div class="layer l-aurora"><div class="disc-wrap"><div class="disc"></div></div></div>
      <div class="layer l-glass">
        <div class="card">
          <small>CSS X-RAY · 0 JS</small>
          <div>
            <h3>NUR CSS.</h3>
            <p>KEIN WEBGL · KEIN CANVAS</p>
          </div>
          <small>5 SCHICHTEN</small>
        </div>
      </div>
      <div class="layer l-foil" aria-hidden="true"><div class="foil-sheet"></div></div>
      <div class="layer l-ring" aria-hidden="true"><div class="ring-sheet"></div></div>
    </div>
  </div>

  <div class="rack">
    <label class="hero"><span>Exploded 3D</span><input type="checkbox" class="sw-explode" checked></label>
    <label><span>1. H30 Roh-Scheibe</span><input type="checkbox" class="sw-disc" checked></label>
    <label><span>2. H30 Blur-Filter</span><input type="checkbox" class="sw-blur" checked></label>
    <label><span>3. H27 Glas-Basis</span><input type="checkbox" class="sw-glass" checked></label>
    <label><span>4. H1 Holo-Folie</span><input type="checkbox" class="sw-foil" checked></label>
    <label><span>5. H7 Border-Area</span><input type="checkbox" class="sw-ring" checked></label>
  </div>
</div>`
  }
];
