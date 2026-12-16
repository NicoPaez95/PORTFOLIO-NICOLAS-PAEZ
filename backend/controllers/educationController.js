/* backend/controllers/educationController.js */
/* This script handles the logic of the education page / Este script maneja la lógica de la página de educación */

const { Education } = require("../models/model.js");
const { cached } = require("../utils/cache.js");
const { pickLang } = require("../utils/i18n.js");

const loadEducationData = () =>
  cached("education", 15 * 60 * 1000, () => Education.findOne({}).lean());

/* GET EDUCATION / OBTENER EDUCACIÓN */
exports.getEducation = async (req, res, next) => {
  try {
    const lang = res.locals.currentLang || "es";

    // Retrieve the education data from RAM cache / Obtener los datos de educación desde la caché en RAM
    const educationData = await loadEducationData();

    // Resolve each institution to the active language / Resolver cada institución al idioma activo
    const education = (Array.isArray(educationData?.institutions)
      ? educationData.institutions
      : []
    ).map((item) => ({
      id: item?.key || "",
      name: pickLang(item?.name, lang, ""),
      degree: pickLang(item?.degree, lang, ""),
      year: pickLang(item?.year, lang, "")
    }));

    return res.render("pages/education", {
      showBack: true,
      lang,
      title: pickLang(
        educationData?.title,
        lang,
        lang === "en" ? "Education" : "Educación"
      ),
      description: pickLang(educationData?.description, lang, ""),
      education
    });
  } catch (error) {
    console.error("Error en getEducation:", error);
    return next(error);
  }
};