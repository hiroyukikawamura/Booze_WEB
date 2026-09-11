"use client";

import { audioEngine } from "@/audio/AudioEngine";
import { useExperience } from "@/experience/store";

export function Nav() {
  const { soundOn, setSoundOn } = useExperience();

  return (
    <header className="nav">
      <a className="nav__brand" href="#top">
        BOOZE
      </a>
      <ul className="nav__links">
        <li>
          <a href="#music">Music</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#beer">Beer</a>
        </li>
        <li>
          <a href="#live">Live</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
      <button
        className="sound-toggle"
        type="button"
        onClick={() => {
          const next = !soundOn;
          setSoundOn(next);
          audioEngine.setSoundOn(next);
        }}
      >
        {soundOn ? "Sound on" : "Sound off"}
      </button>
    </header>
  );
}
