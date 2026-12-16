/* backend/app.js */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const expressLayouts = require("express-ejs-layouts");

const { Language, Index } = require("./models/model");
const { cached } = require("./utils/cache");

const icons = require("./config/icons");
const connectDb = require("./config/bd");
const routes = require("./routes/index");
const { error404, error500 } = require("./middlewares/errorController");

const SUPPORTED_LANGUAGES = ["es", "en"];
const isProd = process.env.NODE_ENV === "production";

const langCookieOptions = {
  maxAge: 30 * 24 * 60 * 60 * 1000,
  httpOnly: true,
  secure: isProd,
  sameSite: "lax"
};

const loadLanguages = () =>
  cached("languages", 15 * 60 * 1000, () => Language.find({}).lean());
const loadIndexDoc = () =>
  cached("index", 15 * 60 * 1000, () => Index.findOne({}).lean());

const app = express();

// Security/Seguridad
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(
  helmet({
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "style-src": [
          "'self'",
          "https://cdnjs.cloudflare.com",
          "https://cdn.jsdelivr.net" // 👈 Agregado para Swiper CSS
        ],
        "font-src": [
          "'self'",
          "https://cdnjs.cloudflare.com",
          "data:"
        ],
        "script-src": [
          "'self'",
          "https://cdn.jsdelivr.net", // 👈 Agregado para Swiper JS
          "https://www.youtube.com", // 👈 Permitir la API de IFrame de YouTube


        ],
        "connect-src": [
          "'self'",
          "https://cdn.jsdelivr.net",
          // 👈 Permitir conexiones al CDN de Swiper
        ],
        // Opcional pero recomendado si vas a embeber iframes de videos:
        "frame-src": [
          "'self'",
          "https://www.youtube.com"  // 👈 Permitir que el navegador pinte el iframe del video
        ]
      }
    }
  })
);


//Static files: before the limiter and the parsers / Static files: antes del limiter y de los parsers
app.use(
  express.static(path.join(__dirname, "../frontend/public"), {
    maxAge: isProd ? "7d" : 0
  })
);
app.use(cookieParser());
//// Global limit (one-time)/ Límite global (una sola vez)
app.use(
  rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (req, res) => {
      const raw = typeof req.query?.lang === "string" ? req.query.lang : req.cookies?.lang;
      const lang = SUPPORTED_LANGUAGES.includes(raw) ? raw : "es";

      return res.status(429).render("errors/429", {
        title: lang === "es" ? "Demasiadas Peticiones" : "Too Many Requests",
        lang,
        layout: false
      });
    }
  })
);

// Views and layouts/ Vistas y diseños
app.set("views", path.join(__dirname, "../frontend/views"));
app.set("view engine", "ejs");
app.use(expressLayouts);
app.set("layout", "layouts/main-layout");

// Core middlewares
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.json({ limit: "20kb" }));

// Idioma + defaults de vistas (un solo lugar)
app.use(async (req, res, next) => {
  try {
    const requested =
      typeof req.query?.lang === "string" ? req.query.lang : req.cookies?.lang;
    const lang = SUPPORTED_LANGUAGES.includes(requested) ? requested : "es";

    if (req.cookies?.lang !== lang) res.cookie("lang", lang, langCookieOptions);
    const [indexDoc, languages] = await Promise.all([
      loadIndexDoc(),
      loadLanguages()
    ]);


    res.locals.lang = lang;
    res.locals.currentLang = lang;
    res.locals.icons = icons;
    res.locals.languages = languages || [];
    res.locals.nav = indexDoc?.nav || {};
    next();
  } catch (err) {
    next(err);
  }

});

// Routes y errores / Rutas y errores
app.use("/", routes);
app.use(error404);
app.use(error500);

/* Start server only after MongoDB connects *//* Iniciar el servidor solo después de que MongoDB se conecte */
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

const startServer = async () => {
  try {
    await connectDb();
    app.listen(PORT, HOST, () => {
      console.log(`Servidor funcionando en http://${HOST}:${PORT}`);
      console.log(`NODE_ENV: ${process.env.NODE_ENV || "no definido"}`);
    });
  } catch (error) {
    console.error("No se pudo iniciar la aplicación:", error.message);
    process.exitCode = 1;
  }
};

startServer();