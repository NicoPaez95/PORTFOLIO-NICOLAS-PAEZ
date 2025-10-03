/* backend/controllers/mainController.js*/
/* This script handles the logic of the main page/ Este script maneja la lógica de la página principal*/

const { Index, Language, Picture, Projects, Icons } = require('../models/model.js');

exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    
    res.cookie('lang', lang, { maxAge: 30*24*60*60*1000, httpOnly: true });
    
    const [indexData, languages, picture, projects, icons] = await Promise.all([
      Index.findOne({}),
      Language.find({}),
      Picture.findOne({}),
      Projects.findOne().lean(),
      Icons.find()
    ]);

    // Validate that the data exists before accessing its properties./ Validar que los datos existan antes de acceder a sus propiedades
    if (!indexData || !indexData.INDEXJS) {
      console.error('Datos de índice no encontrados en la base de datos');
      // You can redirect to an error page or display default data./Puedes redirigir a una página de error o mostrar datos por defecto
      return res.status(500).render('error', { 
        lang: lang,
        message: 'Los datos no están disponibles en este momento' 
      });
    }

    // Validate optional data with default values/Validar datos opcionales con valores por defecto
    res.render('index', {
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
    res.status(500).render('error', { 
      lang: req.query.lang || 'es',
      message: 'Error interno del servidor' 
    });
  }
};
