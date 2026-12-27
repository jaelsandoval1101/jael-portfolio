document.addEventListener("DOMContentLoaded", () => {
  // Si por alguna razón falla el CDN de GSAP, todo sigue visible
  if (typeof gsap === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  // Respeta preferencia de accesibilidad
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Secuencia cinemática de entrada (~1.3s)
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.from(".hero-top", {
      y: -14,
      opacity: 0,
      duration: 0.6
    })
    .from(".hero-name", {
      yPercent: 110, // Sube desde dentro de .hero-mask
      duration: 1.0
    }, "-=0.3")
    .from(".hero-hand-note", {
      scale: 0.9,
      rotation: -10,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.6)"
    }, "-=0.55")
    .from([".hero-subtitle", ".hero-cta-wrap"], {
      y: 18,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1
    }, "-=0.45")
    .from(".glass-card", {
      y: 28,
      opacity: 0,
      duration: 0.75,
      stagger: 0.12
    }, "-=0.45");

  // Parallax sutil en el fondo (solo escritorio)
  if (window.matchMedia("(min-width: 901px)").matches) {
    gsap.to(".hero-bg-glow", {
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: ".section-hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }
});
