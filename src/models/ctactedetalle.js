"use strict";
const { TIPOS_CTA_CTE } = require("../config/constants");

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
      tipo: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isIn: {
            args: [TIPOS_CTA_CTE],
            msg: `El tipo debe ser uno de: ${TIPOS_CTA_CTE.join(", ")}`,
          },
        },
      },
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
