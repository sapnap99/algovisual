"use client";

import { GraphCanvas } from "@/components/visualization/graph/graph-canvas";
import { GraphControlPanel } from "@/components/controls/graph-control-panel";
import { useGraphAnimation } from "@/hooks/use-graph-animation";
import { useGraphStore } from "@/store/graph-store";
import { GRAPH_ALGORITHMS } from "@/algorithms/graph/constants";

export default function GraphPage() {
  useGraphAnimation();
  const {
    nodes,
    edges,
    algorithm,
    status,
    visitedNodes,
    currentNode,
    exploringEdge,
    path,
    description,
    currentStep,
    steps,
  } = useGraphStore();

  const algoInfo = GRAPH_ALGORITHMS[algorithm];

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

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Graph Traversal Visualizer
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
              <span className="text-white/40 text-sm">
                Visited: {visitedNodes.size} / {nodes.length}
              </span>
            </div>
            <div className="text-white/50 text-sm truncate max-w-[400px]">
              {description || "Click play to start traversal"}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-4 mb-4">
          {[
            { color: "bg-white/10 border-white/20", label: "Unvisited" },
            { color: "bg-indigo-500 border-indigo-400", label: "Visited" },
            { color: "bg-amber-500 border-amber-400", label: "Current" },
            { color: "bg-green-500 border-green-400", label: "On Path" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full border ${item.color}`} />
              <span className="text-white/40 text-xs">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Visualization area */}
        <div className="flex justify-center mb-8">
          <GraphCanvas
            nodes={nodes}
            edges={edges}
            visitedNodes={visitedNodes}
            currentNode={currentNode}
            exploringEdge={exploringEdge}
            path={path}
          />
        </div>

        {/* Control panel */}
        <GraphControlPanel />
      </div>
    </main>
  );
}
