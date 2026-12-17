const { Localidad } = require("../models");

const listarLocalidades = async (req, res, next) => {
  try {
    const localidades = await Localidad.findAll({
      order: [["nombre", "ASC"]],
    });
    return res.json(localidades);
  } catch (error) {
    return next(error);
  }
};

const obtenerLocalidad = (req, res) => {
  return res.json(req.localidad);
};

const crearLocalidad = async (req, res, next) => {
  try {
    const nueva = await Localidad.create({ nombre: req.body.nombre });
    return res.status(201).json(nueva);
  } catch (error) {
    return next(error);
  }
};

const actualizarLocalidad = async (req, res, next) => {
  try {
    await req.localidad.update({ nombre: req.body.nombre });
    return res.json(req.localidad);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  listarLocalidades,
  obtenerLocalidad,
  crearLocalidad,
  actualizarLocalidad,
};
