import { GraphAnimationStep } from "@/types/graph";

export function topologicalSort(
  adjacencyList: Map<number, number[]>,
  nodes: number[]
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];
  const visited = new Set<number>();
  const inStack = new Set<number>();
  const result: number[] = [];

  function dfs(node: number): boolean {
    visited.add(node);
    inStack.add(node);

    steps.push({
      type: "current",
      nodeId: node,
      description: `Visiting node ${node}`,
    });

    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (inStack.has(neighbor)) {
        steps.push({
          type: "explore",
          nodeId: neighbor,
          edge: { from: node, to: neighbor },
          description: `Cycle detected! Not a DAG.`,
        });
        return false;
      }

      if (!visited.has(neighbor)) {
        steps.push({
          type: "explore",
          nodeId: neighbor,
          edge: { from: node, to: neighbor },
          description: `Exploring edge ${node} → ${neighbor}`,
        });

        if (!dfs(neighbor)) return false;
      }
    }

    inStack.delete(node);
    result.unshift(node);

    steps.push({
      type: "visit",
      nodeId: node,
      description: `Added ${node} to result (position ${result.length})`,
    });

    return true;
  }

  for (const node of nodes) {
    if (!visited.has(node)) {
      if (!dfs(node)) {
        return steps;
      }
    }
  }

  // Show final order
  steps.push({
    type: "visit",
    nodeId: result[0],
    description: `Topological order: ${result.join(" → ")}`,
  });

  return steps;
}
