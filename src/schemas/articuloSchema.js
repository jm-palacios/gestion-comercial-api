const Joi = require("joi");

const crearArticuloSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(150).required(),
  precio_base: Joi.number().min(0).precision(2).required(),
  stock_inicial: Joi.number().integer().min(0).required(),
  idProveedorFK: Joi.number().integer().positive().required(),
});

module.exports = { crearArticuloSchema };
