import { TreeAlgorithmInfo, TreeAlgorithmType } from "@/types/tree";

export const TREE_ALGORITHMS: Record<TreeAlgorithmType, TreeAlgorithmInfo> = {
  bst: {
    name: "bst",
    displayName: "Binary Search Tree",
    description:
      "A binary tree where each node has at most two children, with left < parent < right.",
    timeComplexity: {
      search: "O(n)",
      insert: "O(n)",
      delete: "O(n)",
    },
    spaceComplexity: "O(n)",
  },
  avl: {
    name: "avl",
    displayName: "AVL Tree",
    description:
      "A self-balancing BST where the heights of left and right subtrees differ by at most 1.",
    timeComplexity: {
      search: "O(log n)",
      insert: "O(log n)",
      delete: "O(log n)",
    },
    spaceComplexity: "O(n)",
  },
  unionfind: {
    name: "unionfind",
    displayName: "Union-Find",
    description:
      "A data structure that tracks elements partitioned into disjoint sets with union and find operations.",
    timeComplexity: {
      search: "O(α(n))",
      insert: "O(α(n))",
      delete: "N/A",
    },
    spaceComplexity: "O(n)",
  },
};

export const SAMPLE_VALUES = {
  small: [50, 30, 70, 20, 40, 60, 80],
  medium: [50, 25, 75, 12, 37, 62, 87, 6, 18, 31, 43],
  descending: [80, 70, 60, 50, 40, 30, 20],
  ascending: [10, 20, 30, 40, 50, 60, 70],
};
