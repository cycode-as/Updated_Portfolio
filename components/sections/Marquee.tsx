"use client";

import { motion } from "framer-motion";
import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  const tripled = [...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="relative py-5 overflow-hidden" style={{ borderTop: "1px solid #D6D2C8", borderBottom: "1px solid #D6D2C8", background: "#EFEADE" }}>
      <div className="absolute inset-y-0 left-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #EFEADE, transparent)" }} />
      <div className="absolute inset-y-0 right-0 w-16 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #EFEADE, transparent)" }} />
      <motion.div
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        className="flex gap-10 whitespace-nowrap will-change-transform"
      >
        {tripled.map((item, i) => (
          <span key={i} className="text-label tracking-widest flex items-center gap-10"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
            {item}
            <span className="w-[3px] h-[3px] rounded-full inline-block flex-shrink-0" style={{ background: "#C5C0B4" }} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
