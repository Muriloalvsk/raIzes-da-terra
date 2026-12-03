// Funções de formatação usadas nas views (expostas em app.locals).

// '2026-11-20 08:00:00' -> '20/11/2026 08:00' (sem Date, para não haver deslocamento de fuso)
function fmtData(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(String(s || ''));
  return m ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}:${m[5]}` : '';
}

// 12.5 -> 'R$ 12,50'
function fmtPreco(n) {
  return 'R$ ' + Number(n).toFixed(2).replace('.', ',');
}

module.exports = { fmtData, fmtPreco };
