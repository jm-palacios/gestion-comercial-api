"use strict";
const { CONDICIONES_PAGO, ESTADOS_FACTURA, COEFICIENTES_PAGO } = require("../config/constants");

const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Factura extends Model {
    static associate(models) {
      Factura.belongsTo(models.Cliente, {
        foreignKey: "idClienteFK",
        targetKey: "idPK",
        as: "cliente",
      });
      Factura.belongsTo(models.Presupuesto, {
        foreignKey: { name: "nPresupuestoFK", allowNull: true },
        targetKey: "nPresupuestoPK",
        as: "presupuesto",
      });
      Factura.hasMany(models.FacturaDetalle, {
        foreignKey: "nFacturaFK",
        sourceKey: "nFacturaPK",
        as: "detalles",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Factura.hasMany(models.CtaCteDetalle, {
        foreignKey: "nFacturaFK",
        sourceKey: "nFacturaPK",
        as: "movimientosCtaCte",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Factura.init(
    {
      nFacturaPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      fecha: DataTypes.DATE,
      condicionDePago: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isIn: {
            args: [CONDICIONES_PAGO],
            msg: `La condicion de pago debe ser una de: ${CONDICIONES_PAGO.join(", ")}`,
          },
        },
      },
      idClienteFK: DataTypes.INTEGER,
      nPresupuestoFK: DataTypes.INTEGER,
      estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "emitida",
        validate: {
          isIn: {
            args: [ESTADOS_FACTURA],
            msg: `El estado debe ser uno de: ${ESTADOS_FACTURA.join(", ")}`,
          },
        },
      },
      total: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "Factura",
      tableName: "Facturas",
    },
  );
  return Factura;
};
