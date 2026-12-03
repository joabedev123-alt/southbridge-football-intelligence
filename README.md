# Southbridge Football Intelligence

Landing institucional B2B (projeto de Elvis Martins) com Next.js App Router, TypeScript, CSS com tokens de design e formulários privados para clubes e agentes.

Nome da marca, domínio e contatos são **provisórios** e ficam centralizados em `src/config/site.ts` + variáveis de ambiente.

## Idiomas

| Rota | Idioma |
| --- | --- |
| `/` | Espanhol (padrão, mercado mexicano) |
| `/en` | Inglês |
| `/pt` | Português (Brasil) |

O seletor com bandeiras **ES | EN | PT** preserva a página atual ao trocar de idioma.

## Páginas institucionais

| Página | ES | EN | PT |
| --- | --- | --- | --- |
| Home | `/` | `/en` | `/pt` |
| About | `/about` | `/en/about` | `/pt/about` |
| Markets | `/markets` | `/en/markets` | `/pt/markets` |
| For Clubs | `/clubs` | `/en/clubs` | `/pt/clubs` |
| For Agents | `/agents` | `/en/agents` | `/pt/agents` |
| Insights | `/insights` | `/en/insights` | `/pt/insights` |
| Contact | `/contact` | `/en/contact` | `/pt/contact` |
| Legal | `/legal/...` | `/en/legal/...` | `/pt/legal/...` |

## Executar localmente

```bash
cd southbridge-web
cp .env.example .env.local
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Scripts:

- `npm run dev` — desenvolvimento
- `npm run build` — build de produção
- `npm run start` — servir build
- `npm run lint` — ESLint

## Publicar

1. Configure o domínio real em `NEXT_PUBLIC_SITE_URL` (canonical + hreflang).
2. Preencha contatos, Calendly e redes em `.env`.
3. Defina `FORM_DEMO_MODE=false` e `HUBSPOT_ACCESS_TOKEN` para CRM real.
4. Faça o deploy (Vercel, Node host ou equivalente) com HTTPS.
5. Só publique textos legais após revisão jurídica.

## Configuração da marca e contatos

Arquivo principal: `src/config/site.ts`.

Variáveis documentadas em `.env.example`:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_SCOUTING_EMAIL`
- `NEXT_PUBLIC_WHATSAPP` / `NEXT_PUBLIC_WHATSAPP_DISPLAY`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_LINKEDIN_URL` / `NEXT_PUBLIC_X_URL`
- `NEXT_PUBLIC_GA_ID`
- `HUBSPOT_ACCESS_TOKEN`, pipelines/stages
- `INTERNAL_NOTIFY_WEBHOOK`
- `FORM_DEMO_MODE`

Links externos só são ativados quando o destino real estiver informado.

## Traduções

Edite:

- `src/i18n/dictionaries/es.ts`
- `src/i18n/dictionaries/en.ts`
- `src/i18n/dictionaries/pt.ts`

## Imagens

Troque os arquivos em `public/images/` mantendo os nomes, ou atualize os caminhos nos componentes. Lista de substituições: `docs/ASSETS.md`.

## Insights

A grade editorial está em `src/components/sections/Insights.tsx` + dicionários. Enquanto não houver artigo aprovado (fonte + data), os cards permanecem sem links vazios e com rótulo de status.

## Formulários e HubSpot

- Clube: `POST /api/club-request`
- Agente: `POST /api/agent-request`

Fluxo: validação browser + servidor → honeypot antispam → registro HubSpot (contato + deal com `southbridge_request_type`) → notificação interna opcional → confirmação de recebimento na UI.

Sem token HubSpot, o ambiente de demonstração aceita o envio e identifica claramente que a confirmação real depende da integração.

Payloads de analytics **não** incluem dados pessoais.

## Páginas legais

Rascunhos em `/legal/*` (e equivalentes `/en/legal/*`, `/pt/legal/*`):

- privacy, terms, compliance, confidentiality, data-protection, estimates

## Materiais de trabalho

Os prints e o briefing PDF estão em `../referencias/` (pasta do workspace).

## Portal privado (fase futura)

Ver `docs/ASSETS.md`. A entrega atual termina no site público e nos fluxos privados de recebimento.
