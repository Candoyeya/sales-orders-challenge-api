const { body } = require("express-validator");
const itemRepository = require("../repositories/itemRepository");

/**
 * Validation chain for POST /orders.
 * Checks customer name, item list shape, quantities and that every
 * referenced item actually exists in the catalog.
 */
const createOrderValidators = [
  body("customerName")
    .trim()
    .notEmpty()
    .withMessage("customerName is required"),

  body("items")
    .isArray({ min: 1 })
    .withMessage("items must be a non-empty array"),

  body("items.*.itemId")
    .isInt()
    .withMessage("items.*.itemId must be an integer")
    .bail()
    .custom(async (itemId) => {
      const item = await itemRepository.findByID(itemId);
      if (!item) {
        throw new Error(`item ${itemId} does not exist in the catalog`);
      }

      return true;
    }),

  body("items.*.quantity")
    .isInt({ gt: 0 })
    .withMessage("items.*.quantity must be greater than 0"),
];

module.exports = { createOrderValidators };
