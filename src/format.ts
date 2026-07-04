/** Format a number as Nigerian Naira, e.g. 45000 -> "₦45,000" */
export function formatPrice(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}

/**
 * Lighten a hex color slightly, used to generate the second stripe
 * color for the CSS-drawn texture-pattern swatches.
 */
export function shadeAlt(hex: string): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  let r = (num >> 16) + 18;
  let g = ((num >> 8) & 0xff) + 18;
  let b = (num & 0xff) + 18;
  r = Math.min(255, r);
  g = Math.min(255, g);
  b = Math.min(255, b);
  return `rgb(${r},${g},${b})`;
}
