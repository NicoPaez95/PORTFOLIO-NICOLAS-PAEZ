
/*/backend/controllers/educationController.js*/

/*This script handles the logic of the contact sheet/formulario de contacto/Este script maneja la lógica de la hoja de contacto/formulario de contacto*/
const { Education, Language, Icons } = require('../models/model');

/*GET EDUCATION/OBTENER EDUCACIÓN*/
exports.getEducation = async (req, res) => {
  try {
    const lang = req.query.lang || 'es'; // Default language: Spanish/Idioma por defecto: español
    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });

    // Retrieve the education data from the database/Obtener los datos de educación desde la base de datos
    const educationData = await Education.findOne(); // We use findOne because we expect only one document./Usamos findOne porque esperamos un solo documento
    const languageData = await Language.find().lean();
    const icons = await Icons.find();


    if (!educationData) {
      return res.render('pages/education', {
        showBack: true,
        title: 'Educación', //Default title/ Título por defecto
        description: 'No se encontraron datos de educación.', // Descripción por defecto
        education: [], // No education data/Sin datos de educación
        errorMessage: 'No se encontró ninguna educación en la base de datos.',
        lang: lang,
        icons: {},
        languages: {}
      });
    }

    // Process the data related to visual education/Procesar los datos de educación para la vista
    const processedEducation = Array.from(educationData.institution).map(([key, value]) => ({
      name: value.name[lang], //Name of the institution in the selected language/ Nombre de la institución en el idioma seleccionado
      degree: value.degree[lang], //Title or certification in the selected language/ Título o certificación en el idioma seleccionado
      year: value.year[lang], // Year in the selected language/ Año en el idioma seleccionado
    }));

    // Render the view with the processed data/Renderizar la vista con los datos procesados
    res.render('pages/education', {
      showBack: true,
      title: educationData.title[lang], //Title in the selected language/ Título en el idioma seleccionado
      description: educationData.description[lang], // Description in the selected language/Descripción en el idioma seleccionado
      education: processedEducation, //Education data processed/ Datos de educación procesados
      errorMessage: null, // No error message/ Sin mensaje de error
      lang: lang, // Current language/Idioma actual
      languages: languageData,
      icons: icons
    });
  } catch (error) {
    console.error('Error al obtener los datos de educación:', error);
    res.status(500).render('pages/education', {
      showBack: true,
      title: 'Educación', //Default title in case of error/ Título por defecto en caso de error
      description: 'Ocurrió un error al cargar los datos de educación.', // Default description in case of error/ Descripción por defecto en caso de error
      education: [], // Sin datos de educación
      errorMessage: 'Ocurrió un error al cargar los datos de educación.', //Error message/ Mensaje de error
      lang: req.query.lang || 'es', //Default language in case of error/ Idioma por defecto en caso de error
      languages: {},
      icons: {}
    });
  }
};