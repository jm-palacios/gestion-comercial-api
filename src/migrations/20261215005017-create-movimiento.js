"use strict";
const { TIPOS_MOVIMIENTO, aListaSql } = require("../config/constants");
 
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Movimientos", {
      idPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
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
      idFacturaDetalleFK: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: "FacturaDetalles",
          key: "idPK",
        },
        onDelete: "RESTRICT",
        onUpdate: "CASCADE"
      },
      fecha: {
        type: Sequelize.DATE,
      },
      tipo: {
       type: Sequelize.literal(`TEXT NOT NULL CHECK (tipo IN (${aListaSql(TIPOS_MOVIMIENTO)}))`),
      },
      cantidad: {
        type: Sequelize.INTEGER,
      },
      motivo: {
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
    await queryInterface.dropTable("Movimientos");
  },
};
