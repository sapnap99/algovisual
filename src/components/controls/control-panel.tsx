"use client";

import { useSortingStore } from "@/store/sorting-store";
import { ALGORITHMS } from "@/algorithms/sorting/constants";
import { AlgorithmName } from "@/types/animation";
import {
  Play,
  Pause,
  RotateCcw,
  Shuffle,
  SkipForward,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export function ControlPanel() {
  const {
    algorithm,
    status,
    speed,
    arraySize,
    setAlgorithm,
    setSpeed,
    setArraySize,
    startSorting,
    pauseSorting,
    resumeSorting,
    resetSorting,
    stepForward,
    generateNewArray,
  } = useSortingStore();

  const [algoDropdownOpen, setAlgoDropdownOpen] = useState(false);
  const algoInfo = ALGORITHMS[algorithm];

  const canPlay = status === "idle" || status === "paused";
  const canPause = status === "playing";
  const canStep =
    (status === "idle" || status === "paused") &&
    useSortingStore.getState().steps.length > 0;

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Top row: Algorithm selector + playback controls */}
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
              className={`transition-transform ${algoDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {algoDropdownOpen && (
            <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[200px] shadow-2xl">
              {(Object.keys(ALGORITHMS) as AlgorithmName[]).map((name) => (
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
                  {ALGORITHMS[name].displayName}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Playback controls */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={generateNewArray}
            disabled={status === "playing"}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
            title="Shuffle"
          >
            <Shuffle size={18} />
          </button>

          <button
            onClick={resetSorting}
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
              onClick={status === "paused" ? resumeSorting : startSorting}
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-colors"
              title="Play"
            >
              <Play size={18} />
            </button>
          )}

          {canPause && (
            <button
              onClick={pauseSorting}
              className="p-2.5 bg-amber-600 hover:bg-amber-500 rounded-xl text-white transition-colors"
              title="Pause"
            >
              <Pause size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Second row: Sliders */}
      <div className="flex flex-wrap items-center gap-8">
        {/* Speed slider */}
        <div className="flex items-center gap-3 flex-1 min-w-[200px]">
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
              [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg
              [&::-webkit-slider-thumb]:shadow-indigo-500/30"
          />
          <span className="text-white/50 text-sm w-10 text-right">{speed}%</span>
        </div>

        {/* Array size slider */}
        <div className="flex items-center gap-3 flex-1 min-w-[200px]">
          <label className="text-white/50 text-sm whitespace-nowrap">
            Size
          </label>
          <input
            type="range"
            min={10}
            max={100}
            value={arraySize}
            onChange={(e) => setArraySize(Number(e.target.value))}
            disabled={status === "playing"}
            className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer disabled:opacity-30
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-500
              [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg
              [&::-webkit-slider-thumb]:shadow-indigo-500/30"
          />
          <span className="text-white/50 text-sm w-10 text-right">
            {arraySize}
          </span>
        </div>
      </div>

      {/* Complexity info */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
            Time Complexity
          </div>
          <div className="flex gap-4 text-sm">
            <span className="text-green-400">
              Best: {algoInfo.timeComplexity.best}
            </span>
            <span className="text-amber-400">
              Avg: {algoInfo.timeComplexity.average}
            </span>
            <span className="text-red-400">
              Worst: {algoInfo.timeComplexity.worst}
            </span>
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
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
            Stable
          </div>
          <div className="text-white text-sm">
            {algoInfo.stable ? "Yes" : "No"}
          </div>
        </div>
      </div>
    </div>
  );
}
