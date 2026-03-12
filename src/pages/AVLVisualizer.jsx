import React, { useState, useCallback, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreePine, BookOpen } from "lucide-react";
import AVLCanvas from "../components/avl/AVLCanvas";
import AVLControls from "../components/avl/AVLControls";
import AVLExplanation from "../components/avl/AVLExplanation";
import AVLInfo from "../components/avl/AVLInfo";
import { insertNode, deleteNode, searchNode, cloneTree } from "../components/avl/avlEngine";

export default function AVLVisualizer() {
  const [root, setRoot] = useState(null);
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [highlightedNodes, setHighlightedNodes] = useState([]);
  const [speed, setSpeed] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef(null);
  const treeSnapshotsRef = useRef([]);

  const animateSteps = useCallback((allSteps, snapshots) => {
    setIsAnimating(true);
    let i = 0;

    const playStep = () => {
      if (i >= allSteps.length) {
        // Show final state
        setRoot(snapshots[snapshots.length - 1]);
        setHighlightedNodes([]);
        setCurrentStepIndex(allSteps.length - 1);
        setIsAnimating(false);
        return;
      }

      const step = allSteps[i];
      setCurrentStepIndex(i);
      setHighlightedNodes(step.highlightNodes || []);

      // Update tree to the snapshot at this step
      if (snapshots[i]) {
        setRoot(snapshots[i]);
      }

      i++;
      const delay = Math.max(80, 600 / speed);
      animationRef.current = setTimeout(playStep, delay);
    };

    playStep();
  }, [speed]);

  const handleInsert = useCallback((value) => {
    if (animationRef.current) clearTimeout(animationRef.current);

    const allSteps = [];
    const snapshots = [];

    // Clone tree and perform insert, capturing intermediate states
    let treeCopy = cloneTree(root);
    const newRoot = insertNode(treeCopy, value, allSteps);

    // Generate snapshots - for simplicity, use the same tree for traverse steps
    // and update on structural changes
    for (let i = 0; i < allSteps.length; i++) {
      snapshots.push(cloneTree(newRoot));
    }

    setSteps(allSteps);
    treeSnapshotsRef.current = snapshots;

    if (allSteps.length === 0) {
      setRoot(newRoot);
      return;
    }

    animateSteps(allSteps, snapshots);
  }, [root, animateSteps]);

  const handleDelete = useCallback((value) => {
    if (animationRef.current) clearTimeout(animationRef.current);

    const allSteps = [];
    let treeCopy = cloneTree(root);
    const newRoot = deleteNode(treeCopy, value, allSteps);

    const snapshots = [];
    for (let i = 0; i < allSteps.length; i++) {
      snapshots.push(cloneTree(newRoot));
    }

    setSteps(allSteps);
    treeSnapshotsRef.current = snapshots;

    if (allSteps.length === 0) {
      setRoot(newRoot);
      return;
    }

    animateSteps(allSteps, snapshots);
  }, [root, animateSteps]);

  const handleSearch = useCallback((value) => {
    if (animationRef.current) clearTimeout(animationRef.current);

    const allSteps = [];
    searchNode(root, value, allSteps);

    const snapshots = [];
    for (let i = 0; i < allSteps.length; i++) {
      snapshots.push(cloneTree(root));
    }

    setSteps(allSteps);
    treeSnapshotsRef.current = snapshots;

    if (allSteps.length === 0) return;

    animateSteps(allSteps, snapshots);
  }, [root, animateSteps]);

  const handleRandom = useCallback(() => {
    const value = Math.floor(Math.random() * 99) + 1;
    handleInsert(value);
  }, [handleInsert]);

  const handleClear = useCallback(() => {
    if (animationRef.current) clearTimeout(animationRef.current);
    setRoot(null);
    setSteps([]);
    setCurrentStepIndex(-1);
    setHighlightedNodes([]);
    setIsAnimating(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-indigo-500/10 bg-slate-950/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <TreePine className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">AVL Tree Visualizer</h1>
              <p className="text-[11px] text-slate-500 font-medium">Interactive self-balancing BST</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Panel - Controls */}
          <div className="lg:col-span-3 space-y-5">
            <div className="bg-slate-900/50 backdrop-blur rounded-2xl border border-indigo-500/10 p-5">
              <h2 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                Controls
              </h2>
              <AVLControls
                onInsert={handleInsert}
                onDelete={handleDelete}
                onSearch={handleSearch}
                onRandom={handleRandom}
                onClear={handleClear}
                speed={speed}
                onSpeedChange={setSpeed}
                isAnimating={isAnimating}
              />
            </div>
          </div>

          {/* Center - Canvas */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-[520px]">
              <AVLCanvas
                root={root}
                highlightedNodes={highlightedNodes}
                animationSpeed={speed}
              />
            </div>
          </div>

          {/* Right Panel - Explanation */}
          <div className="lg:col-span-3">
            <div className="bg-slate-900/50 backdrop-blur rounded-2xl border border-indigo-500/10 p-5 h-full">
              <Tabs defaultValue="steps" className="h-full flex flex-col">
                <TabsList className="bg-slate-800/50 border border-indigo-500/10 mb-4">
                  <TabsTrigger value="steps" className="text-xs data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                    Steps
                  </TabsTrigger>
                  <TabsTrigger value="info" className="text-xs data-[state=active]:bg-indigo-600 data-[state=active]:text-white">
                    <BookOpen className="w-3 h-3 mr-1" />
                    Learn
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="steps" className="flex-1 mt-0">
                  <AVLExplanation steps={steps} currentStepIndex={currentStepIndex} />
                </TabsContent>
                <TabsContent value="info" className="flex-1 mt-0">
                  <AVLInfo />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}