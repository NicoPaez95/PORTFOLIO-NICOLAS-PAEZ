
/* backend/routes/contactRoutes.js */

const express = require("express");
const { rateLimit } = require("express-rate-limit");
const contactController = require("../controllers/contactController");

const router = express.Router();
//Limit form submissions by IP:/Limitar envíos del formulario por IP:
//maximum 5 requests every 15 minutes./máximo 5 solicitudes cada 15 minutos.
const contactFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (req, res) => {
    const rawLang = req.query.lang || req.cookies?.lang;
    const lang = ["es", "en"].includes(rawLang) ? rawLang : "es";

    return res.status(429).render("errors/429", { lang });
  }
});

//Existing routes/Rutas existentes
router.get("/", contactController.renderContactMe);
router.get("/thankyou", contactController.thankYouPage);
router.post(
  "/",
  contactFormLimiter,
  contactController.handleFormSubmission
);

module.exports = router;
