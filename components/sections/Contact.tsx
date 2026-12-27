"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { personal } from "@/lib/data";
import RevealBlock from "@/components/ui/RevealBlock";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

function LinkRow({
  href,
  label,
  sublabel,
  index,
}: {
  href: string;
  label: string;
  sublabel?: string;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") || href.startsWith("mailto") ? "_blank" : undefined}
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -14 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.09 + 0.2, duration: 0.6, ease }}
      viewport={{ once: true }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex items-center justify-between py-5 md:py-6 no-underline transition-colors duration-200"
      style={{
        borderBottom: "1px solid #D6D2C8",
        background: hovered ? "#EEF0FA" : "transparent",
      }}
    >
      {/* Left edge accent */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: "#2B3A8F", transformOrigin: "top" }}
        initial={{ scaleY: 0 }}
        animate={hovered ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.3, ease }}
      />

      <div className="flex items-center gap-3 pl-1">
        <span
          className="text-lg md:text-xl font-display transition-colors duration-200"
          style={{
            fontFamily: "var(--font-playfair, serif)",
            color: hovered ? "#2B3A8F" : "#3D3A34",
          }}
        >
          {label}
        </span>
        {sublabel && (
          <span
            className="text-label hidden md:inline"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
          >
            {sublabel}
          </span>
        )}
      </div>

      {/* Arrow */}
      <motion.span
        animate={
          hovered
            ? { x: 5, rotate: -45, opacity: 1, color: "#2B3A8F" }
            : { x: 0, rotate: 0, opacity: 0.4, color: "#9B998F" }
        }
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className="text-lg"
        aria-hidden="true"
      >
        →
      </motion.span>
    </motion.a>
  );
}

export default function Contact() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  const links = [
    { href: `mailto:${personal.email}`, label: "Email", sublabel: personal.email },
    { href: personal.links.linkedin,    label: "LinkedIn" },
    { href: personal.links.github,      label: "GitHub" },
    { href: personal.links.leetcode,    label: "LeetCode" },
    { href: personal.links.hackerrank,  label: "HackerRank" },
    { href: personal.links.resume,      label: "Download Résumé" },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="panel-paper px-8 md:px-16 pt-20 pb-16 md:pt-32 md:pb-24"
    >
      <div className="max-w-3xl">
        <RevealBlock>
          <p
            className="text-label mb-12 tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
          >
            Let&apos;s connect
          </p>
        </RevealBlock>

        {/* Heading */}
        <div className="overflow-hidden mb-3">
          <motion.h2
            initial={{ y: "108%" }}
            animate={inView ? { y: "0%" } : { y: "108%" }}
            transition={{ duration: 1, ease }}
            className="text-headline font-display italic leading-none"
            style={{ fontFamily: "var(--font-playfair, serif)", color: "#181611", fontStyle: "italic" }}
          >
            Open to
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-14 md:mb-18">
          <motion.h2
            initial={{ y: "108%" }}
            animate={inView ? { y: "0%" } : { y: "108%" }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="text-headline font-display leading-none md:ml-16"
            style={{ fontFamily: "var(--font-playfair, serif)", color: "#C5C0B4" }}
          >
            conversations.
          </motion.h2>
        </div>

        {/* Links */}
        <div style={{ borderTop: "1px solid #D6D2C8" }}>
          {links.map((link, i) => (
            <LinkRow
              key={link.label}
              href={link.href}
              label={link.label}
              sublabel={link.sublabel}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
