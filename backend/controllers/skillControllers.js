
/* backend/controllers/skillControllers.js*/
/*This script handles the logic of the Skills Page/ Este script maneja la lógica de la página de habilidades*/
const { Skill, Language, Icons } = require("../models/model");
exports.getSkills = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
    const skillData = await Skill.findOne(); // Usa lean() para obtener un objeto planod(); // Usa lean() para obtener un objeto plano
    const languageData = await Language.find();
    const icons = await Icons.find();

    if (!skillData) {
      return res.render('pages/skills', {
        showBack: true,
        skills: {},
        languages: {}
      });
    }
    res.render('pages/skills', {
      showBack: true,
      lang,
      skills: skillData.DATA,//write skills here/Escribe las habilidades aquí
      languages: languageData,
      frontendskillspictures: skillData.pictures.frontend,
      backendskillspictures: skillData.pictures.backend,
      generalskillspictures: skillData.pictures.general,
      icons: icons

    });
  } catch (error) {
    console.error('Error al obtener los datos de habilidades:', error);
    res.status(500).render('pages/skills', {
      skills: {},
      languages: {}
    });
  }
};
