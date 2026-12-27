"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { certifications, research } from "@/lib/data";
import RevealBlock from "@/components/ui/RevealBlock";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

function CertRow({ cert, index }: { cert: (typeof certifications)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease }}
      className="py-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start"
      style={{ borderBottom: "1px solid #D6D2C8" }}
    >
      <div>
        <p className="text-sm md:text-base font-medium mb-1"
          style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#3D3A34" }}>
          {cert.name}
        </p>
        <p className="text-label tracking-wider mb-2"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
          {cert.issuer}
        </p>
        {cert.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {cert.skills.map(s => (
              <span key={s} className="tag-ink">{s}</span>
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <span className="text-label"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
          {cert.issued}
        </span>
        {cert.credentialId && (
          <span className="text-[0.6rem] tabular-nums"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#C5C0B4", maxWidth: "180px", wordBreak: "break-all", textAlign: "right" }}>
            {cert.credentialId}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="panel-paper-deep px-8 md:px-16 py-20 md:py-28">
      <RevealBlock>
        <p className="text-label mb-12 tracking-widest"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
          Certifications &amp; Publications
        </p>
      </RevealBlock>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-16 items-start">
        {/* Certifications */}
        <div>
          <RevealBlock delay={0.04}>
            <h2 className="font-display mb-8 leading-tight"
              style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "clamp(1.5rem,2.8vw,2.4rem)", color: "#181611" }}>
              Certifications
            </h2>
          </RevealBlock>
          <div style={{ borderTop: "1px solid #D6D2C8" }}>
            {certifications.map((cert, i) => (
              <CertRow key={cert.name} cert={cert} index={i} />
            ))}
          </div>
        </div>

        {/* Research Publication */}
        <div>
          <RevealBlock delay={0.08}>
            <h2 className="font-display mb-8 leading-tight"
              style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "clamp(1.5rem,2.8vw,2.4rem)", color: "#181611" }}>
              Research &amp; Publications
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.14}>
            <div className="p-6 md:p-8" style={{ background: "#EEF0FA", border: "1px solid #9BAAD4" }}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <span className="badge-indigo">{research.status}</span>
                <span className="text-label"
                  style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
                  {research.published}
                </span>
              </div>

              <p className="text-label mb-2 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#2B3A8F" }}>
                {research.title}
              </p>

              <p className="font-display mb-4 leading-snug"
                style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "clamp(1rem,1.5vw,1.15rem)", color: "#181611" }}>
                {research.fullTitle}
              </p>

              <p className="text-xs mb-4 leading-relaxed"
                style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}>
                {research.summary}
              </p>

              <p className="text-xs mb-4"
                style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                {research.authors.join(" · ")}
              </p>

              <p className="text-label tracking-wider"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
                {research.venue} · {research.publisher}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-5">
                {research.topics.map(t => (
                  <span key={t} className="tag-indigo">{t}</span>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
