/* backend/middlewares/errorController.js */

const SUPPORTED_LANGUAGES = ["es", "en"];

const getSafeLang = (req, res) => {
  const fromLocals = res.locals?.currentLang;
  if (SUPPORTED_LANGUAGES.includes(fromLocals)) return fromLocals;

  const raw = typeof req.query?.lang === "string" ? req.query.lang : req.cookies?.lang;
  return SUPPORTED_LANGUAGES.includes(raw) ? raw : "es";
};

/* 404 ERROR HANDLER */
exports.error404 = (req, res) => {
  const lang = getSafeLang(req, res);

  return res.status(404).render("errors/404", {
    title: lang === "es" ? "Página No Encontrada" : "Page Not Found",
    lang,
    layout: false
  });
};

/* 500 ERROR HANDLER */
exports.error500 = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error("Error 500 detectado:", err?.code || err?.message || err);

  const lang = getSafeLang(req, res);

  return res.status(500).render("errors/500", {
    title: lang === "es" ? "Error del Servidor" : "Server Error",
    lang,
    layout: false
  });
};