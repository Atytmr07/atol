"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode
} from "react";

type SoundKind = "hover" | "click" | "toggle" | "success";

type Ctx = {
  muted: boolean;
  ready: boolean;
  toggle: () => void;
  play: (kind: SoundKind) => void;
};

const SoundContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "atol.sound.muted";

/**
 * Tone.js-based sound design. All sounds are synthesized on the fly — no audio
 * files. The AudioContext is created lazily on first user gesture so we comply
 * with browser autoplay rules. Muted by default; user opts in via the toggle.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  const synthsRef = useRef<{
    tick?: any;
    whoosh?: any;
    pop?: any;
    chord?: any;
    started?: boolean;
  }>({});

  // Restore preference
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "false") setMuted(false);
    } catch {}
  }, []);

  const ensure = useCallback(async () => {
    if (synthsRef.current.started) return;
    const Tone = await import("tone");
    await Tone.start();

    const reverb = new Tone.Reverb({ decay: 1.2, wet: 0.25 }).toDestination();

    const tick = new Tone.MetalSynth({
      envelope: { attack: 0.001, decay: 0.05, release: 0.02 },
      harmonicity: 5.1,
      modulationIndex: 18,
      resonance: 1000,
      octaves: 0.5,
      volume: -32
    }).connect(reverb);

    const whoosh = new Tone.NoiseSynth({
      noise: { type: "white" },
      envelope: { attack: 0.005, decay: 0.18, sustain: 0, release: 0.1 },
      volume: -28
    }).connect(reverb);

    const pop = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 4,
      envelope: { attack: 0.001, decay: 0.18, sustain: 0, release: 0.1 },
      volume: -18
    }).toDestination();

    const chord = new Tone.PolySynth(Tone.Synth, {
      envelope: { attack: 0.01, decay: 0.25, sustain: 0.1, release: 0.5 },
      oscillator: { type: "triangle" },
      volume: -22
    }).connect(reverb);

    synthsRef.current = { tick, whoosh, pop, chord, started: true };
    setReady(true);
  }, []);

  const play = useCallback(
    (kind: SoundKind) => {
      if (muted || !synthsRef.current.started) return;
      const { tick, whoosh, pop, chord } = synthsRef.current;
      try {
        if (kind === "hover" && tick) {
          tick.triggerAttackRelease("C6", "32n");
        } else if (kind === "click" && pop) {
          pop.triggerAttackRelease("E2", "16n");
        } else if (kind === "toggle" && whoosh) {
          whoosh.triggerAttackRelease("8n");
        } else if (kind === "success" && chord) {
          chord.triggerAttackRelease(["C4", "E4", "G4", "B4"], "4n");
        }
      } catch {}
    },
    [muted]
  );

  const toggle = useCallback(async () => {
    await ensure();
    setMuted((m) => {
      const next = !m;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {}
      // Play a sound to confirm un-mute
      if (!next) {
        setTimeout(() => {
          try {
            synthsRef.current.pop?.triggerAttackRelease("E3", "16n");
          } catch {}
        }, 80);
      }
      return next;
    });
  }, [ensure]);

  return (
    <SoundContext.Provider value={{ muted, ready, toggle, play }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    return { muted: true, ready: false, toggle: () => {}, play: () => {} } as Ctx;
  }
  return ctx;
}
