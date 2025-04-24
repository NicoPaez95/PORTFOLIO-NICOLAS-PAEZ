//mainController.js

//metodo nuevo//
const { Index, Language} = require('../models/model.js');
// Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
    const [indexData, languages] = await Promise.all([ // Minúscula "l"
      Index.findOne({}),
      Language.find({})
    ]);

    res.render('index', {
      lang:lang,
      t: indexData.INDEXJS,
      nav: indexData.INDEXJS.NAV,
      languages: languages // Variable en minúscula
    });
    
  } catch (error) {
  
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};
