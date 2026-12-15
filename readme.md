# Gestión Comercial API

API REST para la gestión de stock, movimientos, presupuestos, facturación interna y cuenta corriente, pensada originalmente para un negocio de materiales eléctricos.

## Origen del proyecto

La primera versión nació en **Google Sheets** para poder compartirse fácilmente entre personas sin perfil técnico y sin pagar licencias de software. Con el uso aparecieron limitaciones típicas de una planilla compartida:

- Textos cargados con espacios de más o filas incompletas en los movimientos.
- Descripciones de artículos y teléfonos de clientes repetidos en distintas pestañas.
- Riesgo de desfasaje entre los movimientos registrados y el stock actual, o de borrar fórmulas por error.

Este backend migra esa lógica a una API con base de datos relacional para validar datos, evitar duplicaciones y asegurar consistencia mediante transacciones.

## Reglas de negocio principales

- **Condiciones comerciales:** aplicación de coeficientes sobre el precio de lista (`Precio de lista = 100`, `Transferencia = 95`, `Cdo/Efectivo = 90`, `Gremio = 85`).
- **Presupuestos:** cotizaciones con validez de 5 días que no descuentan stock ni generan deuda.
- **Facturación interna:** registro comercial (opcionalmente vinculado a un presupuesto previo o emitido de forma directa en mostrador) que genera las salidas de stock y, cuando corresponde, el movimiento en cuenta corriente. Está modelado como registro interno, sin integración con ARCA/AFIP en esta etapa.
- **Movimientos de stock:** registro de `alta`, `baja` y `ajuste`, con vínculo opcional al renglón de factura que originó la salida.
- **Cuenta corriente:** cabecera con saldo pendiente y fecha de actualización más detalle histórico de movimientos (`cargo` y `pago`), permitiendo pagos parciales o a cuenta sin perder trazabilidad.

## Modelo de datos (DER)

El esquema contempla 11 entidades: `Localidad`, `Cliente`, `Proveedor`, `Articulo`, `Presupuesto`, `PresupuestoDetalle`, `Factura`, `FacturaDetalle`, `Movimiento`, `CuentaCorriente` y `CtaCteDetalle`.

![DER](./docs/DER_gestion_comercial_api.drawio.png)

## Tecnologías

- Node.js
- Express
- Sequelize y `sequelize-cli`
- SQLite (`sqlite3`)
- `dotenv` y `nodemon` (desarrollo)

## Estructura del proyecto

```text
gestion-comercial-api/
├── docs/
│   └── DER_gestion_comercial_api.drawio.png
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── migrations/
│   ├── models/
│   ├── routes/
│   ├── schemas/
│   ├── seeders/
│   └── app.js
├── .gitignore
├── .sequelizerc
└── package.json
```

## Instalación y uso local

1. Clonar el repositorio e instalar dependencias:

```bash
git clone https://github.com/jm-palacios/gestion-comercial-api
cd gestion-comercial-api
npm install
```

2. Ejecutar las migraciones cuando estén definidas:

```bash
npx sequelize-cli db:migrate
```

3. Iniciar el servidor:

```bash
# Modo desarrollo (con recarga automática)
npm run dev

# Modo estándar
npm start
```

## Estado actual

- [x] Relevamiento de reglas desde Google Sheets
- [x] Diseño del diagrama entidad-relación (DER)
- [x] Estructura inicial del proyecto con Express, Sequelize y `sequelize-cli`
- [ ] Migraciones, modelos y datos de prueba (seeders)
- [ ] Endpoints de artículos, movimientos, presupuestos, facturación y cuenta corriente
- [ ] Interfaz web en React y empaquetado opcional de escritorio

## Autor

Juan Manuel Palacios — Estudiante avanzado de la Tecnicatura Universitaria en Programación (UNAHUR).
