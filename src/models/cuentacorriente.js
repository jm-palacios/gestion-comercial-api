"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class CuentaCorriente extends Model {
    static associate(models) {
      CuentaCorriente.belongsTo(models.Cliente, {
        foreignKey: "idClienteFK",
        targetKey: "idPK",
        as: "cliente",
      });
      CuentaCorriente.hasMany(models.CtaCteDetalle, {
        foreignKey: "idCuentaCorrienteFK",
        sourceKey: "idPK",
        as: "detalles",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  CuentaCorriente.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      idClienteFK: DataTypes.INTEGER,
      saldoPendiente: DataTypes.DECIMAL,
      fechaActualizacion: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "CuentaCorriente",
      tableName: "CuentaCorrientes",
    },
  );
  return CuentaCorriente;
};
