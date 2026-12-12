"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("items", [
      {
        name: "Abrigo de lana para caballero",
        price: 1899.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Cartera de piel para caballero",
        price: 349.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Set de doctor para niños",
        price: 299.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Jeans de corte slim para caballero",
        price: 799.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Lentes de sol polarizados",
        price: 459.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "Tenis casuales",
        price: 1099.0,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("items", null, {});
  },
};
