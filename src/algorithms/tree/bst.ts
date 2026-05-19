import { TreeNode, TreeAnimationStep } from "@/types/tree";

let nextId = 0;

function createNode(value: number): TreeNode {
  return {
    id: nextId++,
    value,
    left: null,
    right: null,
    parent: null,
    height: 1,
    x: 0,
    y: 0,
    color: "black",
  };
}

function cloneNodes(nodes: TreeNode[]): TreeNode[] {
  return nodes.map((n) => ({ ...n }));
}

function calculatePositions(
  nodes: TreeNode[],
  rootId: number | null,
  x: number,
  y: number,
  horizontalSpacing: number
): void {
  if (rootId === null) return;

  const node = nodes.find((n) => n.id === rootId);
  if (!node) return;

  node.x = x;
  node.y = y;

  const childY = y + 70;
  const spacing = horizontalSpacing / 2;

  if (node.left !== null) {
    calculatePositions(nodes, node.left, x - spacing, childY, spacing);
  }
  if (node.right !== null) {
    calculatePositions(nodes, node.right, x + spacing, childY, spacing);
  }
}

export function bstInsert(
  nodes: TreeNode[],
  value: number
): { nodes: TreeNode[]; steps: TreeAnimationStep[]; rootId: number | null } {
  const steps: TreeAnimationStep[] = [];
  let currentNodes = cloneNodes(nodes);
  let rootId: number | null = currentNodes.length > 0 ? currentNodes[0].id : null;

  if (rootId === null) {
    const newNode = createNode(value);
    currentNodes.push(newNode);
    rootId = newNode.id;

    steps.push({
      type: "insert",
      nodeId: newNode.id,
      nodes: cloneNodes(currentNodes),
      description: `Inserted ${value} as root`,
    });

    return { nodes: currentNodes, steps, rootId };
  }

  let current = rootId;

  while (true) {
    const currentNode = currentNodes.find((n) => n.id === current)!;

    steps.push({
      type: "compare",
      nodeId: current,
      nodes: cloneNodes(currentNodes),
      description: `Comparing ${value} with ${currentNode.value}`,
    });

    if (value < currentNode.value) {
      if (currentNode.left === null) {
        const newNode = createNode(value);
        newNode.parent = current;
        currentNodes.push(newNode);
        currentNode.left = newNode.id;

        calculatePositions(currentNodes, rootId, 400, 50, 200);

        steps.push({
          type: "insert",
          nodeId: newNode.id,
          nodes: cloneNodes(currentNodes),
          description: `Inserted ${value} as left child of ${currentNode.value}`,
        });

        break;
      }
      current = currentNode.left;
    } else {
      if (currentNode.right === null) {
        const newNode = createNode(value);
        newNode.parent = current;
        currentNodes.push(newNode);
        currentNode.right = newNode.id;

        calculatePositions(currentNodes, rootId, 400, 50, 200);

        steps.push({
          type: "insert",
          nodeId: newNode.id,
          nodes: cloneNodes(currentNodes),
          description: `Inserted ${value} as right child of ${currentNode.value}`,
        });

        break;
      }
      current = currentNode.right;
    }
  }

  return { nodes: currentNodes, steps, rootId };
}

export function bstSearch(
  nodes: TreeNode[],
  rootId: number | null,
  value: number
): TreeAnimationStep[] {
  const steps: TreeAnimationStep[] = [];
  if (rootId === null) return steps;

  let current: number | null = rootId;

  while (current !== null) {
    const currentNode = nodes.find((n) => n.id === current)!;

    steps.push({
      type: "compare",
      nodeId: current,
      nodes: cloneNodes(nodes),
      description: `Comparing ${value} with ${currentNode.value}`,
    });

    if (value === currentNode.value) {
      steps.push({
        type: "found",
        nodeId: current,
        nodes: cloneNodes(nodes),
        description: `Found ${value}!`,
      });
      return steps;
    }

    if (value < currentNode.value) {
      current = currentNode.left;
    } else {
      current = currentNode.right;
    }
  }

  steps.push({
    type: "compare",
    nodes: cloneNodes(nodes),
    description: `${value} not found in tree`,
  });

  return steps;
}

export function createBSTFromValues(values: number[]): {
  nodes: TreeNode[];
  steps: TreeAnimationStep[];
  rootId: number | null;
} {
  nextId = 0;
  let nodes: TreeNode[] = [];
  let allSteps: TreeAnimationStep[] = [];
  let rootId: number | null = null;

  for (const value of values) {
    const result = bstInsert(nodes, value);
    nodes = result.nodes;
    rootId = result.rootId;
    allSteps = allSteps.concat(result.steps);
  }

  return { nodes, steps: allSteps, rootId };
}
