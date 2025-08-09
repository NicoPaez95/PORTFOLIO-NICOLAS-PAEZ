/* backend/controllers/contactController.js */
/*This script handles the logic of the contact sheet/formulario de contacto/Este script maneja la lógica de la hoja de contacto/formulario de contacto*/
require('dotenv').config();
const { Contact, Language } = require('../models/model');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
/*RENDER CONTACT ME/RENDERIZA LA HOJA DE CONTACTO*/
exports.renderContactMe = async (req, res) => {
  const lang = req.query.lang || 'es';
  try {
    const contactData = await Contact.findOne();
    const languageData = await Language.find().lean();

    if (!contactData) {
      return res.render('contactMe', {
        title: 'Contact',
        fields: 'No se encontraron datos de contacto.',
        errorMessage: 'No se encontró ninguna educación en la base de datos.',
        lang: lang,
        languages: []
      });
    }

    return res.render('contactMe', {
      title: contactData?.title,
      fields: contactData?.fields,
      lang: lang,
      languages: languageData
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};
/*VALIDATE FORM/VALIDA EL FORMULARIO*/
exports.validateForm = [
  body('name').notEmpty().withMessage('El nombre es obligatorio.').trim().escape(),
  body('email').isEmail().withMessage('El email es inválido.').normalizeEmail().trim(),
  body('message').notEmpty().withMessage('El mensaje es obligatorio.').trim().escape()
];
/*HANDLE FORM SUBMISSION/MANEJA EL ENVIO DEL FORMULARIO*/
exports.handleFormSubmission = [
  ...exports.validateForm,
  async (req, res) => {
    const errors = validationResult(req);
    const lang = req.query.lang || 'es';

    if (!errors.isEmpty()) {
      return res.render('contactMe', {
        title: 'Contact Me',
        csrfToken: req.csrfToken(),
        formData: req.body,
        errors: errors.mapped(),
        lang,
        languages: []
      });
    }

    try {
      const { name, email, message } = req.body;

      const transporter = nodemailer.createTransport({
        host: 'smtp.zoho.com',
        port: 465,
        secure: true,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: 'Nuevo mensaje del formulario de contacto',
        text: `Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`
      };

      await transporter.sendMail(mailOptions);

      // ✅ Obtenemos idiomas antes de renderizar
      const languages = await Language.find().lean();

      // ✅ Renderizamos la vista de thankyou
      res.render('thankyou', {
        lang,
        title: lang === 'es' ? 'Gracias' : 'Thank You',
        languages
      });

    } catch (error) {
      console.error('Error enviando el correo:', error);
      return res.render('contactMe', {
        title: 'Contact Me',
        csrfToken: req.csrfToken(),
        formData: req.body,
        errors: errors.mapped(),
        lang,
        languages: []
      });
    }
  }
];

