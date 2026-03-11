import { createClient } from "npm:@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const DEFAULT_SITE_URL = "https://finexis.lovable.app";

const getSafeSiteUrl = (requestedSiteUrl: unknown, originHeader: string | null) => {
  const candidate = typeof requestedSiteUrl === "string" && requestedSiteUrl.trim().length > 0
    ? requestedSiteUrl.trim()
    : originHeader?.trim() || DEFAULT_SITE_URL;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:") return DEFAULT_SITE_URL;
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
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

    const { email: rawEmail, role, siteUrl: requestedSiteUrl } = await req.json();
    const email = String(rawEmail || "").trim().toLowerCase();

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
      if (createError.message?.includes("already been registered")) {
        const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers({
          page: 1,
          perPage: 1000,
        });
        const existing = existingUsers?.users?.find(
          (u: { email?: string }) => u.email?.toLowerCase() === email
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

    // Assign role
    const { error: roleError } = await supabaseAdmin.from("user_roles").upsert(
      { user_id: userId, role },
      { onConflict: "user_id,role" }
    );
    if (roleError) {
      console.error("Role assign error:", roleError);
    }

    // Generate recovery link
    const { data: linkData, error: linkError } = await supabaseAdmin.auth.admin.generateLink({
      type: "recovery",
      email,
    });

    if (linkError) {
      console.error("Generate link error:", linkError);
      return new Response(JSON.stringify({ error: "Usuário criado mas falha ao gerar link." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const actionLink = linkData?.properties?.action_link || "";

    // Use the hashed token returned by auth API (correct value for verifyOtp token_hash)
    let tokenHash = linkData?.properties?.hashed_token || "";

    if (!tokenHash && actionLink) {
      try {
        const url = new URL(actionLink);
        tokenHash = url.searchParams.get("token_hash") || url.searchParams.get("token") || "";
      } catch {
        console.error("Failed to parse action_link:", actionLink);
      }
    }

    const siteUrl = getSafeSiteUrl(requestedSiteUrl, req.headers.get("origin"));
    const inviteLink = tokenHash
      ? `${siteUrl}/set-password?token=${encodeURIComponent(tokenHash)}&type=recovery&email=${encodeURIComponent(email)}`
      : actionLink;

    return new Response(
      JSON.stringify({ success: true, inviteLink }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Erro interno ao criar convite." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
