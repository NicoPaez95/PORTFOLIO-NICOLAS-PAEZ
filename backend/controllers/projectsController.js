/* backend/controllers/projectsController.js */
const { Projects, Language, Skill, Icons } = require('../models/model.js');
//Method for rendering the projects page/ Método para renderizar la página de proyectos
exports.getIndex = async (req, res) => {
  try {
    const lang = req.query.lang || 'es';
    res.cookie('lang', lang, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
    const [projects, languages, skillData, icons] = await Promise.all([
      Projects.findOne().lean(),
      Language.find({}).lean(),
      Skill.findOne().lean(),
      Icons.find()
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
    res.render('pages/projects', {
      showBack: true,
      showYoutube: true,
      lang,
      t: projects, // We pass the entire projects object as t/Pasamos todo el objeto projects como t
      skills: skillData,
      languages,
      icons: icons

    });

  } catch (error) {
    console.error('Error al renderizar proyectos:', error);
    res.status(500).send('Error interno del servidor');
  }
};