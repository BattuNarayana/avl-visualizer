import React, { useMemo } from "react";
import { motion } from "framer-motion";
import AVLNode from "./AVLNode";
import { computePositions, computeEdges } from "./avlEngine";

export default function AVLCanvas({ root, highlightedNodes, animationSpeed }) {
  const nodes = useMemo(() => (root ? computePositions(root) : []), [root]);
  const edges = useMemo(() => (root ? computeEdges(root) : []), [root]);
  const duration = Math.max(0.15, 0.4 / animationSpeed);

  // Calculate viewBox based on node positions
  const viewBox = useMemo(() => {
    if (nodes.length === 0) return "0 0 1000 400";
    const xs = nodes.map((n) => n.x);
    const ys = nodes.map((n) => n.y);
    const minX = Math.min(...xs) - 60;
    const maxX = Math.max(...xs) + 60;
    const minY = Math.min(...ys) - 50;
    const maxY = Math.max(...ys) + 50;
    const width = Math.max(maxX - minX, 300);
    const height = Math.max(maxY - minY, 200);
    return `${minX} ${minY} ${width} ${height}`;
  }, [nodes]);

  return (
    <div className="w-full h-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-indigo-950/50 to-slate-950 border border-indigo-500/10">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle, #818cf8 1px, transparent 1px)`,
        backgroundSize: '30px 30px'
      }} />

      {nodes.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#818cf8" strokeWidth="1.5">
                <circle cx="12" cy="6" r="3" />
                <circle cx="6" cy="16" r="3" />
                <circle cx="18" cy="16" r="3" />
                <line x1="10" y1="8.5" x2="7.5" y2="13.5" />
                <line x1="14" y1="8.5" x2="16.5" y2="13.5" />
              </svg>
            </div>
            <p className="text-indigo-300/60 text-sm font-medium">Insert a value to begin</p>
          </div>
        </div>
      ) : (
        <svg
          viewBox={viewBox}
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#4338ca" />
            </marker>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Edges */}
          {edges.map((edge, i) => (
            <motion.line
              key={`${edge.from.value}-${edge.to.value}-${i}`}
              initial={{ opacity: 0 }}
              animate={{
                x1: edge.from.x,
                y1: edge.from.y + 22,
                x2: edge.to.x,
                y2: edge.to.y - 22,
                opacity: 1,
              }}
              transition={{ duration, type: "spring", stiffness: 150 * animationSpeed, damping: 20 }}
              stroke={
                highlightedNodes.includes(edge.from.value) && highlightedNodes.includes(edge.to.value)
                  ? "#818cf8"
                  : "#312e81"
              }
              strokeWidth={highlightedNodes.includes(edge.from.value) && highlightedNodes.includes(edge.to.value) ? 2.5 : 1.5}
              strokeLinecap="round"
            />
          ))}

          {/* Nodes */}
          {nodes.map((node) => (
            <AVLNode
              key={node.id}
              node={node}
              highlighted={highlightedNodes.includes(node.value)}
              animationSpeed={animationSpeed}
            />
          ))}
        </svg>
      )}

      {/* Legend */}
      {nodes.length > 0 && (
        <div className="absolute bottom-3 left-3 flex items-center gap-3 text-[10px] text-indigo-300/50">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500" /> Balanced
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> ±1
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Unbalanced
          </div>
        </div>
      )}
    </div>
  );
}