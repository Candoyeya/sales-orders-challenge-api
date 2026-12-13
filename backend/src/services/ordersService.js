const itemRepository = require("../repositories/itemRepository");
const orderRepository = require("../repositories/orderRepository");
const { calculateOrderTotals } = require("../services/pricingService");

/**
 * Creates a sales order: resolves each item's current catalog price,
 * freezes it into the order, and persists the computed totals.
 * @param {{ customerName: string, items: Array<{ itemId: number, quantity: number }> }} data
 * @returns {Promise<Order>} The created order with its line items.
 */
async function createOrder({ customerName, items }) {
  const resolvedItems = await Promise.all(
    items.map(async ({ itemId, quantity }) => {
      const item = await itemRepository.findByID(itemId);
      return { itemId, unitPrice: item.price, quantity };
    }),
  );

  const { subtotal, tax, total } = calculateOrderTotals(resolvedItems);

  return orderRepository.create({
    customerName,
    subtotal,
    tax,
    total,
    items: resolvedItems,
  });
}

module.exports = { createOrder };
