import { AlgorithmInfo, AlgorithmName } from "@/types/animation";

export const ALGORITHMS: Record<AlgorithmName, AlgorithmInfo> = {
  bubble: {
    name: "bubble",
    displayName: "Bubble Sort",
    description:
      "Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    stable: true,
  },
  selection: {
    name: "selection",
    displayName: "Selection Sort",
    description:
      "Divides the input into a sorted and unsorted region, repeatedly selects the smallest element from the unsorted region.",
    timeComplexity: {
      best: "O(n²)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    stable: false,
  },
  insertion: {
    name: "insertion",
    displayName: "Insertion Sort",
    description:
      "Builds the sorted array one item at a time by inserting each element into its correct position.",
    timeComplexity: {
      best: "O(n)",
      average: "O(n²)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    stable: true,
  },
  merge: {
    name: "merge",
    displayName: "Merge Sort",
    description:
      "Divides the array into halves, recursively sorts them, and then merges the sorted halves.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(n)",
    stable: true,
  },
  quick: {
    name: "quick",
    displayName: "Quick Sort",
    description:
      "Picks a pivot element and partitions the array around the pivot, then recursively sorts the sub-arrays.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(log n)",
    stable: false,
  },
  heap: {
    name: "heap",
    displayName: "Heap Sort",
    description:
      "Builds a max heap from the array, then repeatedly extracts the maximum element to sort.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n log n)",
      worst: "O(n log n)",
    },
    spaceComplexity: "O(1)",
    stable: false,
  },
  shell: {
    name: "shell",
    displayName: "Shell Sort",
    description:
      "An extension of insertion sort that allows exchanges of elements that are far apart.",
    timeComplexity: {
      best: "O(n log n)",
      average: "O(n^1.25)",
      worst: "O(n²)",
    },
    spaceComplexity: "O(1)",
    stable: false,
  },
  radix: {
    name: "radix",
    displayName: "Radix Sort",
    description:
      "Sorts numbers by processing individual digits from least significant to most significant.",
    timeComplexity: {
      best: "O(nk)",
      average: "O(nk)",
      worst: "O(nk)",
    },
    spaceComplexity: "O(n + k)",
    stable: true,
  },
  counting: {
    name: "counting",
    displayName: "Counting Sort",
    description:
      "Counts occurrences of each value and uses arithmetic to determine positions.",
    timeComplexity: {
      best: "O(n + k)",
      average: "O(n + k)",
      worst: "O(n + k)",
    },
    spaceComplexity: "O(k)",
    stable: true,
  },
};

export const DEFAULT_ARRAY_SIZE = 50;
export const MIN_ARRAY_SIZE = 10;
export const MAX_ARRAY_SIZE = 100;

export const DEFAULT_SPEED = 50;
export const MIN_SPEED = 1;
export const MAX_SPEED = 100;
