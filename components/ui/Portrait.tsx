"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

interface PortraitProps {
  className?: string;
  delay?: number;
  caption?: string;
}

export default function Portrait({ className = "", delay = 0, caption }: PortraitProps) {
  const ref    = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [loaded,  setLoaded]  = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Clip reveal — bottom to top */}
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={isInView ? { clipPath: "inset(0% 0 0 0)" } : { clipPath: "inset(100% 0 0 0)" }}
        transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        style={{ position: "relative", width: "100%", aspectRatio: "3/4", overflow: "hidden", display: "block" }}
      >
        {/* Paper base */}
        <div style={{ position: "absolute", inset: 0, background: "#EFEADE" }} />

        {/* SVG placeholder — shown until photo loads */}
        {(!loaded || errored) && (
          <svg
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            viewBox="0 0 300 400" fill="none" preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="pg" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor="#2B3A8F" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#2B3A8F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="300" height="400" fill="url(#pg)" />
            {/* Registration corners */}
            <path d="M20 20 L20 38 M20 20 L38 20"         stroke="#2B3A8F" strokeWidth="1" strokeOpacity="0.25" />
            <path d="M280 20 L280 38 M280 20 L262 20"     stroke="#2B3A8F" strokeWidth="1" strokeOpacity="0.25" />
            <path d="M20 380 L20 362 M20 380 L38 380"     stroke="#2B3A8F" strokeWidth="1" strokeOpacity="0.25" />
            <path d="M280 380 L280 362 M280 380 L262 380" stroke="#2B3A8F" strokeWidth="1" strokeOpacity="0.25" />
            <line x1="150" y1="40"  x2="150" y2="360" stroke="#2B3A8F" strokeWidth="0.4" strokeOpacity="0.1" />
            <line x1="40"  y1="200" x2="260" y2="200" stroke="#2B3A8F" strokeWidth="0.4" strokeOpacity="0.1" />
            <circle cx="150" cy="130" r="44" stroke="#2B3A8F" strokeWidth="0.8" strokeOpacity="0.2" fill="none" />
            <path d="M55 310 Q150 230 245 310" stroke="#2B3A8F" strokeWidth="0.8" strokeOpacity="0.15" fill="none" />
            <text x="150" y="390" textAnchor="middle" fontSize="9"
              fill="#9B998F" fontFamily="monospace" letterSpacing="2">photo.jpg</text>
          </svg>
        )}

        {/* Photo */}
        {!errored && (
          <Image
            src="/photo.jpg" fill alt="Ananya Sharma"
            className="object-cover object-top"
            priority
            sizes="(max-width: 768px) 100vw, 300px"
            style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.5s ease" }}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
          />
        )}

        {/* Very subtle paper vignette — light version */}
        <div
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(239,234,222,0.35) 100%)",
          }}
        />
      </motion.div>

      {caption && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: delay + 0.9 }}
          className="mt-2.5 text-label tracking-widest"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
        >
          {caption}
        </motion.p>
      )}
    </div>
  );
}
