"use strict";
const { CONDICIONES_PAGO, ESTADOS_PRESUPUESTO, aListaSql } = require("../config/constants");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Presupuestos", {
      nPresupuestoPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      fecha: {
        type: Sequelize.DATE,
      },
      condicionDePago: {
        type: Sequelize.literal(`TEXT NOT NULL CHECK (condicionDePago IN (${aListaSql(CONDICIONES_PAGO)}))`),
      },
      idClienteFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Clientes",
          key: "idPK"
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      estado: {
        type: Sequelize.literal(`TEXT NOT NULL DEFAULT 'borrador' CHECK (estado IN (${aListaSql(ESTADOS_PRESUPUESTO)}))`),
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
    await queryInterface.dropTable("Presupuestos");
  },
};
