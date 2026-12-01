/**
 * Taxas da plataforma — SEMPRE descontam do valor (nunca somam por cima).
 *
 * Depósito:
 *   taxa = amount * % + fixo
 *   crédito na carteira = amount - taxa
 *
 * Saque / Pagar QR:
 *   taxa = fixo
 *   debitado da carteira = amount (valor informado)
 *   destinatário recebe = amount - taxa
 */

export interface PlatformFees {
  deposit: {
    percentage: number;
    fixed: number;
  };
  withdrawal: {
    fixed: number;
  };
}

/**
 * TAXAS ÚNICAS DA PLATAFORMA (iguais para todos os usuários).
 * Para alterar no futuro, mude apenas os valores abaixo e faça um novo deploy.
 *
 *   Recebimento (depósito PIX): R$ 1,50 FIXO (0%)
 *   Saque / Pagar QR:            R$ 5,00 FIXO
 */
export const PLATFORM_FEES: PlatformFees = {
  deposit: { percentage: 0, fixed: 1.5 },
  withdrawal: { fixed: 5.0 },
};

/** Menor valor de recebimento que ainda deixa saldo líquido positivo (> taxa fixa). */
export const MIN_DEPOSIT_AMOUNT = 2;

/** Depósito: taxa descontada do valor pago. */
export function calculateDepositAmounts(amount: number, fees: PlatformFees["deposit"]) {
  const percentageFee = (amount * fees.percentage) / 100;
  const totalFee = Math.round((percentageFee + fees.fixed) * 100) / 100;
  const netAmount = Math.round((amount - totalFee) * 100) / 100;

  return {
    feeAmount: totalFee,
    netAmount: Math.max(0, netAmount),
  };
}

/**
 * Saque / PIX externo:
 * - totalDebit = valor informado (sai da carteira)
 * - feeAmount = taxa fixa (descontada do valor)
 * - payoutAmount = o que o destinatário realmente recebe (amount - fee)
 */
export function calculateWithdrawalAmounts(amount: number, fees: PlatformFees["withdrawal"]) {
  const gross = Math.round(Number(amount) * 100) / 100;
  const feeAmount = Math.round(Number(fees.fixed || 0) * 100) / 100;
  const payoutAmount = Math.round((gross - feeAmount) * 100) / 100;
  const totalDebit = gross;

  return {
    feeAmount,
    netAmount: Math.max(0, payoutAmount),
    payoutAmount: Math.max(0, payoutAmount),
    totalDebit,
  };
}
