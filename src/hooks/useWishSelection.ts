import { useCallback } from "react";
import { WISH_AUTO_ADVANCE_MS } from "../components/WishStep/conts";
import type { WishId } from "../types";

export function useWishSelection(
  onSelectWish: (wish: WishId) => void,
  onContinue: () => void,
) {
  return useCallback(
    (wish: WishId) => {
      onSelectWish(wish);
      window.setTimeout(onContinue, WISH_AUTO_ADVANCE_MS);
    },
    [onContinue, onSelectWish],
  );
}
