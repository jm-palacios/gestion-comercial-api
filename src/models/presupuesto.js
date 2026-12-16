"use strict";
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
      condicionDePago: DataTypes.STRING,
      idClienteFK: DataTypes.INTEGER,
      estado: DataTypes.STRING,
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
