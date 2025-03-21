const express = require('express');
const router = express.Router();
const aboutMeController = require('../controllers/aboutMeController');
//obtiene el template del controllador donde el contralador lo trae exportado y renderizado
router.get('/', aboutMeController.showAboutMe);

module.exports = router;
