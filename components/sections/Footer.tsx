"use client";

import { motion } from "framer-motion";
import { personal } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="px-8 md:px-16 py-7 flex flex-col md:flex-row items-center justify-between gap-3"
      style={{ borderTop: "1px solid #D6D2C8", background: "#EFEADE" }}
    >
      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7 }}
        className="text-label"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
      >
        © {year} {personal.name}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.07 }}
        className="text-label text-center"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#C5C0B4" }}
      >
        Designed &amp; built with intent · {personal.institution}
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.14 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="text-label transition-colors duration-200"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#2B3A8F")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#9B998F")}
      >
        Back to top ↑
      </motion.button>
    </footer>
  );
}
