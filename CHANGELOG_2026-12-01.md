# Alterações — 2026-12-01

## Taxas únicas (iguais para todos)
- **Recebimento PIX: R$ 1,50 fixo (0%)** · **Saque PIX / Pagar QR: R$ 5,00 fixo**
- Definidas em `src/lib/fees-logic.ts` (`PLATFORM_FEES`). Não dependem mais do banco.
- Depósito/checkout mínimo passou a **R$ 2,00** (com R$ 1,00 e taxa de R$ 1,50 o líquido seria zero).
- Painel admin → Configurações: taxas agora aparecem somente leitura.

## Rotas BLACK / WHITE removidas
- Cadastro: etapa "risco MED / rota" removida (3 etapas em vez de 4).
- Landing: seletor WHITE/BLACK removido do simulador.
- Admin: coluna "Rota" e botão "trocar rota" removidos; `updateAccountRoute` e `updatePlatformFees` removidos.
- `EvoPay`: token BLACK (`EVOPAY_API_TOKEN_BLACK`) não é mais usado.
- Migração `supabase/migrations/20261201000000_fixed_fees_remove_routes.sql` (rodar no SQL Editor do Supabase).

## Segurança
- `.env` do repositório continha `EVOPAY_API_TOKEN` e `VAPID_PRIVATE_KEY_PKCS8`: removidos do arquivo
  (agora só valores públicos). **Gere novos** — os antigos continuam no histórico do Git.

## Erro de login
- Ver `docs/ERRO_LOGIN_FAILED_TO_FETCH.md`.

## Pendente
- Trocar adquirente EvoPay → ProfanusPay (aguardando documentação da API).
