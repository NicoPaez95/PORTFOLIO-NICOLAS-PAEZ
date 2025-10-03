// backend/routes/errorRoutes.js
const express = require('express');
const router = express.Router();
const errorController = require('../controllers/errorController');
router.get('/error404', errorController.error404);
router.get('/error500', errorController.error500);

module.exports = router;
