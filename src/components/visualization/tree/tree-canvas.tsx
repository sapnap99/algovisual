"use client";

import { useRef, useEffect } from "react";
import { TreeNode } from "@/types/tree";

interface TreeCanvasProps {
  nodes: TreeNode[];
  rootId: number | null;
  highlightedNodeId: number | null;
  width?: number;
  height?: number;
}

export function TreeCanvas({
  nodes,
  rootId,
  highlightedNodeId,
  width = 800,
  height = 500,
}: TreeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    // Draw edges
    nodes.forEach((node) => {
      if (node.left !== null) {
        const leftNode = nodes.find((n) => n.id === node.left);
        if (leftNode) {
          drawEdge(ctx, node, leftNode);
        }
      }
      if (node.right !== null) {
        const rightNode = nodes.find((n) => n.id === node.right);
        if (rightNode) {
          drawEdge(ctx, node, rightNode);
        }
      }
    });

    // Draw nodes
    nodes.forEach((node) => {
      drawNode(ctx, node, node.id === highlightedNodeId);
    });
  }, [nodes, rootId, highlightedNodeId, width, height]);

  function drawEdge(
    ctx: CanvasRenderingContext2D,
    from: TreeNode,
    to: TreeNode
  ) {
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function drawNode(
    ctx: CanvasRenderingContext2D,
    node: TreeNode,
    highlighted: boolean
  ) {
    const radius = highlighted ? 26 : 22;

    // Node circle
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);

    if (highlighted) {
      ctx.fillStyle = "#f59e0b";
      ctx.shadowColor = "rgba(245, 158, 11, 0.5)";
      ctx.shadowBlur = 20;
    } else if (node.color === "red") {
      ctx.fillStyle = "#ef4444";
      ctx.shadowColor = "rgba(239, 68, 68, 0.3)";
      ctx.shadowBlur = 15;
    } else {
      ctx.fillStyle = "#6366f1";
      ctx.shadowColor = "rgba(99, 102, 241, 0.3)";
      ctx.shadowBlur = 15;
    }

    ctx.fill();

    // Reset shadow
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;

    // Border
    ctx.strokeStyle = highlighted
      ? "#fbbf24"
      : node.color === "red"
      ? "#f87171"
      : "#818cf8";
    ctx.lineWidth = highlighted ? 3 : 2;
    ctx.stroke();

    // Value text
    ctx.fillStyle = "white";
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(node.value.toString(), node.x, node.y);
  }

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="w-full max-w-[800px] h-auto rounded-2xl bg-white/[0.02] border border-white/5"
    />
  );
}
