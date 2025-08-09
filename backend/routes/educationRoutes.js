/* backend/routes/educationRoutes.js */
/*This script handles contact sheet paths/Este script maneja las rutas de la hoja de contacto */
const express = require('express');
const router = express.Router();
const { getEducation } = require('../controllers/educationController');
router.get('/', getEducation);
module.exports = router;