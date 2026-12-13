/**
 * Formats a date as dd/mm/aaaa, matching the format required by the PDF spec.
 * @param {Date|null} date
 * @returns {string|null}
 */
function formatDate(date) {
  if (!date) return null;

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Maps an Order model instance (with its line items and catalog items loaded)
 * into the response shape required by the PDF spec.
 * @param {Order} order
 * @returns {object}
 */
function mapOrderToResponse(order) {
  return {
    id: order.id,
    createdAt: formatDate(order.createdAt),
    cancelledAt: formatDate(order.cancelledAt),
    customerName: order.customerName,
    items: order.orderItems.map((orderItem) => ({
      name: orderItem.item.name,
      price: orderItem.unitPrice,
      quantity: orderItem.quantity,
    })),
    subtotal: order.subtotal,
    tax: order.tax,
    total: order.total,
  };
}

module.exports = {
  formatDate,
  mapOrderToResponse,
};
