const orderService = require("../services/ordersService");
const { mapOrderToResponse } = require("../services/orderMapper");

/**
 * POST /orders — creates a new sales order with frozen pricing.
 */
async function createOrder(req, res) {
  try {
    const { customerName, items } = req.body;
    const order = await orderService.createOrder({ customerName, items });

    res.status(201).json(mapOrderToResponse(order));
  } catch (error) {
    res.status(500).json({
      message: "Could not create order",
    });
  }
}

module.exports = { createOrder };
