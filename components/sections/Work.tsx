"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/lib/data";
import RevealBlock from "@/components/ui/RevealBlock";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* Accent colour per project */
const projAccent = [
  { bg: "#EEF0FA", border: "#9BAAD4", text: "#2B3A8F", bar: "#2B3A8F", tagClass: "tag-indigo" },
  { bg: "#EBF2EB", border: "#8AAD87", text: "#3A5C38", bar: "#3A5C38", tagClass: "tag-moss"   },
  { bg: "#EEF0FA", border: "#9BAAD4", text: "#2B3A8F", bar: "#2B3A8F", tagClass: "tag-indigo" },
  { bg: "#EBF2EB", border: "#8AAD87", text: "#3A5C38", bar: "#3A5C38", tagClass: "tag-moss"   },
];

/* Abstract SVG pattern per project */
function ProjectPattern({ index, color }: { index: number; color: string }) {
  const patterns = [
    // 0 — CADENCE: role-based hierarchy
    <svg key={0} viewBox="0 0 200 200" fill="none" className="w-full h-full opacity-40">
      <rect x="80" y="20" width="40" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" strokeOpacity="0.5" />
      <rect x="40" y="80" width="40" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" strokeOpacity="0.4" />
      <rect x="120" y="80" width="40" height="28" rx="3" stroke={color} strokeWidth="1.5" fill="none" strokeOpacity="0.4" />
      <rect x="20" y="140" width="40" height="28" rx="3" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.3" />
      <rect x="80" y="140" width="40" height="28" rx="3" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.3" />
      <rect x="140" y="140" width="40" height="28" rx="3" stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.3" />
      <line x1="100" y1="48" x2="60" y2="80" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
      <line x1="100" y1="48" x2="140" y2="80" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
      <line x1="60" y1="108" x2="40" y2="140" stroke={color} strokeWidth="0.8" strokeOpacity="0.2" />
      <line x1="60" y1="108" x2="100" y2="140" stroke={color} strokeWidth="0.8" strokeOpacity="0.2" />
      <line x1="140" y1="108" x2="160" y2="140" stroke={color} strokeWidth="0.8" strokeOpacity="0.2" />
    </svg>,
    // 1 — AEGISPATH: navigation / route arcs
    <svg key={1} viewBox="0 0 200 200" fill="none" className="w-full h-full opacity-40">
      {[70,52,36,22].map((r,i)=>(
        <circle key={r} cx="100" cy="115" r={r} stroke={color} strokeWidth="1.5" strokeOpacity={0.25+i*0.15} fill="none" strokeDasharray={i%2===0?"4 3":"2 4"} />
      ))}
      <path d="M38 165 Q100 60 162 165" stroke={color} strokeWidth="2" fill="none" strokeOpacity="0.5" />
      <circle cx="100" cy="62" r="5" fill={color} fillOpacity="0.6" />
      <circle cx="38" cy="165" r="3" fill={color} fillOpacity="0.3" />
      <circle cx="162" cy="165" r="3" fill={color} fillOpacity="0.3" />
    </svg>,
    // 2 — RAAHAT: road hazard markers
    <svg key={2} viewBox="0 0 200 200" fill="none" className="w-full h-full opacity-40">
      <line x1="30" y1="160" x2="170" y2="160" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.4" />
      <line x1="30" y1="130" x2="170" y2="130" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.25" strokeDasharray="6 4" />
      {[[60,160],[90,130],[130,160],[150,130]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="6" stroke={color} strokeWidth="1.5" fill="none" strokeOpacity="0.5" />
      ))}
      <path d="M60,160 L60,145" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" />
      <path d="M90,130 L90,115" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" />
      <text x="85" y="108" textAnchor="middle" fontSize="8" fill={color} fillOpacity="0.6" fontFamily="monospace">!</text>
    </svg>,
    // 3 — SUDOKULAB: grid + algorithm
    <svg key={3} viewBox="0 0 200 200" fill="none" className="w-full h-full opacity-40">
      {[0,1,2].map(row => [0,1,2].map(col => (
        <rect key={`${row}-${col}`}
          x={50 + col*34} y={50 + row*34}
          width="30" height="30" rx="2"
          stroke={color} strokeWidth="1" fill="none" strokeOpacity="0.35" />
      )))}
      {[[1,0],[0,2],[2,1]].map(([row,col],i)=>(
        <rect key={`fill-${i}`}
          x={52 + col*34} y={52 + row*34}
          width="26" height="26" rx="1"
          fill={color} fillOpacity="0.1" />
      ))}
      <text x="68" y="71" textAnchor="middle" fontSize="10" fill={color} fillOpacity="0.5" fontFamily="monospace">7</text>
      <text x="102" y="105" textAnchor="middle" fontSize="10" fill={color} fillOpacity="0.5" fontFamily="monospace">3</text>
      <text x="136" y="139" textAnchor="middle" fontSize="10" fill={color} fillOpacity="0.5" fontFamily="monospace">9</text>
    </svg>,
  ];
  return patterns[index % patterns.length];
}

/* Featured card */
function FeaturedCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [hovered, setHovered] = useState(false);
  const acc = projAccent[index % projAccent.length];
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease }}
      className="group relative grid grid-cols-1 md:grid-cols-2 overflow-hidden transition-shadow duration-300"
      style={{
        borderBottom: "1px solid #D6D2C8",
        boxShadow: hovered ? "0 8px 32px rgba(24,22,17,0.08)" : "none",
      }}
    >
      {/* Left-edge accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        initial={{ scaleY: 0 }}
        animate={hovered ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.4, ease }}
        style={{ transformOrigin: "top", background: acc.bar }}
      />

      {/* Visual panel */}
      <motion.div
        animate={hovered ? { backgroundColor: acc.bg } : { backgroundColor: "#F7F5F0" }}
        transition={{ duration: 0.4 }}
        className={`relative aspect-[4/3] md:aspect-auto md:min-h-[380px] flex items-center justify-center overflow-hidden ${!isEven ? "md:order-2" : ""}`}
        style={{ borderRight: isEven ? `1px solid #D6D2C8` : "none", borderLeft: !isEven ? `1px solid #D6D2C8` : "none" }}
      >
        <motion.div
          animate={hovered ? { scale: 1.06, rotate: 1 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease }}
          className="w-36 h-36 md:w-44 md:h-44"
        >
          <ProjectPattern index={index} color={acc.text} />
        </motion.div>

        {/* Year + status */}
        <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
          <span className="text-label" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
            {project.year}
          </span>
          {"status" in project && project.status && (
            <span className="text-label" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: acc.text, opacity: 0.7 }}>
              {project.status}
            </span>
          )}
        </div>
      </motion.div>

      {/* Text panel */}
      <div className={`relative flex flex-col justify-end p-8 md:p-10 lg:p-12 ${!isEven ? "md:order-1" : ""}`}
        style={{ background: "#F7F5F0" }}>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-label tabular-nums" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{project.id}</span>
          <div className="w-4 h-px" style={{ background: "#D6D2C8" }} />
          <span className="text-label tracking-wider" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: acc.text }}>
            {"subtitle" in project ? project.subtitle : ""}
          </span>
        </div>

        {/* Title */}
        <div className="overflow-hidden mb-3">
          <motion.h3
            initial={{ y: "100%" }} animate={inView ? { y: "0%" } : { y: "100%" }}
            transition={{ duration: 0.85, delay: 0.15 + index * 0.05, ease }}
            className="text-title font-display leading-tight"
            style={{ fontFamily: "var(--font-playfair, serif)", color: "#181611" }}
          >
            {project.title}
          </motion.h3>
        </div>

        <p className="text-sm leading-relaxed mb-4 max-w-xs"
          style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}>
          {project.description}
        </p>

        {"contribution" in project && project.contribution && (
          <p className="text-xs leading-relaxed mb-5 max-w-xs"
            style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F", fontStyle: "italic" }}>
            {project.contribution}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(t => (
            <span key={t} className={acc.tagClass}>{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          {"github" in project && project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="text-label tracking-widest underline-center transition-colors duration-200"
              style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
              onMouseEnter={e => e.currentTarget.style.color = acc.text}
              onMouseLeave={e => e.currentTarget.style.color = "#9B998F"}>
              GitHub →
            </a>
          )}
          {"live" in project && project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="text-label tracking-widest underline-center transition-colors duration-200"
              style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
              onMouseEnter={e => e.currentTarget.style.color = acc.text}
              onMouseLeave={e => e.currentTarget.style.color = "#9B998F"}>
              Live Demo →
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* Small project row */
function SmallRow({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  const [hovered, setHovered] = useState(false);
  const acc = projAccent[index % projAccent.length];

  return (
    <motion.div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease }}
      className="group relative grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3rem_1fr_14rem_6rem] items-start gap-4 md:gap-8 py-5 transition-colors duration-200"
      style={{
        borderBottom: "1px solid #D6D2C8",
        background: hovered ? acc.bg : "transparent",
      }}
    >
      <span className="text-label tabular-nums pt-0.5" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{project.id}</span>

      <div className="min-w-0">
        <p className="text-base md:text-lg font-display mb-0.5 transition-colors duration-200"
          style={{ fontFamily: "var(--font-playfair, serif)", color: hovered ? acc.text : "#3D3A34" }}>
          {project.title}
        </p>
        <p className="text-xs leading-relaxed hidden md:block" style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#9B998F" }}>
          {project.description}
        </p>
      </div>

      <div className="hidden md:flex flex-wrap gap-1 items-start">
        {project.tags.slice(0, 3).map(t => (
          <span key={t} className="tag-ink text-[0.58rem]">{t}</span>
        ))}
      </div>

      <div className="flex items-center gap-3 justify-end">
        {"github" in project && project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="text-label transition-colors duration-200"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: hovered ? acc.text : "#9B998F" }}>
            ↗
          </a>
        )}
        <span className="text-label" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>{project.year}</span>
      </div>

      {/* Accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ transformOrigin: "top", background: acc.bar }}
        initial={{ scaleY: 0 }}
        animate={hovered ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.35, ease }}
      />
    </motion.div>
  );
}

export default function Work() {
  const featured = projects.filter(p => p.featured);
  const others   = projects.filter(p => !p.featured);

  return (
    <section id="work" className="panel-paper pt-20 md:pt-28">
      <div className="px-8 md:px-16 flex items-end justify-between mb-10 md:mb-12">
        <RevealBlock>
          <h2 className="text-headline font-display" style={{ fontFamily: "var(--font-playfair, serif)", color: "#181611" }}>
            Selected<br />
            <em style={{ fontStyle: "italic", color: "#9B998F" }}>Projects</em>
          </h2>
        </RevealBlock>
        <RevealBlock delay={0.12} direction="left">
          <p className="text-label hidden md:block" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
            {projects.length} total
          </p>
        </RevealBlock>
      </div>

      {/* Featured */}
      <div style={{ borderTop: "1px solid #D6D2C8" }}>
        {featured.map((p, i) => <FeaturedCard key={p.id} project={p} index={i} />)}
      </div>

      {/* Others */}
      {others.length > 0 && (
        <div className="px-8 md:px-16 mt-10 md:mt-12">
          <RevealBlock>
            <p className="text-label mb-5 tracking-widest" style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}>
              Also built
            </p>
          </RevealBlock>
          {others.map((p, i) => <SmallRow key={p.id} project={p} index={i} />)}
        </div>
      )}
    </section>
  );
}
