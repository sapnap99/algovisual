"use client";

import { useState } from "react";
import { DPTable } from "@/components/visualization/dp/dp-table";
import { useDPAnimation } from "@/hooks/use-dp-animation";
import { useDPStore } from "@/store/dp-store";
import { DP_ALGORITHMS } from "@/algorithms/dp/constants";
import { DPAlgorithmType } from "@/types/dp";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  ChevronDown,
} from "lucide-react";

export default function DPPage() {
  useDPAnimation();
  const {
    cells,
    algorithm,
    status,
    speed,
    currentStep,
    steps,
    result,
    description,
    fibN,
    knapsackWeights,
    knapsackValues,
    knapsackCapacity,
    lcsStr1,
    lcsStr2,
    lisArr,
    edStr1,
    edStr2,
    setAlgorithm,
    setSpeed,
    setFibN,
    setKnapsackData,
    setLCSData,
    setLISData,
    setEditDistanceData,
    runAlgorithm,
    pauseAnimation,
    resumeAnimation,
    resetAnimation,
    stepForward,
  } = useDPStore();

  const [algoDropdownOpen, setAlgoDropdownOpen] = useState(false);
  const algoInfo = DP_ALGORITHMS[algorithm];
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

  // Row/col labels for different algorithms
  const getRowLabels = (): string[] | undefined => {
    if (algorithm === "lcs" || algorithm === "edit-distance") {
      const str = algorithm === "lcs" ? lcsStr1 : edStr1;
      return ["", ...str.split("")];
    }
    if (algorithm === "knapsack") {
      return ["", ...knapsackWeights.map((_, i) => `I${i + 1}`)];
    }
    return undefined;
  };

  const getColLabels = (): string[] | undefined => {
    if (algorithm === "lcs" || algorithm === "edit-distance") {
      const str = algorithm === "lcs" ? lcsStr2 : edStr2;
      return ["", ...str.split("")];
    }
    if (algorithm === "knapsack") {
      return Array.from({ length: knapsackCapacity + 1 }, (_, i) =>
        i.toString()
      );
    }
    if (algorithm === "fibonacci") {
      return Array.from({ length: fibN + 1 }, (_, i) => `F(${i})`);
    }
    if (algorithm === "lis") {
      return lisArr.map((v) => v.toString());
    }
    return undefined;
  };

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Dynamic Programming Visualizer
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
              {description || "Click run to start"}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-white/10 border border-white/20" />
            <span className="text-white/40 text-xs">Unvisited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-amber-500/30 border border-amber-500" />
            <span className="text-white/40 text-xs">Computing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500/30 border border-green-500" />
            <span className="text-white/40 text-xs">Path/Result</span>
          </div>
        </div>

        {/* Visualization area */}
        <div className="flex justify-center mb-8 bg-white/[0.02] border border-white/5 rounded-2xl p-6">
          <DPTable
            cells={cells}
            type={algorithm === "fibonacci" || algorithm === "lis" ? "fibonacci" : algorithm === "edit-distance" ? "lcs" : algorithm}
            rowLabels={getRowLabels()}
            colLabels={getColLabels()}
          />
        </div>

        {/* Result display */}
        {result !== undefined && status === "completed" && (
          <div className="w-full max-w-6xl mx-auto mb-6">
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center">
              <span className="text-green-400 font-semibold">
                Result: {typeof result === "number" ? result : result.join(", ")}
              </span>
            </div>
          </div>
        )}

        {/* Control panel */}
        <div className="w-full max-w-6xl mx-auto">
          {/* Top row */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            {/* Algorithm selector */}
            <div className="relative">
              <button
                onClick={() => setAlgoDropdownOpen(!algoDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[200px]"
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
                <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[240px] shadow-2xl">
                  {(
                    ["fibonacci", "knapsack", "lcs", "lis", "edit-distance"] as DPAlgorithmType[]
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
                      {DP_ALGORITHMS[name].displayName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Algorithm-specific inputs */}
            {algorithm === "fibonacci" && (
              <div className="flex items-center gap-2">
                <label className="text-white/50 text-sm">N:</label>
                <input
                  type="number"
                  min={1}
                  max={15}
                  value={fibN}
                  onChange={(e) => setFibN(Number(e.target.value))}
                  disabled={status === "playing"}
                  className="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
                />
              </div>
            )}

            {(algorithm === "lcs" || algorithm === "edit-distance") && (
              <>
                <div className="flex items-center gap-2">
                  <label className="text-white/50 text-sm">String 1:</label>
                  <input
                    type="text"
                    value={algorithm === "lcs" ? lcsStr1 : edStr1}
                    onChange={(e) =>
                      algorithm === "lcs"
                        ? setLCSData(e.target.value, lcsStr2)
                        : setEditDistanceData(e.target.value, edStr2)
                    }
                    disabled={status === "playing"}
                    className="w-32 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-white/50 text-sm">String 2:</label>
                  <input
                    type="text"
                    value={algorithm === "lcs" ? lcsStr2 : edStr2}
                    onChange={(e) =>
                      algorithm === "lcs"
                        ? setLCSData(lcsStr1, e.target.value)
                        : setEditDistanceData(edStr1, e.target.value)
                    }
                    disabled={status === "playing"}
                    className="w-32 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
                  />
                </div>
              </>
            )}

            {algorithm === "knapsack" && (
              <div className="flex items-center gap-2">
                <label className="text-white/50 text-sm">Capacity:</label>
                <input
                  type="number"
                  min={1}
                  value={knapsackCapacity}
                  onChange={(e) =>
                    setKnapsackData(
                      knapsackWeights,
                      knapsackValues,
                      Number(e.target.value)
                    )
                  }
                  disabled={status === "playing"}
                  className="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
                />
              </div>
            )}

            {algorithm === "lis" && (
              <div className="flex items-center gap-2">
                <label className="text-white/50 text-sm">Array:</label>
                <input
                  type="text"
                  value={lisArr.join(", ")}
                  onChange={(e) => {
                    const arr = e.target.value
                      .split(",")
                      .map((s) => parseInt(s.trim()))
                      .filter((n) => !isNaN(n));
                    setLISData(arr);
                  }}
                  disabled={status === "playing"}
                  className="w-48 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
                  placeholder="10, 22, 9, 33, 21, 50"
                />
              </div>
            )}

            {/* Run button */}
            <button
              onClick={runAlgorithm}
              disabled={status === "playing"}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white font-medium transition-colors disabled:opacity-30"
            >
              Run
            </button>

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

              {canPlay && steps.length > 0 && (
                <button
                  onClick={
                    status === "paused" ? resumeAnimation : runAlgorithm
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                Time Complexity
              </div>
              <div className="text-white text-sm">
                {algoInfo.timeComplexity}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                Space Complexity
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
