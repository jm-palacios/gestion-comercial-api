"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class PresupuestoDetalle extends Model {
    static associate(models) {
      PresupuestoDetalle.belongsTo(models.Presupuesto, {
        foreignKey: "nPresupuestoFK",
        targetKey: "nPresupuestoPK",
        as: "presupuesto",
      });
      PresupuestoDetalle.belongsTo(models.Articulo, {
        foreignKey: "idArticuloFK",
        targetKey: "idPK",
        as: "articulo",
      });
    }
  }
  PresupuestoDetalle.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nPresupuestoFK: DataTypes.INTEGER,
      idArticuloFK: DataTypes.INTEGER,
      cantidad: DataTypes.INTEGER,
      precioUnitario: DataTypes.DECIMAL,
      descRecargo: DataTypes.DECIMAL,
      subtotal: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "PresupuestoDetalle",
      tableName: "PresupuestoDetalles",
    },
  );
  return PresupuestoDetalle;
};
