# Raízes da Terra

Site da **Cooperativa Raízes da Terra**, uma cooperativa fictícia de agricultores familiares que vendem hortaliças, frutas, laticínios, mel, panificados e ovos direto ao consumidor. O site apresenta os produtos, os produtores e o calendário de feiras, e possui um painel administrativo (com login) para cadastro e manutenção desses dados.

Projeto de extensão da disciplina DEW2 (Web 2). A cooperativa é um **caso simulado** para fins acadêmicos.

**Site publicado:** https://raizes-da-terra.onrender.com/

**Repositório:** https://github.com/Muriloalvsk/raIzes-da-terra

## Tecnologias

Node.js · Express 5 · EJS · MySQL (`mysql2`, SQL parametrizado) · `express-session` + `express-mysql-session` · `bcryptjs` · `express-validator` · Bootstrap 5 (CDN)

Hospedagem: **Render** (aplicação) e **Aiven** (MySQL).

## Como rodar localmente

```bash
npm install
cp .env.example .env      # preencha com os dados do seu MySQL
npm run db:test           # testa a conexão
npm run db:setup          # cria as tabelas e carrega dados de exemplo
npm run dev               # http://localhost:3000
```

Para o Aiven, salve o certificado em `config/ca.pem`. Em MySQL local sem SSL, basta não ter esse arquivo.

### Variáveis de ambiente (`.env`, nunca vai ao Git)

| Variável | Uso |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Conexão com o MySQL |
| `SESSION_SECRET` | Assina o cookie de sessão (use um valor longo e aleatório) |
| `INVITE_CODE` | Código exigido no cadastro de novos administradores |
| `NODE_ENV` | `production` ativa cookie `secure` e `trust proxy` |
| `PORT` | Porta do servidor (padrão 3000) |

## Arquitetura (MVC)

```
app.js                 cria o Express, sessão, middlewares e monta as rotas
config/database.js     pool MySQL com SSL (ca.pem)
routes/                publicRoutes, authRoutes, adminRoutes (URL -> controller)
middlewares/           requireAuth, locals (usuário/flash), validators, errorHandler
controllers/           recebem a requisição, chamam os models e escolhem a view
models/                acesso ao banco: User, Categoria, Produtor, Produto, Feira
views/                 EJS: partials, public, auth, admin, errors
public/                CSS e imagens (fotos do Wikimedia Commons; créditos em public/img/CREDITOS.md)
sql/                   schema.sql e seed.sql
scripts/               test-db.js e seed.js
utils/                 formatação, erros de banco, helpers de formulário
```

Fluxo: `rota → (requireAuth + validação) → controller → model → MySQL`, e o controller devolve uma view EJS.

## Banco de dados

```
users(id, username UNIQUE, password[hash bcrypt], createdAt)
categorias(id, nome UNIQUE)
produtores(id, nome, descricao, cidade, telefone, imagem_url)
produtos(id, nome, descricao, preco, unidade, disponivel, imagem_url,
         categoria_id -> categorias.id, produtor_id -> produtores.id)
feiras(id, titulo, descricao, local, data_hora)
sessions(...)   -- criada automaticamente pelo express-mysql-session
```

As chaves estrangeiras usam `ON DELETE RESTRICT`: não é possível excluir uma categoria ou produtor que ainda tenha produtos (o painel mostra uma mensagem amigável).

## Rotas

**Públicas:** `/`, `/produtos` (`?categoria=`), `/produtos/:id`, `/produtores`, `/produtores/:id`, `/feiras`, `/contato`

**Autenticação:** `GET/POST /register` (exige código de convite), `GET/POST /login`, `POST /logout`

**Painel (exige login):** `/admin` e, para cada entidade (`produtos`, `produtores`, `categorias`, `feiras`):

| Método e rota | Função |
|---|---|
| `GET /admin/<entidade>` | Listagem |
| `GET /admin/<entidade>/novo` · `POST /admin/<entidade>` | Formulário e criação |
| `GET /admin/<entidade>/:id/editar` · `POST /admin/<entidade>/:id/editar` | Edição |
| `POST /admin/<entidade>/:id/excluir` | Exclusão |

## Segurança

- Senhas com hash **bcrypt** (10 rounds).
- Sessões no MySQL; cookie `httpOnly`, `sameSite=lax` e `secure` em produção.
- Todo o `/admin` passa por `requireAuth`.
- SQL sempre parametrizado (`?`); EJS com saída escapada (`<%= %>`).
- Credenciais só em variáveis de ambiente.

## Deploy

1. **Aiven:** serviço MySQL Free; baixar o `ca.pem` para `config/`; rodar `npm run db:setup`.
2. **GitHub:** enviar o repositório (o `.env` não vai; o `ca.pem` vai).
3. **Render:** Web Service Node, build `npm install`, start `node app.js`, com as variáveis da tabela acima e `NODE_ENV=production`.

## Integrantes

- Murilo Alves
