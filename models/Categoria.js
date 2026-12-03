const db = require('../config/database');

const Categoria = {
  async all() {
    const [rows] = await db.query('SELECT * FROM categorias ORDER BY nome');
    return rows;
  },
  async find(id) {
    const [rows] = await db.query('SELECT * FROM categorias WHERE id = ?', [id]);
    return rows[0] || null;
  },
  async create({ nome }) {
    const [r] = await db.query('INSERT INTO categorias (nome) VALUES (?)', [nome]);
    return r.insertId;
  },
  async update(id, { nome }) {
    await db.query('UPDATE categorias SET nome = ? WHERE id = ?', [nome, id]);
  },
  async remove(id) {
    await db.query('DELETE FROM categorias WHERE id = ?', [id]);
  },
  async count() {
    const [[r]] = await db.query('SELECT COUNT(*) AS total FROM categorias');
    return r.total;
  },
};

module.exports = Categoria;
