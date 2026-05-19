import { useEffect, useRef, useCallback } from "react";
import { useTreeStore } from "@/store/tree-store";
import { TreeAnimationStep } from "@/types/tree";
import { UFAnimationStep } from "@/algorithms/tree/unionfind";
import { speedToDelay } from "@/utils/array";

export function useTreeAnimation() {
  const { status, speed, algorithm } = useTreeStore();
  const lastUpdateTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const tick = useCallback(
    (timestamp: number) => {
      if (status !== "playing") return;

      const delay = speedToDelay(speed);

      if (timestamp - lastUpdateTime.current >= delay) {
        const store = useTreeStore.getState();
        const { steps, currentStep, algorithm } = store;

        if (currentStep >= steps.length) {
          useTreeStore.setState({ status: "completed" });
          return;
        }

        const step = steps[currentStep];

        if (algorithm === "unionfind") {
          const ufStep = step as UFAnimationStep;
          useTreeStore.setState({
            ufElements: ufStep.elements,
            ufHighlightA: ufStep.a,
            ufHighlightB: ufStep.b,
            description: ufStep.description || "",
          });
        } else {
          const treeStep = step as TreeAnimationStep;
          useTreeStore.setState({
            nodes: treeStep.nodes,
            highlightedNodeId: treeStep.nodeId ?? null,
            description: treeStep.description || "",
          });
        }

        useTreeStore.setState({ currentStep: currentStep + 1 });

        if (currentStep + 1 >= steps.length) {
          useTreeStore.setState({ status: "completed" });
          return;
        }

        lastUpdateTime.current = timestamp;
      }

      rafId.current = requestAnimationFrame(tick);
    },
    [status, speed]
  );

  useEffect(() => {
    if (status === "playing") {
      lastUpdateTime.current = performance.now();
      rafId.current = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [status, tick]);

  return { status };
}
