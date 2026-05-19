import { AnimationStep } from "@/types/animation";

export function quickSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];

  function partition(low: number, high: number): number {
    const pivot = arr[high];
    steps.push({
      type: "pivot",
      indices: [high],
      array: [...arr],
      description: `Pivot selected: ${pivot}`,
    });

    let i = low - 1;

    for (let j = low; j < high; j++) {
      steps.push({
        type: "compare",
        indices: [j, high],
        array: [...arr],
        description: `Comparing ${arr[j]} with pivot ${pivot}`,
      });

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push({
            type: "swap",
            indices: [i, j],
            array: [...arr],
            description: `Swapping ${arr[j]} and ${arr[i]}`,
          });
        }
      }
    }

    if (i + 1 !== high) {
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      steps.push({
        type: "swap",
        indices: [i + 1, high],
        array: [...arr],
        description: `Moving pivot to position ${i + 1}`,
      });
    }

    steps.push({
      type: "sorted",
      indices: [i + 1],
      array: [...arr],
      description: `Pivot ${arr[i + 1]} is in its final position`,
    });

    return i + 1;
  }

  function quickSortHelper(low: number, high: number) {
    if (low < high) {
      const pi = partition(low, high);
      quickSortHelper(low, pi - 1);
      quickSortHelper(pi + 1, high);
    } else if (low === high) {
      steps.push({
        type: "sorted",
        indices: [low],
        array: [...arr],
        description: `${arr[low]} is in its final position`,
      });
    }
  }

  quickSortHelper(0, arr.length - 1);

  return steps;
}
