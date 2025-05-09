

//metodo nuevo//
const { Projects, Language,Skill} = require('../models/model.js');
// Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
    const [projects, languages,skillData] = await Promise.all([ // Minúscula "l"
      Projects.findOne({}),
      Language.find({}),
      Skill.findOne().lean()// Usa lean() para obtener un objeto plano
    ]);

    res.render('projects', {
      lang:lang,
      t: projects,
      skills:skillData,
      languages: languages // Variable en minúscula
    });
    
  } catch (error) {
  
    console.error('Error:', error);
    res.status(500).send('Error interno');
  }
};



