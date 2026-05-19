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

function getHeight(nodes: TreeNode[], nodeId: number | null): number {
  if (nodeId === null) return 0;
  const node = nodes.find((n) => n.id === nodeId);
  return node ? node.height : 0;
}

function updateHeight(nodes: TreeNode[], nodeId: number): void {
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return;
  node.height =
    1 + Math.max(getHeight(nodes, node.left), getHeight(nodes, node.right));
}

function getBalanceFactor(nodes: TreeNode[], nodeId: number): number {
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return 0;
  return getHeight(nodes, node.left) - getHeight(nodes, node.right);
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

function rotateRight(
  nodes: TreeNode[],
  yId: number,
  rootId: number
): { nodes: TreeNode[]; newRootId: number } {
  const y = nodes.find((n) => n.id === yId)!;
  const xId = y.left!;
  const x = nodes.find((n) => n.id === xId)!;
  const T2Id = x.right;

  // Perform rotation
  x.right = yId;
  y.left = T2Id;

  // Update parents
  x.parent = y.parent;
  y.parent = xId;
  if (T2Id !== null) {
    const T2 = nodes.find((n) => n.id === T2Id)!;
    T2.parent = yId;
  }

  // Update heights
  updateHeight(nodes, yId);
  updateHeight(nodes, xId);

  // Update root if needed
  const newRootId = rootId === yId ? xId : rootId;

  // Update parent's child pointer
  if (x.parent !== null) {
    const parentNode = nodes.find((n) => n.id === x.parent)!;
    if (parentNode.left === yId) {
      parentNode.left = xId;
    } else {
      parentNode.right = xId;
    }
  }

  return { nodes, newRootId };
}

function rotateLeft(
  nodes: TreeNode[],
  xId: number,
  rootId: number
): { nodes: TreeNode[]; newRootId: number } {
  const x = nodes.find((n) => n.id === xId)!;
  const yId = x.right!;
  const y = nodes.find((n) => n.id === yId)!;
  const T2Id = y.left;

  // Perform rotation
  y.left = xId;
  x.right = T2Id;

  // Update parents
  y.parent = x.parent;
  x.parent = yId;
  if (T2Id !== null) {
    const T2 = nodes.find((n) => n.id === T2Id)!;
    T2.parent = xId;
  }

  // Update heights
  updateHeight(nodes, xId);
  updateHeight(nodes, yId);

  // Update root if needed
  const newRootId = rootId === xId ? yId : rootId;

  // Update parent's child pointer
  if (y.parent !== null) {
    const parentNode = nodes.find((n) => n.id === y.parent)!;
    if (parentNode.left === xId) {
      parentNode.left = yId;
    } else {
      parentNode.right = yId;
    }
  }

  return { nodes, newRootId };
}

export function avlInsert(
  nodes: TreeNode[],
  rootId: number | null,
  value: number
): { nodes: TreeNode[]; steps: TreeAnimationStep[]; rootId: number | null } {
  const steps: TreeAnimationStep[] = [];
  let currentNodes = cloneNodes(nodes);
  let currentRootId = rootId;

  // Standard BST insert
  if (currentRootId === null) {
    const newNode = createNode(value);
    currentNodes.push(newNode);
    currentRootId = newNode.id;

    steps.push({
      type: "insert",
      nodeId: newNode.id,
      nodes: cloneNodes(currentNodes),
      description: `Inserted ${value} as root`,
    });

    return { nodes: currentNodes, steps, rootId: currentRootId };
  }

  // Find insertion point
  let current = currentRootId;
  let path: number[] = [];

  while (true) {
    const currentNode = currentNodes.find((n) => n.id === current)!;
    path.push(current);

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

  // Update heights and balance
  for (let i = path.length - 1; i >= 0; i--) {
    const nodeId = path[i];
    updateHeight(currentNodes, nodeId);
    const balance = getBalanceFactor(currentNodes, nodeId);

    steps.push({
      type: "balance",
      nodeId,
      nodes: cloneNodes(currentNodes),
      description: `Balance factor of ${currentNodes.find((n) => n.id === nodeId)!.value}: ${balance}`,
    });

    // Left Left
    if (balance > 1 && value < currentNodes.find((n) => n.id === currentNodes.find((n) => n.id === nodeId)!.left!)!.value) {
      steps.push({
        type: "rotate-right",
        nodeId,
        nodes: cloneNodes(currentNodes),
        description: `Right rotation on ${currentNodes.find((n) => n.id === nodeId)!.value}`,
      });
      const result = rotateRight(currentNodes, nodeId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;
      calculatePositions(currentNodes, currentRootId, 400, 50, 200);
      steps.push({
        type: "rotate-right",
        nodes: cloneNodes(currentNodes),
        description: `After right rotation`,
      });
    }
    // Right Right
    else if (balance < -1 && value > currentNodes.find((n) => n.id === currentNodes.find((n) => n.id === nodeId)!.right!)!.value) {
      steps.push({
        type: "rotate-left",
        nodeId,
        nodes: cloneNodes(currentNodes),
        description: `Left rotation on ${currentNodes.find((n) => n.id === nodeId)!.value}`,
      });
      const result = rotateLeft(currentNodes, nodeId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;
      calculatePositions(currentNodes, currentRootId, 400, 50, 200);
      steps.push({
        type: "rotate-left",
        nodes: cloneNodes(currentNodes),
        description: `After left rotation`,
      });
    }
    // Left Right
    else if (balance > 1 && value > currentNodes.find((n) => n.id === currentNodes.find((n) => n.id === nodeId)!.left!)!.value) {
      const leftId = currentNodes.find((n) => n.id === nodeId)!.left!;
      steps.push({
        type: "rotate-left",
        nodeId: leftId,
        nodes: cloneNodes(currentNodes),
        description: `Left rotation on ${currentNodes.find((n) => n.id === leftId)!.value}`,
      });
      let result = rotateLeft(currentNodes, leftId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;

      steps.push({
        type: "rotate-right",
        nodeId,
        nodes: cloneNodes(currentNodes),
        description: `Right rotation on ${currentNodes.find((n) => n.id === nodeId)!.value}`,
      });
      result = rotateRight(currentNodes, nodeId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;
      calculatePositions(currentNodes, currentRootId, 400, 50, 200);
    }
    // Right Left
    else if (balance < -1 && value < currentNodes.find((n) => n.id === currentNodes.find((n) => n.id === nodeId)!.right!)!.value) {
      const rightId = currentNodes.find((n) => n.id === nodeId)!.right!;
      steps.push({
        type: "rotate-right",
        nodeId: rightId,
        nodes: cloneNodes(currentNodes),
        description: `Right rotation on ${currentNodes.find((n) => n.id === rightId)!.value}`,
      });
      let result = rotateRight(currentNodes, rightId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;

      steps.push({
        type: "rotate-left",
        nodeId,
        nodes: cloneNodes(currentNodes),
        description: `Left rotation on ${currentNodes.find((n) => n.id === nodeId)!.value}`,
      });
      result = rotateLeft(currentNodes, nodeId, currentRootId);
      currentNodes = result.nodes;
      currentRootId = result.newRootId;
      calculatePositions(currentNodes, currentRootId, 400, 50, 200);
    }
  }

  return { nodes: currentNodes, steps, rootId: currentRootId };
}

export function createAVLFromValues(values: number[]): {
  nodes: TreeNode[];
  steps: TreeAnimationStep[];
  rootId: number | null;
} {
  nextId = 0;
  let nodes: TreeNode[] = [];
  let allSteps: TreeAnimationStep[] = [];
  let rootId: number | null = null;

  for (const value of values) {
    const result = avlInsert(nodes, rootId, value);
    nodes = result.nodes;
    rootId = result.rootId;
    allSteps = allSteps.concat(result.steps);
  }

  return { nodes, steps: allSteps, rootId };
}
