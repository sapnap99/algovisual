import { DPAnimationStep, DPCell } from "@/types/dp";

function cloneCells(cells: DPCell[]): DPCell[] {
  return cells.map((c) => ({ ...c }));
}

export function lis(arr: number[]): DPAnimationStep[] {
  const steps: DPAnimationStep[] = [];
  const n = arr.length;

  if (n === 0) return steps;

  // Create cells for visualization (1D array)
  const cells: DPCell[] = [];
  for (let i = 0; i < n; i++) {
    cells.push({
      row: 0,
      col: i,
      value: 1, // Each element is LIS of length 1 by itself
      highlighted: false,
      path: false,
    });
  }

  steps.push({
    type: "compute",
    cells: cloneCells(cells),
    description: `Finding LIS of [${arr.join(", ")}]`,
  });

  // Initialize all cells to 1
  steps.push({
    type: "compute",
    cells: cloneCells(cells),
    description: `Initialize: Each element has LIS length 1`,
  });

  // Compute LIS
  let maxLength = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      // Highlight cells being compared
      cells[i].highlighted = true;
      cells[j].highlighted = true;

      steps.push({
        type: "highlight",
        cells: cloneCells(cells),
        description: `Comparing ${arr[i]} with ${arr[j]}`,
      });

      if (arr[j] < arr[i] && cells[j].value + 1 > cells[i].value) {
        cells[i].value = cells[j].value + 1;
        maxLength = Math.max(maxLength, cells[i].value);

        steps.push({
          type: "compute",
          cells: cloneCells(cells),
          description: `${arr[j]} < ${arr[i]}, LIS[${i}] = ${cells[i].value}`,
        });
      }

      cells[i].highlighted = false;
      cells[j].highlighted = false;
    }
  }

  // Find and mark the LIS path
  let maxIdx = 0;
  for (let i = 1; i < n; i++) {
    if (cells[i].value > cells[maxIdx].value) {
      maxIdx = i;
    }
  }

  // Backtrack to find the actual sequence
  const lisSequence: number[] = [maxIdx];
  cells[maxIdx].path = true;
  let currentLen = cells[maxIdx].value;

  for (let i = maxIdx - 1; i >= 0; i--) {
    if (cells[i].value === currentLen - 1) {
      lisSequence.unshift(i);
      cells[i].path = true;
      currentLen--;
    }
  }

  steps.push({
    type: "path",
    cells: cloneCells(cells),
    description: `LIS: [${lisSequence.map((i) => arr[i]).join(", ")}] (length: ${maxLength})`,
    result: lisSequence.map((i) => arr[i]),
  });

  return steps;
}
