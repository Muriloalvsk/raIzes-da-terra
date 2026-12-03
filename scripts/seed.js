const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { buildConfig } = require('../config/database');

const lerSql = (nome) => fs.readFileSync(path.join(__dirname, '..', 'sql', nome), 'utf8');

(async () => {
  const conn = await mysql.createConnection(buildConfig({ multipleStatements: true }));
  try {
    await conn.query(lerSql('schema.sql'));
    console.log('Schema aplicado.');
    const [[{ total }]] = await conn.query('SELECT COUNT(*) AS total FROM categorias');
    if (total === 0) {
      await conn.query(lerSql('seed.sql'));
      console.log('Dados de exemplo inseridos.');
    } else {
      console.log('Seed ignorado: o banco já tem dados.');
    }
  } catch (err) {
    console.error('Erro no setup do banco:', err.code || err.message);
    process.exitCode = 1;
  } finally {
    await conn.end();
  }
})();
