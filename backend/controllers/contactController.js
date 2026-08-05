/* backend/controllers/contactController.js */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env.production') });

const { Contact, Language, Icons } = require('../models/model');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');

console.log('✅ contactController cargado');

/* RENDER CONTACT ME / RENDERIZAR VISTA CONTACTO */
exports.renderContactMe = async (req, res) => {
  console.log('🎯 renderContactMe ejecutándose');
  const lang = req.query.lang || 'es';
  res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });

  try {
    const contactData = await Contact.findOne();
    const languageData = await Language.find().lean();
    const icons = await Icons.find();

    console.log('✅ Datos cargados para vista');
    return res.render('pages/contactMe', {
      showBack: true,
      title: contactData?.title || "Interested in working together?",
      description: contactData?.description || "Send me a message with your idea or project, and I'll get back to you shortly.",
      fields: contactData?.fields || {},
      lang,
      languages: languageData,
      icons,
      errors: {},
      formData: {}
    });

  } catch (error) {
    console.error('❌ Error en renderContactMe:', error);
    res.status(500).render('500', { lang });
  }
};

/* VALIDATE FORM / VALIDAR FORMULARIO */
exports.validateForm = [
  body('name').notEmpty().withMessage('El nombre es obligatorio.').trim().escape(),
  body('email').isEmail().withMessage('El email es inválido.').normalizeEmail().trim(),
  body('message').notEmpty().withMessage('El mensaje es obligatorio.').trim().escape()
];

/* HANDLE FORM SUBMISSION / MANEJAR ENVÍO DE FORMULARIO */
exports.handleFormSubmission = [
  ...exports.validateForm,
  async (req, res) => {
    console.log('🎯 handleFormSubmission INICIADO');

    const errors = validationResult(req);
    const lang = req.query.lang || 'es';

    console.log('✅ Formulario recibido');
    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
    try {
      const contactData = await Contact.findOne();
      const languageData = await Language.find().lean();
      const icons = await Icons.find();

      if (!errors.isEmpty()) {
        console.log('❌ Errores de validación:', errors.mapped());
        return res.render('contactMe', {
          showBack: true,
          title: contactData?.title || 'Contact Me',
          fields: contactData?.fields || {},
          formData: req.body,
          errors: errors.mapped(),
          lang,
          languages: languageData,
          icons
        });
      }

      const { name, email, message } = req.body;
      console.log('📝 Formulario válido recibido');

      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        throw new Error('Configuración de email no encontrada');
      }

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

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: `Nuevo mensaje de contacto de ${name}`,
        text: `Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`,
        html: `
          <h3>Nuevo mensaje de contacto</h3>
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `
      };

      const result = await transporter.sendMail(mailOptions);
      console.log('✅ Email enviado exitosamente!');

      return res.redirect(`/contact/thankyou?lang=${lang}`);

    } catch (error) {
      console.error('💥 ERROR:', error.message);

      let contactData, languageData, icons;
      try {
        contactData = await Contact.findOne();
        languageData = await Language.find().lean();
        icons = await Icons.find();
      } catch (dbError) {
        contactData = {};
        languageData = [];
        icons = [];
      }

      let errorMessage = 'Error enviando el correo. Intente nuevamente.';

      if (error.code === 'EAUTH') {
        errorMessage = 'Error de autenticación. Verifique la configuración.';
      } else if (error.code === 'ECONNECTION') {
        errorMessage = 'Error de conexión con el servidor.';
      }

      return res.render('contactMe', {
        showBack: true,
        title: contactData?.title || 'Contact Me',
        fields: contactData?.fields || {},
        formData: req.body,
        errors: { send: { msg: errorMessage } },
        lang,
        languages: languageData,
        icons
      });
    }
  }
];

/* THANK YOU PAGE / PÁGINA DE AGRADECIMIENTO */
exports.thankYouPage = async (req, res) => {
  const lang = req.query.lang || req.cookies.lang || 'es';

  try {
    // 1. Fetch contact info where thankyou object was added / Buscamos la información de contacto donde agregaste el objeto thankyou
    const contactData = await Contact.findOne().lean();
    const languageData = await Language.find().lean();
    const icons = await Icons.find().lean();

    // 2. Extract thankyou block with default fallback values / Extraemos el bloque thankyou con valores por defecto (fallback)
    const thankyouData = contactData?.thankyou || {};

    // 3. Render passing localized text for current language / Renderizamos pasando los textos del idioma correspondiente
    res.render('errors/thankyou', {
      lang,
      languages: languageData || [],
      icons: icons || [],
      thankyou: {
        title: thankyouData.title?.[lang] || (lang === 'es' ? '¡MENSAJE ENVIADO CON ÉXITO!' : 'MESSAGE SENT SUCCESSFULLY!'),
        description: thankyouData.description?.[lang] || (lang === 'es' ? 'Gracias por tu mensaje, te responderé a la brevedad.' : 'Thank you for your message, I will respond as soon as possible.'),
        back: thankyouData.back?.[lang] || (lang === 'es' ? 'Volver al Inicio' : 'Back to Home')
      }
    });

  } catch (error) {
    console.error('Error al cargar la página de agradecimiento:', error);
    res.status(500).render('500', { lang });
  }
};