"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Facturas", {
      nFacturaPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      fecha: {
        type: Sequelize.DATE,
      },
      condicionDePago: {
        type: Sequelize.STRING,
      },
      idClienteFK: {
        type: Sequelize.INTEGER,
      },
      nPresupuestoFK: {
        type: Sequelize.INTEGER,
      },
      estado: {
        type: Sequelize.STRING,
      },
      total: {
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
    await queryInterface.dropTable("Facturas");
  },
};
