"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    /**
     * Registers this model's associations with the rest of the schema.
     * @param {object} models - All loaded Sequelize models.
     */
    static associate(models) {
      Order.hasMany(models.OrderItem, {
        foreignKey: "order_id",
        as: "orderItems",
      });
    }
  }

  Order.init(
    {
      customerName: { type: DataTypes.STRING, allowNull: false },
      subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      tax: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
      cancelledAt: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: "Order",
      tableName: "orders",
      underscored: true,
    },
  );

  return Order;
};
