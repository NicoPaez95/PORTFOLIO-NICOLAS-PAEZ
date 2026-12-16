/* backend/controllers/projectsController.js */
/* This script handles the logic of the Projects page / Este script maneja la lógica de la página de proyectos */

const { Projects, Skill } = require("../models/model.js");
const { cached } = require("../utils/cache.js");
const { pickLang } = require("../utils/i18n.js");

const DEFAULT_LABELS = Object.freeze({
  description: { es: "Descripción", en: "Description" },
  challenges: { es: "Desafíos", en: "Challenges" },
  achievements: { es: "Logros", en: "Achievements" }
});

const ICON_ALIASES = new Map([
  ["React.js", "react"],
  ["Tailwind", "tailwindcss"],
  ["Node.js", "nodejs"],
  ["Express", "express"],
  ["MongoDB", "mongodb"],
  ["Next.js", "nextjs"],
  ["HTML", "html"],
  ["EJS", "ejs"],
  ["CSS", "css"],
  ["C#", "csharp"],
  ["Unity", "unity"],
  ["Docker", "docker"],
  ["Firebase", "firebase"],
  ["JavaScript", "javascript"],
  ["LibreOffice", "libreoffice"],
  ["QR Code", "qr"],
  ["Weather", "weather"]
]);

const safeUrl = (value) =>
  typeof value === "string" && /^https?:\/\//i.test(value) ? value : null;

const buildIconMap = (skills) => {
  const map = new Map();
  const pics = skills?.pictures || {};

  for (const group of [pics.frontend, pics.backend, pics.general]) {
    for (const entry of group || []) {
      if (!entry || typeof entry !== "object") continue;

      if (typeof entry.skill === "string" && typeof entry.url === "string") {
        map.set(entry.skill, entry.url);
        map.set(entry.skill.toLowerCase(), entry.url);
        continue;
      }

      for (const [key, src] of Object.entries(entry)) {
        if (typeof src === "string") {
          map.set(key, src);
          map.set(key.toLowerCase(), src);
        }
      }
    }
  }

  return map;
};

const loadProjectsData = () =>
  cached("projects", 15 * 60 * 1000, async () => {
    const [projectsDoc, skills] = await Promise.all([
      Projects.findOne({}).lean(),
      Skill.findOne({}).lean()
    ]);

    return {
      projectsDoc,
      iconMap: buildIconMap(skills)
    };
  });

exports.getIndex = async (req, res, next) => {
  try {
    const lang = res.locals.currentLang || "es";
    const { projectsDoc, iconMap } = await loadProjectsData();

    if (!projectsDoc) return next();

    const rawLabels = projectsDoc.labels || DEFAULT_LABELS;
    const labels = {
      description: pickLang(rawLabels.description, lang, DEFAULT_LABELS.description.es),
      challenges: pickLang(rawLabels.challenges, lang, DEFAULT_LABELS.challenges.es),
      achievements: pickLang(rawLabels.achievements, lang, DEFAULT_LABELS.achievements.es)
    };

    const projects = (Array.isArray(projectsDoc.projects) ? projectsDoc.projects : []).map(
      (p) => ({
        ...p,
        title: pickLang(p?.title, lang, ""),
        description: pickLang(p?.description, lang, ""),
        challenges: pickLang(p?.challenges, lang, ""),
        achievements: pickLang(p?.achievements, lang, ""),
        technologies: pickLang(p?.technologies, lang, []),
        demourl: safeUrl(p?.demourl),
        repourl: safeUrl(p?.repourl)
      })
    );

    const iconFor = (name) => {
      if (!name) return null;
      const raw = String(name);
      const aliased = ICON_ALIASES.get(raw) ?? raw.toLowerCase();
      return iconMap.get(aliased) || iconMap.get(raw) || null;
    };

    return res.render("pages/projects", {
      showBack: true,
      showYoutube: true,
      lang,
      title: pickLang(
        projectsDoc.title,
        lang,
        lang === "en" ? "Projects" : "Proyectos"
      ),
      description: pickLang(projectsDoc.description, lang, ""),
      ctaLabel:
        lang === "en"
          ? "Interested in my work? Contact me!"
          : "¿Interesado en mi trabajo? ¡Contáctame!",
      labels,
      projects,
      iconFor
    });
  } catch (error) {
    console.error("Error en getIndex (projects):", error);
    return next(error);
  }
};