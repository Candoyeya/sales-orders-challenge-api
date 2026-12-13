const { describe, test, expect } = require("@jest/globals");
const { calculateOrderTotals } = require("../../src/services/pricingService");

describe("calculateOrderTotals", () => {
  test("sums multiple line items with different quantities and applies tax", () => {
    const result = calculateOrderTotals([
      { unitPrice: 299, quantity: 1 },
      { unitPrice: 799, quantity: 2 },
    ]);

    expect(result).toEqual({ subtotal: 1897, tax: 303.52, total: 2200.52 });
  });

  test("rounds to 2 decimals without floating-point drift", () => {
    const result = calculateOrderTotals([{ unitPrice: 0.1, quantity: 3 }]);

    expect(result.subtotal).toBe(0.3);
  });
});
