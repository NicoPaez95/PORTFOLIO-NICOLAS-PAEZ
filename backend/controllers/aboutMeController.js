
//aboutMeController.js
// aboutMeController.js
const { Aboutme } = require('../models/model');

exports.showAboutMe = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
    // Obtener los datos de la base de datos
    const aboutData = await Aboutme.findOne().lean();
    
    if (!aboutData) {
      return res.status(404).send('No se encontraron datos');
    }

    // Estructurar los datos según el idioma
    const localizedData = {
      title: aboutData.title[lang],
      description: aboutData.description[lang],
      mihistoria: aboutData.mihistoria[lang],
      mihistoriadesc: aboutData.mihistoriadesc[lang]
    };

    res.render('aboutMe', {
      ...localizedData,
      lang: lang
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error del servidor');
  }
};