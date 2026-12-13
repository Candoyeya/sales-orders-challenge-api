const express = require("express");
const ordersController = require("../controllers/ordersController");
const { createOrderValidators } = require("../validators/orderValidators");
const validateRequest = require("../middlewares/validateRequest");

const router = express.Router();

router.post(
  "/",
  createOrderValidators,
  validateRequest,
  ordersController.createOrder,
);
router.get("/", ordersController.listOrders);
router.get("/:id", ordersController.getOrderById);

module.exports = router;
