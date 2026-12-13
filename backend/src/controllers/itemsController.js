const itemService = require("../services/itemsService");

/**
 * POST /items — creates a new catalog item.
 */
async function createItem(req, res) {
  const { name, price } = req.body;
  const item = await itemService.createItem({ name, price });

  res.status(201).json(item);
}

/**
 * GET /items — lists every catalog item.
 */
async function listItems(req, res) {
  const items = await itemService.listItems();

  res.status(200).json(items);
}

/**
 * PATCH /items/:id — updates the price of an existing catalog item.
 */
async function updatePrice(req, res) {
  const { id } = req.params;
  const { price } = req.body;
  const item = await itemService.updateItemPrice(id, price);

  if (!item) {
    return res.status(404).json({
      message: "Item not found",
    });
  }
  res.status(200).json(item);
}

module.exports = {
  createItem,
  listItems,
  updatePrice,
};
