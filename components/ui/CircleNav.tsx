"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SECTIONS = [
  { id: "hero",           label: "Intro",       num: "00" },
  { id: "work",           label: "Projects",    num: "01" },
  { id: "wins",           label: "Awards",      num: "02" },
  { id: "focus",          label: "Focus",       num: "03" },
  { id: "about",          label: "About",       num: "04" },
  { id: "certifications", label: "Certs",       num: "05" },
  { id: "contact",        label: "Contact",     num: "06" },
];

const CIRC = 2 * Math.PI * 22; // circumference for r=22

export default function CircleNav() {
  const [active, setActive]       = useState(0);
  const [progress, setProgress]   = useState(0);
  const [expanded, setExpanded]   = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  /* Track scroll position */
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct   = total > 0 ? window.scrollY / total : 0;
      setProgress(pct);

      // Find active section
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActive(i);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Collapse on outside click */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollTo = (id: string, i: number) => {
    const el = id === "hero"
      ? document.body
      : document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(i);
    setExpanded(false);
  };

  const dashOffset = CIRC * (1 - progress);

  return (
    <div
      ref={ref}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
      aria-label="Section navigation"
    >
      {/* Expanded panel */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-border-2 shadow-lg overflow-hidden"
            style={{
              background: "rgba(247, 245, 240, 0.94)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderColor: "#C5C0B4",
            }}
          >
            {SECTIONS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id, i)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
                style={{
                  background: active === i ? "#EEF0FA" : "transparent",
                  borderBottom: i < SECTIONS.length - 1 ? "1px solid #E2DFDA" : "none",
                }}
              >
                <span
                  className="text-label tabular-nums"
                  style={{
                    fontFamily: "var(--font-dm-mono, monospace)",
                    color: active === i ? "#2B3A8F" : "#9B998F",
                  }}
                >
                  {s.num}
                </span>
                <span
                  className="text-sm font-medium"
                  style={{
                    fontFamily: "var(--font-dm-sans, sans-serif)",
                    color: active === i ? "#2B3A8F" : "#3D3A34",
                  }}
                >
                  {s.label}
                </span>
                {active === i && (
                  <motion.div
                    layoutId="nav-dot"
                    className="ml-auto w-1.5 h-1.5 rounded-full"
                    style={{ background: "#2B3A8F" }}
                  />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dial button */}
      <button
        onClick={() => setExpanded((v) => !v)}
        aria-label="Toggle navigation"
        className="relative w-12 h-12 rounded-full flex items-center justify-center transition-shadow"
        style={{
          background: "rgba(247, 245, 240, 0.94)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid #C5C0B4",
          boxShadow: expanded
            ? "0 4px 20px rgba(43,58,143,0.18)"
            : "0 2px 8px rgba(24,22,17,0.10)",
        }}
      >
        {/* SVG progress ring */}
        <svg
          width="44"
          height="44"
          viewBox="0 0 48 48"
          className="absolute inset-0"
          style={{ transform: "rotate(-90deg)" }}
          aria-hidden="true"
        >
          {/* Track */}
          <circle
            cx="24" cy="24" r="22"
            fill="none"
            stroke="#D6D2C8"
            strokeWidth="2"
          />
          {/* Fill */}
          <motion.circle
            cx="24" cy="24" r="22"
            fill="none"
            stroke="#2B3A8F"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={dashOffset}
            style={{ transition: "stroke-dashoffset 0.2s linear" }}
          />
        </svg>

        {/* Current section number */}
        <span
          className="relative z-10 text-[0.62rem] font-medium tabular-nums"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#2B3A8F" }}
        >
          {SECTIONS[active]?.num ?? "00"}
        </span>
      </button>
    </div>
  );
}
