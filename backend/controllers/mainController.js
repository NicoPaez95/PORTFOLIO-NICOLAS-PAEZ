/* backend/controllers/mainController.js*/
/* This script handles the logic of the main page/ Este script maneja la lógica de la página principal*/

const { Index, Language, Picture, Projects, Icons } = require('../models/model.js');

exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';

    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });

    const [indexData, languages, picture, projects, icons] = await Promise.all([
      Index.findOne({}),
      Language.find({}),
      Picture.findOne({}),
      Projects.findOne().lean(),
      Icons.find()
    ]);

    // Validate that the data exists before accessing its properties./ Validar que los datos existan antes de acceder a sus propiedades
    if (!indexData || !indexData.INDEXJS) {
      console.warn("No se encontró INDEXJS, usando valores por defecto");
      return res.render("pages/index", {
        showYoutube: true,
        lang: lang,
        dataBio: {},
        nav: {},
        languages: languages || [],
        picture: picture || {},
        t: projects || {},
        icons: icons || []
      });
    }


    // Validate optional data with default values/Validar datos opcionales con valores por defecto
    res.render('pages/index', {
      showYoutube: true,
      lang: lang,
      dataBio: indexData.INDEXJS.INTRO?.info || {},
      nav: indexData.INDEXJS.NAV || {},
      languages: languages || [],
      picture: picture || {},
      t: projects || {},
      icons: icons || []
    });

  } catch (error) {
    console.error('Error en getIndex:', error);
    res.status(500).render('errors/error', {
      lang: req.query.lang || 'es',
      message: 'Error interno del servidor'
    });
  }
};
