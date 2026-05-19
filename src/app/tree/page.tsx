"use client";

import { useState } from "react";
import { TreeCanvas } from "@/components/visualization/tree/tree-canvas";
import { UnionFindCanvas } from "@/components/visualization/tree/unionfind-canvas";
import { useTreeAnimation } from "@/hooks/use-tree-animation";
import { useTreeStore } from "@/store/tree-store";
import { TREE_ALGORITHMS, SAMPLE_VALUES } from "@/algorithms/tree/constants";
import { TreeAlgorithmType } from "@/types/tree";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  ChevronDown,
  Plus,
} from "lucide-react";

export default function TreePage() {
  useTreeAnimation();
  const {
    nodes,
    rootId,
    ufElements,
    algorithm,
    status,
    speed,
    highlightedNodeId,
    ufHighlightA,
    ufHighlightB,
    description,
    currentStep,
    steps,
    setAlgorithm,
    setSpeed,
    setSampleData,
    insertValue,
    ufUnion,
    ufReset,
    startAnimation,
    pauseAnimation,
    resumeAnimation,
    resetAnimation,
    stepForward,
  } = useTreeStore();

  const [algoDropdownOpen, setAlgoDropdownOpen] = useState(false);
  const [dataDropdownOpen, setDataDropdownOpen] = useState(false);
  const [insertValueStr, setInsertValueStr] = useState("");
  const [ufA, setUfA] = useState("0");
  const [ufB, setUfB] = useState("1");

  const algoInfo = TREE_ALGORITHMS[algorithm];
  const canPlay = status === "idle" || status === "paused";
  const canPause = status === "playing";

  const statusColors = {
    idle: "bg-white/10 text-white/50",
    playing: "bg-green-500/20 text-green-400",
    paused: "bg-amber-500/20 text-amber-400",
    completed: "bg-indigo-500/20 text-indigo-400",
  };

  const statusLabels = {
    idle: "Ready",
    playing: "Running",
    paused: "Paused",
    completed: "Completed",
  };

  const handleInsert = () => {
    const value = parseInt(insertValueStr);
    if (!isNaN(value)) {
      insertValue(value);
      setInsertValueStr("");
    }
  };

  const handleUFUnion = () => {
    const a = parseInt(ufA);
    const b = parseInt(ufB);
    if (!isNaN(a) && !isNaN(b)) {
      ufUnion(a, b);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Tree & Data Structure Visualizer
          </h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            {algoInfo.description}
          </p>
        </div>

        {/* Status bar */}
        <div className="w-full max-w-6xl mx-auto mb-6">
          <div className="flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3">
            <div className="flex items-center gap-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
              >
                {statusLabels[status]}
              </span>
              <span className="text-white/60 text-sm">
                Step {currentStep} / {steps.length}
              </span>
            </div>
            <div className="text-white/50 text-sm truncate max-w-[400px]">
              {description || "Click play to start animation"}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-4 mb-4">
          {algorithm !== "unionfind" ? (
            <>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-white/40 text-xs">Node</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-white/40 text-xs">Highlighted</span>
              </div>
              {algorithm === "avl" && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-white/40 text-xs">Unbalanced</span>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-white/40 text-xs">Root</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                <span className="text-white/40 text-xs">Element</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-white/40 text-xs">Selected</span>
              </div>
            </>
          )}
        </div>

        {/* Visualization area */}
        <div className="flex justify-center mb-8">
          {algorithm === "unionfind" ? (
            <UnionFindCanvas
              elements={ufElements}
              highlightA={ufHighlightA}
              highlightB={ufHighlightB}
            />
          ) : (
            <TreeCanvas
              nodes={nodes}
              rootId={rootId}
              highlightedNodeId={highlightedNodeId}
            />
          )}
        </div>

        {/* Control panel */}
        <div className="w-full max-w-6xl mx-auto">
          {/* Top row */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            {/* Algorithm selector */}
            <div className="relative">
              <button
                onClick={() => setAlgoDropdownOpen(!algoDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[180px]"
              >
                <span>{algoInfo.displayName}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    algoDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {algoDropdownOpen && (
                <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[200px] shadow-2xl">
                  {(
                    ["bst", "avl", "unionfind"] as TreeAlgorithmType[]
                  ).map((name) => (
                    <button
                      key={name}
                      onClick={() => {
                        setAlgorithm(name);
                        setAlgoDropdownOpen(false);
                      }}
                      className={`w-full px-4 py-3 text-left hover:bg-white/10 transition-colors ${
                        algorithm === name
                          ? "text-indigo-400 bg-indigo-500/10"
                          : "text-white/80"
                      }`}
                    >
                      {TREE_ALGORITHMS[name].displayName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sample data selector (for BST/AVL) */}
            {algorithm !== "unionfind" && (
              <div className="relative">
                <button
                  onClick={() => setDataDropdownOpen(!dataDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[160px]"
                >
                  <span>Sample Data</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      dataDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dataDropdownOpen && (
                  <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[180px] shadow-2xl">
                    {(
                      [
                        "small",
                        "medium",
                        "ascending",
                        "descending",
                      ] as (keyof typeof SAMPLE_VALUES)[]
                    ).map((key) => (
                      <button
                        key={key}
                        onClick={() => {
                          setSampleData(key);
                          setDataDropdownOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors text-white/80 capitalize"
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Insert value (for BST/AVL) */}
            {algorithm !== "unionfind" && (
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={insertValueStr}
                  onChange={(e) => setInsertValueStr(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleInsert()}
                  placeholder="Insert value"
                  className="w-32 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-white/30"
                />
                <button
                  onClick={handleInsert}
                  className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-colors"
                  title="Insert"
                >
                  <Plus size={18} />
                </button>
              </div>
            )}

            {/* Union-Find controls */}
            {algorithm === "unionfind" && (
              <div className="flex items-center gap-2">
                <select
                  value={ufA}
                  onChange={(e) => setUfA(e.target.value)}
                  className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                >
                  {ufElements.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.value}
                    </option>
                  ))}
                </select>
                <span className="text-white/40">∪</span>
                <select
                  value={ufB}
                  onChange={(e) => setUfB(e.target.value)}
                  className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm"
                >
                  {ufElements.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.value}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleUFUnion}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white text-sm transition-colors"
                >
                  Union
                </button>
                <button
                  onClick={() => ufReset(8)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white text-sm transition-colors"
                >
                  Reset
                </button>
              </div>
            )}

            {/* Playback controls */}
            <div className="flex items-center gap-2 ml-auto">
              <button
                onClick={resetAnimation}
                className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                title="Reset"
              >
                <RotateCcw size={18} />
              </button>

              <button
                onClick={stepForward}
                disabled={status === "playing" || status === "completed"}
                className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
                title="Step Forward"
              >
                <SkipForward size={18} />
              </button>

              {canPlay && (
                <button
                  onClick={
                    status === "paused" ? resumeAnimation : startAnimation
                  }
                  className="p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-colors"
                  title="Play"
                >
                  <Play size={18} />
                </button>
              )}

              {canPause && (
                <button
                  onClick={pauseAnimation}
                  className="p-2.5 bg-amber-600 hover:bg-amber-500 rounded-xl text-white transition-colors"
                  title="Pause"
                >
                  <Pause size={18} />
                </button>
              )}
            </div>
          </div>

          {/* Speed slider */}
          <div className="flex items-center gap-3 max-w-md mb-6">
            <label className="text-white/50 text-sm whitespace-nowrap">
              Speed
            </label>
            <input
              type="range"
              min={1}
              max={100}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500
                [&::-webkit-slider-thumb]:cursor-pointer"
            />
            <span className="text-white/50 text-sm w-10 text-right">
              {speed}%
            </span>
          </div>

          {/* Complexity info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                Search
              </div>
              <div className="text-white text-sm">
                {algoInfo.timeComplexity.search}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                Insert
              </div>
              <div className="text-white text-sm">
                {algoInfo.timeComplexity.insert}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                Space
              </div>
              <div className="text-white text-sm">
                {algoInfo.spaceComplexity}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
