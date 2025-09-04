/* backend/controllers/mainController.js*/
/* This script handles the logic of the main page/ Este script maneja la lógica de la página principal*/

const { Index, Language,Picture,Projects,Icons} = require('../models/model.js');
// Function to render the main page/Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
     res.cookie('lang', lang, { maxAge: 30*24*60*60*1000, httpOnly: true });
    const [indexData, languages,picture,projects,icons] = await Promise.all([ // Minúscula "l"
      Index.findOne({}),
      Language.find({}),
      Picture.findOne({}),
      Projects.findOne().lean(),
      Icons.find()
      
    ]);
    res.render('index', {
      lang:lang,
      dataBio: indexData.INDEXJS.INTRO.info,
      nav: indexData.INDEXJS.NAV,
      languages: languages, // Variable en minúscula
      picture:picture,
      t:projects,
      icons:icons
      
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};
