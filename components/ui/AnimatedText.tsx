"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  splitBy?: "words" | "chars" | "lines";
}

function splitWords(text: string) {
  return text.split(" ").map((word, i) => ({ word, key: i }));
}

export default function AnimatedText({
  text,
  className = "",
  delay = 0,
  once = true,
  as: Tag = "div",
  splitBy = "words",
}: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-10% 0px" });

  const words = splitWords(text);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: splitBy === "chars" ? 0.025 : 0.06,
        delayChildren: delay,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ display: "block" }}
        aria-label={text}
      >
        {words.map(({ word, key }) => (
          <span
            key={key}
            style={{ display: "inline-block", overflow: "hidden" }}
          >
            <motion.span
              variants={wordVariants}
              style={{ display: "inline-block" }}
            >
              {word}
            </motion.span>
            {key < words.length - 1 && (
              <span style={{ display: "inline-block" }}>&nbsp;</span>
            )}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
