require('dotenv').config(); // Importar dotenv al inicio
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');

exports.renderContactMe = (req, res) => {
  res.render('contactMe', {
    title: 'Contact Me',
    csrfToken: req.csrfToken(),
    formData: {},
    errors: {}
  });
};

exports.renderThankYou = (req, res) => {
  res.render('thankyou', { title: 'Gracias' });
};

exports.validateForm = [
  body('name').notEmpty().withMessage('El nombre es obligatorio.').trim().escape(),
  body('email').isEmail().withMessage('El email es inválido.').normalizeEmail().trim(),
  body('message').notEmpty().withMessage('El mensaje es obligatorio.').trim().escape()
];

exports.handleFormSubmission = [
  ...exports.validateForm,
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.render('contactMe', {
        title: 'Contact Me',
        csrfToken: req.csrfToken(),
        formData: req.body,
        errors: errors.mapped()
      });
    }

    try {
      const { name, email, message } = req.body;

      // Configurar Nodemailer con las credenciales del .env
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: email,
        to: process.env.EMAIL_TO,
        subject: 'Nuevo mensaje del formulario de contacto',
        text: `Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`
      };

      await transporter.sendMail(mailOptions);
      res.redirect('/thankyou');

    } catch (error) {
      console.error('Error enviando el correo:', error);
      res.render('contactMe', {
        title: 'Contact Me',
        csrfToken: req.csrfToken(),
        formData: req.body,
        errors: { general: { msg: 'Error al enviar el mensaje. Intente nuevamente.' } }
      });
    }
  }
];
