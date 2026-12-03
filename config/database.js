require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

function buildConfig(extra = {}) {
  const cfg = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4',
    dateStrings: true,
    ...extra,
  };
  const caPath = path.join(__dirname, 'ca.pem');
  if (fs.existsSync(caPath)) cfg.ssl = { ca: fs.readFileSync(caPath) };
  return cfg;
}

const pool = mysql.createPool({ ...buildConfig(), waitForConnections: true, connectionLimit: 5 });

module.exports = pool;
module.exports.buildConfig = buildConfig;
