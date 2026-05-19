import { DPAnimationStep, DPCell } from "@/types/dp";

function cloneCells(cells: DPCell[]): DPCell[] {
  return cells.map((c) => ({ ...c }));
}

export function knapsack(
  weights: number[],
  values: number[],
  capacity: number
): DPAnimationStep[] {
  const steps: DPAnimationStep[] = [];
  const n = weights.length;

  // Create DP table
  const cells: DPCell[] = [];

  for (let i = 0; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      cells.push({
        row: i,
        col: w,
        value: 0,
        highlighted: false,
        path: false,
      });
    }
  }

  const getCell = (row: number, col: number): DPCell | undefined => {
    return cells.find((c) => c.row === row && c.col === col);
  };

  steps.push({
    type: "compute",
    cells: cloneCells(cells),
    description: `Initializing DP table for ${n} items with capacity ${capacity}`,
  });

  // Fill the table
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      const currentCell = getCell(i, w)!;
      const itemWeight = weights[i - 1];
      const itemValue = values[i - 1];

      // Don't include item
      const withoutItem = getCell(i - 1, w)!.value;

      // Include item (if it fits)
      let withItem = 0;
      if (itemWeight <= w) {
        withItem = itemValue + getCell(i - 1, w - itemWeight)!.value;
      }

      // Highlight cells being compared
      const aboveCell = getCell(i - 1, w);
      if (aboveCell) aboveCell.highlighted = true;

      if (itemWeight <= w) {
        const diagonalCell = getCell(i - 1, w - itemWeight);
        if (diagonalCell) diagonalCell.highlighted = true;
      }

      steps.push({
        type: "highlight",
        cells: cloneCells(cells),
        description: `Item ${i} (w=${itemWeight}, v=${itemValue}): without=${withoutItem}, with=${withItem}`,
      });

      // Take max
      currentCell.value = Math.max(withoutItem, withItem);

      // Reset highlights
      cells.forEach((c) => (c.highlighted = false));
      currentCell.highlighted = true;

      steps.push({
        type: "compute",
        cells: cloneCells(cells),
        description: `dp[${i}][${w}] = ${currentCell.value}`,
      });

      currentCell.highlighted = false;
    }
  }

  // Backtrack to find selected items
  const selectedItems: number[] = [];
  let w = capacity;
  for (let i = n; i > 0; i--) {
    const currentCell = getCell(i, w)!;
    const aboveCell = getCell(i - 1, w)!;

    if (currentCell.value !== aboveCell.value) {
      selectedItems.push(i - 1);
      currentCell.path = true;
      w -= weights[i - 1];
    }
  }

  // Mark path cells
  steps.push({
    type: "path",
    cells: cloneCells(cells),
    description: `Selected items: ${selectedItems.map((i) => `Item ${i + 1}`).join(", ")}`,
    result: selectedItems,
  });

  const resultCell = getCell(n, capacity)!;
  resultCell.path = true;
  steps.push({
    type: "result",
    cells: cloneCells(cells),
    description: `Maximum value: ${resultCell.value}`,
    result: resultCell.value,
  });

  return steps;
}
