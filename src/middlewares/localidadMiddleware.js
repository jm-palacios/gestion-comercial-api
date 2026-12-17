const { Localidad } = require("../models");

const verificarLocalidadExiste = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ mensaje: "El ID de localidad debe ser un entero positivo" });
    }

    const localidad = await Localidad.findByPk(id);
    if (!localidad) {
      return res.status(404).json({ mensaje: "Localidad no encontrada" });
    }

    req.localidad = localidad;
    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = { verificarLocalidadExiste };
