# VidaLar Saúde

Site institucional da VidaLar Saúde, focado em atendimento domiciliar, home care e contato assistido em São Paulo.

## Stack

- Next.js 16.2.4 com App Router
- React 19
- TypeScript
- Tailwind CSS v4
- `next/font/google` com Manrope e Fraunces

## Desenvolvimento

Use pnpm como gerenciador de pacotes.

```bash
pnpm install
pnpm dev
```

Abra `http://localhost:3000` para visualizar o site.

## Comandos úteis

```bash
pnpm lint
pnpm exec tsc --noEmit --incremental false
pnpm build
```

## Estrutura

- `src/app`: rotas App Router e metadados por página
- `src/components/layout`: header, footer, shell e CTA flutuante
- `src/components/ui`: componentes reutilizáveis
- `src/components/home`: seções da home
- `src/lib`: conteúdo editorial, navegação, serviços e metadados
- `public`: imagens, vídeos e arquivos de marca

Antes de alterar convenções do Next.js, consulte a documentação local em `node_modules/next/dist/docs/`, conforme as regras do projeto.
