
/* backend/routes/contactRoutes.js */
/*This script handles contact sheet paths/Este script maneja las rutas de la hoja de contacto*/
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
router.get('/', contactController.renderContactMe);
// Path to submit the form/Ruta para enviar el formulario/
router.post('/', contactController.handleFormSubmission);

module.exports = router;