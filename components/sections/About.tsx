"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { personal, technical, education, leadership, research, learning } from "@/lib/data";
import RevealBlock from "@/components/ui/RevealBlock";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

function TechGroup({ label, items, delay = 0 }: { label: string; items: string[]; delay?: number }) {
  return (
    <RevealBlock delay={delay} direction="up">
      <div className="mb-5">
        <p className="text-label mb-1.5 tracking-widest"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{label}</p>
        <p className="text-sm leading-relaxed"
          style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#3D3A34" }}>
          {items.join("  ·  ")}
        </p>
      </div>
    </RevealBlock>
  );
}

function LeadershipRow({ item, index }: { item: (typeof leadership)[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: -10 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease }}
      className="py-4"
      style={{ borderBottom: "1px solid #E2DFDA" }}
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm md:text-base font-medium leading-snug mb-0.5"
            style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#3D3A34" }}>{item.role}</p>
          <p className="text-label tracking-wider"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{item.org}</p>
          {item.description && (
            <p className="text-xs mt-1 leading-relaxed"
              style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>{item.description}</p>
          )}
        </div>
        {"eventDates" in item && item.eventDates && (
          <span className="text-label flex-shrink-0"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
            {item.eventDates}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="panel-paper px-8 md:px-16 py-20 md:py-32">
      <RevealBlock>
        <p className="text-label mb-12 tracking-widest"
          style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Profile &amp; Skills</p>
      </RevealBlock>

      {/* Bio + Tech */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.3fr] gap-12 md:gap-20 items-start mb-16 md:mb-20">
        <div>
          {personal.bio.map((para, i) => (
            <RevealBlock key={i} delay={i * 0.06}>
              <p className={`leading-relaxed ${i === 0 ? "font-display mb-5" : "text-sm mb-3"}`}
                style={{
                  fontFamily: i === 0 ? "var(--font-playfair, serif)" : "var(--font-dm-sans, sans-serif)",
                  fontSize:   i === 0 ? "clamp(1.1rem,1.8vw,1.35rem)" : undefined,
                  color:      i === 0 ? "#181611" : "#6B6860",
                }}>
                {para}
              </p>
            </RevealBlock>
          ))}
        </div>
        <div className="md:pt-0.5">
          <TechGroup label="Languages"          items={technical.languages}  delay={0.04} />
          <TechGroup label="Backend"            items={technical.backend}    delay={0.08} />
          <TechGroup label="Web & Mobile"       items={technical.web}        delay={0.12} />
          <TechGroup label="Databases"          items={technical.databases}  delay={0.16} />
          <TechGroup label="Frameworks"         items={technical.systems}    delay={0.20} />
          <TechGroup label="Tools & Platforms"  items={technical.tools}      delay={0.24} />
          <TechGroup label="Concepts"           items={technical.concepts}   delay={0.28} />
          <RevealBlock delay={0.32}>
            <div className="mt-3 pt-4" style={{ borderTop: "1px solid #E2DFDA" }}>
              <p className="text-label mb-1.5 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Currently developing</p>
              <p className="text-sm italic" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                {technical.developing.join("  ·  ")}
              </p>
            </div>
          </RevealBlock>
        </div>
      </div>

      {/* Research */}
      <RevealBlock delay={0.06}>
        <div className="mb-16 md:mb-20" style={{ borderTop: "1px solid #D6D2C8", paddingTop: "2rem" }}>
          <p className="text-label mb-6 tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Research</p>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-16">
            <div>
              <p className="text-label mb-2 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#2B3A8F" }}>{research.title}</p>
              <p className="font-display mb-3 leading-snug max-w-xl"
                style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "clamp(1rem,1.6vw,1.2rem)", color: "#181611" }}>
                {research.fullTitle}
              </p>
              <p className="text-xs mb-2" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                {research.authors.join(" · ")}
              </p>
              <p className="text-label tracking-wider"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
                {research.published}&nbsp;·&nbsp;{research.publisher}
              </p>
            </div>
            <div className="flex-shrink-0">
              <p className="text-label mb-3 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Interests</p>
              <ul className="space-y-1.5">
                {research.interests.map(i => (
                  <li key={i} className="text-xs" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* Leadership */}
      <div className="mb-16 md:mb-20">
        <RevealBlock>
          <p className="text-label mb-6 tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Leadership &amp; Activities</p>
        </RevealBlock>
        {leadership.map((item, i) => <LeadershipRow key={i} item={item} index={i} />)}
      </div>

      {/* Education */}
      <RevealBlock delay={0.06}>
        <div style={{ borderTop: "1px solid #D6D2C8", paddingTop: "2rem" }}>
          <p className="text-label mb-6 tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Education</p>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 pb-6 mb-6"
            style={{ borderBottom: "1px solid #E2DFDA" }}>
            <div>
              <p className="font-display mb-0.5"
                style={{ fontFamily: "var(--font-playfair, serif)", fontSize: "clamp(1.1rem,1.6vw,1.25rem)", color: "#181611" }}>
                {education.current.degree}
              </p>
              <p className="text-label tracking-wider mb-0.5"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#2B3A8F" }}>
                {education.current.specialisation}
              </p>
              <p className="text-xs" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                {education.current.institution}
              </p>
              <p className="text-xs mt-0.5" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
                {education.current.university} · {education.current.period} · {education.current.status}
              </p>
            </div>
            <div className="flex-shrink-0">
              <p className="text-label mb-3 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>SGPA Record</p>
              {education.current.semesters.map(s => (
                <div key={s.label} className="flex items-center gap-6 mb-1.5">
                  <span className="text-label w-20" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
                    {s.label.replace("Semester ", "Sem ")}
                  </span>
                  <span className="text-label tabular-nums"
                    style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#3D3A34" }}>{s.gpa}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.prior.map(ed => (
              <div key={ed.level} className="flex items-baseline justify-between gap-4"
                style={{ borderBottom: "1px solid #E2DFDA", paddingBottom: "0.75rem" }}>
                <div>
                  <p className="text-sm" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#3D3A34" }}>{ed.institution}</p>
                  <p className="text-label tracking-wider"
                    style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{ed.board} · {ed.year}</p>
                </div>
                <span className="text-sm tabular-nums flex-shrink-0"
                  style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#3D3A34" }}>{ed.score}</span>
              </div>
            ))}
          </div>

          {learning.length > 0 && (
            <div className="mt-6">
              <p className="text-label mb-3 tracking-widest"
                style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>Additional Learning</p>
              <div className="flex flex-wrap gap-4">
                {learning.map(item => (
                  <div key={item.title} className="flex items-baseline gap-2">
                    <span className="text-sm leading-snug"
                      style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}>{item.title}</span>
                    <span className="text-label flex-shrink-0"
                      style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{item.source}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </RevealBlock>
    </section>
  );
}
