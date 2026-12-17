"use strict";
const { TIPOS_CTA_CTE, aListaSql } = require("../config/constants");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("CtaCteDetalles", {
      idPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      idCuentaCorrienteFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "CuentaCorrientes",
          key: "idPK",
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      nFacturaFK: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "Facturas",
          key: "nFacturaPK"
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      fecha: {
        type: Sequelize.DATE,
      },
      tipo: {
        type: Sequelize.literal(`TEXT NOT NULL CHECK(tipo IN(${aListaSql(TIPOS_CTA_CTE)}))`),
      },
      monto: {
        type: Sequelize.DECIMAL,
      },
      observacion: {
        type: Sequelize.STRING,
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
    await queryInterface.dropTable("CtaCteDetalles");
  },
};
