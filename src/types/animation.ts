export type AnimationType = "compare" | "swap" | "overwrite" | "sorted" | "pivot";

export interface AnimationStep {
  type: AnimationType;
  indices: number[];
  array: number[];
  description?: string;
}

export type AnimationStatus = "idle" | "playing" | "paused" | "completed";

export type AlgorithmName =
  | "bubble"
  | "selection"
  | "insertion"
  | "merge"
  | "quick"
  | "heap"
  | "shell"
  | "radix"
  | "counting";

export interface AlgorithmInfo {
  name: AlgorithmName;
  displayName: string;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  stable: boolean;
}
