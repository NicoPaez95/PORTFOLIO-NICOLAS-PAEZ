
/* backend/controllers/skillControllers.js*/
/*This script handles the logic of the Skills Page/ Este script maneja la lógica de la página de habilidades*/
const { Skill, Language } = require("../models/model");
exports.getSkills = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    const skillData = await Skill.findOne().lean(); // Usa lean() para obtener un objeto plano
    const languageData= await Language.find().lean();

    if (!skillData) {
      return res.render('skills', {
        skills: {},
        languages:{}
      });
    }
    res.render('skills', {
      lang,
      skills: skillData,
      languages:languageData
    });
  } catch (error) {
    console.error('Error al obtener los datos de habilidades:', error);
    res.status(500).render('skills', {
      skills: {},
      languages:{}
    });
  }
};
