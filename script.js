:root {
  --bg-dark: #111312;          /* 60% Carbón cinematográfico profundo */
  --paper: #F2EFE9;            /* 30% Papel hueso cálido */
  --accent: #E06D44;           /* 10% Terracota marcador */
  --glass-fill: rgba(242, 239, 233, 0.10);
  --glass-stroke: rgba(242, 239, 233, 0.26);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-color: var(--bg-dark);
  color: var(--paper);
  font-family: "Inter", sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.page-wrapper {
  position: relative;
  overflow-x: clip;
}

/* Textura de grano táctil más visible pero fina */
.grain-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  pointer-events: none;
  opacity: 0.075;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* Luz suave que sigue al mouse */
.cursor-spotlight {
  position: fixed;
  top: 0;
  left: 0;
  width: 460px;
  height: 460px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(224, 109, 68, 0.16), transparent 68%);
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
}

/* Navbar cápsula de vidrio con borde brillante superior */
.nav-glass {
  position: fixed;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 8px 10px 8px 20px;
  border-radius: 999px;
  background: rgba(25, 28, 26, 0.55);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border: 1px solid var(--glass-stroke);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.nav-link {
  color: var(--paper);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: color 0.25s ease;
}

.nav-link:hover {
  color: var(--accent);
}

.nav-link.is-brand {
  font-weight: 700;
  letter-spacing: 0.06em;
}

.nav-link.is-pill {
  background: var(--paper);
  color: var(--bg-dark);
  padding: 7px 14px;
  border-radius: 999px;
  font-weight: 600;
}

.nav-link.is-pill:hover {
  background: var(--accent);
  color: var(--paper);
}

/* HERO */
.section-hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: 82px;
  overflow: hidden;
}

/* Orbes de luz intensa detrás para activar el efecto vidrio */
.ambient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(85px);
  pointer-events: none;
  z-index: 0;
}

.orb-1 {
  width: 480px;
  height: 480px;
  top: 8%;
  left: 10%;
  background: rgba(224, 109, 68, 0.34);
}

.orb-2 {
  width: 540px;
  height: 540px;
  bottom: 5%;
  right: 8%;
  background: rgba(46, 104, 80, 0.42);
}

.hero-top {
  position: relative;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 36px 14px;
  border-bottom: 1px solid rgba(242, 239, 233, 0.12);
}

.hero-meta {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.72;
}

/* ESCENARIO CENTRAL */
.hero-stage {
  position: relative;
  z-index: 5;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 24px 36px;
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
}

/* Nota hand-drawn superior */
.hand-annotation {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: "Caveat", cursive;
  font-size: clamp(1.5rem, 2.3vw, 2.1rem);
  color: var(--accent);
  transform: rotate(-4deg);
  margin-bottom: -14px;
  z-index: 8;
}

.hand-svg-line {
  width: 170px;
  height: 18px;
  margin-top: -6px;
}

/* NOMBRE GIGANTE MIXED-TYPOGRAPHY (¡Sin cortar la J!) */
.hero-title {
  display: flex;
  align-items: baseline;
  justify-content: center;
  font-family: "Syne", sans-serif;
  font-weight: 800;
  font-size: clamp(5.2rem, 21vw, 19.5rem);
  line-height: 0.92;
  letter-spacing: -0.05em;
  color: var(--paper);
  user-select: none;
  z-index: 6;
  text-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
}

/* Padding inferior generoso para que la curva de la J jamás se corte */
.char-wrap {
  display: inline-block;
  overflow: hidden;
  padding: 0.04em 0.02em 0.22em;
  margin-bottom: -0.18em;
}

.char {
  display: inline-block;
}

.char.is-serif {
  font-family: "Instrument Serif", Georgia, serif;
  font-weight: 400;
  font-size: 1.14em;
  padding-right: 0.02em;
}

.char.is-italic {
  font-family: "Instrument Serif", Georgia, serif;
  font-style: italic;
  font-weight: 400;
  font-size: 1.12em;
  color: var(--accent);
  padding: 0 0.03em;
}

/* TARJETAS COLLAGE FLOTANTES */
.collage-card {
  position: absolute;
  width: clamp(190px, 17vw, 255px);
  border-radius: 14px;
  padding: 8px;
  background: rgba(242, 239, 233, 0.08);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--glass-stroke);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.card-left {
  left: 4%;
  top: 14%;
  transform: rotate(-6deg);
  z-index: 4;
}

.card-right-top {
  right: 4%;
  top: 10%;
  transform: rotate(5deg);
  z-index: 7;
}

.collage-card:hover {
  z-index: 20;
  transform: rotate(0deg) scale(1.05);
}

/* Cinta masking tape semi-transparente */
.tape {
  position: absolute;
  top: -11px;
  left: 50%;
  transform: translateX(-50%) rotate(-3deg);
  width: 78px;
  height: 22px;
  background: rgba(235, 224, 198, 0.42);
  backdrop-filter: blur(4px);
  border-left: 1px dashed rgba(0,0,0,0.2);
  border-right: 1px dashed rgba(0,0,0,0.2);
  z-index: 10;
}

.collage-img-wrap {
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 9px;
  overflow: hidden;
  margin-bottom: 8px;
}

.collage-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: contrast(1.04) saturate(0.95);
}

.glass-tag {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 6px;
}

.tag-num {
  font-size: 9.5px;
  letter-spacing: 0.1em;
  color: var(--accent);
  font-weight: 600;
}

.glass-tag strong {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 1.2rem;
  font-weight: 400;
  line-height: 1.1;
}

.glass-tag small {
  font-size: 11px;
  opacity: 0.75;
}

/* Sello circular giratorio */
.rotating-stamp {
  position: absolute;
  left: 17%;
  bottom: 14%;
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
  z-index: 8;
}

.rotating-stamp svg {
  width: 100%;
  height: 100%;
  animation: spinSlow 18s linear infinite;
}

.stamp-star {
  position: absolute;
  color: var(--accent);
  font-size: 18px;
}

@keyframes spinSlow {
  to { transform: rotate(360deg); }
}

/* DOCK DE VIDRIO REAL (Pasa por encima de la parte baja de las letras/luces) */
.hero-glass-dock {
  position: relative;
  z-index: 10;
  margin-top: -12px;
  max-width: 650px;
  width: 100%;
  padding: 20px 26px;
  border-radius: 18px;
  background: var(--glass-fill);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border: 1px solid var(--glass-stroke);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.28);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hero-pitch {
  font-size: clamp(0.98rem, 1.25vw, 1.15rem);
  line-height: 1.45;
  color: var(--paper);
}

.hero-pitch em {
  font-family: "Instrument Serif", Georgia, serif;
  font-size: 1.25em;
  color: #FFD2C2;
}

.dock-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--accent);
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 11px 20px;
  border-radius: 999px;
  transition: transform 0.25s ease, background 0.25s ease;
}

.btn-primary:hover {
  transform: scale(1.04);
  background: #f07b50;
}

.hand-note-side {
  font-family: "Caveat", cursive;
  font-size: 1.35rem;
  color: var(--paper);
  opacity: 0.85;
  transform: rotate(-2deg);
}

/* CINTA MARQUEE INFERIOR */
.hero-ticker {
  position: relative;
  z-index: 6;
  border-top: 1px solid rgba(242, 239, 233, 0.14);
  background: rgba(17, 19, 18, 0.65);
  backdrop-filter: blur(10px);
  padding: 12px 0;
  overflow: hidden;
  white-space: nowrap;
}

.ticker-track {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  font-size: 11.5px;
  letter-spacing: 0.12em;
  font-weight: 500;
  animation: marquee 28s linear infinite;
}

.ticker-track .dot {
  color: var(--accent);
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* RESPONSIVE MÓVIL */
@media (max-width: 960px) {
  .hero-meta.is-center,
  .rotating-stamp,
  .cursor-spotlight {
    display: none;
  }

  .hero-top {
    padding: 0 20px 12px;
  }

  .hero-stage {
    gap: 18px;
  }

  .collage-card {
    position: relative;
    left: auto;
    right: auto;
    top: auto;
    width: 46%;
    display: inline-block;
  }

  /* En móvil acomodamos las 2 polaroids lado a lado debajo del dock */
  .hero-title {
    order: 2;
    font-size: clamp(4.6rem, 23vw, 8.5rem);
  }
  .hand-annotation { order: 1; }
  .hero-glass-dock { order: 3; margin-top: 0; }
  .card-left { order: 4; width: 100%; max-width: 300px; transform: rotate(-2deg); }
  .card-right-top { order: 5; width: 100%; max-width: 300px; transform: rotate(2deg); }
}

@media (prefers-reduced-motion: reduce) {
  .rotating-stamp svg,
  .ticker-track {
    animation: none;
  }
}
