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

module.exports = router;
