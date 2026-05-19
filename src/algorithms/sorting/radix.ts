import { AnimationStep } from "@/types/animation";

export function radixSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  // Find the maximum number to know number of digits
  const max = Math.max(...arr);

  // Do counting sort for every digit
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const output = new Array(n);
    const count = new Array(10).fill(0);

    steps.push({
      type: "compare",
      indices: [],
      array: [...arr],
      description: `Sorting by digit position ${exp}`,
    });

    // Store count of occurrences
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i] / exp) % 10;
      count[digit]++;

      steps.push({
        type: "compare",
        indices: [i],
        array: [...arr],
        description: `${arr[i]} has digit ${digit} at position ${exp}`,
      });
    }

    // Change count[i] to position in output
    for (let i = 1; i < 10; i++) {
      count[i] += count[i - 1];
    }

    // Build the output array
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i] / exp) % 10;
      output[count[digit] - 1] = arr[i];
      count[digit]--;
    }

    // Copy output array to arr
    for (let i = 0; i < n; i++) {
      arr[i] = output[i];
      steps.push({
        type: "overwrite",
        indices: [i],
        array: [...arr],
        description: `Placed ${arr[i]} at position ${i}`,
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
