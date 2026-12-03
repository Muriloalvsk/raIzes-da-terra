const { validationResult } = require('express-validator');
const { httpError } = require('../middlewares/errorHandler');

// Converte o resultado do express-validator em { campo: mensagem } para mostrar junto aos campos.
function errosPorCampo(req) {
  const out = {};
  validationResult(req).array().forEach((e) => { if (!out[e.path]) out[e.path] = e.msg; });
  return out;
}

// Lê o :id da URL; se não for inteiro positivo, responde 404.
function idDaUrl(req) {
  if (!/^\d+$/.test(req.params.id)) throw httpError(404);
  return Number(req.params.id);
}

// Campo opcional vazio vira NULL no banco.
const ouNulo = (v) => (v && String(v).trim() !== '' ? String(v).trim() : null);

module.exports = { errosPorCampo, idDaUrl, ouNulo };
