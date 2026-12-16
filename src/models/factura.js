"use strict";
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
      condicionDePago: DataTypes.STRING,
      idClienteFK: DataTypes.INTEGER,
      nPresupuestoFK: DataTypes.INTEGER,
      estado: DataTypes.STRING,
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
