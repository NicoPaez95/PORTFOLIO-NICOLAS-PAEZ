//mainController.js


//metodo viejo
/*
//const { Education, Skill, EducationTemplate } = require('../models/model.js');
const { Index} = require('../models/model.js');
// Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    // Obtener el idioma desde la solicitud (por defecto, 'es')
    const lang = req.query.lang || 'es';

    // Obtener las traducciones desde la base de datos
    const educationTemplateData = await EducationTemplate.findOne({});
    const educationData = await Education.find({});
    const skillData = await Skill.find({});

    // Renderizar la vista index.ejs y pasar los datos
    res.render('index', {
      lang,
      t: educationTemplateData, // Pasamos las traducciones como "t"
      educationData,
      skillData,
    });
  } catch (error) {
    console.error('Error al obtener datos desde MongoDB:', error);
    res.status(500).send('Error interno del servidor');
  }
};

*/
//metodo nuevo//
const { Index } = require('../models/model.js');
// Método para renderizar la página principal
exports.getIndex = async (req, res) => {
  try {
    // Obtener el idioma desde la solicitud (por defecto, 'es')
    const lang = req.query.lang || 'es';

    // Obtener las traducciones desde la base de datos
    const indexData = await Index.findOne({});

    // Verificar si indexData existe y tiene la estructura correcta
    if (!indexData || !indexData.INDEXJS) {
      throw new Error('No se encontraron datos en la base de datos');
    }

    // Renderizar la vista index.ejs y pasar los datos
    res.render('index', {
      lang,
      t: indexData.INDEXJS, // Pasamos INDEXJS como "t"
    });
  } catch (error) {
    console.error('Error al obtener datos desde MongoDB:', error);
    res.status(500).send('Error interno del servidor');
  }
};