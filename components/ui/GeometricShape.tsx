"use client";

import { motion } from "framer-motion";

interface GeometricShapeProps {
  variant: "circle" | "arc" | "grid" | "cross" | "dots" | "line-mesh" | "rings";
  size?: number;
  color?: string;
  className?: string;
  animate?: boolean;
}

export default function GeometricShape({
  variant,
  size = 200,
  color = "currentColor",
  className = "",
  animate = true,
}: GeometricShapeProps) {
  const strokeW = 0.5;

  const shapes = {
    circle: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          stroke={color}
          strokeWidth={strokeW}
          initial={animate ? { pathLength: 0, opacity: 0 } : {}}
          animate={animate ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="28"
          stroke={color}
          strokeWidth={strokeW}
          strokeDasharray="2 4"
          initial={animate ? { rotate: 0, opacity: 0 } : {}}
          animate={animate ? { rotate: 360, opacity: 0.5 } : {}}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            opacity: { duration: 1, delay: 1 },
          }}
          style={{ transformOrigin: "50px 50px" }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="6"
          fill={color}
          initial={animate ? { scale: 0, opacity: 0 } : {}}
          animate={animate ? { scale: 1, opacity: 0.4 } : {}}
          transition={{ duration: 0.6, delay: 1.5 }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    ),

    arc: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        <motion.path
          d="M 10 90 A 60 60 0 0 1 90 10"
          stroke={color}
          strokeWidth={strokeW}
          fill="none"
          initial={animate ? { pathLength: 0 } : {}}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
        <motion.path
          d="M 20 90 A 50 50 0 0 1 90 20"
          stroke={color}
          strokeWidth={strokeW}
          fill="none"
          opacity={0.4}
          initial={animate ? { pathLength: 0 } : {}}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        />
        <motion.circle
          cx="10"
          cy="90"
          r="2"
          fill={color}
          initial={animate ? { scale: 0 } : {}}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 1.8 }}
        />
        <motion.circle
          cx="90"
          cy="10"
          r="2"
          fill={color}
          initial={animate ? { scale: 0 } : {}}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 2 }}
        />
      </svg>
    ),

    grid: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        {[0, 25, 50, 75, 100].map((x) => (
          <motion.line
            key={`v${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={100}
            stroke={color}
            strokeWidth={strokeW}
            initial={animate ? { pathLength: 0, opacity: 0 } : {}}
            animate={animate ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 1, delay: x / 250, ease: "easeOut" }}
          />
        ))}
        {[0, 25, 50, 75, 100].map((y) => (
          <motion.line
            key={`h${y}`}
            x1={0}
            y1={y}
            x2={100}
            y2={y}
            stroke={color}
            strokeWidth={strokeW}
            initial={animate ? { pathLength: 0, opacity: 0 } : {}}
            animate={animate ? { pathLength: 1, opacity: 0.3 } : {}}
            transition={{ duration: 1, delay: y / 250 + 0.3, ease: "easeOut" }}
          />
        ))}
      </svg>
    ),

    cross: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        <motion.line
          x1="50"
          y1="5"
          x2="50"
          y2="95"
          stroke={color}
          strokeWidth={strokeW}
          initial={animate ? { pathLength: 0 } : {}}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.line
          x1="5"
          y1="50"
          x2="95"
          y2="50"
          stroke={color}
          strokeWidth={strokeW}
          initial={animate ? { pathLength: 0 } : {}}
          animate={animate ? { pathLength: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        />
        <motion.circle
          cx="50"
          cy="50"
          r="3"
          fill={color}
          opacity={0.6}
          initial={animate ? { scale: 0 } : {}}
          animate={animate ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>
    ),

    dots: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        {[20, 50, 80].flatMap((x) =>
          [20, 50, 80].map((y) => (
            <motion.circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r="1.5"
              fill={color}
              initial={animate ? { scale: 0, opacity: 0 } : {}}
              animate={animate ? { scale: 1, opacity: 0.4 } : {}}
              transition={{
                duration: 0.4,
                delay: (x + y) / 200 + 0.2,
                ease: "easeOut",
              }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          ))
        )}
      </svg>
    ),

    "line-mesh": (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        {[[10, 10, 90, 50], [10, 10, 50, 90], [90, 50, 50, 90], [90, 10, 10, 90], [10, 10, 90, 10], [10, 90, 90, 90]].map(
          ([x1, y1, x2, y2], i) => (
            <motion.line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={strokeW}
              opacity={0.25}
              initial={animate ? { pathLength: 0 } : {}}
              animate={animate ? { pathLength: 1 } : {}}
              transition={{ duration: 1.5, delay: i * 0.15, ease: "easeOut" }}
            />
          )
        )}
      </svg>
    ),

    rings: (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        className={className}
      >
        {[45, 35, 22, 10].map((r, i) => (
          <motion.circle
            key={r}
            cx="50"
            cy="50"
            r={r}
            stroke={color}
            strokeWidth={strokeW}
            opacity={0.15 + i * 0.1}
            initial={animate ? { scale: 0, opacity: 0 } : {}}
            animate={animate ? { scale: 1, opacity: 0.15 + i * 0.1 } : {}}
            transition={{ duration: 1.2, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "50px 50px" }}
          />
        ))}
      </svg>
    ),
  };

  return shapes[variant] || null;
}
