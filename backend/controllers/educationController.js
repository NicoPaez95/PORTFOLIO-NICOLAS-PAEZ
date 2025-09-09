
/*/backend/controllers/educationController.js*/

/*This script handles the logic of the contact sheet/formulario de contacto/Este script maneja la lógica de la hoja de contacto/formulario de contacto*/
const { Education ,Language,Icons} = require('../models/model'); // Asegúrate de importar el modelo correcto

/*GET EDUCATION/OBTENER EDUCACIÓN*/
exports.getEducation = async (req, res) => {
  try {
    const lang = req.query.lang || 'es'; // Idioma por defecto: español
    res.cookie('lang', lang, { maxAge: 30*24*60*60*1000, httpOnly: true });

    // Obtener los datos de educación desde la base de datos
    const educationData = await Education.findOne(); // Usamos findOne porque esperamos un solo documento
    const languageData= await Language.find().lean();
    const icons= await Icons.find();


    if (!educationData) {
      return res.render('education', {
        title: 'Educación', // Título por defecto
        description: 'No se encontraron datos de educación.', // Descripción por defecto
        education: [], // Sin datos de educación
        errorMessage: 'No se encontró ninguna educación en la base de datos.',
        lang: lang,
          icons:{},
        languages:{}
      });
    }

    // Procesar los datos de educación para la vista
    const processedEducation = Array.from(educationData.institution).map(([key, value]) => ({
      name: value.name[lang], // Nombre de la institución en el idioma seleccionado
      degree: value.degree[lang], // Título o certificación en el idioma seleccionado
      year: value.year[lang], // Año en el idioma seleccionado
    }));

    // Renderizar la vista con los datos procesados
    res.render('education', {
      title: educationData.title[lang], // Título en el idioma seleccionado
      description: educationData.description[lang], // Descripción en el idioma seleccionado
      education: processedEducation, // Datos de educación procesados
      errorMessage: null, // Sin mensaje de error
      lang: lang, // Idioma actual
      languages:languageData,
        icons:icons
    });
  } catch (error) {
    console.error('Error al obtener los datos de educación:', error);
    res.status(500).render('education', {
      title: 'Educación', // Título por defecto en caso de error
      description: 'Ocurrió un error al cargar los datos de educación.', // Descripción por defecto en caso de error
      education: [], // Sin datos de educación
      errorMessage: 'Ocurrió un error al cargar los datos de educación.', // Mensaje de error
      lang: req.query.lang || 'es', // Idioma por defecto en caso de error
      languages:{},
      icons:{}
    });
  }
};