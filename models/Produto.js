const db = require('../config/database');

// JOIN traz o nome da categoria e do produtor junto com cada produto.
const SELECT_BASE = `
  SELECT p.*, c.nome AS categoria_nome, pr.nome AS produtor_nome
  FROM produtos p
  JOIN categorias c ON c.id = p.categoria_id
  JOIN produtores pr ON pr.id = p.produtor_id`;

const Produto = {
  async all({ categoriaId } = {}) {
    if (categoriaId) {
      const [rows] = await db.query(SELECT_BASE + ' WHERE p.categoria_id = ? ORDER BY p.nome', [categoriaId]);
      return rows;
    }
    const [rows] = await db.query(SELECT_BASE + ' ORDER BY p.nome');
    return rows;
  },
  async find(id) {
    const [rows] = await db.query(SELECT_BASE + ' WHERE p.id = ?', [id]);
    return rows[0] || null;
  },
  async byProdutor(produtorId) {
    const [rows] = await db.query(SELECT_BASE + ' WHERE p.produtor_id = ? ORDER BY p.nome', [produtorId]);
    return rows;
  },
  async latestAvailable(limit) {
    const [rows] = await db.query(SELECT_BASE + ' WHERE p.disponivel = TRUE ORDER BY p.id DESC LIMIT ?', [limit]);
    return rows;
  },
  async create(d) {
    const [r] = await db.query(
      `INSERT INTO produtos (nome, descricao, preco, unidade, disponivel, imagem_url, categoria_id, produtor_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [d.nome, d.descricao, d.preco, d.unidade, d.disponivel, d.imagem_url, d.categoria_id, d.produtor_id]
    );
    return r.insertId;
  },
  async update(id, d) {
    await db.query(
      `UPDATE produtos SET nome = ?, descricao = ?, preco = ?, unidade = ?, disponivel = ?,
         imagem_url = ?, categoria_id = ?, produtor_id = ? WHERE id = ?`,
      [d.nome, d.descricao, d.preco, d.unidade, d.disponivel, d.imagem_url, d.categoria_id, d.produtor_id, id]
    );
  },
  async remove(id) {
    await db.query('DELETE FROM produtos WHERE id = ?', [id]);
  },
  async count() {
    const [[r]] = await db.query('SELECT COUNT(*) AS total FROM produtos');
    return r.total;
  },
};

module.exports = Produto;
