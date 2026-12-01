/**
 * Taxas da plataforma.
 *
 * Agora existe UMA única tabela de taxas, igual para todos os usuários
 * (recebimento R$ 1,50 fixo | saque R$ 5,00 fixo). Os valores ficam em
 * `PLATFORM_FEES` (src/lib/fees-logic.ts) e não dependem mais do banco
 * nem de "rota" por conta.
 */
import { PLATFORM_FEES, type PlatformFees } from "./fees-logic";

/**
 * Mantido como `async` e com parâmetro opcional para não quebrar quem já
 * chamava `fetchPlatformFees(supabase)`; o cliente Supabase é ignorado.
 */
export async function fetchPlatformFees(_supabase?: unknown): Promise<PlatformFees> {
  return {
    deposit: { ...PLATFORM_FEES.deposit },
    withdrawal: { ...PLATFORM_FEES.withdrawal },
  };
}
