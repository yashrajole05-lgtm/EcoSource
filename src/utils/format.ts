const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** Formats a number as Indian Rupees with lakh/crore grouping, e.g. ₹1,01,04,000. */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
