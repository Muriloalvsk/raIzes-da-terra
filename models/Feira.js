const db = require('../config/database');

const Feira = {
  async all() {
    const [rows] = await db.query('SELECT * FROM feiras ORDER BY data_hora');
    return rows;
  },
  async upcoming(limit) {
    const [rows] = await db.query('SELECT * FROM feiras WHERE data_hora >= NOW() ORDER BY data_hora LIMIT ?', [limit]);
    return rows;
  },
  async find(id) {
    const [rows] = await db.query('SELECT * FROM feiras WHERE id = ?', [id]);
    return rows[0] || null;
  },
  async create(d) {
    const [r] = await db.query(
      'INSERT INTO feiras (titulo, descricao, local, data_hora) VALUES (?, ?, ?, ?)',
      [d.titulo, d.descricao, d.local, d.data_hora]
    );
    return r.insertId;
  },
  async update(id, d) {
    await db.query(
      'UPDATE feiras SET titulo = ?, descricao = ?, local = ?, data_hora = ? WHERE id = ?',
      [d.titulo, d.descricao, d.local, d.data_hora, id]
    );
  },
  async remove(id) {
    await db.query('DELETE FROM feiras WHERE id = ?', [id]);
  },
  async count() {
    const [[r]] = await db.query('SELECT COUNT(*) AS total FROM feiras');
    return r.total;
  },
};

module.exports = Feira;
