// backend/app.js
const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("path");
const expressLayouts = require("express-ejs-layouts");
require('dotenv').config();
const connectDb = require("./config/bd");
const routes = require("./routes/index");
const { error404, error500 } = require("./controllers/errorController");

const translations = { es: {}, en: {} };

const app = express();
connectDb();

// Views and template engine / Vistas y motor de plantillas
app.set("views", path.join(__dirname, "../frontend/views"));
app.set("view engine", "ejs");

// Layouts configuration / Configuración de layouts
app.use(expressLayouts); // <-- 2. Use layouts middleware / Usar el middleware de layouts
app.set("layout", "layouts/main-layout"); // <-- 3. Define default main layout / Definir el layout principal por defecto

// Core Middlewares / Middlewares principales
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static Files / Archivos estáticos del frontend
app.use(express.static(path.join(__dirname, "../frontend/public")));

// Language Middleware / Middleware de idioma
app.use((req, res, next) => {
  const lang = req.query.lang || req.cookies.lang || "es";
  res.locals.lang = translations[lang] || {};
  next();
});

// Middleware to inject default icons / Middleware para inyectar íconos por defecto
const defaultIcons = [
  { path: '/img/icons/btnleft.svg' }
];
app.use((req, res, next) => {
  res.locals.icons = defaultIcons;
  next();
});

// Main Routes / Rutas principales
app.use("/", routes);

// Handling 404 errors / Manejo de errores 404
app.use((req, res) => {
  error404(req, res);
});

// Handling 500 errors / Manejo de errores 500
app.use((err, req, res, next) => {
  error500(req, res, err);
});

// Server configuration / Configuración del servidor
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Servidor funcionando en http://${HOST}:${PORT}`);
  console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`EMAIL_USER configurado: ${process.env.EMAIL_USER ? '✅' : '❌'}`);
});