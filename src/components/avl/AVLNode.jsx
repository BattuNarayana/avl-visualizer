import React from "react";
import { motion } from "framer-motion";
import { getBalanceFactor } from "./avlEngine";

const NODE_RADIUS = 22;

const getBFColor = (bf) => {
  if (Math.abs(bf) > 1) return "#ef4444";
  if (Math.abs(bf) === 1) return "#f59e0b";
  return "#22c55e";
};

export default function AVLNode({ node, highlighted, animationSpeed }) {
  const bf = getBalanceFactor(node);
  const isHighlighted = highlighted;
  const duration = Math.max(0.15, 0.5 / animationSpeed);

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: node.x,
        y: node.y,
      }}
      transition={{
        type: "spring",
        stiffness: 200 * animationSpeed,
        damping: 20,
        duration,
      }}
    >
      {/* Glow effect for highlighted nodes */}
      {isHighlighted && (
        <motion.circle
          cx={0}
          cy={0}
          r={NODE_RADIUS + 8}
          fill="none"
          stroke="#818cf8"
          strokeWidth={3}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0.3, 0.8, 0.3], scale: 1 }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}

      {/* Node circle */}
      <motion.circle
        cx={0}
        cy={0}
        r={NODE_RADIUS}
        fill={isHighlighted ? "#6366f1" : "#1e1b4b"}
        stroke={isHighlighted ? "#a5b4fc" : "#4338ca"}
        strokeWidth={2.5}
        animate={{
          fill: isHighlighted ? "#6366f1" : "#1e1b4b",
          stroke: isHighlighted ? "#a5b4fc" : "#4338ca",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Value text */}
      <text
        x={0}
        y={1}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontSize={14}
        fontWeight="700"
        fontFamily="Inter, system-ui, sans-serif"
        style={{ userSelect: "none" }}
      >
        {node.value}
      </text>

      {/* Balance factor badge */}
      <motion.circle
        cx={NODE_RADIUS - 2}
        cy={-NODE_RADIUS + 2}
        r={9}
        fill={getBFColor(bf)}
        stroke="#0f0a2e"
        strokeWidth={1.5}
      />
      <text
        x={NODE_RADIUS - 2}
        y={-NODE_RADIUS + 3}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="white"
        fontSize={9}
        fontWeight="700"
        fontFamily="Inter, system-ui, sans-serif"
        style={{ userSelect: "none" }}
      >
        {bf}
      </text>

      {/* Height label */}
      <text
        x={0}
        y={NODE_RADIUS + 14}
        textAnchor="middle"
        fill="#94a3b8"
        fontSize={9}
        fontFamily="Inter, system-ui, sans-serif"
        style={{ userSelect: "none" }}
      >
        h={node.height}
      </text>
    </motion.g>
  );
}