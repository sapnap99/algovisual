export interface TreeNode {
  id: number;
  value: number;
  left: number | null;
  right: number | null;
  parent: number | null;
  height: number;
  x: number;
  y: number;
  color: "red" | "black";
}

export type TreeAlgorithmType = "bst" | "avl" | "unionfind";

export type TreeAnimationType =
  | "insert"
  | "compare"
  | "rotate-left"
  | "rotate-right"
  | "found"
  | "delete"
  | "highlight"
  | "balance"
  | "union"
  | "find";

export interface TreeAnimationStep {
  type: TreeAnimationType;
  nodeId?: number;
  nodes: TreeNode[];
  description?: string;
}

export interface TreeAlgorithmInfo {
  name: TreeAlgorithmType;
  displayName: string;
  description: string;
  timeComplexity: {
    search: string;
    insert: string;
    delete: string;
  };
  spaceComplexity: string;
}
