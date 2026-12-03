const pool = require('../config/database');

(async () => {
  try {
    const [rows] = await pool.query('SELECT NOW() AS agora');
    console.log('Conexão OK. Hora no banco:', rows[0].agora);
  } catch (err) {
    console.error('Falha na conexão:', err.code || err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
