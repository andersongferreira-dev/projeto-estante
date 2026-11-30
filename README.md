# Minha Estante

Projeto da aula de **Git e GitHub**: uma lista de livros para ler.

| Parte | Tecnologia |
|---|---|
| Backend (`backend/`) | Node.js, Express 5, Sequelize 6, MySQL |
| Linter | oxlint |

## Como rodar no computador

1. Crie o banco no MySQL: `CREATE DATABASE estante;`
2. Backend:
   ```bash
   cd backend
   cp .env.example .env   # preencha a senha do MySQL
   npm install
   npm run dev
   ```

## Lint

```bash
npm run lint   # dentro de backend/
```

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/health` | Confere se a API está no ar |
| GET | `/api/livros` | Lista os livros |
| POST | `/api/livros` | Cadastra um livro (`titulo`, `autor`) |
| PATCH | `/api/livros/:id/lido` | Alterna entre lido e quero ler |
| DELETE | `/api/livros/:id` | Exclui um livro |
