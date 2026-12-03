require('dotenv').config({ quiet: true });

const express = require('express');
const session = require('express-session');
const MySQLStore = require('express-mysql-session')(session);

const db = require('./config/database');

const { fmtData, fmtPreco } = require('./utils/format');
const locals = require('./middlewares/locals');
const { notFound, errors } = require('./middlewares/errorHandler');
const publicRoutes = require('./routes/publicRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.locals.fmtData = fmtData;
app.locals.fmtPreco = fmtPreco;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
// Em produção (Render) o app fica atrás de um proxy HTTPS; sem isso o cookie "secure" não é enviado.
const producao = process.env.NODE_ENV === 'production';
if (producao) app.set('trust proxy', 1);

// Sessões guardadas no MySQL: o login sobrevive a reinícios do servidor.
const sessionStore = new MySQLStore({ createDatabaseTable: true }, db);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: producao, maxAge: 1000 * 60 * 60 * 8 },
  })
);
app.use(locals);

app.use('/', publicRoutes);
app.use('/', authRoutes);
app.use('/admin', adminRoutes);

app.use(notFound);
app.use(errors);

app.listen(port, () => {
  console.log('Servidor rodando na porta ' + port);
});
