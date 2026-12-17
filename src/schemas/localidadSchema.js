const Joi = require("joi");

const crearLocalidadSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(120).required(),
});

module.exports = { crearLocalidadSchema };
