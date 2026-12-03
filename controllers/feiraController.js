const Feira = require('../models/Feira');
const { httpError } = require('../middlewares/errorHandler');
const { friendlyDbError } = require('../utils/dbErrors');
const { errosPorCampo, idDaUrl, ouNulo } = require('../utils/forms');

const form = (res, status, extra) =>
  res.status(status).render('admin/feiras/form', { erroGeral: null, ...extra });

// O <input type="datetime-local"> envia "2026-11-20T08:00"; o MySQL quer "2026-11-20 08:00:00".
const paraBanco = (v) => (v ? v.replace('T', ' ') + ':00' : v);
// Caminho inverso, para preencher o input na edição ("2026-11-20 08:00:00" -> "2026-11-20T08:00").
const paraInput = (v) => (v ? String(v).slice(0, 16).replace(' ', 'T') : '');

const lerCampos = (b) => ({
  titulo: (b.titulo || '').trim(),
  descricao: ouNulo(b.descricao),
  local: (b.local || '').trim(),
  data_hora: (b.data_hora || '').trim(), // formato do input; convertido só ao gravar
});

module.exports = {
  async index(req, res) {
    res.render('admin/feiras/index', { title: 'Feiras', itens: await Feira.all() });
  },

  novoForm(req, res) {
    form(res, 200, { title: 'Nova feira', action: '/admin/feiras', values: {}, errors: {} });
  },

  async criar(req, res) {
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Nova feira', action: '/admin/feiras', values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Feira.create({ ...dados, data_hora: paraBanco(dados.data_hora) });
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Feira cadastrada com sucesso.');
    res.redirect('/admin/feiras');
  },

  async editarForm(req, res) {
    const f = await Feira.find(idDaUrl(req));
    if (!f) throw httpError(404);
    form(res, 200, {
      title: 'Editar feira', action: `/admin/feiras/${f.id}/editar`,
      values: { ...f, data_hora: paraInput(f.data_hora) }, errors: {},
    });
  },

  async atualizar(req, res) {
    const id = idDaUrl(req);
    if (!(await Feira.find(id))) throw httpError(404);
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Editar feira', action: `/admin/feiras/${id}/editar`, values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Feira.update(id, { ...dados, data_hora: paraBanco(dados.data_hora) });
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Feira atualizada.');
    res.redirect('/admin/feiras');
  },

  async excluir(req, res) {
    const id = idDaUrl(req);
    await Feira.remove(id);
    req.flash('success', 'Feira excluída.');
    res.redirect('/admin/feiras');
  },
};
