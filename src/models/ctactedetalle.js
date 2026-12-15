'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CtaCteDetalle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CtaCteDetalle.init({
    idCuentaCorrienteFK: DataTypes.INTEGER,
    nFacturaFK: DataTypes.INTEGER,
    fecha: DataTypes.DATE,
    tipo: DataTypes.STRING,
    monto: DataTypes.DECIMAL,
    observacion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'CtaCteDetalle',
  });
  return CtaCteDetalle;
};