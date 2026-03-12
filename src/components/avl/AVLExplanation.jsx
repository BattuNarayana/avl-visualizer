import React, { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RotateCcw, AlertTriangle, CheckCircle2, Search, Trash, Plus, Info } from "lucide-react";

const stepIcons = {
  traverse: ArrowRight,
  insert: Plus,
  "balance-check": Info,
  case: AlertTriangle,
  rotation: RotateCcw,
  found: CheckCircle2,
  "not-found": Search,
  duplicate: Info,
  "delete-leaf": Trash,
  "delete-one-child": Trash,
  "delete-two-children": Trash,
};

const stepColors = {
  traverse: "border-blue-500/30 bg-blue-500/5",
  insert: "border-green-500/30 bg-green-500/5",
  "balance-check": "border-slate-400/30 bg-slate-400/5",
  case: "border-amber-500/30 bg-amber-500/5",
  rotation: "border-purple-500/30 bg-purple-500/5",
  found: "border-green-500/30 bg-green-500/5",
  "not-found": "border-red-500/30 bg-red-500/5",
  duplicate: "border-slate-400/30 bg-slate-400/5",
  "delete-leaf": "border-red-500/30 bg-red-500/5",
  "delete-one-child": "border-red-500/30 bg-red-500/5",
  "delete-two-children": "border-orange-500/30 bg-orange-500/5",
};

const stepIconColors = {
  traverse: "text-blue-400",
  insert: "text-green-400",
  "balance-check": "text-slate-400",
  case: "text-amber-400",
  rotation: "text-purple-400",
  found: "text-green-400",
  "not-found": "text-red-400",
  duplicate: "text-slate-400",
  "delete-leaf": "text-red-400",
  "delete-one-child": "text-red-400",
  "delete-two-children": "text-orange-400",
};

export default function AVLExplanation({ steps, currentStepIndex }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentStepIndex]);

  const visibleSteps = steps.slice(0, currentStepIndex + 1);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-indigo-300/70 uppercase tracking-wider">
          Step-by-Step Explanation
        </h3>
        {steps.length > 0 && (
          <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full">
            {Math.min(currentStepIndex + 1, steps.length)}/{steps.length}
          </span>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin"
        style={{ maxHeight: "320px" }}
      >
        {visibleSteps.length === 0 ? (
          <div className="text-center py-8 text-slate-500 text-sm">
            <p>Perform an operation to see</p>
            <p>the explanation here.</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {visibleSteps.map((step, idx) => {
              const Icon = stepIcons[step.type] || Info;
              const colorClass = stepColors[step.type] || "border-slate-500/30 bg-slate-500/5";
              const iconColor = stepIconColors[step.type] || "text-slate-400";
              const isCurrent = idx === currentStepIndex;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: isCurrent ? 1 : 0.5, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`flex gap-2.5 p-2.5 rounded-lg border ${colorClass} ${isCurrent ? "ring-1 ring-indigo-500/30" : ""}`}
                >
                  <div className={`mt-0.5 shrink-0 ${iconColor}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-indigo-200/80 uppercase tracking-wide mb-0.5">
                      {step.type === "balance-check" ? "Balance Check" : step.type.replace(/-/g, " ")}
                      {step.rotationType && ` — ${step.rotationType}`}
                      {step.case && ` — ${step.case}`}
                    </p>
                    <p className="text-xs text-slate-300/80 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}