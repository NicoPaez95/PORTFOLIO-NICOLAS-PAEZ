// Usar las rutas importadas//ejecucion de la ruta

const express = require('express');
const router = express.Router();


// Importar las rutas
const mainRoutes = require('./mainRoutes.js'); // Corrige la ruta según tu estructura de carpetas
const projects = require('./proyectsRoutes.js');
const educationRoutes = require('./educationRoutes.js');
const skillRoutes = require('./skillRoutes.js');
const aboutMeRoutes = require('./aboutMeRoutes.js');
const contactRoutes = require('./contactRoutes.js');
const thankYouRoutes = require('./thankYouRoutes.js'); // Importa la ruta de thankyou



router.use('/', mainRoutes);
router.use('/projects', projects);
router.use('/education', educationRoutes);
router.use('/skills', skillRoutes);
router.use('/aboutme', aboutMeRoutes);
router.use('/contact', contactRoutes);
router.use('/thankyou', thankYouRoutes); 


module.exports=router;