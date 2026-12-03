const Produtor = require('../models/Produtor');
const { httpError } = require('../middlewares/errorHandler');
const { friendlyDbError } = require('../utils/dbErrors');
const { errosPorCampo, idDaUrl, ouNulo } = require('../utils/forms');

const form = (res, status, extra) =>
  res.status(status).render('admin/produtores/form', { erroGeral: null, ...extra });

const lerCampos = (b) => ({
  nome: (b.nome || '').trim(),
  descricao: ouNulo(b.descricao),
  cidade: ouNulo(b.cidade),
  telefone: ouNulo(b.telefone),
  imagem_url: ouNulo(b.imagem_url),
});

module.exports = {
  async index(req, res) {
    res.render('admin/produtores/index', { title: 'Produtores', itens: await Produtor.all() });
  },

  novoForm(req, res) {
    form(res, 200, { title: 'Novo produtor', action: '/admin/produtores', values: {}, errors: {} });
  },

  async criar(req, res) {
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Novo produtor', action: '/admin/produtores', values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Produtor.create(dados);
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Produtor cadastrado com sucesso.');
    res.redirect('/admin/produtores');
  },

  async editarForm(req, res) {
    const p = await Produtor.find(idDaUrl(req));
    if (!p) throw httpError(404);
    form(res, 200, { title: 'Editar produtor', action: `/admin/produtores/${p.id}/editar`, values: p, errors: {} });
  },

  async atualizar(req, res) {
    const id = idDaUrl(req);
    if (!(await Produtor.find(id))) throw httpError(404);
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Editar produtor', action: `/admin/produtores/${id}/editar`, values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Produtor.update(id, dados);
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Produtor atualizado.');
    res.redirect('/admin/produtores');
  },

  async excluir(req, res) {
    const id = idDaUrl(req);
    try {
      await Produtor.remove(id);
      req.flash('success', 'Produtor excluído.');
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      req.flash('danger', msg);
    }
    res.redirect('/admin/produtores');
  },
};
