// Gera um erro com status HTTP (usado para ids inválidos/inexistentes).
function httpError(status) {
  const err = new Error('HTTP ' + status);
  err.status = status;
  return err;
}

// Nenhuma rota respondeu: página 404 amigável.
function notFound(req, res, next) {
  res.status(404).render('errors/404', { title: 'Página não encontrada' });
}

// Qualquer erro não tratado: loga no servidor e mostra página 500 sem detalhes técnicos.
function errors(err, req, res, next) {
  if (err.status === 404) return notFound(req, res, next);
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('errors/500', { title: 'Algo deu errado' });
}

module.exports = { notFound, errors, httpError };
