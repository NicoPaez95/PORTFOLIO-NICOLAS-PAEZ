// routes/thankYouRoutes.js

const express = require('express');
const router = express.Router();

// Importar el controlador
const thankYouController = require('../controllers/thankyouController.js');


// Definir la ruta para la página de agradecimiento
router.get('/', thankYouController.thankYouPage);

module.exports = router;

