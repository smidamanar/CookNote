/**
 * Converts user-entered numeric text into a finite number.
 * Accepts both comma and dot decimal separators.
 */
export function toNumber(text: string): number {
  const value = Number(text.trim().replace(',', '.'));
  return Number.isFinite(value) ? value : 0;
}

/** Checks whether a numeric recipe field contains a valid positive number. */
export function isPositiveNumber(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}