import { GraphAnimationStep, GraphNode, GraphEdge } from "@/types/graph";

export function dijkstra(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startNode: number,
  endNode?: number
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];
  const distances = new Map<number, number>();
  const previous = new Map<number, number | null>();
  const visited = new Set<number>();

  // Build weighted adjacency list
  const adj = new Map<number, { neighbor: number; weight: number }[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    const weight = e.weight ?? 1;
    adj.get(e.from)?.push({ neighbor: e.to, weight });
    adj.get(e.to)?.push({ neighbor: e.from, weight });
  });

  // Initialize distances
  nodes.forEach((n) => {
    distances.set(n.id, n.id === startNode ? 0 : Infinity);
    previous.set(n.id, null);
  });

  // Priority queue (simple implementation)
  const pq: { node: number; dist: number }[] = [{ node: startNode, dist: 0 }];

  steps.push({
    type: "current",
    nodeId: startNode,
    description: `Starting Dijkstra from node ${startNode}`,
  });

  while (pq.length > 0) {
    // Get node with minimum distance
    pq.sort((a, b) => a.dist - b.dist);
    const { node: current } = pq.shift()!;

    if (visited.has(current)) continue;
    visited.add(current);

    steps.push({
      type: "visit",
      nodeId: current,
      description: `Visiting node ${current} (distance: ${distances.get(current)})`,
    });

    // If we reached the end node, reconstruct path
    if (endNode !== undefined && current === endNode) {
      const path: number[] = [];
      let curr: number | null = endNode;
      while (curr !== null) {
        path.unshift(curr);
        curr = previous.get(curr) ?? null;
      }

      for (const node of path) {
        steps.push({
          type: "path",
          nodeId: node,
          path: [...path],
          description: `Shortest path: ${path.join(" → ")}`,
        });
      }
      return steps;
    }

    const neighbors = adj.get(current) || [];
    for (const { neighbor, weight } of neighbors) {
      if (visited.has(neighbor)) continue;

      const newDist = distances.get(current)! + weight;

      steps.push({
        type: "explore",
        nodeId: neighbor,
        edge: { from: current, to: neighbor },
        description: `Checking edge ${current} → ${neighbor} (weight: ${weight})`,
      });

      if (newDist < distances.get(neighbor)!) {
        distances.set(neighbor, newDist);
        previous.set(neighbor, current);
        pq.push({ node: neighbor, dist: newDist });

        steps.push({
          type: "current",
          nodeId: neighbor,
          description: `Updated distance to ${neighbor}: ${newDist}`,
        });
      }
    }
  }

  return steps;
}
