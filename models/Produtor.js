const db = require('../config/database');

const Produtor = {
  async all() {
    const [rows] = await db.query('SELECT * FROM produtores ORDER BY nome');
    return rows;
  },
  async find(id) {
    const [rows] = await db.query('SELECT * FROM produtores WHERE id = ?', [id]);
    return rows[0] || null;
  },
  async create(d) {
    const [r] = await db.query(
      'INSERT INTO produtores (nome, descricao, cidade, telefone, imagem_url) VALUES (?, ?, ?, ?, ?)',
      [d.nome, d.descricao, d.cidade, d.telefone, d.imagem_url]
    );
    return r.insertId;
  },
  async update(id, d) {
    await db.query(
      'UPDATE produtores SET nome = ?, descricao = ?, cidade = ?, telefone = ?, imagem_url = ? WHERE id = ?',
      [d.nome, d.descricao, d.cidade, d.telefone, d.imagem_url, id]
    );
  },
  async remove(id) {
    await db.query('DELETE FROM produtores WHERE id = ?', [id]);
  },
  async count() {
    const [[r]] = await db.query('SELECT COUNT(*) AS total FROM produtores');
    return r.total;
  },
};

module.exports = Produtor;
