import { AnimationStep } from "@/types/animation";

export function heapSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];
  const n = arr.length;

  function heapify(size: number, root: number) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < size) {
      steps.push({
        type: "compare",
        indices: [largest, left],
        array: [...arr],
        description: `Comparing ${arr[largest]} with ${arr[left]}`,
      });
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    if (right < size) {
      steps.push({
        type: "compare",
        indices: [largest, right],
        array: [...arr],
        description: `Comparing ${arr[largest]} with ${arr[right]}`,
      });
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      steps.push({
        type: "swap",
        indices: [root, largest],
        array: [...arr],
        description: `Swapping ${arr[largest]} and ${arr[root]}`,
      });
      heapify(size, largest);
    }
  }

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i);
  }

  // Extract elements from heap
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    steps.push({
      type: "swap",
      indices: [0, i],
      array: [...arr],
      description: `Moving ${arr[i]} to sorted position`,
    });

    steps.push({
      type: "sorted",
      indices: [i],
      array: [...arr],
      description: `${arr[i]} is in its final position`,
    });

    heapify(i, 0);
  }

  steps.push({
    type: "sorted",
    indices: [0],
    array: [...arr],
    description: "All elements are sorted!",
  });

  return steps;
}
