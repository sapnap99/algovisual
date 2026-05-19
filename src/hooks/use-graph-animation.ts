import { useEffect, useRef, useCallback } from "react";
import { useGraphStore } from "@/store/graph-store";
import { speedToDelay } from "@/utils/array";

export function useGraphAnimation() {
  const { status, speed } = useGraphStore();
  const lastUpdateTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const tick = useCallback(
    (timestamp: number) => {
      if (status !== "playing") return;

      const delay = speedToDelay(speed);

      if (timestamp - lastUpdateTime.current >= delay) {
        const store = useGraphStore.getState();
        const { steps, currentStep, applyStep } = store;

        if (currentStep >= steps.length) {
          useGraphStore.setState({ status: "completed" });
          return;
        }

        const step = steps[currentStep];
        applyStep(step);
        useGraphStore.setState({ currentStep: currentStep + 1 });

        if (currentStep + 1 >= steps.length) {
          useGraphStore.setState({ status: "completed" });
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
