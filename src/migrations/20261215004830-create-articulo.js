"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Articulos", {
      idPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nombre: {
        type: Sequelize.STRING,
      },
      precio_base: {
        type: Sequelize.DECIMAL,
      },
      stock_inicial: {
        type: Sequelize.INTEGER,
      },
      idProveedorFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Proveedores",
          key: "idPK"
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Articulos");
  },
};
