import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/classNames";
import { STEP_EXIT_MS } from "./conts";
import type { ActivePanel, StepTransitionProps, VisiblePanel } from "./types";
import { getMotionDuration, getTransitionDirection, shouldSkipExitTransition } from "./utils";
import "./StepTransition.css";

export function StepTransition({ activeStep, children }: StepTransitionProps) {
  const [visiblePanel, setVisiblePanel] = useState<VisiblePanel>({
    step: activeStep,
    children,
    phase: "idle",
  });
  const visiblePanelRef = useRef(visiblePanel);
  const pendingPanelRef = useRef<ActivePanel | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  const updateVisiblePanel = (nextPanel: VisiblePanel) => {
    visiblePanelRef.current = nextPanel;
    setVisiblePanel(nextPanel);
  };

  useLayoutEffect(() => {
    const currentPanel = visiblePanelRef.current;

    if (currentPanel.step === activeStep) {
      pendingPanelRef.current = null;

      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }

      if (currentPanel.phase !== "idle" || currentPanel.children !== children) {
        updateVisiblePanel({ step: activeStep, children, phase: "idle" });
      }

      return undefined;
    }

    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }

    if (shouldSkipExitTransition(currentPanel.step, activeStep)) {
      pendingPanelRef.current = null;
      updateVisiblePanel({ step: activeStep, children, phase: "idle" });

      return undefined;
    }

    const direction = getTransitionDirection(currentPanel.step, activeStep);

    pendingPanelRef.current = { step: activeStep, children };

    updateVisiblePanel({
      ...currentPanel,
      direction,
      phase: "exiting",
    });

    exitTimerRef.current = window.setTimeout(() => {
      const nextPanel = pendingPanelRef.current;

      if (!nextPanel) {
        return;
      }

      updateVisiblePanel({
        ...nextPanel,
        phase: "idle",
      });
      pendingPanelRef.current = null;
      exitTimerRef.current = null;
    }, getMotionDuration(STEP_EXIT_MS));

    return undefined;
  }, [activeStep, children]);

  useEffect(
    () => () => {
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
      }
    },
    [],
  );

  return (
    <div className="step-transition">
      <div
        key={`${visiblePanel.step}-${visiblePanel.phase}`}
        className={cx(
          "step-transition__panel",
          visiblePanel.phase === "exiting" && "step-transition__panel--exit",
          visiblePanel.phase === "exiting" &&
            `step-transition__panel--exit-${visiblePanel.direction}`,
        )}
      >
        {visiblePanel.children}
      </div>
    </div>
  );
}
