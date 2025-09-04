/* backend/routes/contactRoutes.js */
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.get('/', contactController.renderContactMe);
router.get('/thankyou', contactController.thankYouPage);
router.post('/', contactController.handleFormSubmission);

module.exports = router;
