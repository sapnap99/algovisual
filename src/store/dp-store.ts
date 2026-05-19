import { create } from "zustand";
import { DPAlgorithmType, DPAnimationStep, DPCell } from "@/types/dp";
import { fibonacci } from "@/algorithms/dp/fibonacci";
import { knapsack } from "@/algorithms/dp/knapsack";
import { lcs } from "@/algorithms/dp/lcs";
import { lis } from "@/algorithms/dp/lis";
import { editDistance } from "@/algorithms/dp/edit-distance";
import { SAMPLE_DP_DATA } from "@/algorithms/dp/constants";
import { speedToDelay } from "@/utils/array";

type AnimationStatus = "idle" | "playing" | "paused" | "completed";

interface DPState {
  // DP state
  cells: DPCell[];
  algorithm: DPAlgorithmType;
  steps: DPAnimationStep[];
  currentStep: number;

  // Input data
  fibN: number;
  knapsackWeights: number[];
  knapsackValues: number[];
  knapsackCapacity: number;
  lcsStr1: string;
  lcsStr2: string;
  lisArr: number[];
  edStr1: string;
  edStr2: string;

  // Animation state
  status: AnimationStatus;
  speed: number;

  // Result
  result: number | number[] | string[] | undefined;
  description: string;

  // Actions
  setAlgorithm: (algo: DPAlgorithmType) => void;
  setSpeed: (speed: number) => void;
  setFibN: (n: number) => void;
  setKnapsackData: (weights: number[], values: number[], capacity: number) => void;
  setLCSData: (str1: string, str2: string) => void;
  setLISData: (arr: number[]) => void;
  setEditDistanceData: (str1: string, str2: string) => void;

  runAlgorithm: () => void;
  pauseAnimation: () => void;
  resumeAnimation: () => void;
  resetAnimation: () => void;
  stepForward: () => void;
}

export const useDPStore = create<DPState>((set, get) => ({
  cells: [],
  algorithm: "fibonacci",
  steps: [],
  currentStep: 0,

  fibN: SAMPLE_DP_DATA.fibonacci.n,
  knapsackWeights: SAMPLE_DP_DATA.knapsack.weights,
  knapsackValues: SAMPLE_DP_DATA.knapsack.values,
  knapsackCapacity: SAMPLE_DP_DATA.knapsack.capacity,
  lcsStr1: SAMPLE_DP_DATA.lcs.str1,
  lcsStr2: SAMPLE_DP_DATA.lcs.str2,
  lisArr: SAMPLE_DP_DATA.lis.arr,
  edStr1: SAMPLE_DP_DATA["edit-distance"].str1,
  edStr2: SAMPLE_DP_DATA["edit-distance"].str2,

  status: "idle",
  speed: 50,
  result: undefined,
  description: "",

  setAlgorithm: (algo) => {
    set({ algorithm: algo });
    get().resetAnimation();
  },

  setSpeed: (speed) => set({ speed }),

  setFibN: (n) => {
    set({ fibN: n });
    get().resetAnimation();
  },

  setKnapsackData: (weights, values, capacity) => {
    set({
      knapsackWeights: weights,
      knapsackValues: values,
      knapsackCapacity: capacity,
    });
    get().resetAnimation();
  },

  setLCSData: (str1, str2) => {
    set({ lcsStr1: str1, lcsStr2: str2 });
    get().resetAnimation();
  },

  setLISData: (arr) => {
    set({ lisArr: arr });
    get().resetAnimation();
  },

  setEditDistanceData: (str1, str2) => {
    set({ edStr1: str1, edStr2: str2 });
    get().resetAnimation();
  },

  runAlgorithm: () => {
    const {
      algorithm,
      fibN,
      knapsackWeights,
      knapsackValues,
      knapsackCapacity,
      lcsStr1,
      lcsStr2,
      lisArr,
      edStr1,
      edStr2,
      status,
    } = get();

    if (status === "playing") return;

    let steps: DPAnimationStep[] = [];

    if (algorithm === "fibonacci") {
      steps = fibonacci(fibN);
    } else if (algorithm === "knapsack") {
      steps = knapsack(knapsackWeights, knapsackValues, knapsackCapacity);
    } else if (algorithm === "lcs") {
      steps = lcs(lcsStr1, lcsStr2);
    } else if (algorithm === "lis") {
      steps = lis(lisArr);
    } else if (algorithm === "edit-distance") {
      steps = editDistance(edStr1, edStr2);
    }

    set({
      steps,
      currentStep: 0,
      status: "playing",
      cells: [],
      result: undefined,
      description: "",
    });
  },

  pauseAnimation: () => {
    const { status } = get();
    if (status === "playing") {
      set({ status: "paused" });
    }
  },

  resumeAnimation: () => {
    const { status } = get();
    if (status === "paused") {
      set({ status: "playing" });
    }
  },

  resetAnimation: () => {
    set({
      steps: [],
      currentStep: 0,
      status: "idle",
      cells: [],
      result: undefined,
      description: "",
    });
  },

  stepForward: () => {
    const { steps, currentStep, status } = get();
    if (status === "playing") return;
    if (currentStep >= steps.length) {
      set({ status: "completed" });
      return;
    }

    const step = steps[currentStep];
    set({
      cells: step.cells,
      description: step.description || "",
      result: step.result,
      currentStep: currentStep + 1,
      status: "paused",
    });

    if (currentStep + 1 >= steps.length) {
      set({ status: "completed" });
    }
  },
}));
