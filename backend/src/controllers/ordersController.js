const orderService = require("../services/ordersService");
const { mapOrderToResponse } = require("../services/orderMapper");
const { parseDateFrom, parseDateTo } = require("../utils/dateRange");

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

/**
 * GET /orders — lists orders, optionally filtered by creation and cancellation date ranges.
 */
async function listOrders(req, res) {
  try {
    const { createdFrom, createdTo, cancelledFrom, cancelledTo } = req.query;

    const orders = await orderService.listOrders({
      createdFrom: createdFrom ? parseDateFrom(createdFrom) : undefined,
      createdTo: createdTo ? parseDateTo(createdTo) : undefined,
      cancelledFrom: cancelledFrom ? parseDateFrom(cancelledFrom) : undefined,
      cancelledTo: cancelledTo ? parseDateTo(cancelledTo) : undefined,
    });

    res.status(200).json(orders.map(mapOrderToResponse));
  } catch (error) {
    res.status(500).json({
      message: "Could not list orders",
    });
  }
}

/**
 * GET /orders/:id — returns a single order by id, 404 if it does not exist.
 */
async function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }
    res.status(200).json(mapOrderToResponse(order));
  } catch (error) {
    res.status(500).json({
      message: "Could not get order",
    });
  }
}

/**
 * PATCH /orders/:id/cancel — cancels an order, rejecting it if already cancelled.
 */
async function cancelOrder(req, res) {
  try {
    const { id } = req.params;
    const result = await orderService.cancelOrder(id);

    if (result.status == "not_found") {
      return res.status(404).json({ message: "Order not found" });
    }

    if (result.status == "already_cancelled") {
      return res.status(409).json({ message: "Order is already cancelled" });
    }

    res.status(200).json(mapOrderToResponse(result.order));
  } catch (error) {
    res.status(500).json({
      message: "Could not cancel order",
    });
  }
}

module.exports = { createOrder, listOrders, getOrderById, cancelOrder };
