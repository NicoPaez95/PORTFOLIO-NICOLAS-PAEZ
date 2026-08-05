/* backend/routes/contactRoutes.js */
const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const nodemailer = require('nodemailer');
const path = require('path');

require('dotenv').config({ path: path.join(__dirname, '../.env.production') });

// Diagnostic path (keep for testing)/Ruta de diagnóstico (mantener para pruebas)
router.get('/test-email-from-app', async (req, res) => {
  try {
    console.log('🔍 Probando email desde la app...');
    console.log('EMAIL_USER:', process.env.EMAIL_USER);

    const transporter = nodemailer.createTransport({
      host: 'smtp.zoho.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.verify();
    console.log('✅ Transporter verificado');

    const result = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: 'Test desde la App - ' + new Date().toISOString(),
      text: 'Este es un test desde la aplicación'
    });

    console.log('✅ Email enviado:', result.messageId);
    res.json({ success: true, messageId: result.messageId });

  } catch (error) {
    console.error('❌ Error en test-email-from-app:');
    console.error('Mensaje:', error.message);
    console.error('Código:', error.code);
    res.status(500).json({
      success: false,
      error: error.message,
      code: error.code
    });
  }
});

// Existing routes/Rutas existentes
router.get('/', contactController.renderContactMe);
router.get('/thankyou', contactController.thankYouPage);
router.post('/', contactController.handleFormSubmission);

module.exports = router;