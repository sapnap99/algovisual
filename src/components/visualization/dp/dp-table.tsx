"use client";

import { DPCell } from "@/types/dp";

interface DPTableProps {
  cells: DPCell[];
  type: "fibonacci" | "knapsack" | "lcs";
  rowLabels?: string[];
  colLabels?: string[];
}

export function DPTable({ cells, type, rowLabels, colLabels }: DPTableProps) {
  if (cells.length === 0) return null;

  const maxRow = Math.max(...cells.map((c) => c.row));
  const maxCol = Math.max(...cells.map((c) => c.col));

  // Get cell value at position
  const getCell = (row: number, col: number): DPCell | undefined => {
    return cells.find((c) => c.row === row && c.col === col);
  };

  if (type === "fibonacci") {
    // 1D visualization for Fibonacci
    return (
      <div className="flex flex-wrap justify-center gap-2">
        {cells.map((cell) => (
          <div
            key={`${cell.row}-${cell.col}`}
            className={`flex flex-col items-center`}
          >
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-lg border text-white font-semibold transition-all duration-200 ${
                cell.path
                  ? "bg-green-500/30 border-green-500 shadow-lg shadow-green-500/20"
                  : cell.highlighted
                  ? "bg-amber-500/30 border-amber-500 shadow-lg shadow-amber-500/20"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {cell.value}
            </div>
            <span className="text-white/30 text-xs mt-1">F({cell.col})</span>
          </div>
        ))}
      </div>
    );
  }

  // 2D table for Knapsack and LCS
  return (
    <div className="overflow-x-auto">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="p-1"></th>
            {Array.from({ length: maxCol + 1 }, (_, j) => (
              <th key={j} className="p-1">
                <div className="w-12 h-8 flex items-center justify-center text-white/40 text-xs">
                  {colLabels?.[j] ?? j}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: maxRow + 1 }, (_, i) => (
            <tr key={i}>
              <td className="p-1">
                <div className="w-12 h-12 flex items-center justify-center text-white/40 text-xs">
                  {rowLabels?.[i] ?? i}
                </div>
              </td>
              {Array.from({ length: maxCol + 1 }, (_, j) => {
                const cell = getCell(i, j);
                return (
                  <td key={j} className="p-1">
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-lg border text-white font-semibold transition-all duration-200 text-sm ${
                        cell?.path
                          ? "bg-green-500/30 border-green-500 shadow-lg shadow-green-500/20"
                          : cell?.highlighted
                          ? "bg-amber-500/30 border-amber-500 shadow-lg shadow-amber-500/20"
                          : "bg-white/5 border-white/10"
                      }`}
                    >
                      {cell?.value ?? ""}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
