/* backend/routes/aboutMeRoutes.js */
/*This script handles the routes of the about me page/Este script maneja las rutas de la página de sobre mi*/
const express = require('express');
const router = express.Router();
const aboutMeController = require('../controllers/aboutMeController');
router.get('/', aboutMeController.showAboutMe);
module.exports = router;
