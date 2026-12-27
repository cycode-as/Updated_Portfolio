"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface DividerProps {
  label?: string;
  variant?: "line" | "statement";
  value?: string;
}

export default function Divider({ label, variant = "line", value }: DividerProps) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  if (variant === "statement" && label) {
    return (
      <div
        ref={ref}
        className="panel-paper-deep px-8 md:px-16 py-16 md:py-24 overflow-hidden"
      >
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="block font-display mb-2 leading-none select-none"
            style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "2.5rem", color: "#C5C0B4" }}
            aria-hidden="true"
          >
            &ldquo;
          </motion.span>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "105%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display italic leading-snug"
              style={{
                fontFamily: "var(--font-playfair, serif)",
                fontSize: "clamp(1.3rem, 2.4vw, 2rem)",
                color: "#6B6860",
              }}
            >
              {label}
            </motion.p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="px-8 md:px-16 py-8 flex items-center justify-between gap-6"
      style={{ background: "#F7F5F0" }}
    >
      {label && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="text-label whitespace-nowrap"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
        >
          {label}
        </motion.span>
      )}
      <motion.div
        className="flex-1 h-px"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "left", background: "#D6D2C8" }}
      />
      {value && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-label whitespace-nowrap"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
        >
          {value}
        </motion.span>
      )}
    </div>
  );
}
