const { Item } = require("../models");

/**
 * Creates a new catalog item.
 * @param {{ name: string, price: number }} data
 * @returns {Promise<Item>} The Created Item
 */
async function create({ name, price }) {
  return Item.create({ name, price });
}

/**
 * Returns every catalog item.
 * @returns {Promise<Item[]>}
 */
async function findAll() {
  return Item.findAll({ order: [["id", "asc"]] });
}

/**
 * Finds a single catalog item by its id.
 * @param {number} id
 * @returns {Promise<Item|null>}
 */
async function findByID(id) {
  return Item.findByPk(id);
}

/**
 * Updates the price of an existing catalog item.
 * Past orders keep their own frozen unit_price and are never affected by this change.
 * @param {number} id
 * @param {number} price
 * @returns {Promise<Item|null>} The Updated item, or null if it does not exist.
 */
async function updatePrice(id, price) {
  const item = await Item.findByPk(id);
  if (!item) return null;

  item.price = price;
  await item.save();
  return item;
}

module.exports = {
  create,
  findAll,
  findByID,
  updatePrice,
};
