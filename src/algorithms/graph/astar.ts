import { GraphAnimationStep, GraphNode, GraphEdge } from "@/types/graph";

function heuristic(a: GraphNode, b: GraphNode): number {
  // Euclidean distance as heuristic
  return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2)) / 100;
}

export function astar(
  nodes: GraphNode[],
  edges: GraphEdge[],
  startNodeId: number,
  endNodeId: number
): GraphAnimationStep[] {
  const steps: GraphAnimationStep[] = [];

  const nodeMap = new Map<number, GraphNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));

  // Build weighted adjacency list
  const adj = new Map<number, { neighbor: number; weight: number }[]>();
  nodes.forEach((n) => adj.set(n.id, []));
  edges.forEach((e) => {
    const weight = e.weight ?? 1;
    adj.get(e.from)?.push({ neighbor: e.to, weight });
    adj.get(e.to)?.push({ neighbor: e.from, weight });
  });

  const gScore = new Map<number, number>();
  const fScore = new Map<number, number>();
  const previous = new Map<number, number | null>();
  const visited = new Set<number>();

  // Initialize scores
  nodes.forEach((n) => {
    gScore.set(n.id, Infinity);
    fScore.set(n.id, Infinity);
    previous.set(n.id, null);
  });

  gScore.set(startNodeId, 0);
  const startNode = nodeMap.get(startNodeId)!;
  const endNode = nodeMap.get(endNodeId)!;
  fScore.set(startNodeId, heuristic(startNode, endNode));

  // Open set (priority queue)
  const openSet: number[] = [startNodeId];

  steps.push({
    type: "current",
    nodeId: startNodeId,
    description: `Starting A* from node ${startNodeId} to node ${endNodeId}`,
  });

  while (openSet.length > 0) {
    // Get node with lowest fScore
    openSet.sort((a, b) => fScore.get(a)! - fScore.get(b)!);
    const current = openSet.shift()!;

    if (current === endNodeId) {
      // Reconstruct path
      const path: number[] = [];
      let curr: number | null = endNodeId;
      while (curr !== null) {
        path.unshift(curr);
        curr = previous.get(curr) ?? null;
      }

      for (const node of path) {
        steps.push({
          type: "path",
          nodeId: node,
          path: [...path],
          description: `A* found path: ${path.join(" → ")}`,
        });
      }
      return steps;
    }

    visited.add(current);

    steps.push({
      type: "visit",
      nodeId: current,
      description: `Visiting node ${current} (f=${fScore.get(current)?.toFixed(1)})`,
    });

    const neighbors = adj.get(current) || [];
    for (const { neighbor, weight } of neighbors) {
      if (visited.has(neighbor)) continue;

      steps.push({
        type: "explore",
        nodeId: neighbor,
        edge: { from: current, to: neighbor },
        description: `Checking edge ${current} → ${neighbor}`,
      });

      const tentativeG = gScore.get(current)! + weight;

      if (tentativeG < gScore.get(neighbor)!) {
        previous.set(neighbor, current);
        gScore.set(neighbor, tentativeG);
        const neighborNode = nodeMap.get(neighbor)!;
        fScore.set(neighbor, tentativeG + heuristic(neighborNode, endNode));

        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
          steps.push({
            type: "current",
            nodeId: neighbor,
            description: `Added ${neighbor} to open set (f=${fScore.get(neighbor)?.toFixed(1)})`,
          });
        }
      }
    }
  }

  steps.push({
    type: "visit",
    nodeId: startNodeId,
    description: "No path found",
  });

  return steps;
}
