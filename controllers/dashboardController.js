const Produto = require('../models/Produto');
const Produtor = require('../models/Produtor');
const Categoria = require('../models/Categoria');
const Feira = require('../models/Feira');

module.exports = {
  async index(req, res) {
    const [produtos, produtores, categorias, feiras] = await Promise.all([
      Produto.count(), Produtor.count(), Categoria.count(), Feira.count(),
    ]);
    res.render('admin/dashboard', { title: 'Painel', totais: { produtos, produtores, categorias, feiras } });
  },
};
