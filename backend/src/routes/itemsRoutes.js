const express = require("express");
const itemsController = require("../controllers/itemsController");

const router = express.Router();

router.post("/", itemsController.createItem);
router.get("/", itemsController.listItems);
router.patch("/:id", itemsController.updatePrice);

module.exports = router;
