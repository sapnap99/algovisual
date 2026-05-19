import { GraphAlgorithmType, GraphAnimationStep, GraphNode, GraphEdge } from "@/types/graph";
import { bfs } from "./bfs";
import { dfs } from "./dfs";
import { dijkstra } from "./dijkstra";
import { astar } from "./astar";
import { bellmanFord } from "./bellman-ford";
import { topologicalSort } from "./topological";

export type GraphAlgoFn = (
  adjacencyList: Map<number, number[]>,
  startNode: number
) => GraphAnimationStep[];

export { bfs } from "./bfs";
export { dfs } from "./dfs";
export { dijkstra } from "./dijkstra";
export { astar } from "./astar";
export { bellmanFord } from "./bellman-ford";
export { topologicalSort } from "./topological";
export { GRAPH_ALGORITHMS, SAMPLE_GRAPHS, toGraphNode, toGraphNodes } from "./constants";
