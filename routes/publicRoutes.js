const express = require('express');
const c = require('../controllers/publicController');

const router = express.Router();

router.get('/', c.home);
router.get('/produtos', c.produtos);
router.get('/produtos/:id', c.produto);
router.get('/produtores', c.produtores);
router.get('/produtores/:id', c.produtor);
router.get('/feiras', c.feiras);
router.get('/contato', c.contato);

module.exports = router;
