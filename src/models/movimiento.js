'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Movimiento extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Movimiento.init({
    idArticuloFK: DataTypes.INTEGER,
    idFacturaDetalleFK: DataTypes.INTEGER,
    fecha: DataTypes.DATE,
    tipo: DataTypes.STRING,
    cantidad: DataTypes.INTEGER,
    motivo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Movimiento',
  });
  return Movimiento;
};