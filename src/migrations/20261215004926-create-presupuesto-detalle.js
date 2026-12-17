"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("PresupuestoDetalles", {
      idPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nPresupuestoFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Presupuestos",
          key: "nPresupuestoPK",
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      idArticuloFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Articulos",
          key: "idPK",
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      cantidad: {
        type: Sequelize.INTEGER,
      },
      precioUnitario: {
        type: Sequelize.DECIMAL,
      },
      descRecargo: {
        type: Sequelize.DECIMAL,
      },
      subtotal: {
        type: Sequelize.DECIMAL,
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
    await queryInterface.dropTable("PresupuestoDetalles");
  },
};
