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

/**
 * Lists orders, optionally filtered by creation and cancellation date ranges.
 * @param {object} [filters]
 * @param {Date} [filters.createdFrom]
 * @param {Date} [filters.createdTo]
 * @param {Date} [filters.cancelledFrom]
 * @param {Date} [filters.cancelledTo]
 * @returns {Promise<Order[]>}
 */
async function listOrders(filters) {
  return await orderRepository.findAll(filters);
}

/**
 * Finds a single order by its id, with its line items and catalog item details.
 * @param {number} id
 * @returns {Promise<Order|null>}
 */
async function getOrderById(id) {
  return await orderRepository.findByID(id);
}

/**
 * Cancels an order, recording its cancellation date.
 * Rejects the cancellation if the order does not exist or is already cancelled.
 * @param {number} id
 * @returns {Promise<{ status: "not_found" | "already_cancelled" | "cancelled", order?: Order }>}
 */
async function cancelOrder(id) {
  const order = await orderRepository.findByID(id);
  if (!order) {
    return { status: "not_found" };
  }

  if (order.cancelledAt) {
    return { status: "already_cancelled" };
  }

  await orderRepository.cancel(id);
  const cancelledOrder = await orderRepository.findByID(id);
  return { status: "cancelled", order: cancelledOrder };
}

module.exports = { createOrder, listOrders, getOrderById, cancelOrder };
