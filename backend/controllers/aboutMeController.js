
//aboutMeController.js
// aboutMeController.js
const { Aboutme, Language ,Picture} = require('../models/model');

exports.showAboutMe = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    //Get data from the database/ Obtener los datos de la base de datos
    const aboutData = await Aboutme.findOne().lean();
    const languageData= await Language.find().lean();
    const pictureData= await Picture.findOne().lean();
    
    if (!aboutData) {
      return res.status(404).send('No se encontraron datos');
    }
    //Structure data according to language/ Estructurar los datos según el idioma
    const localizedData = {
      title: aboutData.title[lang],
      description: aboutData.description[lang],
      mihistoria: aboutData.mihistoria[lang],
      mihistoriadesc: aboutData.mihistoriadesc[lang],
      languages:languageData,
      picture:pictureData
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