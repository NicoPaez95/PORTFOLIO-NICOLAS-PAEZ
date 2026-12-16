/* backend/controllers/mainController.js */
/* This script handles the logic of the main page / Este script maneja la lógica de la página principal */

const { Index, Picture, Projects } = require("../models/model.js");
const { cached } = require("../utils/cache");
const { pickLang } = require("../utils/i18n");

// Cache exclusive to the Home page (TTL of 15 minutes: 15 * 60 * 1000) / Caché exclusivo para el Home (TTL de 15 minutos: 15 * 60 * 1000)
const loadHomeData = () =>
  cached("home", 15 * 60 * 1000, async () => {
    const [indexData, picture, projects] = await Promise.all([
      Index.findOne({}).lean(),
      Picture.findOne({}).lean(),
      Projects.findOne({}).lean()
    ]);

    return { indexData, picture, projects };
  });

exports.getIndex = async (req, res, next) => {
  try {
    const lang = res.locals.currentLang || "es";

    // Retrieve data from RAM cache / Obtener los datos desde la caché en memoria RAM
    const { indexData, picture, projects } = await loadHomeData();

    // Resolve bio for the active language / Resolver biografía para el idioma activo
    const dataBio = pickLang(indexData?.intro?.info, lang, {});

    // Resolve featured projects section / Resolver sección de proyectos destacados
    const featuredTitle = pickLang(
      projects?.featuredTitle,
      lang,
      lang === "en" ? "Featured Projects" : "Proyectos Destacados"
    );

    const topProjects = (Array.isArray(projects?.projects) ? projects.projects : [])
      .slice(0, 3)
      .map((project, index) => ({
        index,
        title: pickLang(project?.title, lang, ""),
        description: pickLang(project?.description, lang, "")
      }));

    return res.render("pages/index", {
      showYoutube: true,
      lang,
      dataBio,
      picture: picture || {},
      featuredTitle,
      topProjects
    });
  } catch (error) {
    console.error("Error en getIndex:", error);
    return next(error);
  }
};