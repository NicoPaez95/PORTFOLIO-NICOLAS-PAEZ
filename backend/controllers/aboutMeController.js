/* backend/controllers/aboutMeController.js */
/* This script handles the logic of the About Me page / Este script maneja la lógica de la página Sobre mí */

const { Aboutme, Picture } = require("../models/model");
const { cached } = require("../utils/cache");
const { pickLang } = require("../utils/i18n");

const loadAboutData = () =>
  cached("about", 15 * 60 * 1000, async () => {
    const [aboutData, pictureData] = await Promise.all([
      Aboutme.findOne({}).lean(),
      Picture.findOne({}).lean()
    ]);

    return { aboutData, pictureData };
  });

exports.showAboutMe = async (req, res, next) => {
  try {
    const lang = res.locals.currentLang || "es";
    const { aboutData, pictureData } = await loadAboutData();

    if (!aboutData) {
      return next();
    }

    const rawSections = aboutData.storySections || {};
    const story = {
      intro: pickLang(rawSections.intro, lang, ""),
      pillars: (Array.isArray(rawSections.pillars) ? rawSections.pillars : [])
        .map((item) => pickLang(item, lang, ""))
        .filter(Boolean),
      highlights: (Array.isArray(rawSections.highlights) ? rawSections.highlights : [])
        .map((item) => pickLang(item, lang, ""))
        .filter(Boolean)
    };

    return res.render("pages/aboutMe", {
      showBack: true,
      showYoutube: true,
      lang,
      title: pickLang(
        aboutData.title,
        lang,
        lang === "en" ? "About Me" : "Sobre mí"
      ),
      description: pickLang(aboutData.description, lang, ""),
      mihistoria: pickLang(aboutData.storyTitle, lang, ""),
      story,
      presentationTitle: pickLang(aboutData.presentationTitle, lang, ""),
      presentationDescription: pickLang(aboutData.presentationDescription, lang, ""),
      otherInfo: pickLang(aboutData.otherInfo, lang, ""),
      picture: pictureData || {}
    });
  } catch (error) {
    console.error("Error al cargar la página Sobre mí:", error);
    return next(error);
  }
};