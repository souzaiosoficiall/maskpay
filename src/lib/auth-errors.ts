/**
 * Tratamento do erro "Failed to fetch" no login (usuário e admin).
 *
 * Esse erro NÃO é de senha: é o navegador (ou o servidor) falhando ao conectar
 * no Supabase. Veja docs/ERRO_LOGIN_FAILED_TO_FETCH.md para causas e solução.
 */

export const NETWORK_ERROR_MESSAGE =
  'Não foi possível conectar ao servidor. Tente novamente em instantes. Se o problema continuar, entre em contato com o suporte.';

/** true quando o erro é de rede/conexão (e não de credenciais). */
export function isNetworkError(err: unknown): boolean {
  const e = err as { name?: unknown; message?: unknown } | null | undefined;
  const name = String(e?.name ?? '');
  const msg = String(e?.message ?? err ?? '').toLowerCase();
  return (
    name === 'AuthRetryableFetchError' ||
    msg.includes('failed to fetch') ||
    msg.includes('fetch failed') ||
    msg.includes('load failed') ||
    msg.includes('networkerror') ||
    msg.includes('network request failed')
  );
}

/** Host do Supabase em uso (sem chaves) — ajuda a ver se o build apontou para o projeto certo. */
function supabaseHost(): string {
  try {
    const url = String(import.meta.env['VITE_SUPABASE_URL'] || '');
    return url ? new URL(url).host : '(VITE_SUPABASE_URL ausente — usando fallback do código)';
  } catch {
    return '(URL inválida)';
  }
}

/**
 * Registra o erro no console e guarda o último ocorrido em localStorage
 * (chave `maskpay-last-auth-error`) para consulta pelo suporte.
 * Nunca registra senha, e-mail ou chaves.
 */
export function logAuthNetworkError(context: string, err: unknown): void {
  const entry = {
    code: 'LOGIN_FAILED_TO_FETCH',
    context,
    supabaseHost: supabaseHost(),
    online: typeof navigator !== 'undefined' ? navigator.onLine : null,
    message: String((err as { message?: unknown })?.message ?? err),
    at: new Date().toISOString(),
    page: typeof window !== 'undefined' ? window.location.pathname : null,
  };
  console.error('[MaskPay][LOGIN_FAILED_TO_FETCH]', entry);
  try {
    window.localStorage.setItem('maskpay-last-auth-error', JSON.stringify(entry));
  } catch {
    /* storage indisponível */
  }
}
