"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Movimiento extends Model {
    static associate(models) {
      Movimiento.belongsTo(models.Articulo, {
        foreignKey: "idArticuloFK",
        targetKey: "idPK",
        as: "articulo",
      });
      Movimiento.belongsTo(models.FacturaDetalle, {
        foreignKey: { name: "idFacturaDetalleFK", allowNull: true },
        targetKey: "idPK",
        as: "facturaDetalle",
      });
    }
  }
  Movimiento.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      idArticuloFK: DataTypes.INTEGER,
      idFacturaDetalleFK: DataTypes.INTEGER,
      fecha: DataTypes.DATE,
      tipo: DataTypes.STRING,
      cantidad: DataTypes.INTEGER,
      motivo: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Movimiento",
      tableName: "Movimientos",
    },
  );
  return Movimiento;
};
