import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}=+*^?#0123456789";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function noise(text: string, resolved: number): string {
  return text
    .split("")
    .map((ch, i) => (ch === " " || i < resolved ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
    .join("");
}

/** Letters scramble and lock in left to right on load, and again on hover. */
export default function ScrambleText({ text }: { text: string }) {
  const [display, setDisplay] = useState(() => (prefersReducedMotion() ? text : noise(text, 0)));
  const timer = useRef(0);

  const run = () => {
    window.clearInterval(timer.current);
    if (prefersReducedMotion()) {
      setDisplay(text);
      return;
    }
    let tick = 0;
    timer.current = window.setInterval(() => {
      tick++;
      const resolved = Math.floor(tick / 2) - 3; // a short burst of pure noise first
      if (resolved >= text.length) {
        window.clearInterval(timer.current);
        setDisplay(text);
      } else {
        setDisplay(noise(text, Math.max(0, resolved)));
      }
    }, 40);
  };

  useEffect(() => {
    run();
    return () => window.clearInterval(timer.current);
  }, [text]);

  return (
    <span className="scramble" onMouseEnter={run}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
