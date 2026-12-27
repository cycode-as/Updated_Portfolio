"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const areas = [
  {
    number: "01",
    title: "Security Engineering",
    description:
      "Thinking about how systems fail before they do. Browser security, network analysis, digital trust, and cloud-based threat surfaces.",
  },
  {
    number: "02",
    title: "Backend & Systems",
    description:
      "Building server-side logic with Node.js, Express, and FastAPI. Understanding the infrastructure — networking, operating systems, databases — underneath every application.",
  },
  {
    number: "03",
    title: "Product Building",
    description:
      "Taking concepts from idea to working prototype. Mobile apps, AI-integrated platforms, and embedded systems — held together by clear thinking and careful architecture.",
  },
];

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

function AreaRow({ area, index }: { area: (typeof areas)[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12% 0px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      className="relative grid grid-cols-1 md:grid-cols-[3.5rem_1fr_1.6fr] gap-4 md:gap-10 items-start py-10 md:py-12 transition-colors duration-200"
      style={{
        borderBottom: "1px solid #D6D2C8",
        background: hovered ? "#EEF0FA" : "transparent",
      }}
    >
      {/* Accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: "#2B3A8F", transformOrigin: "top" }}
        initial={{ scaleY: 0 }}
        animate={hovered ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.35, ease }}
      />

      <span
        className="text-label tabular-nums mt-0.5"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
      >
        {area.number}
      </span>

      <div className="overflow-hidden">
        <motion.h3
          initial={{ y: "100%" }}
          animate={inView ? { y: "0%" } : { y: "100%" }}
          transition={{ duration: 0.8, delay: index * 0.12 + 0.12, ease }}
          className="font-display leading-tight"
          style={{
            fontFamily: "var(--font-playfair, serif)",
            color: "#181611",
            fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
          }}
        >
          {area.title}
        </motion.h3>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.7, delay: index * 0.12 + 0.24 }}
        className="text-sm md:text-[0.92rem] leading-relaxed"
        style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}
      >
        {area.description}
      </motion.p>
    </motion.div>
  );
}

export default function Capabilities() {
  return (
    <section id="focus" className="panel-paper px-8 md:px-16 py-20 md:py-28">
      <div className="mb-12 md:mb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-label tracking-widest"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
        >
          Areas of focus
        </motion.p>
      </div>
      {areas.map((a, i) => (
        <AreaRow key={a.number} area={a} index={i} />
      ))}
    </section>
  );
}
