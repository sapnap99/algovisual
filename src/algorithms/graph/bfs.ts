import { GraphAnimationStep } from "@/types/graph";

export function bfs(
  adjacencyList: Map<number, number[]>,
  startNode: number
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];
  const visited = new Set<number>();
  const queue: number[] = [];

  queue.push(startNode);
  visited.add(startNode);

  steps.push({
    type: "queue",
    nodeId: startNode,
    description: `Added node ${startNode} to queue`,
  });

  while (queue.length > 0) {
    const current = queue.shift()!;

    steps.push({
      type: "current",
      nodeId: current,
      description: `Visiting node ${current}`,
    });

    steps.push({
      type: "visit",
      nodeId: current,
      description: `Visited node ${current}`,
    });

    const neighbors = adjacencyList.get(current) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);

        steps.push({
          type: "explore",
          nodeId: neighbor,
          edge: { from: current, to: neighbor },
          description: `Exploring edge ${current} → ${neighbor}`,
        });

        steps.push({
          type: "queue",
          nodeId: neighbor,
          description: `Added node ${neighbor} to queue`,
        });
      }
    }
  }

  return steps;
}
