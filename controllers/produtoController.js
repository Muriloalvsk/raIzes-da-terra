const Produto = require('../models/Produto');
const Categoria = require('../models/Categoria');
const Produtor = require('../models/Produtor');
const { httpError } = require('../middlewares/errorHandler');
const { friendlyDbError } = require('../utils/dbErrors');
const { errosPorCampo, idDaUrl, ouNulo } = require('../utils/forms');

// Renderiza o formulário com os <select> de categorias e produtores.
async function form(res, status, extra) {
  const [categorias, produtores] = await Promise.all([Categoria.all(), Produtor.all()]);
  res.status(status).render('admin/produtos/form', { erroGeral: null, categorias, produtores, ...extra });
}

// Lê o corpo do formulário. O preço já vem com ponto (sanitizado pelo validador).
const lerCampos = (b) => ({
  nome: (b.nome || '').trim(),
  descricao: ouNulo(b.descricao),
  preco: b.preco,
  unidade: (b.unidade || '').trim(),
  disponivel: b.disponivel === 'on', // checkbox desmarcado não é enviado = falso
  imagem_url: ouNulo(b.imagem_url),
  categoria_id: b.categoria_id,
  produtor_id: b.produtor_id,
});

module.exports = {
  async index(req, res) {
    res.render('admin/produtos/index', { title: 'Produtos', itens: await Produto.all() });
  },

  novoForm(req, res) {
    return form(res, 200, {
      title: 'Novo produto', action: '/admin/produtos', values: { disponivel: true, unidade: 'un' }, errors: {},
    });
  },

  async criar(req, res) {
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Novo produto', action: '/admin/produtos', values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Produto.create(dados);
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Produto cadastrado com sucesso.');
    res.redirect('/admin/produtos');
  },

  async editarForm(req, res) {
    const p = await Produto.find(idDaUrl(req));
    if (!p) throw httpError(404);
    return form(res, 200, { title: 'Editar produto', action: `/admin/produtos/${p.id}/editar`, values: p, errors: {} });
  },

  async atualizar(req, res) {
    const id = idDaUrl(req);
    if (!(await Produto.find(id))) throw httpError(404);
    const dados = lerCampos(req.body);
    const errors = errosPorCampo(req);
    const ctx = { title: 'Editar produto', action: `/admin/produtos/${id}/editar`, values: dados, errors };
    if (Object.keys(errors).length) return form(res, 400, ctx);
    try {
      await Produto.update(id, dados);
    } catch (err) {
      const msg = friendlyDbError(err);
      if (!msg) throw err;
      return form(res, 200, { ...ctx, erroGeral: msg });
    }
    req.flash('success', 'Produto atualizado.');
    res.redirect('/admin/produtos');
  },

  async excluir(req, res) {
    const id = idDaUrl(req);
    await Produto.remove(id);
    req.flash('success', 'Produto excluído.');
    res.redirect('/admin/produtos');
  },
};
