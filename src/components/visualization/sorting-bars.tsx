"use client";

import { useSortingStore } from "@/store/sorting-store";
import { motion, AnimatePresence } from "framer-motion";

export function SortingBars() {
  const {
    array,
    comparingIndices,
    swappingIndices,
    sortedIndices,
    pivotIndex,
    status,
  } = useSortingStore();

  const maxVal = Math.max(...array);

  return (
    <div className="w-full h-[500px] flex items-end justify-center gap-[2px] px-4">
      <AnimatePresence>
        {array.map((value, index) => {
          const height = (value / maxVal) * 420;
          const width = Math.max(2, Math.floor(800 / array.length) - 2);

          let bgColor = "rgba(99, 102, 241, 0.6)"; // default indigo
          let scale = 1;
          let zIndex = 0;

          if (sortedIndices.includes(index)) {
            bgColor = "rgba(34, 197, 94, 0.8)"; // green
          }

          if (comparingIndices.includes(index)) {
            bgColor = "rgba(234, 179, 8, 0.9)"; // yellow
            scale = 1.05;
            zIndex = 10;
          }

          if (swappingIndices.includes(index)) {
            bgColor = "rgba(239, 68, 68, 0.9)"; // red
            scale = 1.1;
            zIndex = 10;
          }

          if (pivotIndex === index) {
            bgColor = "rgba(168, 85, 247, 0.9)"; // purple
            scale = 1.1;
            zIndex = 10;
          }

          return (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: 1,
                height,
                backgroundColor: bgColor,
                scale,
                zIndex,
              }}
              transition={{
                type: "tween",
                duration: status === "playing" ? 0.08 : 0.3,
                ease: "easeInOut",
              }}
              style={{
                width: `${width}px`,
                borderRadius: "4px 4px 0 0",
                boxShadow: swappingIndices.includes(index)
                  ? "0 0 20px rgba(239, 68, 68, 0.5)"
                  : comparingIndices.includes(index)
                  ? "0 0 15px rgba(234, 179, 8, 0.4)"
                  : "none",
              }}
              className="origin-bottom"
            />
          );
        })}
      </AnimatePresence>
    </div>
  );
}
