const Joi = require("joi");
const { TIPOS_CTA_CTE } = require("../config/constants");

const crearCuentaCorrienteSchema = Joi.object({
  idClienteFK: Joi.number().integer().positive().required(),
  saldoPendiente: Joi.number().min(0).precision(2).default(0),
  fechaActualizacion: Joi.date().iso().optional(),
});

const crearCtaCteDetalleSchema = Joi.object({
  idCuentaCorrienteFK: Joi.number().integer().positive().required(),
  nFacturaFK: Joi.number().integer().positive().allow(null).optional(),
  fecha: Joi.date().iso().optional(),
  tipo: Joi.string()
    .trim()
    .lowercase()
    .valid(...TIPOS_CTA_CTE)
    .required(),
  monto: Joi.number().positive().precision(2).required(),
  observacion: Joi.string().trim().max(255).allow("", null).optional(),
});

module.exports = { crearCuentaCorrienteSchema, crearCtaCteDetalleSchema };
