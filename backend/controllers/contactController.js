
require('dotenv').config(); // Importar dotenv al inicio
 // Asegúrate de importar el modelo correcto
 const { Contact ,Language} = require('../models/model'); 
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');



exports.renderContactMe = async (req, res) => {
  const lang=req.query.lang || 'es';
  try {
    
    const contactData =  await Contact.findOne();
    const languageData=  await Language.find().lean();
    if (!contactData) {
      return res.render('contactMe', {
        title: 'Contact', // Título por defecto
        fields: 'No se encontraron datos de contacto.', // Descripción por defecto
        errorMessage: 'No se encontró ninguna educación en la base de datos.',
        lang: lang,
        languages:{}
      });
    }
    
    // Procesar los datos de contacto para la vista
    const proccessedContact = Array.from(contactData.fields).map(([key, value]) => ({
      name: value.name[lang], // Nombre en el idioma seleccionado
      email: value.email[lang], // Placeholder en el idioma seleccionado
      message: value.message[lang], // Placeholder en el idioma seleccionado
    }));


    return res.render('contactMe', {
      title: contactData?.title, // Título en el idioma seleccionado
      fields: contactData?.fields, // Descripción en el idioma seleccionado
      lang: lang,
      languages: languageData
     
  
     
      
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }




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
