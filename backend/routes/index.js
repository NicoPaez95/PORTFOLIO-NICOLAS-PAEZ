/* backend/routes/index.js */
//This script handles All routes / Este script gestiona todas las rutas.
const express = require('express');
const router = express.Router();
// Import routes//Importar las rutas
const mainRoutes = require('./mainRoutes.js');
const projects = require('./projectsRoutes.js');
const educationRoutes = require('./educationRoutes.js');
const skillRoutes = require('./skillRoutes.js');
const aboutMeRoutes = require('./aboutMeRoutes.js');
const contactRoutes = require('./contactRoutes.js');
const errorRoutes = require('./errorRoutes.js');
//Router//
router.use('/', mainRoutes);
router.use('/projects', projects);
router.use('/education', educationRoutes);
router.use('/skills', skillRoutes);
router.use('/aboutme', aboutMeRoutes);
router.use('/contact', contactRoutes);
router.use('/error', errorRoutes);

module.exports = router;