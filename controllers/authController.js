const bcrypt = require('bcryptjs');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// Transforma o resultado do express-validator em { campo: mensagem }.
const errosPorCampo = (req) => {
  const out = {};
  validationResult(req).array().forEach((e) => { if (!out[e.path]) out[e.path] = e.msg; });
  return out;
};

module.exports = {
  registerForm(req, res) {
    res.render('auth/register', { title: 'Cadastro', values: {}, errors: {} });
  },

  async register(req, res) {
    const { username = '', password = '', convite = '' } = req.body;
    const values = { username };
    const errors = errosPorCampo(req);

    if (Object.keys(errors).length === 0 && convite !== process.env.INVITE_CODE) {
      errors.convite = 'Código de convite inválido.';
    }
    if (Object.keys(errors).length) {
      return res.status(400).render('auth/register', { title: 'Cadastro', values, errors });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 10);
      const id = await User.create({ username, passwordHash });
      req.session.user = { id, username };
      req.flash('success', 'Cadastro realizado! Bem-vindo(a).');
      res.redirect('/admin');
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        errors.username = 'Este usuário já existe.';
        return res.status(200).render('auth/register', { title: 'Cadastro', values, errors });
      }
      throw err;
    }
  },

  loginForm(req, res) {
    res.render('auth/login', { title: 'Entrar', values: {}, errors: {} });
  },

  async login(req, res) {
    const { username = '', password = '' } = req.body;
    const errors = errosPorCampo(req);
    if (Object.keys(errors).length) {
      return res.status(400).render('auth/login', { title: 'Entrar', values: { username }, errors });
    }

    const user = await User.findByUsername(username);
    // Mesma mensagem para usuário inexistente e senha errada (não revela qual deles falhou).
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) {
      return res.status(401).render('auth/login', {
        title: 'Entrar', values: { username }, errors: {}, erroGeral: 'Usuário ou senha incorretos.',
      });
    }

    req.session.user = { id: user.id, username: user.username };
    res.redirect('/admin');
  },

  logout(req, res) {
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.redirect('/');
    });
  },
};
