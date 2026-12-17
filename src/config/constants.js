const TIPOS_MOVIMIENTO = ["alta", "baja", "ajuste"];
const TIPOS_CTA_CTE = ["cargo", "pago"];
const CONDICIONES_PAGO = ["lista", "transferencia", "efectivo", "gremio"];
const ESTADOS_PRESUPUESTO = ["borrador", "aprobado", "vencido", "facturado"];
const ESTADOS_FACTURA = ["emitida", "anulada"];
const aListaSql = (valores) => valores.map((v) => `'${v}'`).join(", ");


const COEFICIENTES_PAGO = {
  lista: 100,
  transferencia: 95,
  efectivo: 90,
  gremio: 85,
};

module.exports = {
  TIPOS_MOVIMIENTO,
  TIPOS_CTA_CTE,
  CONDICIONES_PAGO,
  ESTADOS_PRESUPUESTO,
  ESTADOS_FACTURA,
  COEFICIENTES_PAGO,
  aListaSql
};
