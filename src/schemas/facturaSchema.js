const Joi = require("joi");
const { CONDICIONES_PAGO, ESTADOS_FACTURA } = require("../config/constants");

const detalleFacturaItemSchema = Joi.object({
  idArticuloFK: Joi.number().integer().positive().required(),
  cantidad: Joi.number().integer().min(1).required(),
  precioUnitario: Joi.number().min(0).precision(2).required(),
  descRecargo: Joi.number().precision(2).default(0),
  subtotal: Joi.number().min(0).precision(2).required(),
});

const crearFacturaSchema = Joi.object({
  fecha: Joi.date().iso().optional(),
  condicionDePago: Joi.string()
    .trim()
    .lowercase()
    .valid(...CONDICIONES_PAGO)
    .required(),
  idClienteFK: Joi.number().integer().positive().required(),
  nPresupuestoFK: Joi.number().integer().positive().allow(null).optional(),
  estado: Joi.string()
    .trim()
    .lowercase()
    .valid(...ESTADOS_FACTURA)
    .default("emitida"),
  total: Joi.number().min(0).precision(2).required(),
  detalles: Joi.array().items(detalleFacturaItemSchema).min(1).required(),
});

module.exports = { crearFacturaSchema };
