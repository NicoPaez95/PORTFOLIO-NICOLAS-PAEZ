// backend/app.js
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
require('dotenv').config({ path: path.join(__dirname, '.env.production') });
const connectDb = require("./config/bd");
const routes = require("./routes/index");

const translations = { es: {}, en: {} };

async function loadAndUseESM() {
  try {
    const swiper = await import("swiper");
    console.log("Swiper cargado correctamente");
  } catch (error) {
    console.error("Error al cargar Swiper:", error);
  }
}
loadAndUseESM();

const app = express();
connectDb();

// Vistas y motor de plantillas
app.set("views", path.join(__dirname, "../frontend/views"));
app.set("view engine", "ejs");

app.use(cookieParser());

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../frontend/public")));
app.use(express.json());

// Middleware de idioma
app.use((req, res, next) => {
  const lang = req.query.lang || "es";
  res.locals.lang = translations[lang];
  next();
});

// Rutas principales
app.use("/", routes);

// Array de íconos por defecto
const defaultIcons = [
  { path: '/img/icons/btnleft.svg' } // reemplaza con la ruta de tu ícono
];

// Middleware para inyectar icons en todas las vistas
app.use((req, res, next) => {
  res.locals.icons = defaultIcons; // siempre disponible en todas las vistas
  next();
});


// Archivos estáticos de Swiper
app.use(
  "/swiper",
  express.static(path.join(__dirname, "../node_modules/swiper"))
);

// Manejo de errores 404
app.use((req, res) => {
  const lang = req.query.lang || req.cookies.lang || "es";
  res.status(404).render("404", { lang });
});

// Manejo de errores 500
app.use((err, req, res, next) => {
  console.error('💥 ERROR:', err.message);
  const lang = req.query.lang || req.cookies.lang || "es";
  res.status(500).render("500", { lang });
});

// Servidor
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Servidor funcionando en http://${HOST}:${PORT}`);
  console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`EMAIL_USER configurado: ${process.env.EMAIL_USER ? '✅' : '❌'}`);
});
