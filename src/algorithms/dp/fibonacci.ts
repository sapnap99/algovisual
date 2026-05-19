import { DPAnimationStep, DPCell } from "@/types/dp";

function cloneCells(cells: DPCell[]): DPCell[] {
  return cells.map((c) => ({ ...c }));
}

export function fibonacci(n: number): DPAnimationStep[] {
  const steps: DPAnimationStep[] = [];

  if (n <= 0) return steps;

  // Create cells for visualization (1D array)
  const cells: DPCell[] = [];
  for (let i = 0; i <= n; i++) {
    cells.push({
      row: 0,
      col: i,
      value: 0,
      highlighted: false,
      path: false,
    });
  }

  // Base cases
  if (n >= 0) {
    cells[0].value = 0;
    steps.push({
      type: "compute",
      cells: cloneCells(cells),
      description: `F(0) = 0`,
    });
  }

  if (n >= 1) {
    cells[1].value = 1;
    steps.push({
      type: "compute",
      cells: cloneCells(cells),
      description: `F(1) = 1`,
    });
  }

  // Compute Fibonacci
  for (let i = 2; i <= n; i++) {
    // Highlight the two previous values
    cells[i - 2].highlighted = true;
    cells[i - 1].highlighted = true;

    steps.push({
      type: "highlight",
      cells: cloneCells(cells),
      description: `F(${i}) = F(${i - 1}) + F(${i - 2}) = ${cells[i - 1].value} + ${cells[i - 2].value}`,
    });

    cells[i].value = cells[i - 1].value + cells[i - 2].value;

    cells[i - 2].highlighted = false;
    cells[i - 1].highlighted = false;
    cells[i].highlighted = true;

    steps.push({
      type: "compute",
      cells: cloneCells(cells),
      description: `F(${i}) = ${cells[i].value}`,
    });

    cells[i].highlighted = false;
  }

  // Mark final result
  cells[n].path = true;
  steps.push({
    type: "result",
    cells: cloneCells(cells),
    description: `Fibonacci(${n}) = ${cells[n].value}`,
    result: cells[n].value,
  });

  return steps;
}
