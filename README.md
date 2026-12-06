<div align="center">

<img src="public/images/logo-prime-performance.webp" alt="Prime Performance" width="220"/>

# Prime Performance

**Gestão · Estratégia · Marketing · Experiências**

Inteligência estratégica para empresas que querem ir além.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-F38020?logo=cloudflare)](https://pages.cloudflare.com/)
[![Website build](https://github.com/MCLG1661/Prime-Performance/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/MCLG1661/Prime-Performance/actions/workflows/build.yml)
![Status](https://img.shields.io/badge/status-deployed-success)
![Repository](https://img.shields.io/badge/repository-private-lightgrey)

[Website oficial — Prime Performance](https://primeperformancedigital.com.br)

</div>

## Sobre a Prime Performance

Consultoria orientada a empresas de serviços B2B, integrando visão de negócios, gestão de processos, inteligência comercial, dados e tecnologia. Dados e inteligência artificial são instrumentos transversais de apoio à decisão e à execução, não substitutos dos quatro pilares da marca.

## Soluções

| Pilar | Escopo |
|---|---|
| Gestão | Processos, organização operacional, indicadores e desempenho |
| Estratégia | Planejamento, análise de dados, priorização e aplicação responsável de IA |
| Marketing | CRM, jornada de compra, geração de oportunidades e performance |
| Experiências | Relacionamento, experiência do cliente, eventos e pontos de contato |

## Metodologia

1. **Diagnóstico:** compreender o contexto e identificar oportunidades.
2. **Planejamento:** definir prioridades e um plano de ação.
3. **Execução:** implementar as iniciativas acordadas.
4. **Acompanhamento:** monitorar indicadores e ajustar a estratégia.

## Portfólio e funcionalidades

O site apresenta experiências profissionais em gestão de projetos, marketing e CRM, além das iniciativas CareerCompass AI, CareerCompass Job Fit Advisor, Marketing Intelligence AI e CommunityLab. Essas referências demonstram competências do responsável pela consultoria, sem atribuir contratos ou resultados de clientes à Prime Performance.

### Projeto em destaque — CareerCompass AI

Plataforma de inteligência de carreira com análise de perfil, aderência a oportunidades, inteligência ATS, planejamento de carreira e preparação para entrevistas. Utiliza Python, Streamlit e Supabase, com arquitetura comercial e integração de billing via Asaas.

- [Acessar plataforma](https://careercompass-intelligence.streamlit.app)
- [Repositório CareerCompass AI](https://github.com/MCLG1661/CareerCompass-AI)
### CareerCompass Job Fit Advisor

Agent Skill derivado do CareerCompass AI que compara um currículo com até três vagas, considerando experiência documentada, objetivos de carreira e restrições individuais para priorizar candidaturas. Funciona com texto, sem API ou banco de dados próprio. Testes independentes em agentes ainda precisam ser documentados.

- [Acessar na Agensi](https://www.agensi.io/skills/careercompass-job-fit-advisor)
- [Repositório CareerCompass Job Fit Advisor](https://github.com/MCLG1661/CareerCompass-Job-Fit-Advisor)

### Funcionalidades do website

- Interface institucional responsiva com identidade visual própria.
- Navegação por seções, chamadas para ação e contatos comerciais.
- Formulário de diagnóstico com validação de campos e estados de envio.
- Proteção antispam com Cloudflare Turnstile.
- Integração de e-mail transacional com Zoho Mail via SMTP sobre TLS.

## Arquitetura

```mermaid
flowchart LR
    A[Visitante] --> B[React / Vite]
    B --> C[Cloudflare Turnstile]
    B --> D[Pages Function: POST /api/diagnostico]
    D --> E[Turnstile Siteverify]
    D --> F[Zoho SMTP TLS]
    F --> G[Caixa comercial]
```

| Camada | Tecnologia |
|---|---|
| Frontend | React 19, TypeScript 5, Vite 6 |
| Estilo e ícones | CSS, Tailwind CSS 4, Lucide React |
| Hospedagem | Cloudflare Pages |
| Backend | Cloudflare Pages Functions e TCP sockets |
| Segurança do formulário | Turnstile, validação no servidor e TLS |
| E-mail | Zoho Mail, SMTP porta 465 |
| Controle de versão e CI | Git, GitHub Actions, npm lockfile |

## Estrutura do projeto

```text
.github/workflows/build.yml
docs/development.md
functions/api/diagnostico.js
public/
  favicon.ico
  images/logo-prime-performance.webp
src/
  App.tsx
  index.css
  main.tsx
index.html
package.json
package-lock.json
tsconfig.json
vite.config.ts
```

## Desenvolvimento local

Recomendação: Node.js 22, npm e Git.

```bash
git clone https://github.com/MCLG1661/Prime-Performance.git
cd Prime-Performance
git switch develop
npm ci
npm run dev
```

O repositório é privado e exige acesso autorizado.

```bash
npm run build
npm run preview
npm audit
```

O servidor Vite isolado não executa a Pages Function. O envio de diagnóstico requer ambiente Cloudflare compatível e configuração própria.

## Configuração de ambiente

| Variável | Ambiente | Finalidade |
|---|---|---|
| VITE_TURNSTILE_SITE_KEY | Build / pública | Identificador público do widget |
| TURNSTILE_SECRET_KEY | Runtime / secret | Validação do token no servidor |
| TURNSTILE_HOSTNAME | Runtime | Hostname exato autorizado |
| SMTP_HOST | Runtime | Servidor SMTP autorizado pelo backend |
| SMTP_USER | Runtime | Conta de envio autorizada |
| SMTP_PASSWORD | Runtime / secret | Credencial de aplicativo Zoho |
| DIAGNOSTIC_ENABLED | Runtime | Habilitação explícita do endpoint |

Nunca incluir credenciais reais no Git, em variáveis VITE_ ou no bundle frontend. Configurar Preview e Production separadamente. O endpoint permanece indisponível se a habilitação ou as configurações obrigatórias estiverem ausentes.

## Internacionalização / Internationalization

- Português (padrão): https://primeperformancedigital.com.br/
- English: https://primeperformancedigital.com.br/en/
- Seletor PT/EN, traduções mantidas no código React, entradas HTML independentes, canonical, hreflang e sitemap bilíngue.
- O formulário mantém os valores internos em português para compatibilidade com a API.
- GA4 é carregado após consentimento; eventos comerciais incluem `site_language`. A dimensão personalizada precisa ser registrada no GA4 para relatórios específicos.
- A troca de idioma recarrega a página; dados não enviados do formulário não são preservados.

## Segurança e privacidade

O endpoint aceita POST, limita o tamanho dos dados, valida campos e área de interesse, verifica token, hostname e action do Turnstile no servidor e utiliza SMTP com TLS. O código não implementa banco de dados para os diagnósticos; os dados são encaminhados por e-mail. A aceitação pelo SMTP não equivale à confirmação de entrega na caixa postal.

O formulário informa a finalidade do tratamento e orienta a não inserir dados sensíveis. Uma política de privacidade completa, revisão de retenção e controles adicionais de abuso permanecem como melhorias.

## Deploy e manutenção

- `develop`: desenvolvimento e homologação.
- `main`: código aprovado para produção.
- GitHub Actions: verificação de build.
- Cloudflare Pages: publicação via Wrangler.

Após configurar a Site Key pública no ambiente de build:

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name prime-performance --branch develop
```

Publicação em main somente após aprovação, configuração de produção e revisão dos secrets.

## Status e próximos passos

| Item | Situação |
|---|---|
| Site institucional e identidade visual | Implementados |
| Portfólio e formulário | Implementados |
| Deploy Cloudflare Pages | Realizado |
| Domínio primeperformancedigital.com.br | Ativo no Cloudflare Pages |
| HTTPS no domínio oficial e entrega de e-mail | Validados na versão PT em produção |
| GA4 e eventos comerciais | Validados na versão PT em produção |
| Internacionalização PT/EN | Implementada; homologação pendente |
| SEO, testes automatizados e política de privacidade completa | Evolução planejada |

## Contato

- Institucional: [contato@primeperformancedigital.com.br](mailto:contato@primeperformancedigital.com.br)
- Comercial: [comercial@primeperformancedigital.com.br](mailto:comercial@primeperformancedigital.com.br)

## English Overview

Prime Performance is a B2B consulting initiative built around management, strategy, marketing and customer experiences. Data analytics and artificial intelligence support business decisions across these four pillars.

This repository contains the corporate website, a responsive React and TypeScript application deployed on Cloudflare Pages. Its diagnostic request workflow uses Cloudflare Pages Functions, server-side Turnstile verification and Zoho SMTP over TLS. The portfolio distinguishes professional experience and technology initiatives from consulting client engagements. Its featured project, CareerCompass AI, is a career intelligence platform with profile assessment, opportunity matching, ATS analysis and career planning. CareerCompass Job Fit Advisor is a separate derived Agent Skill for prioritizing applications by comparing one résumé with up to three job postings.

The official website is available at [primeperformancedigital.com.br](https://primeperformancedigital.com.br). Custom-domain activation has been confirmed; HTTPS, production email delivery and GA4 lead events were validated in the Portuguese production version. English deployment and end-to-end validation remain pending.

## Autor / Author

**Marcus Corrêa Lopes Guedes** — idealização e desenvolvimento do website Prime Performance.

[GitHub — MCLG1661](https://github.com/MCLG1661)

[LinkedIn — Marcus Guedes](https://www.linkedin.com/in/marcusguedes/)

## Direitos e propriedade intelectual

Repositório privado. Nenhuma licença de código aberto é concedida. A identidade visual e os conteúdos da Prime Performance não são disponibilizados para reutilização por este README. Dependências de terceiros permanecem sujeitas às respectivas licenças.

## Vídeo institucional / Institutional video

- PT: `/videos/prime-performance-pt.mp4`; EN: `/videos/prime-performance-en.mp4`.
- Player HTML5 responsivo, reprodução manual e `preload="none"`.
- GA4: `video_start`, `video_progress` (25/50/75) e `video_complete`, sujeitos ao consentimento e ao domínio de produção. Validação de coleta em produção pendente.
- Local and Cloudflare Preview playback approved by the owner; production deployment completed, live playback verification pending.
