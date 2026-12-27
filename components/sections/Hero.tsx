"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { personal } from "@/lib/data";
import Portrait from "@/components/ui/Portrait";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2, duration: 0.8, ease }}
      className="flex flex-col items-center gap-2"
      aria-hidden="true"
    >
      <span
        className="text-label tracking-widest"
        style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
      >
        scroll
      </span>
      <motion.div
        className="w-px h-10"
        style={{ background: "linear-gradient(to bottom, #9B998F, transparent)" }}
        animate={{ scaleY: [1, 0.4, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const lines = personal.headline.split("\n");

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen panel-paper flex flex-col"
      aria-label="Hero"
    >
      {/* Top rule */}
      <motion.div
        className="h-px w-full"
        style={{ background: "#D6D2C8" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.1, ease }}
      />

      {/* Grid */}
      <motion.div
        style={{ y, opacity }}
        className="flex-1 grid grid-cols-1 md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_380px] items-start"
      >
        {/* ── Left ── */}
        <div className="flex flex-col justify-between h-full px-8 md:px-16 pt-24 pb-12 md:pt-32 md:pb-16">
          {/* Section index */}
          <div className="flex items-center gap-4 mb-auto">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-label tracking-widest"
              style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
            >
              00 / Introduction
            </motion.p>
            <motion.div
              className="h-px flex-1 max-w-[80px]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 0.9, ease }}
              style={{ transformOrigin: "left", background: "#D6D2C8" }}
            />
          </div>

          {/* Headline */}
          <div className="mt-12 md:mt-16 mb-10 md:mb-14">
            {lines.map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h1
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, delay: 0.4 + i * 0.12, ease }}
                  className="font-display leading-none tracking-tight"
                  style={{
                    fontFamily: "var(--font-playfair, serif)",
                    fontSize: "clamp(2.8rem, 7vw, 7.5rem)",
                    color: i === 0 ? "#181611" : "#C5C0B4",
                    fontStyle: i === 1 ? "italic" : "normal",
                  }}
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* Bio + CTAs */}
          <div className="max-w-sm">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.9, ease }}
              className="text-sm leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-dm-sans, sans-serif)", color: "#6B6860" }}
            >
              {personal.shortBio ?? personal.bio[0]}
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-label tracking-widest transition-all duration-200"
                style={{
                  fontFamily: "var(--font-dm-mono, monospace)",
                  background: "#2B3A8F",
                  color: "#F0F2FF",
                  border: "1px solid #2B3A8F",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#3D4FA8";
                  e.currentTarget.style.borderColor = "#3D4FA8";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#2B3A8F";
                  e.currentTarget.style.borderColor = "#2B3A8F";
                }}
              >
                Explore My Work
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={personal.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-label tracking-widest transition-all duration-200"
                style={{
                  fontFamily: "var(--font-dm-mono, monospace)",
                  background: "transparent",
                  color: "#6B6860",
                  border: "1px solid #D6D2C8",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#9B998F";
                  e.currentTarget.style.color = "#3D3A34";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#D6D2C8";
                  e.currentTarget.style.color = "#6B6860";
                }}
              >
                Download Résumé
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="flex items-center gap-6 mt-8"
            >
              {[
                { label: "GitHub", url: personal.links.github },
                { label: "LinkedIn", url: personal.links.linkedin },
                { label: "LeetCode", url: personal.links.leetcode },
              ].map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-label tracking-widest underline-center transition-colors duration-200"
                  style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#2B3A8F")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#9B998F")}
                >
                  {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Bottom — scroll indicator */}
          <div className="mt-14 md:mt-20">
            <ScrollIndicator />
          </div>
        </div>

        {/* ── Right: Portrait ── */}
        <div
          className="hidden md:flex flex-col justify-end px-8 md:px-10 pt-20 pb-16 md:pb-20"
          style={{ borderLeft: "1px solid #D6D2C8" }}
        >
          {/* Name tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mb-6 flex items-center gap-3"
          >
            <span
              className="text-label tracking-widest"
              style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
            >
              {personal.name.toUpperCase()}
            </span>
            <div className="flex-1 h-px" style={{ background: "#D6D2C8" }} />
          </motion.div>

          <Portrait
            className="w-full max-w-[300px] mx-auto"
            delay={0.5}
            caption={personal.title}
          />

          {/* Location */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="mt-5 text-label tracking-widest"
            style={{ fontFamily: "var(--font-dm-mono, monospace)", color: "#9B998F" }}
          >
            {personal.location}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
