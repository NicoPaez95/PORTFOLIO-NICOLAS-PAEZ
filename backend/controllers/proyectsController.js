/* backend/controllers/proyectsController.js */
const { Projects, Language, Skill } = require('../models/model.js');
// Método para renderizar la página de proyectos
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    const [projects, languages, skillData] = await Promise.all([
      Projects.findOne().lean(),
      Language.find({}).lean(),
      Skill.findOne().lean()
    ]);
    if (!projects) {
      return res.status(404).send('No se encontraron proyectos.');
    }
    // Ensure that the label exists/Asegurar que labels existe
    if (!projects.labels) {
      projects.labels = {
        description: { es: "Descripción", en: "Description" },
        challenges: { es: "Desafíos", en: "Challenges" },
        achievements: { es: "Logros", en: "Achievements" }
      };
    }
    console.log('Projects data:', JSON.stringify(projects, null, 2));
    res.render('projects', {
      lang,
      t: projects, // We pass the entire projects object as t/Pasamos todo el objeto projects como t
      skills: skillData,
      languages
      
    });

  } catch (error) {
    console.error('Error al renderizar proyectos:', error);
    res.status(500).send('Error interno del servidor');
  }
};