import { useEffect, useRef, useCallback } from "react";
import { useDPStore } from "@/store/dp-store";
import { speedToDelay } from "@/utils/array";

export function useDPAnimation() {
  const { status, speed } = useDPStore();
  const lastUpdateTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const tick = useCallback(
    (timestamp: number) => {
      if (status !== "playing") return;

      const delay = speedToDelay(speed);

      if (timestamp - lastUpdateTime.current >= delay) {
        const store = useDPStore.getState();
        const { steps, currentStep } = store;

        if (currentStep >= steps.length) {
          useDPStore.setState({ status: "completed" });
          return;
        }

        const step = steps[currentStep];
        useDPStore.setState({
          cells: step.cells,
          description: step.description || "",
          result: step.result,
          currentStep: currentStep + 1,
        });

        if (currentStep + 1 >= steps.length) {
          useDPStore.setState({ status: "completed" });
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
