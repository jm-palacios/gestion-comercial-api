"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Articulo extends Model {
    static associate(models) {
      Articulo.belongsTo(models.Proveedor, {
        foreignKey: "idProveedorFK",
        targetKey: "idPK",
        as: "proveedor",
      });
      Articulo.hasMany(models.PresupuestoDetalle, {
        foreignKey: "idArticuloFK",
        sourceKey: "idPK",
        as: "presupuestoDetalles",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Articulo.hasMany(models.FacturaDetalle, {
        foreignKey: "idArticuloFK",
        sourceKey: "idPK",
        as: "facturaDetalles",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Articulo.hasMany(models.Movimiento, {
        foreignKey: "idArticuloFK",
        sourceKey: "idPK",
        as: "movimientos",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Articulo.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: DataTypes.STRING,
      precio_base: DataTypes.DECIMAL,
      stock_inicial: DataTypes.INTEGER,
      idProveedorFK: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Articulo",
      tableName: "Articulos",
    },
  );
  return Articulo;
};
