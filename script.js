/* ░░ AGUXTIN — scrollytelling controller ░░
   GSAP + ScrollTrigger + Lenis */

gsap.registerPlugin(ScrollTrigger);

/* ── Smooth scroll via Lenis (optional — degrade gracefully) ── */
if (typeof Lenis !== "undefined") {
  try {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } catch (e) {
    console.warn("Lenis init failed, falling back to native scroll:", e);
  }
} else {
  console.warn("Lenis library not loaded — using native scroll.");
}

/* ── Split words for [data-split] reveal ───────────────── */
document.querySelectorAll("[data-split]").forEach((el) => {
  const text = el.textContent.trim();
  const html = text
    .split(/(\s+)/)
    .map((tok) =>
      /^\s+$/.test(tok)
        ? tok
        : `<span class="word"><span class="word-inner">${tok}</span></span>`
    )
    .join("");
  el.innerHTML = html;
});

/* ── Custom cursor ─────────────────────────────────────── */
const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");
const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
const current = { x: target.x, y: target.y };

gsap.set([cursor, dot], { xPercent: -50, yPercent: -50 });

window.addEventListener("mousemove", (e) => {
  target.x = e.clientX;
  target.y = e.clientY;
  gsap.set(dot, { x: e.clientX, y: e.clientY });
});

gsap.ticker.add(() => {
  current.x += (target.x - current.x) * 0.18;
  current.y += (target.y - current.y) * 0.18;
  gsap.set(cursor, { x: current.x, y: current.y });
});

document.querySelectorAll("a, [data-magnet]").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
});

/* ── Magnetic CTA ──────────────────────────────────────── */
document.querySelectorAll("[data-magnet]").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    gsap.to(el, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: "power3.out" });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  });
});

/* ── Hero particles ────────────────────────────────────── */
(() => {
  const host = document.getElementById("particles");
  if (!host) return;
  const N = 60;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("span");
    p.style.left = Math.random() * 100 + "%";
    p.style.top = Math.random() * 100 + "%";
    p.style.opacity = 0.2 + Math.random() * 0.5;
    host.appendChild(p);

    gsap.to(p, {
      y: (Math.random() - 0.5) * 200,
      x: (Math.random() - 0.5) * 100,
      duration: 8 + Math.random() * 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: Math.random() * 5,
    });
  }
})();

/* ── Progress rail ─────────────────────────────────────── */
gsap.to(".rail-fill", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: {
    trigger: "main",
    start: "top top",
    end: "bottom bottom",
    scrub: 0.3,
  },
});
gsap.set(".rail-fill", { scaleX: 0, transformOrigin: "left center" });

/* ── HERO: title drop-in + lede reveal ─────────────────── */
const heroTl = gsap.timeline({ delay: 0.2 });
heroTl
  .to(".hero-stack .eyebrow .word-inner", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "expo.out",
    stagger: 0.04,
  })
  .to(
    ".display .char",
    {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.06,
    },
    "-=0.6"
  )
  .to(
    ".hero-stack .lede .word-inner",
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "expo.out",
      stagger: 0.03,
    },
    "-=0.7"
  );

/* Hero parallax fade-out on scroll */
gsap.to(".hero-stack", {
  y: -120,
  opacity: 0,
  ease: "none",
  scrollTrigger: {
    trigger: ".scene-hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

/* ── Generic word-reveal for any [data-split] in sections ── */
gsap.utils.toArray("[data-split]").forEach((el) => {
  if (el.closest(".hero-stack")) return; // hero handled above
  gsap.to(el.querySelectorAll(".word-inner"), {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "expo.out",
    stagger: 0.04,
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
    },
  });
});

/* ── ACT I — AWAKEN: character assembles ───────────────── */
{
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".scene-awaken",
      start: "top 70%",
      end: "bottom 30%",
      scrub: 0.6,
    },
  });

  tl.to(".awaken-bg", { opacity: 1, duration: 1 }, 0)
    .to(".aguxtin .hat-crown", { opacity: 1, y: 0, duration: 0.6 }, 0.1)
    .to(".aguxtin .hat-brim", { opacity: 1, duration: 0.4 }, 0.2)
    .to(".aguxtin .hat-band", { opacity: 1, duration: 0.4 }, 0.3)
    .to(".aguxtin .head", { opacity: 1, duration: 0.5 }, 0.35)
    .to(".aguxtin .neck", { opacity: 1, duration: 0.4 }, 0.45)
    .to(".aguxtin .coat", { opacity: 1, duration: 0.6 }, 0.5)
    .to(".aguxtin .arm", { opacity: 1, duration: 0.5 }, 0.65)
    .to(".aguxtin .brush-handle", { opacity: 1, duration: 0.4 }, 0.75)
    .to(".aguxtin .brush-tip", { opacity: 1, duration: 0.4 }, 0.8)
    .to(".aguxtin .eye", { opacity: 1, duration: 0.3, stagger: 0.05 }, 0.9)
    .to(".aguxtin .brushstroke", { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, 0.7);
}

/* Subtle float on Aguxtin always */
gsap.to(".aguxtin", {
  y: -10,
  duration: 3.4,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

/* Eye blink loop */
const blink = () => {
  gsap.to(".aguxtin .eye", {
    scaleY: 0.05,
    transformOrigin: "center",
    duration: 0.08,
    yoyo: true,
    repeat: 1,
    onComplete: () => gsap.delayedCall(2 + Math.random() * 3, blink),
  });
};
gsap.delayedCall(2, blink);

/* ── ACT II — BRUSH: pinned, stroke draws over scroll ─── */
{
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".scene-brush",
      start: "top top",
      end: "+=120%",
      scrub: 0.8,
      pin: true,
      pinSpacing: true,
    },
  });

  tl.fromTo(
    ".big-stroke path",
    { strokeDashoffset: 2800 },
    { strokeDashoffset: 0, ease: "none", duration: 1 }
  ).fromTo(
    ".brush-copy",
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
    0.4
  );
}

/* ── ACT III — JOURNEY: horizontal pin with parallax ──── */
{
  const panel = document.querySelector(".journey-panel");
  const total = -1 * (panel.scrollWidth - window.innerWidth) || -window.innerWidth * 1.5;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".scene-journey",
      start: "top top",
      end: "+=200%",
      scrub: 1,
      pin: true,
    },
  });

  // Parallax layers move at different speeds
  document.querySelectorAll(".journey-panel .layer").forEach((l) => {
    const speed = parseFloat(l.dataset.speed) || 1;
    tl.to(l, { x: total * speed, ease: "none" }, 0);
  });

  // Walker bob
  gsap.to(".walker", {
    y: -8,
    duration: 0.35,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.to(".walker", {
    rotation: 2,
    duration: 0.7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // Copy fades as the journey moves
  tl.to(
    ".journey-copy",
    { opacity: 0.25, x: -40, ease: "none", duration: 0.6 },
    0.5
  );
}

/* ── ACT IV — STUDIO: frames cascade in ────────────────── */
gsap.to(".studio-wall .frame", {
  opacity: 1,
  y: 0,
  duration: 1.2,
  ease: "expo.out",
  stagger: { each: 0.12, from: "start" },
  scrollTrigger: {
    trigger: ".scene-studio",
    start: "top 60%",
  },
});

/* ── OUTRO ─────────────────────────────────────────────── */
gsap.from(".cta", {
  y: 30,
  opacity: 0,
  duration: 1.1,
  ease: "expo.out",
  scrollTrigger: { trigger: ".scene-outro", start: "top 70%" },
});

/* ── Refresh on resize ─────────────────────────────────── */
window.addEventListener("resize", () => ScrollTrigger.refresh());
