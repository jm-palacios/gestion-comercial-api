"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class CtaCteDetalle extends Model {
    static associate(models) {
      CtaCteDetalle.belongsTo(models.CuentaCorriente, {
        foreignKey: "idCuentaCorrienteFK",
        targetKey: "idPK",
        as: "cuentaCorriente",
      });
      CtaCteDetalle.belongsTo(models.Factura, {
        foreignKey: { name: "nFacturaFK", allowNull: true },
        targetKey: "nFacturaPK",
        as: "factura",
      });
    }
  }
  CtaCteDetalle.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      idCuentaCorrienteFK: DataTypes.INTEGER,
      nFacturaFK: DataTypes.INTEGER,
      fecha: DataTypes.DATE,
      tipo: DataTypes.STRING,
      monto: DataTypes.DECIMAL,
      observacion: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "CtaCteDetalle",
      tableName: "CtaCteDetalles",
    },
  );
  return CtaCteDetalle;
};
