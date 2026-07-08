const menuToggle = document.querySelector(".mobile-menu-toggle");
const heroHeader = document.querySelector(".hero-header");

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
    heroHeader?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

menuToggle?.addEventListener("click", () => {
  const isOpen = heroHeader?.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGsap = window.gsap && window.ScrollTrigger && !reduceMotion;

function showStaticFallback() {
  document.querySelector(".opening-screen")?.remove();
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("in-view"));
  document.querySelectorAll(".motion-section").forEach((section) => {
    section.style.setProperty("--motion-title-opacity", "1");
  });
}

if (!hasGsap) {
  showStaticFallback();
} else {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set(".reveal", { opacity: 1, y: 0, scale: 1 });

  gsap.set(".site-header", { y: -24, opacity: 0 });
  gsap.set(".hero-badge, .hero .eyebrow, .hero-subtitle, .hero-actions, .hero-meta, .now-widget", {
    y: 34,
    opacity: 0,
  });
  gsap.set(".title-mask > span", {
    yPercent: 112,
    scaleY: 0.72,
    letterSpacing: "0.08em",
    opacity: 0,
  });
  gsap.set(".opening-screen span", { y: 18, opacity: 0 });

  const opening = gsap.timeline({ defaults: { ease: "power4.out" } });

  opening
    .to(".opening-line", { scaleX: 1, duration: 1.05, ease: "expo.inOut" })
    .to(".opening-screen span", { y: 0, opacity: 1, duration: 0.8 }, "-=0.62")
    .to(".opening-line", { y: -72, opacity: 0, duration: 0.72, ease: "power3.inOut" }, "+=0.12")
    .to(
      ".opening-screen",
      {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.15,
        ease: "expo.inOut",
      },
      "-=0.18",
    )
    .to(".site-header", { y: 0, opacity: 1, duration: 0.9 }, "-=0.72")
    .to(
      ".title-mask > span",
      {
        yPercent: 0,
        scaleY: 1,
        letterSpacing: "0",
        opacity: 1,
        duration: 1.35,
        stagger: 0.12,
      },
      "-=0.48",
    )
    .to(
      ".hero-badge, .hero .eyebrow, .hero-subtitle, .hero-actions, .hero-meta, .now-widget",
      {
        y: 0,
        opacity: 1,
        duration: 1.05,
        stagger: 0.08,
      },
      "-=0.86",
    )
    .set(".opening-screen", { display: "none" });

  document.querySelectorAll(".motion-section").forEach((section) => {
    const head = section.querySelector(".section-head");
    const cards = section.querySelectorAll(
      ".project-card, .practice-card, .strength-card, .experience-panel, .portrait-placeholder, .stats, .certificate-preview, .certificate-info, .ai-tools-copy, .ai-carousel, .contact-inner",
    );
    const images = section.querySelectorAll(
      ".project-card img, .practice-card img, .portrait-placeholder, .certificate-preview img, .project-gallery img",
    );

    gsap.fromTo(
      section,
      { "--motion-x": "-12vw" },
      {
        "--motion-x": "0vw",
        duration: 1.4,
        ease: "expo.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      },
    );

    gsap.fromTo(
      section,
      { "--motion-title-opacity": 0 },
      {
        "--motion-title-opacity": 1,
        duration: 1.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      },
    );

    if (head) {
      gsap.fromTo(
        head.children,
        { y: 58, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 74%",
            once: true,
          },
        },
      );
    }

    if (cards.length) {
      gsap.fromTo(
        cards,
        { y: 74, opacity: 0, scale: 0.965 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.18,
          stagger: 0.13,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 64%",
            once: true,
          },
        },
      );
    }

    images.forEach((image) => {
      gsap.fromTo(
        image,
        { yPercent: 5, scale: 1.08, clipPath: "inset(16% 0 16% 0 round 8px)" },
        {
          yPercent: 0,
          scale: 1,
          clipPath: "inset(0% 0 0% 0 round 8px)",
          duration: 1.45,
          ease: "expo.out",
          scrollTrigger: {
            trigger: image,
            start: "top 82%",
            once: true,
          },
        },
      );

      gsap.to(image, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: image,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.75,
        },
      });
    });
  });
}
