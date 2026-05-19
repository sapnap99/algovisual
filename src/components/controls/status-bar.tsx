"use client";

import { useSortingStore } from "@/store/sorting-store";

export function StatusBar() {
  const { status, description, currentStep, steps } = useSortingStore();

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
    <div className="w-full max-w-5xl mx-auto mb-6">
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
          {description || "Click play to start visualization"}
        </div>
      </div>
    </div>
  );
}
