
//aboutMeController.js
// aboutMeController.js
const { Aboutme, Language, Picture, Icons } = require('../models/model');

exports.showAboutMe = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    res.cookie('lang', lang, { maxAge: 30*24*60*60*1000, httpOnly: true });
    //Get data from the database/ Obtener los datos de la base de datos
    const aboutData = await Aboutme.findOne().lean();
    const languageData = await Language.find().lean();
    const pictureData = await Picture.findOne().lean();
    const icons = await Icons.find();

    if (!aboutData) {
      return res.status(404).send('No se encontraron datos');
    }
    //Structure data according to language/ Estructurar los datos según el idioma
    const localizedData = {
      title: aboutData.title[lang],
      description: aboutData.description[lang],
      mihistoria: aboutData.mihistoria[lang],
      mihistoriadesc: aboutData.mihistoriadesc[lang],
      PresentationTitle: aboutData.PresentationTitle[lang],
      PresentationDescription: aboutData.PresentationDescription[lang],
      OtherInfo: aboutData.OtherInfo[lang],
      languages: languageData,
      picture: pictureData,
      icons: icons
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