# clone-tabnews-ia

Implementações e experimentos práticos baseados em estudos de cursos, com uso de agentes de IA

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) com React 19
- JavaScript (sem TypeScript)
- [ESLint](https://eslint.org/) com a configuração oficial do Next.js
- [Prettier](https://prettier.io/) para formatação
- [Husky](https://typicode.github.io/husky/) e [lint-staged](https://github.com/lint-staged/lint-staged) para o hook de pre-commit

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento sobe em [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando                | Descrição                                  |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Servidor de desenvolvimento                |
| `npm run build`        | Build de produção                          |
| `npm start`            | Inicia o build de produção                 |
| `npm run lint`         | Verifica o código com o ESLint             |
| `npm run format`       | Formata os arquivos com o Prettier         |
| `npm run format:check` | Verifica a formatação sem alterar arquivos |

## Hook de pre-commit

O `npm install` ativa automaticamente (via script `prepare`) um hook de pre-commit que roda, apenas nos arquivos staged:

- `eslint --fix --max-warnings=0` e `prettier --write` em arquivos JavaScript;
- `prettier --write` nos demais arquivos suportados.

Problemas de formatação são corrigidos automaticamente e incluídos no commit. Erros ou avisos de lint, e arquivos que o Prettier não consegue formatar, bloqueiam o commit.
