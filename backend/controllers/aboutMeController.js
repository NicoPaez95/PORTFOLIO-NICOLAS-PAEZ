// aboutMeController.js
const { Aboutme, Language, Picture, Icons } = require('../models/model');

exports.showAboutMe = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });

    const aboutData = await Aboutme.findOne().lean();
    const languageData = await Language.find().lean();
    const pictureData = await Picture.findOne().lean();
    const icons = await Icons.find().lean();

    if (!aboutData) {
      return res.status(404).send('No se encontraron datos');
    }

    res.render('pages/aboutMe', {
      showBack: true,
      showYoutube: true,
      title: aboutData.title ? aboutData.title[lang] : '',
      description: aboutData.description ? aboutData.description[lang] : '',
      mihistoria: aboutData.storyTitle ? aboutData.storyTitle[lang] : (aboutData.mihistoria ? aboutData.mihistoria[lang] : ''),
      storySections: aboutData.storySections,
      PresentationTitle: aboutData.PresentationTitle ? aboutData.PresentationTitle[lang] : '',
      PresentationDescription: aboutData.PresentationDescription ? aboutData.PresentationDescription[lang] : '',
      OtherInfo: aboutData.OtherInfo ? aboutData.OtherInfo[lang] : '',
      languages: languageData,
      picture: pictureData,
      icons: icons,
      lang: lang
    });

  } catch (error) {
    console.error('Error en aboutMeController:', error);
    res.status(500).send('Error del servidor');
  }
};