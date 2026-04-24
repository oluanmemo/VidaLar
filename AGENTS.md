<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Context

## Product
- Project name: `VidaLar Saúde`
- Type: institutional marketing website
- Sector: home care / atendimento domiciliar
- Locale: `pt-BR`
- Primary geography: São Paulo, Brazil
- Main goal: build trust quickly, explain services clearly, and drive contact via WhatsApp, phone, and contact page

## Stack
- `Next.js 16.2.4`
- App Router
- `React 19`
- `TypeScript`
- `Tailwind CSS v4` with CSS-first tokens in `src/app/globals.css`
- Fonts via `next/font/google`: `Manrope`

## Current Site Structure
- Home: `src/app/page.tsx`
- Serviços: `src/app/servicos/page.tsx`
- Serviço detalhado: `src/app/servicos/[slug]/page.tsx`
- Quem Somos: `src/app/quem-somos/page.tsx`
- Contato: `src/app/contato/page.tsx`
- Abrangência: `src/app/abrangencia/page.tsx`
- Trabalhe Conosco: `src/app/trabalhe-conosco/page.tsx`
- Blog placeholder: `src/app/blog/page.tsx`

## Shared Architecture
- Global layout shell lives in `src/app/layout.tsx`
- Header and footer live in `src/components/layout`
- Reusable UI primitives live in `src/components/ui`
- Service-specific preview UI lives in `src/components/services`
- Editorial content and contact/navigation constants live in `src/lib`

## Design Direction
- Calm, clinical, premium, and human
- Do not drift into startup/SaaS aesthetics
- Avoid decorative blur, glassmorphism, floating dashboard motifs, or effect-heavy heroes
- Favor editorial composition over excessive card grids
- Prefer whitespace, typography, alignment, image cropping, and contrast before adding chrome
- Use color sparingly; the site should stay mostly neutral with teal as the primary brand anchor

## Current Visual System
- Backgrounds are mostly white / off-white
- Brand primary is teal-based and should stay the main accent
- Shadows and borders are intentionally restrained
- `Card` should not become the default answer for every layout problem
- `PageIntro` has already been refactored toward a more open, editorial top section
- Home hero is intentionally trust-led: strong headline, one dominant image, one dominant WhatsApp CTA

## Brand Assets
- Main logo image: `public/logo_vidalar_transparente.png`
- Favicon configured from: `public/logo_vidalar_transparente.ico`
- `SiteBrand` component renders the logo and should be reused instead of duplicating brand markup

## Content Notes
- Copy should remain polished `pt-BR`
- Tone should stay humane, respectful, clear, and contemporary
- Avoid fake medical claims, aggressive marketing language, and generic filler copy
- Preserve VidaLar’s emphasis on:
  - atendimento 24 horas
  - equipe multidisciplinar
  - atendimento personalizado
  - dignidade, escuta e respeito à singularidade do paciente

## UX / Conversion Notes
- WhatsApp is a real channel and should remain visible in high-intent areas
- Phone and contact information are real and should stay easy to find
- Contact, coverage, and service understanding are high-priority journeys
- Mobile readability matters; do not trade clarity for visual experimentation

## Working Rules For Future Changes
- Preserve current routes and metadata contracts unless explicitly asked to change them
- Prefer extending existing components over introducing new generic UI systems
- If changing visuals, keep the result more editorial and less component-box-driven
- Before changing Next.js behavior or file conventions, verify against `node_modules/next/dist/docs/`
