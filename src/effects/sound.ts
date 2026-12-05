import { useEffect } from "react";

// Set to false if you want sound OFF until a visitor turns it on.
const DEFAULT_ON = true;
const STORAGE_KEY = "portfolio-sound";
const VOLUME = 1; // 0 to 1, scales every sound

type Kind = "click" | "next" | "prev" | "tick" | "copy" | "toggle";

let ctx: AudioContext | null = null;
let enabled = readPref();

function readPref(): boolean {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "on") return true;
    if (v === "off") return false;
  } catch {
    /* storage blocked: use the default */
  }
  return DEFAULT_ON;
}

export function isSoundOn(): boolean {
  return enabled;
}

export function setSoundOn(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    /* ignore */
  }
}

function getCtx(): AudioContext | null {
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

interface ToneOpts {
  type?: OscillatorType;
  gain?: number;
  slideTo?: number;
  delay?: number;
}

function tone(freq: number, dur: number, { type = "sine", gain = 0.05, slideTo, delay = 0 }: ToneOpts = {}) {
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain * VOLUME), t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  g.connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function play(kind: Kind) {
  if (!enabled) return;
  switch (kind) {
    case "next":
      tone(440, 0.1, { slideTo: 780 });
      break;
    case "prev":
      tone(780, 0.1, { slideTo: 440 });
      break;
    case "tick":
      tone(900, 0.04, { type: "square", gain: 0.025 });
      break;
    case "copy":
      tone(660, 0.1);
      tone(990, 0.16, { delay: 0.09 });
      break;
    case "toggle":
      tone(520, 0.07, { type: "triangle" });
      tone(780, 0.09, { type: "triangle", delay: 0.06 });
      break;
    default:
      tone(520, 0.06, { type: "triangle", slideTo: 380 });
  }
}

function kindFor(el: Element): Kind {
  if (el.classList.contains("nav-btn")) return el.classList.contains("next") ? "next" : "prev";
  if (el.classList.contains("dot")) return "tick";
  if (el.classList.contains("copy")) return "copy";
  if (el.classList.contains("sound-toggle")) return "toggle";
  return "click";
}

/** One listener for the whole page: any link or button plays a sound when clicked. */
export function useClickSounds() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest("a[href], button, [role='button']");
      if (!el || (el as HTMLButtonElement).disabled) return;
      play(kindFor(el));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}