const Joi = require("joi");
const { TIPOS_MOVIMIENTO } = require("../config/constants");

const crearMovimientoSchema = Joi.object({
  idArticuloFK: Joi.number().integer().positive().required(),
  idFacturaDetalleFK: Joi.number().integer().positive().allow(null).optional(),
  fecha: Joi.date().iso().optional(),
  tipo: Joi.string()
    .trim()
    .lowercase()
    .valid(...TIPOS_MOVIMIENTO)
    .required(),
  cantidad: Joi.number().integer().min(1).required(),
  motivo: Joi.string().trim().max(255).allow("", null).optional(),
});

module.exports = { crearMovimientoSchema };
