'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CuentaCorriente extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CuentaCorriente.init({
    idClienteFK: DataTypes.INTEGER,
    saldoPendiente: DataTypes.DECIMAL,
    fechaActualizacion: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'CuentaCorriente',
  });
  return CuentaCorriente;
};