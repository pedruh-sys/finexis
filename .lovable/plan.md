

## Plano: Integração SMTP para envio do formulário de contato

### Observação importante sobre a senha
Você compartilhou a senha do e-mail aqui no chat. Vou armazená-la como **secret seguro** no Lovable Cloud, onde ela ficará protegida e nunca exposta no código.

### O que será feito

1. **Armazenar 4 secrets no Lovable Cloud:**
   - `SMTP_HOST` = `smtp.hostinger.com`
   - `SMTP_PORT` = `465`
   - `SMTP_USER` = `contato@finexis.com.br`
   - `SMTP_PASS` = `Finexis@2025`

2. **Criar Edge Function `send-contact-email`** (`supabase/functions/send-contact-email/index.ts`):
   - Recebe os dados do formulário via POST
   - Conecta ao SMTP da Hostinger via porta 465 (SSL)
   - Envia e-mail para `contato@finexis.com.br` com os dados do formulário
   - Envia cópia (CC) para `roberto@hubversa.com`
   - Retorna sucesso/erro

3. **Configurar `supabase/config.toml`** com `verify_jwt = false` (formulário público)

4. **Atualizar `ContactSection.tsx`:**
   - Chamar a Edge Function no submit
   - Adicionar estado de loading no botão
   - Mostrar toast de sucesso ou erro (usando Sonner)
   - Resetar formulário após sucesso

### Destinatários do e-mail
- **Para:** `contato@finexis.com.br`
- **CC (teste):** `roberto@hubversa.com` (será removido depois)

