"use client";

import { SortingBars } from "@/components/visualization/sorting-bars";
import { Legend } from "@/components/visualization/legend";
import { ControlPanel } from "@/components/controls/control-panel";
import { StatusBar } from "@/components/controls/status-bar";
import { useAnimationLoop } from "@/hooks/use-animation-loop";
import { ALGORITHMS } from "@/algorithms/sorting/constants";
import { useSortingStore } from "@/store/sorting-store";

export default function SortingPage() {
  useAnimationLoop();
  const { algorithm } = useSortingStore();
  const algoInfo = ALGORITHMS[algorithm];

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Sorting Algorithm Visualizer
          </h1>
          <p className="text-white/40 max-w-2xl mx-auto">
            {algoInfo.description}
          </p>
        </div>

        {/* Status bar */}
        <StatusBar />

        {/* Visualization area */}
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 mb-6">
          <Legend />
          <SortingBars />
        </div>

        {/* Control panel */}
        <ControlPanel />
      </div>
    </main>
  );
}
