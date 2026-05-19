import { DPAnimationStep, DPCell } from "@/types/dp";

function cloneCells(cells: DPCell[]): DPCell[] {
  return cells.map((c) => ({ ...c }));
}

export function editDistance(str1: string, str2: string): DPAnimationStep[] {
  const steps: DPAnimationStep[] = [];
  const m = str1.length;
  const n = str2.length;

  // Create DP table
  const cells: DPCell[] = [];

  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      cells.push({
        row: i,
        col: j,
        value: 0,
        highlighted: false,
        path: false,
      });
    }
  }

  const getCell = (row: number, col: number): DPCell | undefined => {
    return cells.find((c) => c.row === row && c.col === col);
  };

  // Initialize base cases
  for (let i = 0; i <= m; i++) {
    const cell = getCell(i, 0)!;
    cell.value = i;
  }
  for (let j = 0; j <= n; j++) {
    const cell = getCell(0, j)!;
    cell.value = j;
  }

  steps.push({
    type: "compute",
    cells: cloneCells(cells),
    description: `Edit Distance between "${str1}" and "${str2}"`,
  });

  // Fill the table
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const currentCell = getCell(i, j)!;

      // Highlight cells
      const aboveCell = getCell(i - 1, j);
      const leftCell = getCell(i, j - 1);
      const diagonalCell = getCell(i - 1, j - 1);

      if (diagonalCell) diagonalCell.highlighted = true;
      if (aboveCell) aboveCell.highlighted = true;
      if (leftCell) leftCell.highlighted = true;
      currentCell.highlighted = true;

      steps.push({
        type: "highlight",
        cells: cloneCells(cells),
        description: `Comparing '${str1[i - 1]}' and '${str2[j - 1]}'`,
      });

      if (str1[i - 1] === str2[j - 1]) {
        currentCell.value = diagonalCell?.value ?? 0;
        steps.push({
          type: "compute",
          cells: cloneCells(cells),
          description: `Match! dp[${i}][${j}] = ${currentCell.value}`,
        });
      } else {
        const insert = (leftCell?.value ?? 0) + 1;
        const del = (aboveCell?.value ?? 0) + 1;
        const replace = (diagonalCell?.value ?? 0) + 1;

        currentCell.value = Math.min(insert, del, replace);
        steps.push({
          type: "compute",
          cells: cloneCells(cells),
          description: `Min(${insert}, ${del}, ${replace}) = ${currentCell.value}`,
        });
      }

      // Reset highlights
      cells.forEach((c) => (c.highlighted = false));
    }
  }

  // Mark result
  const resultCell = getCell(m, n)!;
  resultCell.path = true;
  steps.push({
    type: "result",
    cells: cloneCells(cells),
    description: `Edit Distance: ${resultCell.value}`,
    result: resultCell.value,
  });

  return steps;
}
