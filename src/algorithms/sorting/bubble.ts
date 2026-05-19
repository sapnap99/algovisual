import { AnimationStep } from "@/types/animation";

export function bubbleSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        type: "compare",
        indices: [j, j + 1],
        array: [...arr],
        description: `Comparing ${arr[j]} and ${arr[j + 1]}`,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          type: "swap",
          indices: [j, j + 1],
          array: [...arr],
          description: `Swapping ${arr[j + 1]} and ${arr[j]}`,
        });
      }
    }

    steps.push({
      type: "sorted",
      indices: [n - i - 1],
      array: [...arr],
      description: `${arr[n - i - 1]} is in its final position`,
    });
  }

  steps.push({
    type: "sorted",
    indices: [0],
    array: [...arr],
    description: "All elements are sorted!",
  });

  return steps;
}
