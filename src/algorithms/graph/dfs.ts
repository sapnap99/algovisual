import { GraphAnimationStep } from "@/types/graph";

export function dfs(
  adjacencyList: Map<number, number[]>,
  startNode: number
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];
  const visited = new Set<number>();

  function dfsHelper(node: number) {
    visited.add(node);

    steps.push({
      type: "current",
      nodeId: node,
      description: `Visiting node ${node}`,
    });

    steps.push({
      type: "visit",
      nodeId: node,
      description: `Visited node ${node}`,
    });

    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        steps.push({
          type: "explore",
          nodeId: neighbor,
          edge: { from: node, to: neighbor },
          description: `Exploring edge ${node} → ${neighbor}`,
        });

        dfsHelper(neighbor);
      }
    }
  }

  dfsHelper(startNode);

  return steps;
}
