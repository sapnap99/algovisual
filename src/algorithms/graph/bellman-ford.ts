import { GraphAnimationStep, GraphNode, GraphEdge } from "@/types/graph";

export function bellmanFord(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startNode: number
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];
  const distances = new Map<number, number>();
  const previous = new Map<number, number | null>();

  // Initialize distances
  nodes.forEach((n) => {
    distances.set(n.id, n.id === startNode ? 0 : Infinity);
    previous.set(n.id, null);
  });

  steps.push({
    type: "current",
    nodeId: startNode,
    description: `Starting Bellman-Ford from node ${startNode}`,
  });

  // Relax edges V-1 times
  const V = nodes.length;
  for (let i = 0; i < V - 1; i++) {
    let updated = false;

    for (const edge of edges) {
      const distU = distances.get(edge.from)!;
      const distV = distances.get(edge.to)!;
      const weight = edge.weight ?? 1;

      steps.push({
        type: "explore",
        nodeId: edge.to,
        edge: { from: edge.from, to: edge.to },
        description: `Relaxing edge ${edge.from} → ${edge.to} (weight: ${weight})`,
      });

      if (distU !== Infinity && distU + weight < distV) {
        distances.set(edge.to, distU + weight);
        previous.set(edge.to, edge.from);
        updated = true;

        steps.push({
          type: "current",
          nodeId: edge.to,
          description: `Updated distance to ${edge.to}: ${distU + weight}`,
        });
      }

      // Also check reverse direction for undirected graph
      if (distV !== Infinity && distV + weight < distU) {
        distances.set(edge.from, distV + weight);
        previous.set(edge.from, edge.to);
        updated = true;

        steps.push({
          type: "current",
          nodeId: edge.from,
          description: `Updated distance to ${edge.from}: ${distV + weight}`,
        });
      }
    }

    if (!updated) break;
  }

  // Mark all reachable nodes as visited
  nodes.forEach((n) => {
    if (distances.get(n.id)! < Infinity) {
      steps.push({
        type: "visit",
        nodeId: n.id,
        description: `Distance to ${n.id}: ${distances.get(n.id)}`,
      });
    }
  });

  return steps;
}
