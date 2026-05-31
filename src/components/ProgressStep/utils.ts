import { PROGRESS_READY_VALUE, PROGRESS_RING } from "./conts";

export function getProgressRingMetrics(progress: number) {
  const { radius, viewBoxSize } = PROGRESS_RING;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / PROGRESS_READY_VALUE) * circumference;

  return {
    radius,
    center: viewBoxSize / 2,
    circumference,
    dashOffset,
    viewBox: `0 0 ${viewBoxSize} ${viewBoxSize}`,
  };
}
