"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Localidad extends Model {
    static associate(models) {
      Localidad.hasMany(models.Cliente, {
        foreignKey: "idLocalidadFK",
        sourceKey: "idPK",
        as: "clientes",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Localidad.hasMany(models.Proveedor, {
        foreignKey: "idLocalidadFK",
        sourceKey: "idPK",
        as: "proveedores",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Localidad.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      nombre: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Localidad",
      tableName: "Localidades",
    },
  );
  return Localidad;
};
