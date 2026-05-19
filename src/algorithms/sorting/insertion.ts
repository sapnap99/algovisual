import { AnimationStep } from "@/types/animation";

export function insertionSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  steps.push({
    type: "sorted",
    indices: [0],
    array: [...arr],
    description: `${arr[0]} is considered sorted`,
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      type: "compare",
      indices: [i],
      array: [...arr],
      description: `Inserting ${key} into sorted portion`,
    });

    while (j >= 0 && arr[j] > key) {
      steps.push({
        type: "compare",
        indices: [j, j + 1],
        array: [...arr],
        description: `${arr[j]} > ${key}, shifting right`,
      });

      arr[j + 1] = arr[j];
      steps.push({
        type: "overwrite",
        indices: [j + 1],
        array: [...arr],
        description: `Moved ${arr[j]} to position ${j + 1}`,
      });

      j--;
    }

    arr[j + 1] = key;
    steps.push({
      type: "overwrite",
      indices: [j + 1],
      array: [...arr],
      description: `Placed ${key} at position ${j + 1}`,
    });

    steps.push({
      type: "sorted",
      indices: [j + 1],
      array: [...arr],
      description: `${key} is in its correct position`,
    });
  }

  return steps;
}
