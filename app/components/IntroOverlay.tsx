"use client";

import { useEffect, useRef, useState } from "react";

// Timings (ms). Shot + celebration, then a 0.5 s fade: under 2 s in total.
const SHOT_MS = 1150;
const FADE_MS = 500;
const STORAGE_KEY = "introSeen";

// Runs in <body> before the page is drawn. It shows the intro only when JavaScript works,
// the visitor has not seen it this session, and they have not asked for reduced motion.
export const introScript = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('${STORAGE_KEY}')){document.documentElement.dataset.intro='show'}}catch(e){}`;

type Phase = "waiting" | "shot" | "leaving" | "done";

export function IntroOverlay({ name }: { name: string }) {
  const [phase, setPhase] = useState<Phase>("waiting");
  const shotButton = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  const finish = () => {
    document.documentElement.dataset.intro = "seen";
    document.body.style.overflow = "";
    setPhase("done");
  };

  const skip = () => {
    timers.current.forEach(clearTimeout);
    finish();
  };

  const shoot = () => {
    if (phase !== "waiting") return;
    setPhase("shot");
    timers.current.push(
      window.setTimeout(() => setPhase("leaving"), SHOT_MS),
      window.setTimeout(finish, SHOT_MS + FADE_MS),
    );
  };

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "show") return;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: the intro may show again next time; nothing else breaks.
    }
    document.body.style.overflow = "hidden";
    shotButton.current?.focus({ focusVisible: false } as FocusOptions);
    const all = timers.current;
    return () => {
      all.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    const onKey = (e: KeyboardEvent) => {
      if (document.documentElement.dataset.intro !== "show") return;
      if (e.key === "Escape") {
        skip();
      } else if ((e.key === "Enter" || e.key === " ") && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        shoot();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (phase === "done") return null;

  return (
    <div
      className="intro"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Intro: take a penalty kick"
      onClick={shoot}
    >
      <button
        type="button"
        className="intro-skip"
        onClick={(e) => {
          e.stopPropagation();
          skip();
        }}
      >
        Skip intro
      </button>

      <button
        ref={shotButton}
        type="button"
        className="intro-stage"
        onClick={(e) => {
          e.stopPropagation();
          shoot();
        }}
      >
        <svg viewBox="0 0 400 320" className="intro-svg" aria-hidden="true">
          {/* Pitch */}
          <rect x="0" y="0" width="400" height="320" fill="#1d4ed8" />
          <rect x="0" y="40" width="400" height="40" fill="#2563eb" />
          <rect x="0" y="120" width="400" height="40" fill="#2563eb" />
          <rect x="0" y="200" width="400" height="40" fill="#2563eb" />
          <rect x="0" y="280" width="400" height="40" fill="#2563eb" />
          {/* Goal line and penalty area */}
          <line x1="0" y1="160" x2="400" y2="160" stroke="#dbeafe" strokeWidth="2" />
          <path d="M40 160 V300 H360 V160" fill="none" stroke="#dbeafe" strokeWidth="2" />
          <circle cx="200" cy="262" r="3" fill="#dbeafe" />

          {/* Net */}
          <g className="intro-net">
            <rect x="84" y="64" width="232" height="96" fill="#1e3a8a" opacity="0.55" />
            {Array.from({ length: 15 }, (_, i) => (
              <line key={`v${i}`} x1={84 + i * 16.57} y1="64" x2={84 + i * 16.57} y2="160" stroke="#bfdbfe" strokeWidth="1" opacity="0.7" />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <line key={`h${i}`} x1="84" y1={64 + i * 16} x2="316" y2={64 + i * 16} stroke="#bfdbfe" strokeWidth="1" opacity="0.7" />
            ))}
          </g>
          {/* Posts and crossbar */}
          <path d="M84 161 V64 H316 V161" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" />

          {/* Goalkeeper: plain shapes, no kit or branding */}
          <g className="intro-keeper">
            <rect x="188" y="134" width="8" height="24" rx="3" fill="#18181b" />
            <rect x="204" y="134" width="8" height="24" rx="3" fill="#18181b" />
            <rect x="184" y="102" width="32" height="36" rx="8" fill="#f97316" />
            <rect x="160" y="100" width="28" height="8" rx="4" fill="#f97316" transform="rotate(-30 184 106)" />
            <rect x="212" y="100" width="28" height="8" rx="4" fill="#f97316" transform="rotate(30 216 106)" />
            <circle cx="200" cy="90" r="11" fill="#fcd34d" />
          </g>

          {/* Ball: two wrappers move on X and Y with different easing, so its path curves */}
          <g className="intro-ball-x">
            <g className="intro-ball-y">
              <g className="intro-ball">
                <circle cx="200" cy="254" r="10" fill="#ffffff" stroke="#18181b" strokeWidth="1.5" />
                <path d="M200 249 l4.5 3.3 -1.7 5.2 h-5.6 l-1.7 -5.2 z" fill="#18181b" />
              </g>
            </g>
          </g>

          <text x="200" y="215" textAnchor="middle" className="intro-goal">GOAL</text>
        </svg>

        <span className="intro-name">{name}</span>
        <span className="intro-hint">Click to take the shot</span>
      </button>
    </div>
  );
}
