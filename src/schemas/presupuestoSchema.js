const Joi = require("joi");
const { CONDICIONES_PAGO, ESTADOS_PRESUPUESTO } = require("../config/constants");

const detallePresupuestoItemSchema = Joi.object({
  idArticuloFK: Joi.number().integer().positive().required(),
  cantidad: Joi.number().integer().min(1).required(),
  precioUnitario: Joi.number().min(0).precision(2).required(),
  descRecargo: Joi.number().precision(2).default(0),
  subtotal: Joi.number().min(0).precision(2).required(),
});

const crearPresupuestoSchema = Joi.object({
  fecha: Joi.date().iso().optional(),
  condicionDePago: Joi.string()
    .trim()
    .lowercase()
    .valid(...CONDICIONES_PAGO)
    .required(),
  idClienteFK: Joi.number().integer().positive().required(),
  estado: Joi.string()
    .trim()
    .lowercase()
    .valid(...ESTADOS_PRESUPUESTO)
    .default("borrador"),
  total: Joi.number().min(0).precision(2).required(),
  detalles: Joi.array().items(detallePresupuestoItemSchema).min(1).required(),
});

module.exports = { crearPresupuestoSchema };
