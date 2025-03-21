const express = require('express');
const router = express.Router();
const { projects } = require('../controllers/proyectsController');


router.get('/',projects);

module.exports = router;
