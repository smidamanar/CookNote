/** Rule of three: quantity written for `from` people, recalculated for `to` people. */
export function scaleQuantity(
  quantity: number,
  from: number,
  to: number,
): number {
  if (from <= 0) {
    return quantity;
  }
  return Math.round((quantity * to * 100) / from) / 100;
}
