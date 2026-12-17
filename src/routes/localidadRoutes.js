const { Router } = require("express");
const { validarSchema } = require("../middlewares/validarSchema");
const { verificarLocalidadExiste } = require("../middlewares/localidadMiddleware");
const { crearLocalidadSchema } = require("../schemas/localidadSchema");
const {
  listarLocalidades,
  obtenerLocalidad,
  crearLocalidad,
  actualizarLocalidad,
} = require("../controllers/localidadController");

const router = Router();

router.get("/", listarLocalidades);
router.get("/:id", verificarLocalidadExiste, obtenerLocalidad);
router.post("/", validarSchema(crearLocalidadSchema), crearLocalidad);
router.put(
  "/:id",
  verificarLocalidadExiste,
  validarSchema(crearLocalidadSchema),
  actualizarLocalidad
);

module.exports = router;
