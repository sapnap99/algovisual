import { create } from "zustand";
import { TreeAlgorithmType, TreeNode, TreeAnimationStep } from "@/types/tree";
import { UFElement, UFAnimationStep, createUnionFind, unionFind } from "@/algorithms/tree/unionfind";
import { createBSTFromValues, bstSearch } from "@/algorithms/tree/bst";
import { createAVLFromValues } from "@/algorithms/tree/avl";
import { SAMPLE_VALUES } from "@/algorithms/tree/constants";
import { speedToDelay } from "@/utils/array";

type AnimationStatus = "idle" | "playing" | "paused" | "completed";

interface TreeState {
  // BST/AVL state
  nodes: TreeNode[];
  rootId: number | null;

  // Union-Find state
  ufElements: UFElement[];

  // Algorithm state
  algorithm: TreeAlgorithmType;
  steps: (TreeAnimationStep | UFAnimationStep)[];
  currentStep: number;

  // Animation state
  status: AnimationStatus;
  speed: number;

  // Visual state
  highlightedNodeId: number | null;
  ufHighlightA: number | undefined;
  ufHighlightB: number | undefined;
  description: string;

  // Actions
  setAlgorithm: (algo: TreeAlgorithmType) => void;
  setSpeed: (speed: number) => void;
  setSampleData: (key: keyof typeof SAMPLE_VALUES) => void;
  insertValue: (value: number) => void;

  ufUnion: (a: number, b: number) => void;
  ufReset: (size: number) => void;

  startAnimation: () => void;
  pauseAnimation: () => void;
  resumeAnimation: () => void;
  resetAnimation: () => void;
  stepForward: () => void;
}

export const useTreeStore = create<TreeState>((set, get) => {
  const initialValues = SAMPLE_VALUES.small;
  const bstResult = createBSTFromValues(initialValues);

  return {
    nodes: bstResult.nodes,
    rootId: bstResult.rootId,

    ufElements: createUnionFind(8),

    algorithm: "bst",
    steps: [],
    currentStep: 0,
    status: "idle",
    speed: 50,

    highlightedNodeId: null,
    ufHighlightA: undefined,
    ufHighlightB: undefined,
    description: "",

    setAlgorithm: (algo) => {
      set({ algorithm: algo });
      get().resetAnimation();

      if (algo === "bst" || algo === "avl") {
        const result = algo === "bst"
          ? createBSTFromValues(SAMPLE_VALUES.small)
          : createAVLFromValues(SAMPLE_VALUES.small);
        set({ nodes: result.nodes, rootId: result.rootId });
      } else {
        set({ ufElements: createUnionFind(8) });
      }
    },

    setSpeed: (speed) => set({ speed }),

    setSampleData: (key) => {
      const { algorithm } = get();
      const values = SAMPLE_VALUES[key];

      if (algorithm === "bst" || algorithm === "avl") {
        const result = algorithm === "bst"
          ? createBSTFromValues(values)
          : createAVLFromValues(values);
        set({
          nodes: result.nodes,
          rootId: result.rootId,
          steps: [],
          currentStep: 0,
          status: "idle",
          highlightedNodeId: null,
          description: "",
        });
      }
    },

    insertValue: (value) => {
      const { algorithm, nodes, rootId } = get();

      if (algorithm === "bst" || algorithm === "avl") {
        const result = algorithm === "bst"
          ? createBSTFromValues([...nodes.map((n) => n.value), value])
          : createAVLFromValues([...nodes.map((n) => n.value), value]);

        set({
          nodes: result.nodes,
          rootId: result.rootId,
          steps: result.steps,
          currentStep: 0,
          status: "playing",
          highlightedNodeId: null,
          description: "",
        });
      }
    },

    ufUnion: (a, b) => {
      const { ufElements } = get();
      const result = unionFind(ufElements, a, b);

      set({
        ufElements: result.elements,
        steps: result.steps,
        currentStep: 0,
        status: "playing",
        ufHighlightA: undefined,
        ufHighlightB: undefined,
        description: "",
      });
    },

    ufReset: (size) => {
      set({
        ufElements: createUnionFind(size),
        steps: [],
        currentStep: 0,
        status: "idle",
        ufHighlightA: undefined,
        ufHighlightB: undefined,
        description: "",
      });
    },

    startAnimation: () => {
      const { status, steps } = get();
      if (status === "playing" || steps.length === 0) return;

      set({
        status: "playing",
        currentStep: 0,
        highlightedNodeId: null,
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
        highlightedNodeId: null,
        ufHighlightA: undefined,
        ufHighlightB: undefined,
        description: "",
      });
    },

    stepForward: () => {
      const { steps, currentStep, status, algorithm } = get();
      if (status === "playing") return;
      if (currentStep >= steps.length) {
        set({ status: "completed" });
        return;
      }

      const step = steps[currentStep];

      if (algorithm === "unionfind") {
        const ufStep = step as UFAnimationStep;
        set({
          ufElements: ufStep.elements,
          ufHighlightA: ufStep.a,
          ufHighlightB: ufStep.b,
          description: ufStep.description || "",
        });
      } else {
        const treeStep = step as TreeAnimationStep;
        set({
          nodes: treeStep.nodes,
          highlightedNodeId: treeStep.nodeId ?? null,
          description: treeStep.description || "",
        });
      }

      set({ currentStep: currentStep + 1, status: "paused" });

      if (currentStep + 1 >= steps.length) {
        set({ status: "completed" });
      }
    },
  };
});
