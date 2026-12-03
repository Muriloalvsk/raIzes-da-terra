const { body } = require('express-validator');
const Categoria = require('../models/Categoria');
const Produtor = require('../models/Produtor');

// Regras de validação por formulário (express-validator). O controller lê o resultado com errosPorCampo(req).
const urlOpcional = (campo) =>
  body(campo).trim().optional({ values: 'falsy' })
    .isURL({ protocols: ['http', 'https'], require_protocol: true })
    .withMessage('Informe uma URL válida começando com http:// ou https://.')
    .isLength({ max: 500 }).withMessage('A URL é muito longa.');

const validators = {
  register: [
    body('username').trim().isLength({ min: 3, max: 50 }).withMessage('O usuário deve ter pelo menos 3 caracteres.'),
    body('password').isLength({ min: 6 }).withMessage('A senha deve ter pelo menos 6 caracteres.'),
    body('convite').trim().notEmpty().withMessage('Informe o código de convite.'),
  ],
  login: [
    body('username').trim().notEmpty().withMessage('Informe o usuário.'),
    body('password').notEmpty().withMessage('Informe a senha.'),
  ],
  categoria: [
    body('nome').trim().notEmpty().withMessage('O nome é obrigatório.')
      .isLength({ max: 60 }).withMessage('O nome pode ter no máximo 60 caracteres.'),
  ],
  produtor: [
    body('nome').trim().notEmpty().withMessage('O nome é obrigatório.')
      .isLength({ max: 100 }).withMessage('O nome pode ter no máximo 100 caracteres.'),
    body('cidade').trim().isLength({ max: 80 }).withMessage('A cidade pode ter no máximo 80 caracteres.'),
    body('telefone').trim().isLength({ max: 20 }).withMessage('O telefone pode ter no máximo 20 caracteres.'),
    body('descricao').trim().isLength({ max: 2000 }).withMessage('A descrição é muito longa.'),
    urlOpcional('imagem_url'),
  ],
  produto: [
    body('nome').trim().notEmpty().withMessage('O nome é obrigatório.')
      .isLength({ max: 100 }).withMessage('O nome pode ter no máximo 100 caracteres.'),
    // Aceita "12,50" e "12.50": troca a vírgula por ponto antes de validar.
    body('preco').customSanitizer((v) => String(v || '').trim().replace(',', '.'))
      .isFloat({ gt: 0, max: 99999999.99 }).withMessage('Informe um preço maior que zero (ex.: 12,50).'),
    body('unidade').trim().notEmpty().withMessage('Informe a unidade (kg, un, maço...).')
      .isLength({ max: 20 }).withMessage('A unidade pode ter no máximo 20 caracteres.'),
    body('descricao').trim().isLength({ max: 2000 }).withMessage('A descrição é muito longa.'),
    urlOpcional('imagem_url'),
    body('categoria_id').isInt({ min: 1 }).withMessage('Selecione uma categoria.')
      .bail().custom(async (v) => { if (!(await Categoria.find(v))) throw new Error('Selecione uma categoria válida.'); }),
    body('produtor_id').isInt({ min: 1 }).withMessage('Selecione um produtor.')
      .bail().custom(async (v) => { if (!(await Produtor.find(v))) throw new Error('Selecione um produtor válido.'); }),
  ],
  feira: [
    body('titulo').trim().notEmpty().withMessage('O título é obrigatório.')
      .isLength({ max: 120 }).withMessage('O título pode ter no máximo 120 caracteres.'),
    body('local').trim().notEmpty().withMessage('O local é obrigatório.')
      .isLength({ max: 150 }).withMessage('O local pode ter no máximo 150 caracteres.'),
    body('descricao').trim().isLength({ max: 2000 }).withMessage('A descrição é muito longa.'),
    body('data_hora').trim().matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/).withMessage('Informe uma data e hora válidas.')
      .bail().isISO8601().withMessage('Informe uma data e hora válidas.'),
  ],
};

module.exports = validators;
