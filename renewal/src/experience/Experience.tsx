"use client";

import { useEffect, useRef } from "react";
import { audioEngine } from "@/audio/AudioEngine";
import { Nav } from "@/components/dom/Nav";
import { HeroStage } from "@/components/dom/Scenes";
import { AboutSection, BeerSection, ContactSection, LiveSection, MusicSection } from "@/components/dom/Sections";
import { ExperienceProvider, useExperience } from "@/experience/store";
import { range } from "@/lib/easing";

function ScrollExperience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { entered, opening, reducedMotion, setProgress, setOpen, setOpening } = useExperience();

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", !entered || opening);
    return () => document.documentElement.classList.remove("is-locked");
  }, [entered, opening]);

  useEffect(() => {
    if (!opening) return;
    if (reducedMotion) {
      setOpen(1);
      setOpening(false);
      return;
    }
    let tween: { kill: () => void } | undefined;
    const run = async () => {
      const gsap = (await import("gsap")).default;
      const proxy = { v: 0 };
      tween = gsap.to(proxy, {
        v: 1,
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => setOpen(proxy.v),
        onComplete: () => {
          setOpen(1);
          setOpening(false);
        },
      });
    };
    void run();
    return () => tween?.kill();
  }, [opening, reducedMotion, setOpen, setOpening]);

  useEffect(() => {
    if (!entered) {
      setProgress(0);
      return;
    }
    if (reducedMotion) return;

    let raf = 0;
    let lenis: InstanceType<typeof import("lenis").default> | undefined;
    let trigger: { kill: () => void } | undefined;
    let cleanupSections: (() => void) | undefined;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      await import("lenis/dist/lenis.css");

      window.scrollTo(0, 0);
      lenis = new Lenis({ autoRaf: false, duration: 1.2 });
      const instance = lenis;
      instance.scrollTo(0, { immediate: true });
      const tick = (time: number) => {
        instance.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      instance.on("scroll", () => ScrollTrigger.update());

      const { bindSectionMotion } = await import("@/animation/sections");
      cleanupSections = bindSectionMotion(gsap, ScrollTrigger);
      ScrollTrigger.refresh();

      if (!trackRef.current) return;
      trigger = ScrollTrigger.create({
        trigger: trackRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        onUpdate: (self) => {
          setProgress(self.progress);
          audioEngine.setMusicPresence(range(self.progress, 0.25, 0.8));
        },
      });
    };

    void start();
    return () => {
      cancelAnimationFrame(raf);
      cleanupSections?.();
      trigger?.kill();
      lenis?.destroy();
    };
  }, [entered, reducedMotion, setProgress]);

  return (
    <>
      <Nav />
      <div className={`flash${opening ? " is-on" : ""}`} />
      <div className="grain" />
      <div className="dom-root" id="top">
        <div className="pin-track" ref={trackRef}>
          <div className="pin-stage">
            <HeroStage />
          </div>
        </div>
        <MusicSection />
        <AboutSection />
        <BeerSection />
        <LiveSection />
        <ContactSection />
      </div>
    </>
  );
}

export function Experience() {
  return (
    <ExperienceProvider>
      <div className="experience">
        <ScrollExperience />
      </div>
    </ExperienceProvider>
  );
}
