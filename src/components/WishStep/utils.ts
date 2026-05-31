import type { WishId } from "../../types";

export function isWishSelected(wishId: WishId, selectedWish: WishId | "") {
  return wishId === selectedWish;
}
