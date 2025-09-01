/* backend/controllers/mainController.js*/
/* This script handles the logic of the main page/ Este script maneja la lógica de la página principal*/

const { Index, Language,Picture,Projects} = require('../models/model.js');
// Function to render the main page/Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    const [indexData, languages,picture,projects] = await Promise.all([ // Minúscula "l"
      Index.findOne({}),
      Language.find({}),
      Picture.findOne({}),
      Projects.findOne().lean()
    ]);
    res.render('index', {
      lang:lang,
      dataBio: indexData.INDEXJS.INTRO.info,
      nav: indexData.INDEXJS.NAV,
      languages: languages, // Variable en minúscula
      picture:picture,
      t:projects
      
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};
