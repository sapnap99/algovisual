import { GraphAlgorithmType, GraphNode } from "@/types/graph";

export interface GraphAlgorithmInfo {
  name: GraphAlgorithmType;
  displayName: string;
  description: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export const GRAPH_ALGORITHMS: Record<GraphAlgorithmType, GraphAlgorithmInfo> = {
  bfs: {
    name: "bfs",
    displayName: "Breadth-First Search",
    description:
      "Explores all vertices at the present depth before moving to vertices at the next depth level.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  dfs: {
    name: "dfs",
    displayName: "Depth-First Search",
    description:
      "Explores as far as possible along each branch before backtracking.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  dijkstra: {
    name: "dijkstra",
    displayName: "Dijkstra's Algorithm",
    description:
      "Finds the shortest path from a source to all vertices in a weighted graph.",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
  },
  astar: {
    name: "astar",
    displayName: "A* Algorithm",
    description:
      "Finds the shortest path using heuristics to guide the search.",
    timeComplexity: "O(E)",
    spaceComplexity: "O(V)",
  },
  "bellman-ford": {
    name: "bellman-ford",
    displayName: "Bellman-Ford Algorithm",
    description:
      "Finds shortest paths from a source, handles negative edge weights.",
    timeComplexity: "O(VE)",
    spaceComplexity: "O(V)",
  },
  topological: {
    name: "topological",
    displayName: "Topological Sort",
    description:
      "Linear ordering of vertices in a directed acyclic graph (DAG).",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
};

interface SimpleNode {
  id: number;
  x: number;
  y: number;
}

interface SimpleEdge {
  from: number;
  to: number;
  weight?: number;
}

interface SampleGraph {
  nodes: SimpleNode[];
  edges: SimpleEdge[];
}

// Sample graph configurations
export const SAMPLE_GRAPHS: Record<string, SampleGraph> = {
  small: {
    nodes: [
      { id: 0, x: 400, y: 100 },
      { id: 1, x: 200, y: 200 },
      { id: 2, x: 600, y: 200 },
      { id: 3, x: 150, y: 350 },
      { id: 4, x: 350, y: 350 },
      { id: 5, x: 550, y: 350 },
      { id: 6, x: 700, y: 350 },
    ],
    edges: [
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 2, weight: 3 },
      { from: 1, to: 3, weight: 2 },
      { from: 1, to: 4, weight: 5 },
      { from: 2, to: 5, weight: 1 },
      { from: 2, to: 6, weight: 7 },
      { from: 3, to: 4, weight: 3 },
      { from: 5, to: 6, weight: 2 },
    ],
  },
  medium: {
    nodes: [
      { id: 0, x: 400, y: 80 },
      { id: 1, x: 200, y: 180 },
      { id: 2, x: 600, y: 180 },
      { id: 3, x: 100, y: 300 },
      { id: 4, x: 300, y: 300 },
      { id: 5, x: 500, y: 300 },
      { id: 6, x: 700, y: 300 },
      { id: 7, x: 150, y: 420 },
      { id: 8, x: 350, y: 420 },
      { id: 9, x: 550, y: 420 },
      { id: 10, x: 700, y: 420 },
    ],
    edges: [
      { from: 0, to: 1, weight: 2 },
      { from: 0, to: 2, weight: 4 },
      { from: 1, to: 3, weight: 3 },
      { from: 1, to: 4, weight: 1 },
      { from: 2, to: 5, weight: 5 },
      { from: 2, to: 6, weight: 2 },
      { from: 3, to: 7, weight: 6 },
      { from: 4, to: 7, weight: 2 },
      { from: 4, to: 8, weight: 4 },
      { from: 5, to: 8, weight: 1 },
      { from: 5, to: 9, weight: 3 },
      { from: 6, to: 10, weight: 7 },
      { from: 7, to: 8, weight: 5 },
      { from: 9, to: 10, weight: 2 },
    ],
  },
};

export function toGraphNode(node: SimpleNode): GraphNode {
  return { ...node, label: node.id.toString() };
}

export function toGraphNodes(nodes: SimpleNode[]): GraphNode[] {
  return nodes.map(toGraphNode);
}
