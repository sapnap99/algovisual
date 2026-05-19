import { AnimationStep } from "@/types/animation";

export function mergeSort(input: number[]): AnimationStep[] {
  const steps: AnimationStep[] = [];
  const arr = [...input];

  function merge(left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0,
      j = 0,
      k = left;

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        type: "compare",
        indices: [left + i, mid + 1 + j],
        array: [...arr],
        description: `Comparing ${leftArr[i]} and ${rightArr[j]}`,
      });

      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i];
        i++;
      } else {
        arr[k] = rightArr[j];
        j++;
      }

      steps.push({
        type: "overwrite",
        indices: [k],
        array: [...arr],
        description: `Placing ${arr[k]} at position ${k}`,
      });

      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push({
        type: "overwrite",
        indices: [k],
        array: [...arr],
        description: `Placing remaining ${arr[k]} at position ${k}`,
      });
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push({
        type: "overwrite",
        indices: [k],
        array: [...arr],
        description: `Placing remaining ${arr[k]} at position ${k}`,
      });
      j++;
      k++;
    }

    for (let m = left; m <= right; m++) {
      steps.push({
        type: "sorted",
        indices: [m],
        array: [...arr],
        description: `Merged subarray [${left}..${right}]`,
      });
    }
  }

  function mergeSortHelper(left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSortHelper(left, mid);
      mergeSortHelper(mid + 1, right);
      merge(left, mid, right);
    }
  }

  mergeSortHelper(0, arr.length - 1);

  return steps;
}
