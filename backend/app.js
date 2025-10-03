//backend/app.js
const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const path = require("path");
require('dotenv').config({ path: path.join(__dirname, '.env.production') });
const connectDb = require("./config/bd");
const routes = require("./routes/index");
const translations = {
  es: {},
  en: {},
};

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
app.set("views", path.join(__dirname, "../frontend/views"));
app.set("view engine", "ejs");
app.use(cookieParser());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "valor_por_defecto",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.NODE_ENV === "production" },
  })
);
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../frontend/public")));
app.use(express.json());
app.use((req, res, next) => {
  const lang = req.query.lang || "es";
  res.locals.lang = translations[lang];
  next();
});

app.use("/", routes);

app.use(
  "/swiper",
  express.static(path.join(__dirname, "../node_modules/swiper"))
);

app.use((req, res) => {
  const lang = req.query.lang || req.cookies.lang || "es";
  res.status(404).render("404", { lang });
});

app.use((err, req, res, next) => {
  console.error('💥 ERROR:', err.message);
  const lang = req.query.lang || req.cookies.lang || "es";
  res.status(500).render("500", { lang });
});

const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Servidor funcionando en http://${HOST}:${PORT}`);
  console.log(`NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`EMAIL_USER configurado: ${process.env.EMAIL_USER ? '✅' : '❌'}`);
});