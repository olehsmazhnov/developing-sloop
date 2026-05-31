import { cx } from "../../utils/classNames";
import { BACK_ICON_PATH, HEADER_COPY } from "./conts";
import type { AppHeaderProps } from "./types";
import {
  getHeaderProgressPercent,
  shouldRenderBackButton,
  shouldRenderHeaderContent,
} from "./utils";
import "./AppHeader.css";

export function AppHeader({
  onBack,
  canGoBack,
  step,
  isBlank = false,
}: AppHeaderProps) {
  const progressPercent = getHeaderProgressPercent(step);

  return (
    <header className={cx("app-header", isBlank && "app-header--blank")}>
      {shouldRenderHeaderContent(isBlank) && (
        <>
          {shouldRenderBackButton(canGoBack) && (
            <button
              className="icon-button"
              type="button"
              onClick={onBack}
              aria-label={HEADER_COPY.backAriaLabel}
            >
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
                <path
                  d={BACK_ICON_PATH}
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
              </svg>
            </button>
          )}

          <div className="header-progress" aria-hidden="true">
            <div className="header-progress__track">
              <div
                className="header-progress__fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
