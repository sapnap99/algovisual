import { DPAnimationStep, DPCell } from "@/types/dp";

function cloneCells(cells: DPCell[]): DPCell[] {
  return cells.map((c) => ({ ...c }));
}

export function lcs(str1: string, str2: string): DPAnimationStep[] {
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

  steps.push({
    type: "compute",
    cells: cloneCells(cells),
    description: `Finding LCS of "${str1}" and "${str2}"`,
  });

  // Fill the table
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const currentCell = getCell(i, j)!;

      // Highlight cells being compared
      const aboveCell = getCell(i - 1, j);
      const leftCell = getCell(i, j - 1);
      const diagonalCell = getCell(i - 1, j - 1);

      if (diagonalCell) diagonalCell.highlighted = true;
      if (aboveCell) aboveCell.highlighted = true;
      if (leftCell) leftCell.highlighted = true;

      steps.push({
        type: "highlight",
        cells: cloneCells(cells),
        description: `Comparing '${str1[i - 1]}' and '${str2[j - 1]}'`,
      });

      if (str1[i - 1] === str2[j - 1]) {
        currentCell.value = (diagonalCell?.value ?? 0) + 1;
        steps.push({
          type: "compute",
          cells: cloneCells(cells),
          description: `Match! dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${currentCell.value}`,
        });
      } else {
        currentCell.value = Math.max(
          aboveCell?.value ?? 0,
          leftCell?.value ?? 0
        );
        steps.push({
          type: "compute",
          cells: cloneCells(cells),
          description: `No match. dp[${i}][${j}] = max(${aboveCell?.value}, ${leftCell?.value}) = ${currentCell.value}`,
        });
      }

      // Reset highlights
      cells.forEach((c) => (c.highlighted = false));
    }
  }

  // Backtrack to find LCS
  const lcsResult: string[] = [];
  let i = m;
  let j = n;

  while (i > 0 && j > 0) {
    const currentCell = getCell(i, j)!;

    if (str1[i - 1] === str2[j - 1]) {
      lcsResult.unshift(str1[i - 1]);
      currentCell.path = true;
      i--;
      j--;
    } else {
      const aboveCell = getCell(i - 1, j);
      const leftCell = getCell(i, j - 1);

      if ((aboveCell?.value ?? 0) >= (leftCell?.value ?? 0)) {
        i--;
      } else {
        j--;
      }
    }
  }

  steps.push({
    type: "path",
    cells: cloneCells(cells),
    description: `LCS: "${lcsResult.join("")}"`,
    result: lcsResult,
  });

  const resultCell = getCell(m, n)!;
  steps.push({
    type: "result",
    cells: cloneCells(cells),
    description: `LCS length: ${resultCell.value}`,
    result: resultCell.value,
  });

  return steps;
}
