"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { recognition } from "@/lib/data";

export default function Recognition() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const ease   = [0.16, 1, 0.3, 1] as [number, number, number, number];

  const podium = recognition.filter(r => r.type === "podium");
  const track  = recognition.filter(r => r.type === "track");

  return (
    <section
      id="wins"
      ref={ref}
      className="panel-paper-deep px-8 md:px-16 py-20 md:py-32 overflow-hidden"
      aria-label="Recognition"
    >
      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="text-label mb-14 md:mb-20 tracking-widest"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
      >
        Recognition &amp; Awards
      </motion.p>

      {/* Giant stat */}
      <div className="overflow-hidden mb-2">
        <motion.div
          initial={{ y: "100%" }} animate={inView ? { y: "0%" } : { y: "100%" }}
          transition={{ duration: 1, ease }}
          className="flex items-end gap-4 md:gap-6"
        >
          <span className="text-display font-display italic leading-none"
            style={{ fontFamily: "var(--font-playfair, serif)", color: "#181611", fontStyle: "italic" }}>
            0{podium.length}×
          </span>
          <span className="text-display font-display leading-none"
            style={{ fontFamily: "var(--font-playfair, serif)", color: "#D6D2C8" }}>
            Podium
          </span>
        </motion.div>
      </div>
      <div className="overflow-hidden mb-14 md:mb-18">
        <motion.p
          initial={{ y: "100%" }} animate={inView ? { y: "0%" } : { y: "100%" }}
          transition={{ duration: 1, delay: 0.07, ease }}
          className="text-headline font-display leading-none md:ml-[14vw]"
          style={{ fontFamily: "var(--font-playfair, serif)", color: "#C5C0B4" }}
        >
          Finishes
        </motion.p>
      </div>

      {/* Podium results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 max-w-4xl mb-14 md:mb-18">
        {podium.map((item, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.28 + i * 0.09, ease }}
            className="flex items-start justify-between gap-4 py-5"
            style={{ borderBottom: "1px solid #D6D2C8" }}
          >
            <div>
              <p className="text-sm md:text-base font-medium mb-1.5"
                style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#3D3A34" }}>
                {item.event}
              </p>
              {"team" in item && item.team && (
                <p className="text-xs mb-1.5"
                  style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                  Team: {item.team}
                </p>
              )}
              <div className="flex items-center gap-2">
                <span className="badge-rust">{item.rank}</span>
                {"year" in item && item.year && (
                  <span className="text-label"
                    style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{item.year}</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Track finishes */}
      {track.length > 0 && (
        <div className="max-w-4xl mb-10">
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-label mb-5 tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
          >
            Notable Results
          </motion.p>
          {track.map((item, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.6, delay: 0.56 + i * 0.09, ease }}
              className="flex items-baseline justify-between gap-6 py-4"
              style={{ borderBottom: "1px solid #E2DFDA" }}
            >
              <div>
                <p className="text-sm mb-0.5" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}>{item.event}</p>
                {"qualifier" in item && item.qualifier && (
                  <p className="text-label" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{item.qualifier}</p>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="badge-indigo">{item.rank}</span>
                {"year" in item && item.year && (
                  <span className="text-label"
                    style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{item.year}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
