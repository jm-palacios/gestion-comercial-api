const Joi = require("joi");

const crearClienteSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(100).required(),
  apellido: Joi.string().trim().min(2).max(100).required(),
  telefonos: Joi.string().trim().max(100).allow("", null).optional(),
  calle: Joi.string().trim().max(120).allow("", null).optional(),
  numero: Joi.string().trim().max(20).allow("", null).optional(),
  idLocalidadFK: Joi.number().integer().positive().required(),
});

module.exports = { crearClienteSchema };
