import { create } from "zustand";
import {
  GraphAlgorithmType,
  GraphAnimationStep,
  GraphNode,
  GraphEdge,
} from "@/types/graph";
import { bfs } from "@/algorithms/graph/bfs";
import { dfs } from "@/algorithms/graph/dfs";
import { dijkstra } from "@/algorithms/graph/dijkstra";
import { astar } from "@/algorithms/graph/astar";
import { bellmanFord } from "@/algorithms/graph/bellman-ford";
import { topologicalSort } from "@/algorithms/graph/topological";
import { SAMPLE_GRAPHS, toGraphNodes } from "@/algorithms/graph/constants";

type AnimationStatus = "idle" | "playing" | "paused" | "completed";

interface GraphState {
  // Graph data
  nodes: GraphNode[];
  edges: GraphEdge[];
  adjacencyList: Map<number, number[]>;

  // Algorithm state
  algorithm: GraphAlgorithmType;
  startNode: number;
  endNode: number;
  steps: GraphAnimationStep[];
  currentStep: number;

  // Animation state
  status: AnimationStatus;
  speed: number;

  // Visual state
  visitedNodes: Set<number>;
  currentNode: number | null;
  exploringEdge: { from: number; to: number } | null;
  path: number[];
  description: string;

  // Actions
  setAlgorithm: (algo: GraphAlgorithmType) => void;
  setStartNode: (node: number) => void;
  setEndNode: (node: number) => void;
  setSpeed: (speed: number) => void;
  setGraph: (graphKey: keyof typeof SAMPLE_GRAPHS) => void;

  startTraversal: () => void;
  pauseTraversal: () => void;
  resumeTraversal: () => void;
  resetTraversal: () => void;
  stepForward: () => void;

  applyStep: (step: GraphAnimationStep) => void;
}

function buildAdjacencyList(
  nodes: { id: number }[],
  edges: { from: number; to: number }[]
): Map<number, number[]> {
  const adj = new Map<number, number[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    adj.get(e.from)?.push(e.to);
    adj.get(e.to)?.push(e.from); // Undirected
  });
  return adj;
}

export const useGraphStore = create<GraphState>((set, get) => {
  const initialGraph = SAMPLE_GRAPHS.small;
  const initialAdj = buildAdjacencyList(initialGraph.nodes, initialGraph.edges);

  return {
    nodes: toGraphNodes(initialGraph.nodes),
    edges: initialGraph.edges,
    adjacencyList: initialAdj,

    algorithm: "bfs",
    startNode: 0,
    endNode: 6,
    steps: [],
    currentStep: 0,
    status: "idle",
    speed: 50,

    visitedNodes: new Set(),
    currentNode: null,
    exploringEdge: null,
    path: [],
    description: "",

    setAlgorithm: (algo) => {
      set({ algorithm: algo });
      get().resetTraversal();
    },

    setStartNode: (node) => {
      set({ startNode: node });
      get().resetTraversal();
    },

    setEndNode: (node) => {
      set({ endNode: node });
      get().resetTraversal();
    },

    setSpeed: (speed) => set({ speed }),

    setGraph: (graphKey) => {
      const graph = SAMPLE_GRAPHS[graphKey];
      const adj = buildAdjacencyList(graph.nodes, graph.edges);
      set({
        nodes: toGraphNodes(graph.nodes),
        edges: graph.edges,
        adjacencyList: adj,
        startNode: 0,
        endNode: graph.nodes[graph.nodes.length - 1].id,
      });
      get().resetTraversal();
    },

    startTraversal: () => {
      const { algorithm, nodes, edges, adjacencyList, startNode, endNode, status } = get();
      if (status === "playing") return;

      let steps: GraphAnimationStep[] = [];
      if (algorithm === "bfs") {
        steps = bfs(adjacencyList, startNode);
      } else if (algorithm === "dfs") {
        steps = dfs(adjacencyList, startNode);
      } else if (algorithm === "dijkstra") {
        steps = dijkstra(nodes, edges, startNode, endNode);
      } else if (algorithm === "astar") {
        steps = astar(nodes, edges, startNode, endNode);
      } else if (algorithm === "bellman-ford") {
        steps = bellmanFord(nodes, edges, startNode);
      } else if (algorithm === "topological") {
        steps = topologicalSort(adjacencyList, nodes.map(n => n.id));
      }

      set({
        steps,
        currentStep: 0,
        status: "playing",
        visitedNodes: new Set(),
        currentNode: null,
        exploringEdge: null,
        path: [],
        description: "",
      });
    },

    pauseTraversal: () => {
      const { status } = get();
      if (status === "playing") {
        set({ status: "paused" });
      }
    },

    resumeTraversal: () => {
      const { status } = get();
      if (status === "paused") {
        set({ status: "playing" });
      }
    },

    resetTraversal: () => {
      set({
        steps: [],
        currentStep: 0,
        status: "idle",
        visitedNodes: new Set(),
        currentNode: null,
        exploringEdge: null,
        path: [],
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
      const visitedNodes = new Set(get().visitedNodes);
      const path = [...get().path];

      switch (step.type) {
        case "visit":
          visitedNodes.add(step.nodeId);
          set({
            visitedNodes,
            currentNode: step.nodeId,
            exploringEdge: null,
            description: step.description || "",
          });
          break;
        case "current":
          set({
            currentNode: step.nodeId,
            description: step.description || "",
          });
          break;
        case "explore":
          set({
            exploringEdge: step.edge || null,
            description: step.description || "",
          });
          break;
        case "queue":
          set({
            description: step.description || "",
          });
          break;
        case "path":
          if (step.path) {
            set({
              path: step.path,
              description: step.description || "",
            });
          }
          break;
      }
    },
  };
});
