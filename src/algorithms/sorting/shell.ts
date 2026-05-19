import { AnimationStep } from "@/types/animation";

export function shellSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  // Start with a large gap and reduce it
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    steps.push({
      type: "compare",
      indices: [],
      array: [...arr],
      description: `Gap size: ${gap}`,
    });

    // Do a gapped insertion sort
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j;

      steps.push({
        type: "compare",
        indices: [i],
        array: [...arr],
        description: `Inserting ${temp} with gap ${gap}`,
      });

      for (j = i; j >= gap && arr[j - gap] > temp; j -= gap) {
        steps.push({
          type: "compare",
          indices: [j, j - gap],
          array: [...arr],
          description: `Comparing ${arr[j - gap]} with ${temp}`,
        });

        arr[j] = arr[j - gap];
        steps.push({
          type: "overwrite",
          indices: [j],
          array: [...arr],
          description: `Moved ${arr[j]} to position ${j}`,
        });
      }

      arr[j] = temp;
      steps.push({
        type: "overwrite",
        indices: [j],
        array: [...arr],
        description: `Placed ${temp} at position ${j}`,
      });
    }
  }

  // Mark all as sorted
  for (let i = 0; i < n; i++) {
    steps.push({
      type: "sorted",
      indices: [i],
      array: [...arr],
      description: `${arr[i]} is sorted`,
    });
  }

  return steps;
}
