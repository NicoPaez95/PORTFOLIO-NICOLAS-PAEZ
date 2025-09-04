/* backend/controllers/contactController.js */
require('dotenv').config();
const { Contact, Language, Icons } = require('../models/model');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');

/* RENDER CONTACT ME */
exports.renderContactMe = async (req, res) => {
  const lang = req.query.lang || 'es';
  res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
  try {
    const contactData = await Contact.findOne();
    const languageData = await Language.find().lean();
    const icons = await Icons.find();

    return res.render('contactMe', {
      title: contactData?.title || 'Contact Me',
      fields: contactData?.fields || {},
      lang,
      languages: languageData,
      icons,
      csrfToken: req.csrfToken()
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};

/* VALIDATE FORM */
exports.validateForm = [
  body('name').notEmpty().withMessage('El nombre es obligatorio.').trim().escape(),
  body('email').isEmail().withMessage('El email es inválido.').normalizeEmail().trim(),
  body('message').notEmpty().withMessage('El mensaje es obligatorio.').trim().escape()
];

/* HANDLE FORM SUBMISSION */
exports.handleFormSubmission = [
  ...exports.validateForm,
  async (req, res) => {
    const errors = validationResult(req);
    const lang = req.query.lang || 'es';

    // ✅ Cargar siempre los datos necesarios para renderizar la vista
    const contactData = await Contact.findOne();
    const languageData = await Language.find().lean();
    const icons = await Icons.find();

    if (!errors.isEmpty()) {
      return res.render('contactMe', {
        title: contactData?.title || 'Contact Me',
        fields: contactData?.fields || {},
        formData: req.body,
        errors: errors.mapped(),
        lang,
        languages: languageData,
        icons,
        csrfToken: req.csrfToken()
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

      // ... código anterior igual hasta el sendMail

      await transporter.sendMail(mailOptions);
      // Redirigir a página de agradecimiento
      return res.redirect('/contact/thankyou?lang=' + lang);

      // ... catch igual

    } catch (error) {
      console.error('Error enviando el correo:', error);

      // Manejar error según tipo de request
      if (req.xhr || req.headers['x-requested-with'] === 'XMLHttpRequest') {
        return res.status(500).json({
          success: false,
          message: 'Error enviando el correo. Intente nuevamente.'
        });
      } else {
        return res.render('contactMe', {
          title: contactData?.title || 'Contact Me',
          fields: contactData?.fields || {},
          formData: req.body,
          errors: { send: { msg: 'Error enviando el correo. Intente nuevamente.' } },
          lang,
          languages: languageData,
          icons,
          csrfToken: req.csrfToken()
        });
      }
    }
  }
];

/* THANK YOU PAGE */
exports.thankYouPage = async (req, res) => {
  const lang = req.query.lang || req.cookies.lang || 'es';
  res.render('thankyou', { lang });
};
