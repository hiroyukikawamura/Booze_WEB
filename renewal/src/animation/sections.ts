export function bindSectionMotion(
  gsap: typeof import("gsap").default,
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger,
) {
  const triggers: Array<{ kill: () => void } | undefined> = [];
  const add = (tween: { scrollTrigger?: { kill: () => void } }) => {
    triggers.push(tween.scrollTrigger);
  };

  const music = document.querySelector("#music");
  const beer = document.querySelector("#beer");
  const live = document.querySelector("#live");
  const about = document.querySelector("#about");
  const contact = document.querySelector("#contact");

  if (music) {
    const clip = music.querySelector(".music-clip");
    const media = music.querySelector(".scene__media-img");
    const copy = music.querySelector(".scene__copy");
    const play = music.querySelector(".play--scene");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: music, start: "top top", end: "bottom bottom", scrub: 0.75 },
    });
    if (clip) tl.fromTo(clip, { xPercent: 10, scale: 1.12 }, { xPercent: -14, scale: 0.92, duration: 1 }, 0);
    if (media) tl.fromTo(media, { scale: 1.28, yPercent: 0 }, { scale: 1.05, yPercent: -8, duration: 1 }, 0);
    if (copy) tl.fromTo(copy, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.2);
    if (play) tl.fromTo(play, { opacity: 1, y: 0 }, { opacity: 0.35, y: -24, duration: 0.4 }, 0.55);
    triggers.push(tl.scrollTrigger);
  }

  if (about) {
    const title = about.querySelector(".about-title");
    const copy = about.querySelector(".scene__copy--about");
    const frameA = about.querySelector(".about-frame--a");
    const frameB = about.querySelector(".about-frame--b");
    const frameC = about.querySelector(".about-frame--c");
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: about, start: "top top", end: "bottom bottom", scrub: 0.8 },
    });
    if (frameA) tl.fromTo(frameA, { y: 220, rotate: -8, opacity: 0 }, { y: -80, rotate: -2, opacity: 1, duration: 1 }, 0);
    if (frameB) tl.fromTo(frameB, { y: -160, x: 140, opacity: 0 }, { y: 70, x: -50, opacity: 1, duration: 1 }, 0);
    if (frameC) tl.fromTo(frameC, { scale: 0.55, rotate: 12, opacity: 0 }, { scale: 1, rotate: -4, opacity: 1, duration: 0.85 }, 0.08);
    if (title) tl.fromTo(title, { xPercent: -12, y: 80, opacity: 0.15 }, { xPercent: 4, y: -70, opacity: 1, duration: 1 }, 0);
    if (copy) tl.fromTo(copy, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.35);
    triggers.push(tl.scrollTrigger);
  }

  if (beer) {
    const overflow = beer.querySelector(".block__overflow");
    const shot = beer.querySelector(".beer-shot");
    if (overflow) {
      add(
        gsap.fromTo(
          overflow,
          { xPercent: -10 },
          {
            xPercent: 12,
            ease: "none",
            scrollTrigger: { trigger: beer, start: "top bottom", end: "bottom top", scrub: 0.9 },
          },
        ),
      );
    }
    if (shot) {
      add(
        gsap.fromTo(
          shot,
          { scale: 1.22, filter: "blur(8px) grayscale(0.4)" },
          {
            scale: 1,
            filter: "blur(0px) grayscale(0.08)",
            ease: "none",
            scrollTrigger: { trigger: beer, start: "top 80%", end: "top 20%", scrub: 0.7 },
          },
        ),
      );
    }
    add(
      gsap.from(beer.querySelectorAll(".specs__row, .notes li, .beer-name"), {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: beer, start: "top 60%" },
      }),
    );
  }

  if (live) {
    const overflow = live.querySelector(".block__overflow");
    const date = live.querySelector(".show__date");
    if (overflow) {
      add(
        gsap.fromTo(
          overflow,
          { xPercent: 4, opacity: 0.04 },
          {
            xPercent: -14,
            opacity: 0.14,
            ease: "none",
            scrollTrigger: { trigger: live, start: "top bottom", end: "bottom top", scrub: true },
          },
        ),
      );
    }
    if (date) {
      add(
        gsap.fromTo(
          date,
          { scale: 1.55, y: 90, letterSpacing: "-0.08em" },
          {
            scale: 1,
            y: 0,
            letterSpacing: "-0.04em",
            ease: "none",
            scrollTrigger: { trigger: live, start: "top 85%", end: "top 30%", scrub: 0.6 },
          },
        ),
      );
    }
    add(
      gsap.from(live.querySelectorAll(".show__ttl, .show__tag, .show__meta, .acts li, .btn"), {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: live, start: "top 62%" },
      }),
    );
  }

  if (contact) {
    add(
      gsap.from(contact.querySelectorAll(".block__ttl, .contact-mail, .btn, .text-links"), {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: contact, start: "top 70%" },
      }),
    );
  }

  requestAnimationFrame(() => ScrollTrigger.refresh());

  return () => triggers.forEach((t) => t?.kill());
}
