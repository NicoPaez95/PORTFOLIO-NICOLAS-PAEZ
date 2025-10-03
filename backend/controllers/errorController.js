/* backend/controllers/errorController.js */
exports.error404 = (req, res) => {
      const lang = req.query.lang || 'es';
  res.render('404', { title: 'Página No Encontrada',  lang:lang, });
};

exports.error500 = (req, res) => {
      const lang = req.query.lang || 'es';
  res.render('500', { title: 'Error del Servidor',  lang:lang, });
};

