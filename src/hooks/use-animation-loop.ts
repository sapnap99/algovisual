import { useEffect, useRef, useCallback } from "react";
import { useSortingStore } from "@/store/sorting-store";
import { speedToDelay } from "@/utils/array";

export function useAnimationLoop() {
  const {
    status,
    steps,
    currentStep,
    speed,
    applyStep,
    setStatus,
  } = useSortingStore();

  const lastUpdateTime = useRef(0);
  const rafId = useRef<number | null>(null);

  const tick = useCallback(
    (timestamp: number) => {
      if (status !== "playing") return;

      const delay = speedToDelay(speed);

      if (timestamp - lastUpdateTime.current >= delay) {
        const store = useSortingStore.getState();
        const { steps, currentStep, applyStep, setStatus } = store;

        if (currentStep >= steps.length) {
          setStatus("completed");
          return;
        }

        const step = steps[currentStep];
        applyStep(step);

        useSortingStore.setState({ currentStep: currentStep + 1 });

        if (currentStep + 1 >= steps.length) {
          setStatus("completed");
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

  return { status, currentStep, totalSteps: steps.length };
}
