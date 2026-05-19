import { TreeAnimationStep } from "@/types/tree";

export interface UFElement {
  id: number;
  value: number;
  parent: number;
  rank: number;
  x: number;
  y: number;
}

export interface UFAnimationStep {
  type: "find" | "union" | "path-compress" | "highlight";
  elements: UFElement[];
  a?: number;
  b?: number;
  rootA?: number;
  rootB?: number;
  description?: string;
}

function cloneElements(elements: UFElement[]): UFElement[] {
  return elements.map((e) => ({ ...e }));
}

function calculateUFPositions(elements: UFElement[]): void {
  // Group by root
  const groups = new Map<number, number[]>();
  elements.forEach((e) => {
    const root = findRoot(elements, e.id);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root)!.push(e.id);
  });

  let groupIndex = 0;
  const groupCount = groups.size;

  groups.forEach((memberIds, rootId) => {
    const baseX = 100 + (groupIndex * (800 - 100)) / Math.max(groupCount, 1);
    memberIds.forEach((memberId, memberIndex) => {
      const elem = elements.find((e) => e.id === memberId)!;
      elem.x = baseX + (memberIndex % 3) * 60;
      elem.y = 100 + Math.floor(memberIndex / 3) * 70;
    });
    groupIndex++;
  });
}

function findRoot(elements: UFElement[], id: number): number {
  let current = id;
  while (elements[current].parent !== current) {
    current = elements[current].parent;
  }
  return current;
}

export function createUnionFind(n: number): UFElement[] {
  const elements: UFElement[] = [];
  for (let i = 0; i < n; i++) {
    elements.push({
      id: i,
      value: i,
      parent: i,
      rank: 0,
      x: 0,
      y: 0,
    });
  }
  calculateUFPositions(elements);
  return elements;
}

export function unionFind(
  elements: UFElement[],
  a: number,
  b: number
): { elements: UFElement[]; steps: UFAnimationStep[] } {
  const steps: UFAnimationStep[] = [];
  let currentElements = cloneElements(elements);

  // Find root of a
  steps.push({
    type: "find",
    elements: cloneElements(currentElements),
    a,
    description: `Finding root of ${a}`,
  });

  let rootA = a;
  const pathA: number[] = [a];
  while (currentElements[rootA].parent !== rootA) {
    rootA = currentElements[rootA].parent;
    pathA.push(rootA);
  }

  steps.push({
    type: "highlight",
    elements: cloneElements(currentElements),
    rootA,
    description: `Root of ${a} is ${rootA}`,
  });

  // Find root of b
  steps.push({
    type: "find",
    elements: cloneElements(currentElements),
    b,
    description: `Finding root of ${b}`,
  });

  let rootB = b;
  const pathB: number[] = [b];
  while (currentElements[rootB].parent !== rootB) {
    rootB = currentElements[rootB].parent;
    pathB.push(rootB);
  }

  steps.push({
    type: "highlight",
    elements: cloneElements(currentElements),
    rootB,
    description: `Root of ${b} is ${rootB}`,
  });

  // Already in same set
  if (rootA === rootB) {
    steps.push({
      type: "highlight",
      elements: cloneElements(currentElements),
      description: `${a} and ${b} are already in the same set`,
    });
    return { elements: currentElements, steps };
  }

  // Union by rank
  steps.push({
    type: "union",
    elements: cloneElements(currentElements),
    a: rootA,
    b: rootB,
    description: `Union: ${rootA} and ${rootB}`,
  });

  if (currentElements[rootA].rank < currentElements[rootB].rank) {
    currentElements[rootA].parent = rootB;
  } else if (currentElements[rootA].rank > currentElements[rootB].rank) {
    currentElements[rootB].parent = rootA;
  } else {
    currentElements[rootB].parent = rootA;
    currentElements[rootA].rank++;
  }

  // Path compression for path B
  for (const nodeId of pathB) {
    if (nodeId !== rootB && nodeId !== b) {
      steps.push({
        type: "path-compress",
        elements: cloneElements(currentElements),
        a: nodeId,
        description: `Path compression: ${nodeId} → ${currentElements[rootA].parent === rootB ? rootB : rootA}`,
      });
      currentElements[nodeId].parent = currentElements[rootA].parent === rootB ? rootB : rootA;
    }
  }

  calculateUFPositions(currentElements);

  steps.push({
    type: "union",
    elements: cloneElements(currentElements),
    description: `Union complete: ${a} and ${b} are now connected`,
  });

  return { elements: currentElements, steps };
}

export function isConnected(elements: UFElement[], a: number, b: number): boolean {
  return findRoot(elements, a) === findRoot(elements, b);
}
