// Protege rotas privadas: sem usuário na sessão, manda para o login.
module.exports = (req, res, next) => {
  if (req.session.user) return next();
  req.flash('danger', 'Faça login para continuar.');
  res.redirect('/login');
};
