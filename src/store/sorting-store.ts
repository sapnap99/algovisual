import { create } from "zustand";
import {
  AlgorithmName,
  AnimationStatus,
  AnimationStep,
} from "@/types/animation";
import { sortingAlgorithms } from "@/algorithms/sorting";
import { generateRandomArray, speedToDelay } from "@/utils/array";
import {
  DEFAULT_ARRAY_SIZE,
  DEFAULT_SPEED,
} from "@/algorithms/sorting/constants";

interface SortingState {
  // Array state
  array: number[];
  arraySize: number;

  // Algorithm state
  algorithm: AlgorithmName;
  steps: AnimationStep[];
  currentStep: number;

  // Animation state
  status: AnimationStatus;
  speed: number;

  // Visual state
  comparingIndices: number[];
  swappingIndices: number[];
  sortedIndices: number[];
  pivotIndex: number | null;
  description: string;

  // Actions
  setArray: (arr: number[]) => void;
  setArraySize: (size: number) => void;
  setAlgorithm: (algo: AlgorithmName) => void;
  setSpeed: (speed: number) => void;
  setStatus: (status: AnimationStatus) => void;

  generateNewArray: () => void;
  startSorting: () => void;
  pauseSorting: () => void;
  resumeSorting: () => void;
  resetSorting: () => void;
  stepForward: () => void;

  // Internal
  applyStep: (step: AnimationStep) => void;
  resetVisualState: () => void;
}

export const useSortingStore = create<SortingState>((set, get) => ({
  // Initial state
  array: generateRandomArray(DEFAULT_ARRAY_SIZE),
  arraySize: DEFAULT_ARRAY_SIZE,
  algorithm: "bubble",
  steps: [],
  currentStep: 0,
  status: "idle",
  speed: DEFAULT_SPEED,
  comparingIndices: [],
  swappingIndices: [],
  sortedIndices: [],
  pivotIndex: null,
  description: "",

  // Actions
  setArray: (arr) => set({ array: arr }),
  setArraySize: (size) => {
    set({ arraySize: size, array: generateRandomArray(size) });
    get().resetSorting();
  },
  setAlgorithm: (algo) => {
    set({ algorithm: algo });
    get().resetSorting();
  },
  setSpeed: (speed) => set({ speed }),
  setStatus: (status) => set({ status }),

  generateNewArray: () => {
    const { arraySize, status } = get();
    if (status === "playing") return;
    set({
      array: generateRandomArray(arraySize),
      steps: [],
      currentStep: 0,
      status: "idle",
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [],
      pivotIndex: null,
      description: "",
    });
  },

  startSorting: () => {
    const { array, algorithm, status } = get();
    if (status === "playing") return;

    const steps = sortingAlgorithms[algorithm](array);
    set({
      steps,
      currentStep: 0,
      status: "playing",
      sortedIndices: [],
      comparingIndices: [],
      swappingIndices: [],
      pivotIndex: null,
      description: "",
    });
  },

  pauseSorting: () => {
    const { status } = get();
    if (status === "playing") {
      set({ status: "paused" });
    }
  },

  resumeSorting: () => {
    const { status } = get();
    if (status === "paused") {
      set({ status: "playing" });
    }
  },

  resetSorting: () => {
    const { arraySize } = get();
    set({
      array: generateRandomArray(arraySize),
      steps: [],
      currentStep: 0,
      status: "idle",
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [],
      pivotIndex: null,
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
    get().applyStep(step);
    set({ currentStep: currentStep + 1, status: "paused" });

    if (currentStep + 1 >= steps.length) {
      set({ status: "completed" });
    }
  },

  applyStep: (step) => {
    const sortedIndices = [...get().sortedIndices];

    switch (step.type) {
      case "compare":
        set({
          array: step.array,
          comparingIndices: step.indices,
          swappingIndices: [],
          pivotIndex: null,
          description: step.description || "",
        });
        break;
      case "swap":
        set({
          array: step.array,
          comparingIndices: [],
          swappingIndices: step.indices,
          pivotIndex: null,
          description: step.description || "",
        });
        break;
      case "overwrite":
        set({
          array: step.array,
          comparingIndices: [],
          swappingIndices: [],
          pivotIndex: null,
          description: step.description || "",
        });
        break;
      case "sorted":
        step.indices.forEach((idx) => {
          if (!sortedIndices.includes(idx)) {
            sortedIndices.push(idx);
          }
        });
        set({
          array: step.array,
          comparingIndices: [],
          swappingIndices: [],
          sortedIndices,
          pivotIndex: null,
          description: step.description || "",
        });
        break;
      case "pivot":
        set({
          array: step.array,
          comparingIndices: [],
          swappingIndices: [],
          pivotIndex: step.indices[0],
          description: step.description || "",
        });
        break;
    }
  },

  resetVisualState: () => {
    set({
      comparingIndices: [],
      swappingIndices: [],
      sortedIndices: [],
      pivotIndex: null,
      description: "",
    });
  },
}));
