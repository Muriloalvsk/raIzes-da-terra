const Categoria = require('../models/Categoria');
const { httpError } = require('../middlewares/errorHandler');
const { friendlyDbError } = require('../utils/dbErrors');
const { errosPorCampo, idDaUrl } = require('../utils/forms');

const form = (res, status, extra) =>
  res.status(status).render('admin/categorias/form', { erroGeral: null, ...extra });

module.exports = {
  async index(req, res) {
    res.render('admin/categorias/index', { title: 'Categorias', itens: await Categoria.all() });
  },

  novoForm(req, res) {
    form(res, 200, { title: 'Nova categoria', action: '/admin/categorias', values: {}, errors: {} });
  },

  async criar(req, res) {
    const values = { nome: req.body.nome || '' };
    const errors = errosPorCampo(req);
    const ctx = { title: 'Nova categoria', action: '/admin/categorias', values, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Categoria.create({ nome: values.nome.trim() });
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Categoria criada com sucesso.');
    res.redirect('/admin/categorias');
  },

  async editarForm(req, res) {
    const c = await Categoria.find(idDaUrl(req));
    if (!c) throw httpError(404);
    form(res, 200, { title: 'Editar categoria', action: `/admin/categorias/${c.id}/editar`, values: c, errors: {} });
  },

  async atualizar(req, res) {
    const id = idDaUrl(req);
    if (!(await Categoria.find(id))) throw httpError(404);
    const values = { nome: req.body.nome || '' };
    const errors = errosPorCampo(req);
    const ctx = { title: 'Editar categoria', action: `/admin/categorias/${id}/editar`, values, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Categoria.update(id, { nome: values.nome.trim() });
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Categoria atualizada.');
    res.redirect('/admin/categorias');
  },

  async excluir(req, res) {
    const id = idDaUrl(req);
    try {
      await Categoria.remove(id);
      req.flash('success', 'Categoria excluída.');
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      req.flash('danger', msg);
    }
    res.redirect('/admin/categorias');
  },
};
