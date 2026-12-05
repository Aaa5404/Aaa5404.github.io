import { useState } from "react";
import { isSoundOn, setSoundOn } from "./sound";

export default function SoundToggle() {
  const [on, setOn] = useState(isSoundOn);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={on}
      aria-label={on ? "Turn sound off" : "Turn sound on"}
      onClick={() => {
        const next = !on;
        setSoundOn(next);
        setOn(next);
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5L6 9H3v6h3l5 4V5z" />
        {on ? <path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" /> : <path d="M16 9l5 6M21 9l-5 6" />}
      </svg>
      <span>{on ? "sound on" : "sound off"}</span>
    </button>
  );
}