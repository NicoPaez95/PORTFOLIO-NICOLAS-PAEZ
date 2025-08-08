
//contactRoutes.js
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Renderizar formulario de contacto
router.get('/', contactController.renderContactMe);

// Manejar envío del formulario
router.post('/', contactController.handleFormSubmission);



module.exports = router;