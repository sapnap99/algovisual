import { AnimationStep } from "@/types/animation";

export function selectionSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      steps.push({
        type: "compare",
        indices: [minIdx, j],
        array: [...arr],
        description: `Comparing ${arr[minIdx]} with ${arr[j]}`,
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({
        type: "swap",
        indices: [i, minIdx],
        array: [...arr],
        description: `Swapping ${arr[minIdx]} and ${arr[i]}`,
      });
    }

    steps.push({
      type: "sorted",
      indices: [i],
      array: [...arr],
      description: `${arr[i]} is in its final position`,
    });
  }

  steps.push({
    type: "sorted",
    indices: [n - 1],
    array: [...arr],
    description: "All elements are sorted!",
  });

  return steps;
}
