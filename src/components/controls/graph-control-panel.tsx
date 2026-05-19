"use client";

import { useGraphStore } from "@/store/graph-store";
import { GRAPH_ALGORITHMS } from "@/algorithms/graph/constants";
import { GraphAlgorithmType } from "@/types/graph";
import { SAMPLE_GRAPHS } from "@/algorithms/graph/constants";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export function GraphControlPanel() {
  const {
    algorithm,
    status,
    speed,
    startNode,
    endNode,
    nodes,
    setAlgorithm,
    setSpeed,
    setStartNode,
    setEndNode,
    setGraph,
    startTraversal,
    pauseTraversal,
    resumeTraversal,
    resetTraversal,
    stepForward,
  } = useGraphStore();

  const [algoDropdownOpen, setAlgoDropdownOpen] = useState(false);
  const [graphDropdownOpen, setGraphDropdownOpen] = useState(false);
  const algoInfo = GRAPH_ALGORITHMS[algorithm];

  const canPlay = status === "idle" || status === "paused";
  const canPause = status === "playing";
  const isPathfinding = algorithm === "dijkstra" || algorithm === "astar" || algorithm === "bellman-ford";

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Top row: Algorithm selector + playback controls */}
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
            <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[220px] shadow-2xl max-h-[300px] overflow-y-auto">
              {(["bfs", "dfs", "dijkstra", "astar", "bellman-ford", "topological"] as GraphAlgorithmType[]).map((name) => (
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
                  {GRAPH_ALGORITHMS[name].displayName}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Graph size selector */}
        <div className="relative">
          <button
            onClick={() => setGraphDropdownOpen(!graphDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-colors min-w-[140px]"
          >
            <span>Graph Size</span>
            <ChevronDown
              size={16}
              className={`transition-transform ${
                graphDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {graphDropdownOpen && (
            <div className="absolute top-full mt-2 left-0 bg-[#0a0a0f] border border-white/10 rounded-xl overflow-hidden z-50 min-w-[160px] shadow-2xl">
              {(["small", "medium"] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    setGraph(key);
                    setGraphDropdownOpen(false);
                  }}
                  className="w-full px-4 py-3 text-left hover:bg-white/10 transition-colors text-white/80 capitalize"
                >
                  {key} ({SAMPLE_GRAPHS[key].nodes.length} nodes)
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Start node selector */}
        <div className="flex items-center gap-2">
          <label className="text-white/50 text-sm">Start:</label>
          <select
            value={startNode}
            onChange={(e) => setStartNode(Number(e.target.value))}
            disabled={status === "playing"}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.id}
              </option>
            ))}
          </select>
        </div>

        {/* End node selector (for pathfinding) */}
        {isPathfinding && (
          <div className="flex items-center gap-2">
            <label className="text-white/50 text-sm">End:</label>
            <select
              value={endNode}
              onChange={(e) => setEndNode(Number(e.target.value))}
              disabled={status === "playing"}
              className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm disabled:opacity-30"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.id}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Playback controls */}
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={resetTraversal}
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
                status === "paused" ? resumeTraversal : startTraversal
              }
              className="p-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-colors"
              title="Play"
            >
              <Play size={18} />
            </button>
          )}

          {canPause && (
            <button
              onClick={pauseTraversal}
              className="p-2.5 bg-amber-600 hover:bg-amber-500 rounded-xl text-white transition-colors"
              title="Pause"
            >
              <Pause size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Speed slider */}
      <div className="flex items-center gap-3 max-w-md">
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

      {/* Complexity info */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
            Time Complexity
          </div>
          <div className="text-white text-sm">{algoInfo.timeComplexity}</div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
          <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
            Space Complexity
          </div>
          <div className="text-white text-sm">{algoInfo.spaceComplexity}</div>
        </div>
      </div>
    </div>
  );
}
