export interface GraphNode {
  id: number;
  x: number;
  y: number;
  label: string;
}

export interface GraphEdge {
  from: number;
  to: number;
  weight?: number;
}

export type GraphAlgorithmType = "bfs" | "dfs" | "dijkstra" | "astar" | "bellman-ford" | "topological";

export type GraphAnimationType =
  | "visit"
  | "explore"
  | "current"
  | "queue"
  | "path"
  | "unvisited";

export interface GraphAnimationStep {
  type: GraphAnimationType;
  nodeId: number;
  edge?: { from: number; to: number };
  path?: number[];
  description?: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  adjacencyList: Map<number, number[]>;
}
