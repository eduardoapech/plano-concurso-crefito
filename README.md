# Planner de Estudos – Concurso CREFITO RS

Aplicação web em **Next.js 14 + React + TailwindCSS** para organizar um plano de estudos de 28 dias para concurso.

## Tecnologias

- Next.js 14
- React
- TailwindCSS
- TypeScript
- LocalStorage (persistência de progresso e anotações)

## Funcionalidades

- Tela inicial com título, progresso em porcentagem e barra de progresso
- Lista dos 28 dias organizada por semana
- Card por dia com:
  - número do dia
  - matéria
  - conteúdo
  - checkbox de conclusão
  - botão "Concluir estudo"
- Página de detalhes por dia em `/dia/[id]` com:
  - matéria
  - conteúdo
  - campo de anotações
  - botão para marcar/desmarcar conclusão
- Botão para resetar progresso
- Interface simples, moderna e responsiva

## Estrutura

```bash
/pages
  index.tsx
  /dia/[id].tsx

/components
  StudyCard.tsx
  ProgressBar.tsx

/data
  planoEstudos.ts
```

## Como instalar dependências

```bash
npm install
```

## Como rodar localmente

```bash
npm run dev
```

Acesse em: `http://localhost:3000`

## Build de produção

```bash
npm run build
npm run start
```

## Deploy na Vercel

### Opção 1: via painel da Vercel (mais simples)

1. Suba este projeto para um repositório no GitHub.
2. Acesse [https://vercel.com](https://vercel.com).
3. Clique em **Add New Project**.
4. Importe o repositório.
5. A Vercel detectará automaticamente o Next.js.
6. Clique em **Deploy**.

### Opção 2: via CLI da Vercel

```bash
npm i -g vercel
vercel
```

Siga o assistente no terminal e, para produção:

```bash
vercel --prod
```
