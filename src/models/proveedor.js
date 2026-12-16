"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Proveedor extends Model {
    static associate(models) {
      Proveedor.belongsTo(models.Localidad, {
        foreignKey: "idLocalidadFK",
        targetKey: "idPK",
        as: "localidad",
      });
      Proveedor.hasMany(models.Articulo, {
        foreignKey: "idProveedorFK",
        sourceKey: "idPK",
        as: "articulos",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Proveedor.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: DataTypes.STRING,
      calle: DataTypes.STRING,
      numero: DataTypes.STRING,
      idLocalidadFK: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Proveedor",
      tableName: "Proveedores",
    },
  );
  return Proveedor;
};
