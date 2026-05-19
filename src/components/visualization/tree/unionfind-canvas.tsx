"use client";

import { useRef, useEffect } from "react";
import { UFElement } from "@/algorithms/tree/unionfind";

interface UnionFindCanvasProps {
  elements: UFElement[];
  highlightA?: number;
  highlightB?: number;
  width?: number;
  height?: number;
}

export function UnionFindCanvas({
  elements,
  highlightA,
  highlightB,
  width = 800,
  height = 400,
}: UnionFindCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    // Draw parent pointers (arrows)
    elements.forEach((elem) => {
      if (elem.parent !== elem.id) {
        const parent = elements.find((e) => e.id === elem.parent);
        if (parent) {
          drawArrow(ctx, elem, parent);
        }
      }
    });

    // Draw elements
    elements.forEach((elem) => {
      const isHighlighted =
        elem.id === highlightA || elem.id === highlightB;
      const isRoot = elem.parent === elem.id;
      drawElement(ctx, elem, isHighlighted, isRoot);
    });
  }, [elements, highlightA, highlightB, width, height]);

  function drawArrow(
    ctx: CanvasRenderingContext2D,
    from: UFElement,
    to: UFElement
  ) {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const offsetX = (dx / dist) * 25;
    const offsetY = (dy / dist) * 25;

    ctx.beginPath();
    ctx.moveTo(from.x + offsetX, from.y + offsetY);
    ctx.lineTo(to.x - offsetX, to.y - offsetY);
    ctx.strokeStyle = "rgba(99, 102, 241, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Arrow head
    const angle = Math.atan2(dy, dx);
    const headLen = 10;
    ctx.beginPath();
    ctx.moveTo(to.x - offsetX, to.y - offsetY);
    ctx.lineTo(
      to.x - offsetX - headLen * Math.cos(angle - Math.PI / 6),
      to.y - offsetY - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(to.x - offsetX, to.y - offsetY);
    ctx.lineTo(
      to.x - offsetX - headLen * Math.cos(angle + Math.PI / 6),
      to.y - offsetY - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
  }

  function drawElement(
    ctx: CanvasRenderingContext2D,
    elem: UFElement,
    highlighted: boolean,
    isRoot: boolean
  ) {
    const radius = highlighted ? 28 : 24;

    // Element circle
    ctx.beginPath();
    ctx.arc(elem.x, elem.y, radius, 0, Math.PI * 2);

    if (highlighted) {
      ctx.fillStyle = "#f59e0b";
      ctx.shadowColor = "rgba(245, 158, 11, 0.5)";
      ctx.shadowBlur = 20;
    } else if (isRoot) {
      ctx.fillStyle = "#22c55e";
      ctx.shadowColor = "rgba(34, 197, 94, 0.3)";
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
      : isRoot
      ? "#4ade80"
      : "#818cf8";
    ctx.lineWidth = highlighted ? 3 : 2;
    ctx.stroke();

    // Value text
    ctx.fillStyle = "white";
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(elem.value.toString(), elem.x, elem.y);

    // Rank label
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.font = "10px system-ui, sans-serif";
    ctx.fillText(`r:${elem.rank}`, elem.x, elem.y + radius + 12);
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
