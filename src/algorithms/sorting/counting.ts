import { AnimationStep } from "@/types/animation";

export function countingSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  // Find max and min
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const range = max - min + 1;

  steps.push({
    type: "compare",
    indices: [],
    array: [...arr],
    description: `Range: ${min} to ${max}`,
  });

  // Create count array
  const count = new Array(range).fill(0);
  const output = new Array(n);

  // Store count of each element
  for (let i = 0; i < n; i++) {
    count[arr[i] - min]++;
    steps.push({
      type: "compare",
      indices: [i],
      array: [...arr],
      description: `Counting ${arr[i]}`,
    });
  }

  // Modify count array to store positions
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }

  // Build output array
  for (let i = n - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }

  // Copy to original array
  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
    steps.push({
      type: "overwrite",
      indices: [i],
      array: [...arr],
      description: `Placed ${arr[i]} at position ${i}`,
    });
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
