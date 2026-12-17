require("dotenv").config();
const express = require("express");
const db = require("./models");

const app = express();
const PORT = process.env.PORT || 3000;

const localidadRoutes = require("./routes/localidadRoutes");

app.use(express.json());

app.use("/api/localidades", localidadRoutes);

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mensaje: "gestion-comercial-api en marcha" });
});

async function iniciarServidor() {
  try {
    await db.sequelize.authenticate();
    if (db.sequelize.getDialect() === "sqlite") {
      await db.sequelize.query("PRAGMA foreign_keys = ON;");
    }
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar la aplicación:", error);
    process.exit(1);
  }
}

iniciarServidor();
