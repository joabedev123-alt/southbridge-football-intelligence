# Southbridge Football Intelligence

Site institucional multipágina (ES / EN / PT) para inteligência de mercado e scouting B2B.

## Stack

- Next.js App Router + TypeScript
- CSS Modules + design tokens
- Formulários com HubSpot CRM
- Contatos via Calendly, WhatsApp Business e e-mail corporativo

## Desenvolvimento

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configure em `.env.local`:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_SCOUTING_EMAIL`
- `NEXT_PUBLIC_WHATSAPP` / `NEXT_PUBLIC_WHATSAPP_DISPLAY`
- `NEXT_PUBLIC_CALENDLY_URL`
- `HUBSPOT_ACCESS_TOKEN`
- `INTERNAL_NOTIFY_WEBHOOK` (opcional)

## Publicação

Deploy padrão na Vercel. Defina as mesmas variáveis no painel do projeto.
