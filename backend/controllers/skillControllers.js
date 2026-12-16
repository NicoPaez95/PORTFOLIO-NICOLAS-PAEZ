/* backend/controllers/skillControllers.js */
/* This script handles the logic of the Skills Page / Este script maneja la lógica de la página de habilidades */

const { Skill } = require("../models/model");
const { cached } = require("../utils/cache.js");
const { pickLang } = require("../utils/i18n.js");

const loadSkillsData = () =>
  cached("skills", 15 * 60 * 1000, () => Skill.findOne({}).lean());

const normalizePictures = (list = []) =>
  (Array.isArray(list) ? list : []).flatMap((pictureItem) => {
    if (!pictureItem || typeof pictureItem !== "object") return [];

    if (typeof pictureItem.skill === "string" && typeof pictureItem.url === "string") {
      return [{ skill: pictureItem.skill, url: pictureItem.url }];
    }

    //Fallback in case any legacy document uses { key: url }/Respaldo por si algún documento antiguo usa { clave: url }
    return Object.entries(pictureItem).map(([skill, url]) => ({
      skill,
      url
    }));
  });

exports.getSkills = async (req, res, next) => {
  try {
    const lang = res.locals.currentLang || "es";
    const skillData = await loadSkillsData();

    const title = pickLang(
      skillData?.title,
      lang,
      lang === "en" ? "Skills" : "Habilidades"
    );
    const description = pickLang(skillData?.description, lang, "");
    const generalTitle = pickLang(
      skillData?.generalTitle,
      lang,
      lang === "en" ? "General" : "General"
    );

    return res.render("pages/skills", {
      showBack: true,
      lang,
      title,
      description,
      generalTitle,
      frontendskillspictures: normalizePictures(skillData?.pictures?.frontend),
      backendskillspictures: normalizePictures(skillData?.pictures?.backend),
      generalskillspictures: normalizePictures(skillData?.pictures?.general)
    });
  } catch (error) {
    console.error("Error en getSkills:", error);
    return next(error);
  }
};