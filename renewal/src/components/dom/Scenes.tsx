"use client";

import { audioEngine } from "@/audio/AudioEngine";
import { about } from "@/data/site";
import { useExperience } from "@/experience/store";
import { range } from "@/lib/easing";

export function HeroStage() {
  const { progress, entered, opening, soundOn, setEntered, setOpening, setSoundOn } = useExperience();

  const start = async (withSound: boolean) => {
    setSoundOn(withSound);
    setOpening(true);
    await audioEngine.enter(withSound);
    window.setTimeout(() => setEntered(true), 60);
  };

  const lift = range(progress, 0.02, 0.28);
  const second = range(progress, 0.22, 0.48);
  const third = range(progress, 0.5, 0.78);

  return (
    <div className="hero-stage">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-stage__photo"
        src="/images/bhb-beer.jpg"
        alt=""
        style={{
          transform: `translate3d(0, ${progress * -12}vh, 0) scale(${1.08 + progress * 0.12})`,
        }}
      />
      <div className="hero-stage__veil" />

      <div
        className="giant"
        style={{
          opacity: Math.max(0.12, 1 - second),
          transform: `translate3d(0, ${lift * -12}vh, 0)`,
        }}
      >
        <p className="giant__ghost" aria-hidden>
          MUSIC
          <br />
          HOPS
          <br />
          NIGHT
        </p>
        <h1 className="giant__fill">
          MUSIC
          <br />
          HOPS
          <br />
          NIGHT
        </h1>
      </div>

      <div
        className="giant giant--second"
        style={{
          opacity: second * (1 - third * 0.85),
          transform: `translate3d(${(1 - second) * 8}vw, 0, 0)`,
        }}
      >
        <p className="giant__ghost" aria-hidden>
          BOOZE
          <br />
          HANDS
          <br />
          BREWING
        </p>
        <h2 className="giant__fill">
          BOOZE
          <br />
          HANDS
          <br />
          BREWING
        </h2>
      </div>

      <p className="hero-stage__caption" style={{ opacity: 1 - range(progress, 0.12, 0.35) }}>
        {about.tagline}
        <br />
        {about.taglineJa}
      </p>

      <p className="hero-stage__scroll" style={{ opacity: entered ? 1 - range(progress, 0.08, 0.2) : 0.85 }}>
        Scroll
      </p>

      {!entered ? (
        <div className="hero-stage__play">
          <button type="button" className="play" onClick={() => void start(true)} disabled={opening}>
            <span className="play__icon" aria-hidden />
            Play
          </button>
          <button type="button" className="play play--ghost" onClick={() => void start(false)} disabled={opening}>
            Silent
          </button>
        </div>
      ) : null}
    </div>
  );
}
