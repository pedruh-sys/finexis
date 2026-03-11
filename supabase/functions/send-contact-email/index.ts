import nodemailer from "npm:nodemailer@6.9.10";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";
import { z } from "npm:zod@3.25.76";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const leadSchema = z.object({
  nome: z.string().trim().min(3).max(100),
  empresa: z.string().trim().max(100).optional().or(z.literal("")),
  email: z.string().trim().email().max(255),
  cargo: z.string().trim().max(100).optional().or(z.literal("")),
  telefone: z.string().trim().max(30).optional().or(z.literal("")),
  mensagem: z.string().trim().max(2000).optional().or(z.literal("")),
});

const BRAND = {
  primary: "#D32F2F",
  primaryDark: "#B71C1C",
  dark: "#0F1219",
  darkCard: "#171B26",
  gray: "#F5F5F5",
  grayText: "#666666",
  white: "#FFFFFF",
  border: "#E0E0E0",
  logo: "https://finexis.lovable.app/logo-finexis.png",
  site: "https://www.finexis.com.br",
};

function internalLeadEmail(data: Record<string, string>) {
  const { nome, empresa, email, cargo, telefone, mensagem } = data;
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:${BRAND.gray};font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.gray};padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:${BRAND.white};border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:linear-gradient(135deg,${BRAND.dark},${BRAND.darkCard});padding:28px 32px;text-align:center;">
            <img src="${BRAND.logo}" alt="Finexis" width="140" style="display:inline-block;margin-bottom:12px;" />
            <p style="margin:0;color:${BRAND.primary};font-size:13px;letter-spacing:2px;text-transform:uppercase;font-weight:600;">Novo Lead Recebido</p>
          </td>
        </tr>
        <tr>
          <td style="padding:28px 32px 12px;">
            <h1 style="margin:0;font-size:22px;color:${BRAND.dark};font-weight:700;">Novo contato recebido pelo site</h1>
            <p style="margin:8px 0 0;font-size:14px;color:${BRAND.grayText};">Um potencial cliente preencheu o formulário de contato.</p>
          </td>
        </tr>
        <tr>
          <td style="padding:12px 32px 28px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.gray};border-radius:8px;border:1px solid ${BRAND.border};">
              ${leadRow("Nome", nome)}
              ${leadRow("Empresa", empresa)}
              ${leadRow("Cargo / Segmento", cargo)}
              ${leadRow("E-mail", email, true)}
              ${leadRow("Telefone / WhatsApp", telefone)}
              <tr>
                <td colspan="2" style="padding:14px 20px;border-top:1px solid ${BRAND.border};">
                  <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:${BRAND.grayText};font-weight:600;">Mensagem</p>
                  <p style="margin:0;font-size:14px;color:${BRAND.dark};line-height:1.6;">${mensagem || "—"}</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="background:${BRAND.dark};padding:20px 32px;text-align:center;">
            <p style="margin:0;font-size:12px;color:${BRAND.grayText};">Este e-mail foi gerado automaticamente pelo site <a href="${BRAND.site}" style="color:${BRAND.primary};text-decoration:none;">finexis.com.br</a></p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function leadRow(label: string, value: string | undefined, isEmail = false) {
  const display = value || "—";
  const val = isEmail && value
    ? `<a href="mailto:${value}" style="color:${BRAND.primary};text-decoration:none;">${value}</a>`
    : display;
  return `
    <tr>
      <td style="padding:12px 20px;width:40%;border-top:1px solid ${BRAND.border};vertical-align:top;">
        <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;color:${BRAND.grayText};font-weight:600;">${label}</p>
      </td>
      <td style="padding:12px 20px;border-top:1px solid ${BRAND.border};vertical-align:top;">
        <p style="margin:0;font-size:14px;color:${BRAND.dark};font-weight:500;">${val}</p>
      </td>
    </tr>`;
}

function clientConfirmationEmail(nome: string) {
  const firstName = nome.split(" ")[0];
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:${BRAND.gray};font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.gray};padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:${BRAND.white};border-radius:12px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:linear-gradient(135deg,${BRAND.dark},${BRAND.darkCard});padding:32px;text-align:center;">
            <img src="${BRAND.logo}" alt="Finexis" width="160" style="display:inline-block;" />
          </td>
        </tr>
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,${BRAND.primary},${BRAND.primaryDark});"></td>
        </tr>
        <tr>
          <td style="padding:36px 40px;">
            <h1 style="margin:0 0 20px;font-size:22px;color:${BRAND.dark};font-weight:700;">Recebemos seu contato!</h1>
            <p style="margin:0 0 16px;font-size:15px;color:#333;line-height:1.7;">
              Olá, <strong>${firstName}</strong>.
            </p>
            <p style="margin:0 0 16px;font-size:15px;color:#333;line-height:1.7;">
              Recebemos sua mensagem enviada pelo site da Finexis e nossa equipe já está analisando as informações.
            </p>
            <p style="margin:0 0 16px;font-size:15px;color:#333;line-height:1.7;">
              Em breve entraremos em contato para entender melhor o seu desafio ou projeto e apresentar as melhores soluções.
            </p>
            <p style="margin:0 0 24px;font-size:15px;color:#333;line-height:1.7;">
              Se sua solicitação for urgente, você também pode entrar em contato diretamente pelos nossos canais oficiais.
            </p>
            <table cellpadding="0" cellspacing="0">
              <tr>
                <td style="background:${BRAND.primary};border-radius:8px;">
                  <a href="${BRAND.site}" style="display:inline-block;padding:14px 32px;color:${BRAND.white};font-size:14px;font-weight:600;text-decoration:none;">Visitar nosso site</a>
                </td>
              </tr>
            </table>
            <p style="margin:28px 0 0;font-size:15px;color:#333;line-height:1.7;">
              Atenciosamente,<br/><strong style="color:${BRAND.dark};">Equipe Finexis</strong>
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:${BRAND.dark};padding:24px 32px;text-align:center;">
            <p style="margin:0 0 8px;font-size:13px;color:#aaa;">Finexis – Tecnologia e Pagamentos</p>
            <p style="margin:0;font-size:12px;">
              <a href="${BRAND.site}" style="color:${BRAND.primary};text-decoration:none;">finexis.com.br</a>
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const parsed = leadSchema.safeParse(await req.json());

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "Dados inválidos no formulário." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { nome, empresa, email, cargo, telefone, mensagem } = parsed.data;

    // Save lead to database
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // If email already exists, return friendly message instead of generic error
    const { data: existingLead } = await supabaseAdmin
      .from("leads")
      .select("id")
      .eq("email", email)
      .limit(1)
      .maybeSingle();

    if (existingLead) {
      return new Response(
        JSON.stringify({
          success: true,
          duplicate: true,
          message: "Seu e-mail já foi registrado e em breve entraremos em contato.",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { error: dbError } = await supabaseAdmin.from("leads").insert({
      name: nome,
      email,
      company: empresa || null,
      role: cargo || null,
      phone: telefone || null,
      message: mensagem || null,
      status: "new",
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
      return new Response(
        JSON.stringify({ error: "Erro ao registrar lead. Tente novamente." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send emails
    const transport = nodemailer.createTransport({
      host: Deno.env.get("SMTP_HOST"),
      port: Number(Deno.env.get("SMTP_PORT")),
      secure: true,
      auth: {
        user: Deno.env.get("SMTP_USER"),
        pass: Deno.env.get("SMTP_PASS"),
      },
    });

    const smtpUser = Deno.env.get("SMTP_USER")!;

    await transport.sendMail({
      from: `"Finexis" <${smtpUser}>`,
      to: smtpUser,
      cc: "roberto@hubversa.com",
      subject: `[Finexis] Novo contato recebido: ${nome}`,
      html: internalLeadEmail({ nome, empresa: empresa || "", email, cargo: cargo || "", telefone: telefone || "", mensagem: mensagem || "" }),
    });

    await transport.sendMail({
      from: `"Finexis" <${smtpUser}>`,
      to: email,
      subject: "Recebemos seu contato – Finexis",
      html: clientConfirmationEmail(nome),
    });

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("SMTP Error:", error);
    return new Response(
      JSON.stringify({ error: "Erro ao enviar e-mail. Tente novamente." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

