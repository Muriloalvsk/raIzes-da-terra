const db = require('../config/database');

const User = {
  async findByUsername(username) {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0] || null;
  },
  // Retorna o id criado. Usuário repetido lança ER_DUP_ENTRY (tratado no controller).
  async create({ username, passwordHash }) {
    const [r] = await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, passwordHash]);
    return r.insertId;
  },
};

module.exports = User;
