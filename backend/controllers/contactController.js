/* backend/controllers/contactController.js */
/* This script handles the logic of the Contact page / Este script maneja la lógica de la página de contacto */

const { Contact } = require("../models/model");
const { cached } = require("../utils/cache");
const { pickLang, normalizeLang } = require("../utils/i18n");
const nodemailer = require("nodemailer");
const { body, validationResult } = require("express-validator");

const transporter = nodemailer.createTransport({
  host: "smtp.zoho.com",
  port: 465,
  secure: true,
  pool: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return entities[char];
  });

const stripCRLF = (value) => String(value).replace(/[\r\n]+/g, " ");

const loadContactViewData = () =>
  cached("contact", 15 * 60 * 1000, () => Contact.findOne({}).lean());

const resolveFields = (rawFields = {}, lang = "es") => ({
  name: pickLang(rawFields?.name, lang, lang === "en" ? "Name" : "Nombre"),
  email: pickLang(rawFields?.email, lang, "Email"),
  message: pickLang(rawFields?.message, lang, lang === "en" ? "Message" : "Mensaje"),
  submit: pickLang(
    rawFields?.submit,
    lang,
    lang === "en" ? "Send Message" : "Enviar Mensaje"
  )
});

const renderContactForm = (res, data) => {
  const { lang, contactData, formData, errors } = data;

  return res.render("pages/contactMe", {
    showBack: true,
    lang,
    title: pickLang(
      contactData?.title,
      lang,
      lang === "en" ? "Contact Me" : "Contacto"
    ),
    description: pickLang(contactData?.description, lang, ""),
    fields: resolveFields(contactData?.fields, lang),
    formData: formData || {},
    errors: errors || {}
  });
};

/* ==========================================
   AUXILIARY MAIL FUNCTION (HELPER)/FUNCIÓN AUXILIAR DE CORREO (HELPER)
   ========================================== */
const sendContactEmail = async ({ name, email, message }) => {
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.EMAIL_TO
  ) {
    console.error("La configuración SMTP está incompleta.");
    throw new Error("EMAIL_CONFIGURATION_ERROR");
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO,
    replyTo: email,
    subject: `Nuevo mensaje de contacto de ${stripCRLF(name)}`,
    text: `Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`,
    html: `
      <h3>Nuevo mensaje de contacto</h3>
      <p><strong>Nombre:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${safeMessage}</p>
    `
  });
  console.log("¡Correo electrónico enviado y despachado por Zoho exitosamente!");
};

/* RENDER CONTACT PAGE */
exports.renderContactMe = async (req, res, next) => {
  try {
    const lang = normalizeLang(res.locals.currentLang);
    const contactData = await loadContactViewData();

    return renderContactForm(res, {
      lang,
      contactData
    });
  } catch (error) {
    console.error("Error al cargar el formulario de contacto.", error);
    return next(error);
  }
};

/* VALIDATE FORM */
exports.validateForm = [
  body("name")
    .isString()
    .withMessage("El nombre no es válido.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("El nombre es obligatorio.")
    .bail()
    .isLength({ max: 100 })
    .withMessage("El nombre no puede superar los 100 caracteres."),

  body("email")
    .isString()
    .withMessage("El email no es válido.")
    .bail()
    .trim()
    .isEmail()
    .withMessage("El email es inválido.")
    .bail()
    .isLength({ max: 254 })
    .withMessage("El email es demasiado largo.")
    .normalizeEmail({ gmail_remove_dots: false }),

  body("message")
    .isString()
    .withMessage("El mensaje no es válido.")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("El mensaje es obligatorio.")
    .bail()
    .isLength({ max: 5000 })
    .withMessage("El mensaje no puede superar los 5000 caracteres.")
];
/* HANDLE FORM SUBMISSION */
exports.handleFormSubmission = [
  ...exports.validateForm,

  async (req, res, next) => {
    const lang = normalizeLang(res.locals.currentLang);

    try {
      // 1. Bot Detection (Honeypot)
      if (req.body.hp_check) {
        return res.redirect(`/contact/thankyou?lang=${encodeURIComponent(lang)}`);
      }

      // 2. Form Validation Check/Verificación de validación de formulario
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        const contactData = await loadContactViewData();
        return renderContactForm(res, {
          lang,
          contactData,
          formData: req.body,
          errors: errors.mapped()
        });
      }

      // 3.Send Email via Helper (isolated to display a user-friendly error in the form)/ Send Email via Helper (aislado para mostrar error amigable en el form)
      const { name, email, message } = req.body;

      try {
        await sendContactEmail({ name, email, message });
      } catch (mailError) {
        // Do not log credentials or the content of the message./No registrar credenciales ni el contenido del mensaje.
        console.error(
          "Error al enviar el correo de contacto:",
          mailError?.code || mailError?.message
        );

        let contactData = null;

        try {
          contactData = await loadContactViewData();
        } catch {
          contactData = null;
        }

        return renderContactForm(res, {
          lang,
          contactData,
          formData: req.body,
          errors: {
            send: {
              msg:
                lang === "en"
                  ? "Could not send your message. Please try again later."
                  : "No se pudo enviar el mensaje. Intentá nuevamente más tarde."
            }
          }
        });
      }

      return res.redirect(
        `/contact/thankyou?lang=${encodeURIComponent(lang)}`
      );
    } catch (error) {
      if (res.headersSent) return;
      console.error("Error inesperado en handleFormSubmission:", error);
      return next(error);
    }
  }
];

/* THANK YOU PAGE */
exports.thankYouPage = async (req, res, next) => {
  try {
    const lang = normalizeLang(res.locals.currentLang);
    const contactData = await loadContactViewData();
    const thankyouData = contactData?.thankyou || {};

    return res.render("errors/thankyou", {
      lang,
      thankyou: {
        title: pickLang(
          thankyouData.title,
          lang,
          lang === "es"
            ? "¡MENSAJE ENVIADO CON ÉXITO!"
            : "MESSAGE SENT SUCCESSFULLY!"
        ),
        description: pickLang(
          thankyouData.description,
          lang,
          lang === "es"
            ? "Gracias por tu mensaje, te responderé a la brevedad."
            : "Thank you for your message, I will respond as soon as possible."
        ),
        back: pickLang(
          thankyouData.back,
          lang,
          lang === "es" ? "Volver al Inicio" : "Back to Home"
        )
      }
    });
  } catch (error) {
    console.error("Error al cargar la página de agradecimiento.", error);
    return next(error);
  }
};