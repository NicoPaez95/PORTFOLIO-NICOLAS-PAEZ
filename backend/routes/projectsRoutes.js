// backend/routes/projectsRoutes.js
const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projectsController');
router.get('/', projectsController.getIndex);

module.exports = router;
