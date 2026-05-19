import { AlgorithmName, AnimationStep } from "@/types/animation";
import { bubbleSort } from "./bubble";
import { selectionSort } from "./selection";
import { insertionSort } from "./insertion";
import { mergeSort } from "./merge";
import { quickSort } from "./quick";
import { heapSort } from "./heap";
import { shellSort } from "./shell";
import { radixSort } from "./radix";
import { countingSort } from "./counting";

export const sortingAlgorithms: Record<
  AlgorithmName,
  (arr: number[]) => AnimationStep[]
> = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
  shell: shellSort,
  radix: radixSort,
  counting: countingSort,
};

export { ALGORITHMS } from "./constants";
export * from "./constants";
