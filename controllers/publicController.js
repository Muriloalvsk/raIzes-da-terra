const Categoria = require('../models/Categoria');
const Produtor = require('../models/Produtor');
const Produto = require('../models/Produto');
const Feira = require('../models/Feira');
const { httpError } = require('../middlewares/errorHandler');

// Converte o :id da URL em número inteiro positivo; senão, 404.
function idDaUrl(req) {
  if (!/^\d+$/.test(req.params.id)) throw httpError(404);
  return Number(req.params.id);
}

module.exports = {
  async home(req, res) {
    const [feiras, produtos] = await Promise.all([Feira.upcoming(3), Produto.latestAvailable(6)]);
    res.render('public/home', { title: 'Início', feiras, produtos });
  },

  async produtos(req, res) {
    const categoriaId = /^\d+$/.test(req.query.categoria || '') ? Number(req.query.categoria) : null;
    const [produtos, categorias] = await Promise.all([Produto.all({ categoriaId }), Categoria.all()]);
    res.render('public/produtos', { title: 'Produtos', produtos, categorias, categoriaId });
  },

  async produto(req, res) {
    const produto = await Produto.find(idDaUrl(req));
    if (!produto) throw httpError(404);
    const produtor = await Produtor.find(produto.produtor_id);
    res.render('public/produto', { title: produto.nome, produto, produtor });
  },

  async produtores(req, res) {
    res.render('public/produtores', { title: 'Produtores', produtores: await Produtor.all() });
  },

  async produtor(req, res) {
    const produtor = await Produtor.find(idDaUrl(req));
    if (!produtor) throw httpError(404);
    const produtos = await Produto.byProdutor(produtor.id);
    res.render('public/produtor', { title: produtor.nome, produtor, produtos });
  },

  async feiras(req, res) {
    res.render('public/feiras', { title: 'Feiras', feiras: await Feira.all() });
  },

  contato(req, res) {
    res.render('public/contato', { title: 'Contato' });
  },
};
