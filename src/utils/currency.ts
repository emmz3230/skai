/** Formats a price in USD, e.g. 29.99 -> "$29.99". */
export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}