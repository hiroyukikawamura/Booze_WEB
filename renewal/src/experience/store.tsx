"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type ExperienceState = {
  entered: boolean;
  opening: boolean;
  soundOn: boolean;
  progress: number;
  open: number;
  reducedMotion: boolean;
  pointer: { x: number; y: number };
  setEntered: (v: boolean) => void;
  setOpening: (v: boolean) => void;
  setSoundOn: (v: boolean) => void;
  setProgress: (v: number) => void;
  setOpen: (v: number) => void;
};

const ExperienceContext = createContext<ExperienceState | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);
  const [opening, setOpening] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onMove = (e: PointerEvent) => {
      setPointer({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const value = useMemo(
    () => ({
      entered,
      opening,
      soundOn,
      progress,
      open,
      reducedMotion,
      pointer,
      setEntered,
      setOpening,
      setSoundOn,
      setProgress,
      setOpen,
    }),
    [entered, opening, soundOn, progress, open, reducedMotion, pointer],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}
