import { useWishSelection } from "../../hooks/useWishSelection";
import { cx } from "../../utils/classNames";
import { WISH_OPTIONS, WISH_STEP_COPY } from "./conts";
import type { WishStepProps } from "./types";
import { isWishSelected } from "./utils";
import "./WishStep.css";

export function WishStep({ selectedWish, onSelectWish, onContinue }: WishStepProps) {
  const selectWish = useWishSelection(onSelectWish, onContinue);

  return (
    <div className="step-content step-content--wish">
      <div className="title-block">
        <h1>{WISH_STEP_COPY.title}</h1>
      </div>

      <div className="wish-list" role="radiogroup" aria-label={WISH_STEP_COPY.ariaLabel}>
        {WISH_OPTIONS.map((wish) => {
          const isSelected = isWishSelected(wish.id, selectedWish);

          return (
            <button
              key={wish.id}
              type="button"
              className={cx("wish-option", isSelected && "is-selected")}
              onClick={() => selectWish(wish.id)}
              role="radio"
              aria-checked={isSelected}
            >
              <span className="wish-option__emoji" aria-hidden="true">
                {wish.emoji}
              </span>
              <span>{wish.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
