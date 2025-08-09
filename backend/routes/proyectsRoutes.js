// backend/routes/proyectsRoutes.js
const express = require('express');
const router = express.Router();
const proyectsController = require('../controllers/proyectsController');
router.get('/', proyectsController.getIndex);

module.exports = router;
