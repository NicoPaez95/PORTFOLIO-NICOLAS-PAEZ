// /backend/routes/skillRoutes.js
const express = require('express');
const router = express.Router();
const skillController = require('../controllers/skillControllers');
router.get('/', skillController.getSkills);
module.exports = router;