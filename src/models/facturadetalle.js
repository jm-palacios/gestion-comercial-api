"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class FacturaDetalle extends Model {
    static associate(models) {
      FacturaDetalle.belongsTo(models.Factura, {
        foreignKey: "nFacturaFK",
        targetKey: "nFacturaPK",
        as: "factura",
      });
      FacturaDetalle.belongsTo(models.Articulo, {
        foreignKey: "idArticuloFK",
        targetKey: "idPK",
        as: "articulo",
      });
      FacturaDetalle.hasOne(models.Movimiento, {
        foreignKey: "idFacturaDetalleFK",
        sourceKey: "idPK",
        as: "movimiento",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  FacturaDetalle.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nFacturaFK: DataTypes.INTEGER,
      idArticuloFK: DataTypes.INTEGER,
      cantidad: DataTypes.INTEGER,
      precioUnitario: DataTypes.DECIMAL,
      descRecargo: DataTypes.DECIMAL,
      subtotal: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "FacturaDetalle",
      tableName: "FacturaDetalles",
    },
  );
  return FacturaDetalle;
};
