-- 2026-12-01 — Taxas únicas para todos + fim das rotas BLACK/WHITE
--
-- As taxas passaram a ser definidas no código (src/lib/fees-logic.ts):
--   Recebimento PIX: R$ 1,50 fixo | Saque PIX: R$ 5,00 fixo
-- Esta migração só deixa o banco coerente com isso (o app não lê mais estes valores).

-- 1) Mantém platform_configs alinhado (útil para quem consultar o banco direto)
INSERT INTO public.platform_configs (key, value, updated_at)
VALUES
  ('pix_deposit_fees',    '{"percentage": 0, "fixed": 1.50}'::jsonb, NOW()),
  ('pix_withdrawal_fees', '{"fixed": 5.00}'::jsonb,                  NOW())
ON CONFLICT (key) DO UPDATE
  SET value = EXCLUDED.value, updated_at = NOW();

-- 2) Remove as configurações da rota BLACK
DELETE FROM public.platform_configs
WHERE key IN ('pix_deposit_fees_black', 'pix_withdrawal_fees_black');

-- 3) Zera a rota de todas as contas (a coluna continua existindo, mas não é mais usada)
UPDATE public.profiles
SET account_route = 'WHITE'
WHERE account_route IS DISTINCT FROM 'WHITE';
