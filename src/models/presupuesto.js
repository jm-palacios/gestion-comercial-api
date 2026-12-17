"use strict";
const { CONDICIONES_PAGO, ESTADOS_PRESUPUESTO } = require("../config/constants")

const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Presupuesto extends Model {
    static associate(models) {
      Presupuesto.belongsTo(models.Cliente, {
        foreignKey: "idClienteFK",
        targetKey: "idPK",
        as: "cliente",
      });
      Presupuesto.hasMany(models.PresupuestoDetalle, {
        foreignKey: "nPresupuestoFK",
        sourceKey: "nPresupuestoPK",
        as: "detalles",
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      });
      Presupuesto.hasOne(models.Factura, {
        foreignKey: "nPresupuestoFK",
        sourceKey: "nPresupuestoPK",
        as: "factura",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Presupuesto.init(
    {
      nPresupuestoPK: {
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
            msg: `La condición de pago debe ser una de: ${CONDICIONES_PAGO.join(", ")}`,
          },
        },
      },
      idClienteFK: DataTypes.INTEGER,
      estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "borrador",
        validate: {
          isIn: {
            args: [ESTADOS_PRESUPUESTO],
            msg: `El estado debe ser uno de: ${ESTADOS_PRESUPUESTO.join(", ")}`,
          },
        },
      },
      total: DataTypes.DECIMAL,
    },
    {
      sequelize,
      modelName: "Presupuesto",
      tableName: "Presupuestos",
    },
  );
  return Presupuesto;
};
