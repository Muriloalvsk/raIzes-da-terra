require('dotenv').config({ quiet: true });

const express = require('express');
const session = require('express-session');

const { fmtData, fmtPreco } = require('./utils/format');
const locals = require('./middlewares/locals');
const { notFound, errors } = require('./middlewares/errorHandler');
const publicRoutes = require('./routes/publicRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.locals.fmtData = fmtData;
app.locals.fmtPreco = fmtPreco;

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  })
);
app.use(locals);

app.use('/', publicRoutes);

app.use(notFound);
app.use(errors);

app.listen(port, () => {
  console.log('Servidor rodando na porta ' + port);
});
