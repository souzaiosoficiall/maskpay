# MaskPay

Infraestrutura de pagamentos — PWA com PIX, carteira, API keys, webhooks e notificações push.

## Stack

- TanStack Start / React
- Supabase (Auth + Postgres + Storage)
- Vercel (deploy)
- EvoPay (adquirente PIX)

## Desenvolvimento

```bash
npm install
npm run dev
```

Configure as variáveis de ambiente (`.env` / Vercel): Supabase, EvoPay, VAPID.

## Produção

Deploy na Vercel com as env de produção. Webhook PIX:

`https://seu-dominio/api/public/payment-webhook`

## Taxas

Taxa única para todos os usuários (definida em `src/lib/fees-logic.ts`):
recebimento PIX **R$ 1,50 fixo** · saque PIX **R$ 5,00 fixo**.

## Problemas conhecidos

- Login com "Failed to fetch": veja `docs/ERRO_LOGIN_FAILED_TO_FETCH.md`.
