const { body } = require('express-validator');

// Regras de validação por formulário (express-validator). O controller lê o resultado com validationResult.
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
};

module.exports = validators;
