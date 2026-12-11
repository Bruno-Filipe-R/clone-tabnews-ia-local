# AGENTS.md

Orientações para agentes de IA ao trabalhar neste repositório.

## Sobre o projeto

**clone-tabnews-ia-local** é um clone do [TabNews](https://www.tabnews.com.br) (site de conteúdo para devs), implementado com a ajuda de agentes de IA, rodando localmente no PC do usuário.

## Stack

- **Next.js** com **App Router** (diretório `app/`)
- **React**
- JavaScript puro (sem TypeScript)

## Comandos

```bash
npm install      # instala dependências
npm run dev      # servidor de desenvolvimento (next dev)
npm run build    # build de produção
npm run start    # sobe o build de produção
npm run services:up    # sobe o Postgres 19.0 local no Docker (infra/compose.yaml)
npm run services:stop  # para o container sem apagá-lo
npm run services:down  # remove o container (os dados ficam no volume postgres-data)
```

## Banco de dados local

- PostgreSQL 19.0 (`postgres:19.0-alpine`) rodando via Docker Compose, definido em `infra/compose.yaml`.
- Credenciais de desenvolvimento em `.env.development` (só para uso local, não são segredos de produção).
- Exige Docker (Docker Desktop no Windows).

## Testes

- **Toda rota precisa de um teste E2E.** Isso vale para páginas e para rotas de API (`app/api/...`). O teste acessa o servidor de verdade via HTTP e, quando a rota usa o banco, o Postgres de verdade. Não use mocks de servidor nem de banco.
- Os testes ficam em `tests/`, espelhando o caminho da rota (ex.: `tests/api/v1/status/get.test.js` para `GET /api/v1/status`).
- `npm test` sobe o Postgres (`services:up`), faz o build e roda o Vitest. O `tests/global-setup.js` carrega o `.env.development` e inicia o `next start`; os testes pegam a URL com `inject("baseUrl")`.

## Convenções

- Mensagens de commit em português, no imperativo (ex.: "Adiciona página inicial com lista de nomes")
- Interface e conteúdo em português (pt-BR)

## Skills

As skills de agentes ficam versionadas **somente** em `.agents/skills/` (registradas em `skills-lock.json`). O Claude Code lê skills de `.claude/skills/`, que está no `.gitignore` e deve ser um atalho local para `.agents/skills/`, nunca uma cópia versionada.

Depois de clonar o repositório, crie o atalho a partir da raiz do projeto.

Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force .claude\skills | Out-Null
New-Item -ItemType Junction -Path .claude\skills\vercel-react-best-practices -Target (Resolve-Path .agents\skills\vercel-react-best-practices)
```

macOS/Linux:

```bash
mkdir -p .claude/skills
ln -s ../../.agents/skills/vercel-react-best-practices .claude/skills/vercel-react-best-practices
```

Ao adicionar uma skill nova, coloque-a em `.agents/skills/` e crie o atalho correspondente em `.claude/skills/` da mesma forma.

# Idioma

- Sempre responda, explique e faça resumos em português do Brasil, inclusive depois de rodar ferramentas.
- Mantenha nomes de código, comandos e mensagens de erro no original.
