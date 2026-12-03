// Traduz erros do MySQL em mensagens amigáveis. Retorna null se o erro for desconhecido
// (o controller então repassa para o handler 500).
function friendlyDbError(err) {
  switch (err.code) {
    case 'ER_DUP_ENTRY':
      return 'Já existe um registro com esse valor.';
    case 'ER_ROW_IS_REFERENCED_2':
      return 'Remova ou mude os produtos antes de excluir.';
    case 'ER_NO_REFERENCED_ROW_2':
      return 'Selecione uma opção válida.';
    default:
      return null;
  }
}

module.exports = { friendlyDbError };
