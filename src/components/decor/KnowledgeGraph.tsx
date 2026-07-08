"use client";

import { motion } from "framer-motion";

export function KnowledgeGraph() {
  const nodes = [
    { cx: 120, cy: 80, r: 4, delay: 0 },
    { cx: 280, cy: 60, r: 5, delay: 0.2 },
    { cx: 400, cy: 120, r: 4, delay: 0.4 },
    { cx: 200, cy: 180, r: 6, delay: 0.1 },
    { cx: 340, cy: 200, r: 4, delay: 0.3 },
    { cx: 480, cy: 160, r: 3, delay: 0.5 },
    { cx: 160, cy: 260, r: 4, delay: 0.15 },
    { cx: 420, cy: 280, r: 5, delay: 0.35 },
  ];

  const edges = [
    [0, 1], [1, 2], [0, 3], [1, 3], [1, 4], [2, 5], [3, 4], [3, 6], [4, 5], [4, 7], [5, 7],
  ];

  return (
    <svg
      viewBox="0 0 600 340"
      className="h-full w-full opacity-40"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFB200" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#FFB200" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFB200" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {edges.map(([from, to], i) => (
        <motion.line
          key={i}
          x1={nodes[from].cx}
          y1={nodes[from].cy}
          x2={nodes[to].cx}
          y2={nodes[to].cy}
          stroke="url(#edgeGrad)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: i * 0.08, ease: "easeOut" }}
        />
      ))}

      {nodes.map((node, i) => (
        <motion.g key={i}>
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={node.r * 3}
            fill="#FFB200"
            fillOpacity={0.05}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: node.delay }}
          />
          <motion.circle
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill="#FFB200"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.8 }}
            transition={{ duration: 0.5, delay: node.delay + 0.2 }}
          />
        </motion.g>
      ))}
    </svg>
  );
}
