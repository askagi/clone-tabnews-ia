# AGENTS.md

Este arquivo orienta agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia** — clone do TabNews construído com auxílio de agentes de IA, a partir de implementações e experimentos práticos baseados em estudos de cursos.

## Stack

- Next.js 16 (App Router)
- React 19
- JavaScript (sem TypeScript)
- ESLint 9 (flat config, `eslint-config-next/core-web-vitals` e `@vitest/eslint-plugin` com as regras recomendadas nos arquivos `tests/**/*.test.js`)
- Prettier (estilo padrão, integrado ao ESLint via `eslint-config-prettier`)
- Vitest (testes de integração)

## Comandos

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm start` — inicia o build de produção
- `npm run lint` — roda o ESLint (no Next.js 16 não existe mais `next lint`)
- `npm run format` — formata os arquivos com o Prettier
- `npm run format:check` — verifica a formatação sem alterar arquivos
- `npm run services:up` — sobe o banco local (PostgreSQL 19.0 no Docker, via `infra/compose.yaml`, com variáveis em `.env.development`)
- `npm run services:stop` — para o container do banco (mantém os dados)
- `npm run services:down` — remove o container do banco (o volume `dados-postgres` com os dados é mantido)
- `npm test` — sobe o banco local (`services:up`), faz o build de produção, espera o banco aceitar conexões, sobe o servidor (`next start` na porta 3100, ou `PORTA_TESTES`, com as variáveis de `.env.development`), roda os testes do Vitest em `tests/` e desliga o servidor no fim

## Convenções

- Conteúdo, textos da interface e nomes de variáveis em português.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`; ambos devem passar sem erros.
- Um hook de pre-commit (Husky + lint-staged) roda `eslint --fix` e `prettier --write` nos arquivos staged e bloqueia o commit em caso de erro ou aviso de lint. Não use `--no-verify` para contorná-lo.
- Em todo pull request, o workflow `.github/workflows/linting.yml` (GitHub Actions) roda o ESLint (com `--max-warnings=0`) e o `prettier --check`; ambos precisam passar.
- **Toda rota precisa de um teste E2E.** O teste faz requisições HTTP reais ao servidor de testes (`fetch` em `inject("urlBase")`) e o servidor acessa o banco PostgreSQL de verdade. Não use mocks do servidor, do `fetch` ou do banco. Os testes ficam em `tests/integracao/`, espelhando o caminho da rota (ex.: `GET /api/v1/status` → `tests/integracao/api/v1/status/get.test.js`).
- O acesso ao banco passa por `infra/database.js` (`database.query`), que lê as credenciais das variáveis `POSTGRES_*`.
- Em todo pull request, o workflow `.github/workflows/testes.yml` roda o `npm test` (build + testes do Vitest); ele precisa passar.
- A configuração do ESLint fica em `eslint.config.mjs`; a do Prettier em `.prettierrc` e `.prettierignore`; a do lint-staged em `.lintstagedrc.json`; o hook em `.husky/pre-commit`.
