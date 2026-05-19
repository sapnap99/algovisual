export function generateRandomArray(size: number): number[] {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100) + 5
  );
}

export function speedToDelay(speed: number): number {
  // speed: 1 (slowest) -> 500ms, speed: 100 (fastest) -> 1ms
  return Math.max(1, Math.round(500 - (speed / 100) * 499));
}
