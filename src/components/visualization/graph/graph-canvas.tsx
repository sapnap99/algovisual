"use client";

import { useRef, useEffect } from "react";
import { GraphNode, GraphEdge } from "@/types/graph";

interface GraphCanvasProps {
  nodes: GraphNode[];
  edges: GraphEdge[];
  visitedNodes: Set<number>;
  currentNode: number | null;
  exploringEdge: { from: number; to: number } | null;
  path: number[];
  width?: number;
  height?: number;
}

export function GraphCanvas({
  nodes,
  edges,
  visitedNodes,
  currentNode,
  exploringEdge,
  path,
  width = 800,
  height = 500,
}: GraphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw edges
    edges.forEach((edge) => {
      const fromNode = nodes.find((n) => n.id === edge.from);
      const toNode = nodes.find((n) => n.id === edge.to);
      if (!fromNode || !toNode) return;

      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);

      // Highlight exploring edge
      if (
        exploringEdge &&
        exploringEdge.from === edge.from &&
        exploringEdge.to === edge.to
      ) {
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 3;
      } else if (
        path.includes(edge.from) &&
        path.includes(edge.to) &&
        Math.abs(path.indexOf(edge.from) - path.indexOf(edge.to)) === 1
      ) {
        ctx.strokeStyle = "#22c55e";
        ctx.lineWidth = 3;
      } else {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = 2;
      }

      ctx.stroke();
    });

    // Draw nodes
    nodes.forEach((node) => {
      const isVisited = visitedNodes.has(node.id);
      const isCurrent = currentNode === node.id;
      const isOnPath = path.includes(node.id);

      // Node circle
      ctx.beginPath();
      ctx.arc(node.x, node.y, isCurrent ? 28 : 24, 0, Math.PI * 2);

      if (isCurrent) {
        ctx.fillStyle = "#f59e0b";
        ctx.shadowColor = "rgba(245, 158, 11, 0.5)";
        ctx.shadowBlur = 20;
      } else if (isOnPath) {
        ctx.fillStyle = "#22c55e";
        ctx.shadowColor = "rgba(34, 197, 94, 0.3)";
        ctx.shadowBlur = 15;
      } else if (isVisited) {
        ctx.fillStyle = "#6366f1";
        ctx.shadowColor = "rgba(99, 102, 241, 0.3)";
        ctx.shadowBlur = 15;
      } else {
        ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
      }

      ctx.fill();

      // Reset shadow
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      // Node border
      ctx.strokeStyle = isCurrent
        ? "#fbbf24"
        : isOnPath
        ? "#4ade80"
        : isVisited
        ? "#818cf8"
        : "rgba(255, 255, 255, 0.2)";
      ctx.lineWidth = isCurrent ? 3 : 2;
      ctx.stroke();

      // Node label
      ctx.fillStyle = isVisited || isCurrent || isOnPath ? "white" : "rgba(255, 255, 255, 0.6)";
      ctx.font = "bold 14px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(node.id.toString(), node.x, node.y);
    });
  }, [nodes, edges, visitedNodes, currentNode, exploringEdge, path, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="w-full max-w-[800px] h-auto rounded-2xl bg-white/[0.02] border border-white/5"
    />
  );
}
