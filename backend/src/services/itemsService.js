const itemRepository = require("../repositories/itemRepository");

/**
 * Creates a new catalog item.
 * @param {{ name: string, price: number }} data
 * @returns {Promise<Item>}
 */
async function createItem({ name, price }) {
  return itemRepository.create({ name, price });
}

/**
 * Returns every catalog item.
 * @returns {Promise<Item[]>}
 */
async function listItems() {
  return itemRepository.findAll();
}

/**
 * Updates the price of an existing catalog item.
 * @param {number} id
 * @param {number} price
 * @returns {Promise<Item|null>} The updated item, or null if it does not exist.
 */
async function updateItemPrice(id, price) {
  return itemRepository.updatePrice(id, price);
}

module.exports = {
  createItem,
  listItems,
  updateItemPrice,
};
