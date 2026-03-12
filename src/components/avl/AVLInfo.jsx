import React from "react";

export default function AVLInfo() {
  return (
    <div className="space-y-4 text-xs text-slate-400 leading-relaxed">
      <div>
        <h4 className="text-indigo-300 font-semibold text-sm mb-1.5">What is an AVL Tree?</h4>
        <p>
          An AVL tree is a <span className="text-white font-medium">self-balancing Binary Search Tree</span> where
          the difference in heights of left and right subtrees (balance factor) is at most <span className="text-white font-medium">1</span> for
          every node.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900/50 rounded-lg p-2.5 border border-indigo-500/10">
          <p className="text-indigo-300 font-semibold mb-1">🔄 LL Rotation</p>
          <p className="text-[11px]">Left subtree of left child is too tall. Single right rotation fixes it.</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-2.5 border border-indigo-500/10">
          <p className="text-indigo-300 font-semibold mb-1">🔄 RR Rotation</p>
          <p className="text-[11px]">Right subtree of right child is too tall. Single left rotation fixes it.</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-2.5 border border-indigo-500/10">
          <p className="text-indigo-300 font-semibold mb-1">🔄 LR Rotation</p>
          <p className="text-[11px]">Right subtree of left child is too tall. Left then right rotation fixes it.</p>
        </div>
        <div className="bg-slate-900/50 rounded-lg p-2.5 border border-indigo-500/10">
          <p className="text-indigo-300 font-semibold mb-1">🔄 RL Rotation</p>
          <p className="text-[11px]">Left subtree of right child is too tall. Right then left rotation fixes it.</p>
        </div>
      </div>

      <div className="bg-slate-900/50 rounded-lg p-3 border border-indigo-500/10">
        <p className="text-indigo-300 font-semibold mb-1">⏱️ Time Complexity</p>
        <div className="grid grid-cols-3 gap-2 mt-2">
          <div className="text-center">
            <p className="text-white font-bold text-sm">O(log n)</p>
            <p className="text-[10px] text-slate-500">Search</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-sm">O(log n)</p>
            <p className="text-[10px] text-slate-500">Insert</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-sm">O(log n)</p>
            <p className="text-[10px] text-slate-500">Delete</p>
          </div>
        </div>
      </div>
    </div>
  );
}