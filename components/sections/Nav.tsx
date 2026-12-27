"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { personal } from "@/lib/data";

export default function Nav() {
  const { scrollY } = useScroll();
  const opacity  = useTransform(scrollY, [60, 180], [0, 1]);
  const bdOpacity = useTransform(scrollY, [60, 180], [0, 1]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      style={{ opacity }}
      className="fixed top-0 left-0 right-0 z-40 px-8 md:px-16 py-4 flex items-center justify-between"
      aria-label="Primary navigation"
    >
      {/* Frosted paper backdrop */}
      <motion.div
        style={{ opacity: bdOpacity }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute inset-0" style={{
          background: "rgba(247,245,240,0.9)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid #D6D2C8",
        }} />
      </motion.div>

      {/* Name */}
      <button
        className="relative text-label tracking-widest hover:opacity-60 transition-opacity duration-200"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#181611" }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        {personal.firstName.toUpperCase()} SHARMA
      </button>

      {/* Links */}
      <div className="relative flex items-center gap-7">
        {(["work", "about", "contact"] as const).map((section) => (
          <button
            key={section}
            onClick={() => scrollTo(section)}
            className="text-label capitalize tracking-widest transition-colors duration-200"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#6B6860" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#2B3A8F")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6860")}
          >
            {section}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
