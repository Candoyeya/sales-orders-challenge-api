"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Item extends Model {
    /**
     * Registers this model's associations with the rest of the schema.
     * @param {object} models - All loaded Sequelize models. 
     */
    static associate(models) {
      Item.hasMany(models.OrderItem, {
        foreignKey: "item_id",
        as: "orderItems",
      });
    }
  }

  Item.init(
    {
      name: { type: DataTypes.STRING, allowNull: false },
      price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    },
    {
      sequelize,
      modelName: "Item",
      tableName: "items",
      underscored: true,
    },
  );

  return Item;
};
