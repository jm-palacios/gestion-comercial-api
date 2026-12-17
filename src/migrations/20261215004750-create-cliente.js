"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Clientes", {
      idPK: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      nombre: {
        type: Sequelize.STRING,
      },
      apellido: {
        type: Sequelize.STRING,
      },
      telefonos: {
        type: Sequelize.STRING,
      },
      calle: {
        type: Sequelize.STRING,
      },
      numero: {
        type: Sequelize.STRING,
      },
      idLocalidadFK: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Localidades",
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
    await queryInterface.dropTable("Clientes");
  },
};
