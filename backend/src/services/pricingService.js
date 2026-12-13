const TAX_RATE = 0.16;

/**
 * Calculates subtotal, tax and total for a list of order items.
 * @param {Array<{ unitPrice: number, quantity: number }>} items
 * @returns {{ subtotal: number, tax: number, total: number }}
 */
function calculateOrderTotals(items) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  const tax = round(subtotal * TAX_RATE);
  const total = round(subtotal + tax);

  return { subtotal: round(subtotal), tax, total };
}

/**
 * Rounds a number to 2 decimal places, avoiding floating-point drift.
 * @param {number} value
 * @returns {number}
 */
function round(value) {
  return Math.round(value * 100) / 100;
}

module.exports = {
  calculateOrderTotals,
  TAX_RATE,
};
