import { DPAlgorithmInfo, DPAlgorithmType } from "@/types/dp";

export const DP_ALGORITHMS: Record<DPAlgorithmType, DPAlgorithmInfo> = {
  fibonacci: {
    name: "fibonacci",
    displayName: "Fibonacci",
    description:
      "Computes Fibonacci numbers using dynamic programming with memoization.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  knapsack: {
    name: "knapsack",
    displayName: "0/1 Knapsack",
    description:
      "Finds the maximum value that can be obtained with a given weight capacity.",
    timeComplexity: "O(nW)",
    spaceComplexity: "O(nW)",
  },
  lcs: {
    name: "lcs",
    displayName: "Longest Common Subsequence",
    description:
      "Finds the longest subsequence common to two sequences.",
    timeComplexity: "O(mn)",
    spaceComplexity: "O(mn)",
  },
  lis: {
    name: "lis",
    displayName: "Longest Increasing Subsequence",
    description:
      "Finds the longest subsequence where elements are in increasing order.",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)",
  },
  "edit-distance": {
    name: "edit-distance",
    displayName: "Edit Distance",
    description:
      "Finds the minimum number of operations to convert one string to another.",
    timeComplexity: "O(mn)",
    spaceComplexity: "O(mn)",
  },
};

export const SAMPLE_DP_DATA = {
  fibonacci: {
    n: 10,
  },
  knapsack: {
    weights: [2, 3, 4, 5],
    values: [3, 4, 5, 6],
    capacity: 8,
  },
  lcs: {
    str1: "ABCBDAB",
    str2: "BDCAB",
  },
  lis: {
    arr: [10, 22, 9, 33, 21, 50, 41, 60],
  },
  "edit-distance": {
    str1: "kitten",
    str2: "sitting",
  },
};
