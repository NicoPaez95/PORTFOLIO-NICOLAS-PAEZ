
//skillControllers.js

const { Skill } = require("../models/model");

exports.getSkills = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    const skillData = await Skill.findOne().lean(); // Usa lean() para obtener un objeto plano

    if (!skillData) {
      return res.render('skills', {
        skills: {},
      });
    }

    res.render('skills', {
      lang,
      skills: skillData,
    });
  } catch (error) {
    console.error('Error al obtener los datos de habilidades:', error);
    res.status(500).render('skills', {
      skills: {},
    });
  }
};
