# Erro de login: "FAILED TO FETCH"

| | |
|---|---|
| **Registrado em** | 2026-12-01 |
| **Onde aparece** | Tela de login do usuário (`/auth`) **e** do admin (`/aylla/login`) |
| **Mensagem** | `FAILED TO FETCH` em vermelho acima do botão ENTRAR |
| **Projeto Supabase real** | `oxgnuxtjqrvxcwtkrcvs` (sa-east-1, confirmado no painel) |
| **Status** | 🟠 Causa provável identificada e corrigida no código; falta validar após o deploy |

## O que significa

Não é senha errada. O navegador tentou chamar o Supabase
(`/auth/v1/token?grant_type=password`) e **a requisição nem teve resposta**
(`AuthRetryableFetchError: Failed to fetch`). Usuário e admin usam o mesmo cliente
Supabase no navegador, por isso os dois quebram juntos.

## Causa provável: o site estava chamando o projeto errado

O projeto Supabase real é `oxgnuxtjqrvxcwtkrcvs`, mas o repositório apontava para
**outro** projeto (`cjatbdbssjybokcefgtw`) em dois lugares:

- `.env` (versionado) → `VITE_SUPABASE_URL` / `SUPABASE_URL`
- `supabase/config.toml` → `project_id`

As variáveis `VITE_*` são gravadas no navegador no momento do build. Se a Vercel não
tiver `VITE_SUPABASE_URL` definida, o build usa o valor do `.env` — o projeto errado,
que não responde → "Failed to fetch".

## Outras causas possíveis (se persistir)

1. **Projeto Supabase pausado** (plano gratuito pausa por inatividade) → "Restore project".
2. `VITE_SUPABASE_PUBLISHABLE_KEY` de outro projeto (URL de um, chave de outro).
3. Bloqueio local (extensão/adblock/VPN) — improvável, pois ocorre para todos.

## Diagnóstico em 2 minutos

1. Site → F12 → **Network** → tente entrar → clique na requisição vermelha
   `token?grant_type=password` e veja o **host**. O correto é `oxgnuxtjqrvxcwtkrcvs.supabase.co`.
2. Abra `https://oxgnuxtjqrvxcwtkrcvs.supabase.co/auth/v1/health` numa aba: deve responder JSON.
3. No Console aparece `[MaskPay][LOGIN_FAILED_TO_FETCH]` (host usado, online, horário).
   O último erro também fica em `localStorage['maskpay-last-auth-error']`
   (nunca contém senha, e-mail ou chaves).

## Correção

- **Vercel** → Settings → Environment Variables (Production):
  - `VITE_SUPABASE_URL` = `https://oxgnuxtjqrvxcwtkrcvs.supabase.co`
  - `VITE_SUPABASE_PUBLISHABLE_KEY` = chave publishable/anon **deste** projeto
    (Supabase → Project Settings → API Keys)
  - `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` do mesmo projeto
- **Redeploy** após alterar qualquer `VITE_*` (desmarque "Use existing Build Cache").

## O que mudou no código (2026-12-01)

- `.env` e `supabase/config.toml` agora apontam para `oxgnuxtjqrvxcwtkrcvs`.
- `client.ts` / `admin-client.ts`: fallback do projeto correto.
- `src/lib/auth-errors.ts` (novo): detecta erro de rede, mostra mensagem amigável e registra o evento.
- `auth.tsx`, `admin.login.tsx`, `aylla.login.tsx`: usam o tratamento acima. No admin, falha de
  rede não tenta mais o "bypass" (que mascarava o problema com outro erro).
