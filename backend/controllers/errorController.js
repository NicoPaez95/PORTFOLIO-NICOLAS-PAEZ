/* backend/controllers/errorController.js */

/* 404 ERROR HANDLER / MANEJADOR DE ERROR 404 */
exports.error404 = (req, res) => {
  const lang = req.query.lang || req.cookies?.lang || 'es';

  res.status(404).render('errors/404', {
    title: lang === 'es' ? 'Página No Encontrada' : 'Page Not Found',
    lang: lang,
    layout: false // <-- Avoids using the general app layout / Evita que use el layout general de la app
  });
};

/* 500 ERROR HANDLER / MANEJADOR DE ERROR 500 */
exports.error500 = (req, res, err = null) => {
  if (err) {
    console.error('💥 Error detectado:', err);
  }
  const lang = req.query.lang || req.cookies?.lang || 'es';

  res.status(500).render('errors/500', {
    title: lang === 'es' ? 'Error del Servidor' : 'Server Error',
    lang: lang,
    layout: false // <-- Avoids using the general app layout / Evita que use el layout general de la app
  });
};