"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Cliente extends Model {
    static associate(models) {
      Cliente.belongsTo(models.Localidad, {
        foreignKey: "idLocalidadFK",
        targetKey: "idPK",
        as: "localidad",
      });
      Cliente.hasMany(models.Presupuesto, {
        foreignKey: "idClienteFK",
        sourceKey: "idPK",
        as: "presupuestos",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Cliente.hasMany(models.Factura, {
        foreignKey: "idClienteFK",
        sourceKey: "idPK",
        as: "facturas",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
      Cliente.hasOne(models.CuentaCorriente, {
        foreignKey: "idClienteFK",
        sourceKey: "idPK",
        as: "cuentaCorriente",
        onDelete: "RESTRICT",
        onUpdate: "CASCADE",
      });
    }
  }
  Cliente.init(
    {
      idPK: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: DataTypes.STRING,
      apellido: DataTypes.STRING,
      telefonos: DataTypes.STRING,
      calle: DataTypes.STRING,
      numero: DataTypes.STRING,
      idLocalidadFK: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Cliente",
      tableName: "Clientes",
    },
  );
  return Cliente;
};
