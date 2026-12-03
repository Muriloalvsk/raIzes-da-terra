const express = require('express');
const requireAuth = require('../middlewares/requireAuth');
const validators = require('../middlewares/validators');
const dashboard = require('../controllers/dashboardController');
const categoria = require('../controllers/categoriaController');
const produtor = require('../controllers/produtorController');
const produto = require('../controllers/produtoController');
const feira = require('../controllers/feiraController');

const router = express.Router();

// Todo o /admin exige login.
router.use(requireAuth);

router.get('/', dashboard.index);

// Mesmo padrão de 6 rotas para cada entidade.
function crud(nome, ctrl, validador) {
  router.get(`/${nome}`, ctrl.index);
  router.get(`/${nome}/novo`, ctrl.novoForm);
  router.post(`/${nome}`, validador, ctrl.criar);
  router.get(`/${nome}/:id/editar`, ctrl.editarForm);
  router.post(`/${nome}/:id/editar`, validador, ctrl.atualizar);
  router.post(`/${nome}/:id/excluir`, ctrl.excluir);
}

crud('categorias', categoria, validators.categoria);
crud('produtores', produtor, validators.produtor);
crud('produtos', produto, validators.produto);
crud('feiras', feira, validators.feira);

module.exports = router;
