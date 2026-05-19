export type DPAlgorithmType = "fibonacci" | "knapsack" | "lcs" | "lis" | "edit-distance";

export interface DPAlgorithmInfo {
  name: DPAlgorithmType;
  displayName: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface DPCell {
  row: number;
  col: number;
  value: number;
  highlighted: boolean;
  path: boolean;
}

export interface DPAnimationStep {
  type: "compute" | "highlight" | "path" | "result";
  cells: DPCell[];
  description?: string;
  result?: number | number[] | string[];
}
