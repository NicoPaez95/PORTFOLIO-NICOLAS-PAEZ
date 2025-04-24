

//metodo nuevo//
const { Projects, Language} = require('../models/model.js');
// Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
    const [projects, languages] = await Promise.all([ // Minúscula "l"
      Projects.findOne({}),
      Language.find({})
    ]);

    res.render('projects', {
      lang:lang,
      t: projects,
      languages: languages // Variable en minúscula
    });
    
  } catch (error) {
  
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};



