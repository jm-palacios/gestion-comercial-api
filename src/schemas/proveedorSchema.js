const Joi = require("joi");

const crearProveedorSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(120).required(),
  calle: Joi.string().trim().max(120).allow("", null).optional(),
  numero: Joi.string().trim().max(20).allow("", null).optional(),
  idLocalidadFK: Joi.number().integer().positive().required(),
});

module.exports = { crearProveedorSchema };
