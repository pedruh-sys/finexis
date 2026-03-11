import nodemailer from "npm:nodemailer@6.9.10";
import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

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

function inviteEmailHtml(email: string, roleName: string, setPasswordUrl: string) {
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
            <h1 style="margin:0 0 20px;font-size:22px;color:${BRAND.dark};font-weight:700;">Você foi convidado!</h1>
            <p style="margin:0 0 16px;font-size:15px;color:#333;line-height:1.7;">
              Olá! Você recebeu um convite para acessar o painel administrativo da <strong>Finexis</strong>.
            </p>
            <p style="margin:0 0 16px;font-size:15px;color:#333;line-height:1.7;">
              Seu perfil de acesso: <strong style="color:${BRAND.primary};">${roleName}</strong>
            </p>
            <p style="margin:0 0 24px;font-size:15px;color:#333;line-height:1.7;">
              Para começar, clique no botão abaixo e defina sua senha de acesso.
            </p>
            <table cellpadding="0" cellspacing="0">
              <tr>
                <td style="background:${BRAND.primary};border-radius:8px;">
                  <a href="${setPasswordUrl}" style="display:inline-block;padding:14px 32px;color:${BRAND.white};font-size:14px;font-weight:600;text-decoration:none;">Definir minha senha</a>
                </td>
              </tr>
            </table>
            <p style="margin:28px 0 0;font-size:13px;color:${BRAND.grayText};line-height:1.6;">
              Se você não esperava receber este convite, pode ignorar este e-mail com segurança.
            </p>
            <p style="margin:20px 0 0;font-size:15px;color:#333;line-height:1.7;">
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

const ROLE_LABELS: Record<string, string> = {
  admin: "Administrador",
  manager: "Gerente",
  viewer: "Visualizador",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // Verify the caller is authenticated
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Verify caller identity using getUser
    const supabaseUser = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user: caller }, error: userError } = await supabaseUser.auth.getUser();
    if (userError || !caller) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check admin role
    const { data: roleCheck } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", caller.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roleCheck) {
      return new Response(JSON.stringify({ error: "Apenas administradores podem convidar usuários." }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { email, role } = await req.json();

    if (!email || !role) {
      return new Response(JSON.stringify({ error: "E-mail e perfil são obrigatórios." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create user or get existing user
    let userId: string;
    const tempPassword = crypto.randomUUID() + "Aa1!";
    const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: tempPassword,
      email_confirm: true,
    });

    if (createError) {
      // If user already exists, look up their ID and just assign the role
      if (createError.message?.includes("already been registered")) {
        const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers({
          page: 1,
          perPage: 1000,
        });
        const existing = existingUsers?.users?.find(
          (u: { email?: string }) => u.email?.toLowerCase() === String(email).toLowerCase()
        );
        if (!existing) {
          return new Response(JSON.stringify({ error: "Usuário existe mas não foi possível localizá-lo." }), {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        userId = existing.id;
      } else {
        console.error("Create user error:", createError);
        return new Response(JSON.stringify({ error: createError.message }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
    } else {
      userId = newUser.user!.id;
    }

    // Assign role (upsert to avoid duplicates)
    const { error: roleError } = await supabaseAdmin.from("user_roles").upsert(
      { user_id: userId, role: role },
      { onConflict: "user_id,role" }
    );
    if (roleError) {
      console.error("Role assign error:", roleError);
    }

    // Generate a password reset link so the user can set their own password
    const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
      type: "recovery",
      email,
      options: {
        redirectTo: "https://finexis.lovable.app/set-password",
      },
    });

    if (linkError) {
      console.error("Generate link error:", linkError);
      return new Response(JSON.stringify({ error: "Usuário criado mas falha ao gerar link. Peça para redefinir a senha." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Build the set-password URL with the token
    const actionLink = linkData?.properties?.action_link || "";
    // The action_link contains a token hash; we redirect to our set-password page
    const setPasswordUrl = actionLink || "https://finexis.lovable.app/set-password";

    // Send invite email via SMTP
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
    const roleName = ROLE_LABELS[role] || role;

    await transport.sendMail({
      from: `"Finexis" <${smtpUser}>`,
      to: email,
      subject: "Você foi convidado para a Finexis",
      html: inviteEmailHtml(email, roleName, setPasswordUrl),
    });

    return new Response(
      JSON.stringify({ success: true }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Erro interno ao enviar convite." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
