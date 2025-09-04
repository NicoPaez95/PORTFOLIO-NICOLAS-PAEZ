//app.js
// imports-importaciones
require('dotenv').config();
console.log('SESSION_SECRET:', process.env.SESSION_SECRET); // Debe mostrar tu clave
console.log('Email pass:', process.env.EMAIL_PASS);
// Deberías ver: "aikt snyw subm kivz" (sin las comillas)
const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const csrf = require('csurf');
const path = require('path');
const connectDb = require('./config/bd'); // Conexión a la base de datos
const routes = require('./routes/index'); // Importación de rutas

// Objeto de traducciones (debes definirlo o importarlo)
const translations = {
  es: {
    // Traducciones en español
  },
  en: {
    // Traducciones en inglés
  }
};

// Aseguramos que la importación de swiper ocurra de forma dinámica y asincrónica
async function loadAndUseESM() {
  try {
    const swiper = await import('swiper');
    console.log('Swiper cargado correctamente');
    // Aquí puedes usar el módulo swiper según sea necesario
  } catch (error) {
    console.error('Error al cargar Swiper:', error);
  }
}

loadAndUseESM(); // Llamamos a la función para cargar Swiper

// conexiones

const app = express();
connectDb(); // Conectar a la base de datos

// views-acceso-a-vistas
app.set('views', path.join(__dirname, '../frontend/views')); // Ruta de las vistas
app.set('view engine', 'ejs'); // Configurar EJS como motor de plantillas

// middlewares

// Middlewares
// Middlewares en ESTE ORDEN:

app.use(cookieParser());
app.use(session({ 
  secret: process.env.SESSION_SECRET || 'valor_por_defecto', // Asegúrate de que este valor esté definido correctamente
  resave: false,
  saveUninitialized: true,
  cookie: { secure: process.env.NODE_ENV === 'production' } // Solo en producción
}));
app.use(express.urlencoded({ extended: true })); // Para parsear datos de formularios
// Configuración CSRF
app.use(csrf());
//Middleware for CSRF// Middleware para pasar csrfToken a TODAS las vistas
app.use((req, res, next) => {
  res.locals.csrfToken = req.csrfToken();
  next();
});

app.use(express.static(path.join(__dirname, '../frontend/public'))); // Middleware para servir archivos estáticos
app.use(express.json()); // Para parsear JSON en las solicitudes
//Middleware for language// Middleware para manejar el idioma
app.use((req, res, next) => {
  const lang = req.query.lang || "es"; // Defaults to Spanish-Predeterminado a español
  res.locals.lang = translations[lang]; //Sent translations to views/ Enviar traducciones a las vistas
  next();
});

app.use('/', routes); //Use the paths defined in index.js// Usar las rutas definidas en index.js

//Serving Swiper files from node_modules/ Servir archivos de Swiper desde node_modules
app.use('/swiper', express.static(path.join(__dirname, '../node_modules/swiper')));

// Middleware to handle routes not found (404)/Middleware para manejar rutas no encontradas (404)
app.use((req, res) => {
  const lang = req.query.lang || req.cookies.lang || 'es';
  res.status(404).render('404', { lang });
});

// Middleware to handle server errors (500)/Middleware para manejar errores de servidor (500)
app.use((err, req, res, next) => {
  const lang = req.query.lang || req.cookies.lang || 'es';
  res.status(500).render('500', { lang });
});
// Configure the port and start the server/Configurar el puerto y iniciar el servidor
const PORT = process.env.PORT || 3000;
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Servidor funcionando en http://${HOST}:${PORT}`);
});

