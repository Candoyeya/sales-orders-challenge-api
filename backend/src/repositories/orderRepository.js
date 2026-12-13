const { Op } = require("sequelize");
const { Order, OrderItem, Item, sequelize } = require("../models");

/**
 * Creates an order together with its line items in a single transaction.
 * @param {object} data
 * @param {string} data.customerName
 * @param {number} data.subtotal
 * @param {number} data.tax
 * @param {number} data.total
 * @param {Array<{ itemId: number, unitPrice: number, quantity: number }>} data.items
 * @returns {Promise<Order>} The created order with its line items.
 */
async function create({ customerName, subtotal, tax, total, items }) {
  return sequelize.transaction(async (t) => {
    const order = await Order.create(
      { customerName, subtotal, tax, total },
      { transaction: t },
    );

    await OrderItem.bulkCreate(
      items.map((item) => ({
        orderId: order.id,
        itemId: item.itemId,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      })),
      { transaction: t },
    );

    return findByID(order.id, t);
  });
}

/**
 * Finds a single order with its line items and catalog item details.
 * @param {number} id
 * @param {import("sequelize").Transaction} [transaction]
 * @returns {Promise<Order|null>}
 */
async function findByID(id, transaction) {
  return Order.findByPk(id, {
    include: [
      {
        model: OrderItem,
        as: "orderItems",
        include: [{ model: Item, as: "item" }],
      },
    ],
    transaction,
  });
}

/**
 * Finds orders, optionally filtered by creation date range and cancellation date range.
 * @param {object} [filters]
 * @param {Date} [filters.createdFrom]
 * @param {Date} [filters.createdTo]
 * @param {Date} [filters.cancelledFrom]
 * @param {Date} [filters.cancelledTo]
 * @returns {Promise<Order[]>}
 */
async function findAll({
  createdFrom,
  createdTo,
  cancelledFrom,
  cancelledTo,
} = {}) {
  const where = {};

  if (createdFrom || createdTo) {
    where.createdAt = {};
    if (createdFrom) where.createdAt[Op.gte] = createdFrom;
    if (createdTo) where.createdAt[Op.lte] = createdTo;
  }

  if (cancelledFrom || cancelledTo) {
    where.cancelledAt = {};
    if (cancelledFrom) where.cancelledAt[Op.gte] = cancelledFrom;
    if (cancelledTo) where.cancelledAt[Op.lte] = cancelledTo;
  }

  return Order.findAll({
    where,
    include: [
      {
        model: OrderItem,
        as: "orderItems",
        include: [{ model: Item, as: "item" }],
      },
    ],
  });
}

/**
 * Marks an order as cancelled by setting its cancellation date.
 * @param {number} id
 * @returns {Promise<Order|null>} The updated order, or null if it does not exist.
 */
async function cancel(id) {
  const order = await Order.findByPk(id);
  if (!order) return null;

  order.cancelledAt = new Date();
  await order.save();
  return order;
}

module.exports = {
  create,
  findAll,
  findByID,
  cancel,
};
