import { useEffect, useState } from "react";
import { PROGRESS_ANIMATION_MS, PROGRESS_READY_VALUE } from "../components/ProgressStep/conts";

export function useProgressAnimation() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrameId = 0;
    const startedAt = performance.now();

    setProgress(0);

    const tick = (time: number) => {
      const ratio = Math.min((time - startedAt) / PROGRESS_ANIMATION_MS, 1);

      setProgress(Math.round(ratio * PROGRESS_READY_VALUE));

      if (ratio < 1) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(animationFrameId);
  }, []);

  return {
    progress,
    isReady: progress === PROGRESS_READY_VALUE,
  };
}
