import type { WishId } from "../../types";

export interface WishStepProps {
  selectedWish: WishId | "";
  onSelectWish: (wish: WishId) => void;
  onContinue: () => void;
}
