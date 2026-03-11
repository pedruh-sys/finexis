import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Lock, User } from "lucide-react";

const AUTH_UPDATE_TIMEOUT_MS = 15000;

const SetPassword = () => {
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [initializingSession, setInitializingSession] = useState(true);
  const [sessionError, setSessionError] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    const initializeInviteSession = async () => {
      try {
        const queryParams = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));

        const token = queryParams.get("token");
        const type = queryParams.get("type");
        const emailFromLink = (queryParams.get("email") || "").trim().toLowerCase();
        const accessToken = hashParams.get("access_token");
        const refreshToken = hashParams.get("refresh_token");
        const code = queryParams.get("code");

        setInviteEmail(emailFromLink);

        // Clear any existing session to avoid conflicts
        if (token || code || accessToken) {
          await supabase.auth.signOut({ scope: "local" });
        }

        if (token && type === "recovery") {
          // Custom token flow: verify OTP directly on client (avoids /verify redirect issues)
          const { error } = await supabase.auth.verifyOtp({
            token_hash: token,
            type: "recovery",
          });
          if (error) throw error;
        } else if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        } else if (accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (error) throw error;
        }

        const { data: { session } } = await supabase.auth.getSession();

        if (!mounted) return;

        if (session) {
          setSessionReady(true);
          setSessionError(null);
          setInviteEmail((session.user.email || "").trim().toLowerCase() || emailFromLink);
        } else {
          setSessionReady(false);
          setSessionError("Sessão não encontrada. Peça um novo link de convite.");
        }
      } catch (err: any) {
        console.error("Erro ao validar sessão do convite:", err);
        if (mounted) {
          setSessionReady(false);
          setSessionError(
            err?.message?.includes("expired")
              ? "Link expirado. Peça um novo convite ao administrador."
              : "Link inválido ou expirado. Peça um novo convite."
          );
        }
      } finally {
        if (mounted) setInitializingSession(false);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if ((event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") && session) {
        const emailFromLink = (new URLSearchParams(window.location.search).get("email") || "")
          .trim()
          .toLowerCase();
        setInviteEmail((session.user.email || "").trim().toLowerCase() || emailFromLink);
        setSessionReady(true);
        setSessionError(null);
        setInitializingSession(false);
      }
    });

    void initializeInviteSession();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sessionReady || sessionError) {
      toast.error("Sessão não encontrada. Clique novamente no link do convite.");
      return;
    }
    if (!fullName.trim()) {
      toast.error("Informe seu nome completo.");
      return;
    }
    if (password.length < 6) {
      toast.error("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("As senhas não coincidem.");
      return;
    }

    setLoading(true);

    try {
      const updateUserPromise = supabase.auth.updateUser({
        password,
        data: { full_name: fullName.trim() },
      });

      const timeoutPromise = new Promise<never>((_, reject) => {
        window.setTimeout(() => reject(new Error("auth_update_timeout")), AUTH_UPDATE_TIMEOUT_MS);
      });

      const { error } = await Promise.race([updateUserPromise, timeoutPromise]);

      if (error) {
        const normalizedMessage = error.message?.toLowerCase() ?? "";
        const isSamePassword = normalizedMessage.includes("different from the old password");

        toast.error(
          isSamePassword
            ? "Essa senha já foi definida. Use outra senha ou faça login com a atual."
            : "Erro ao definir senha. Tente novamente ou peça um novo convite."
        );
        return;
      }

      void (async () => {
        try {
          const {
            data: { user },
          } = await supabase.auth.getUser();
          if (user) {
            await supabase.from("profiles").update({ full_name: fullName.trim() }).eq("id", user.id);
          }
        } catch (profileErr) {
          console.warn("Profile update failed (non-blocking):", profileErr);
        }
      })();

      toast.success("Senha definida com sucesso!");
      navigate("/dashboard", { replace: true });
    } catch (err: any) {
      if (err?.message === "auth_update_timeout") {
        const normalizedInviteEmail = inviteEmail.trim().toLowerCase();

        if (normalizedInviteEmail) {
          try {
            const { error: signInError } = await supabase.auth.signInWithPassword({
              email: normalizedInviteEmail,
              password,
            });

            if (!signInError) {
              toast.success("Senha já salva. Redirecionando...");
              navigate("/dashboard", { replace: true });
              return;
            }
          } catch {
            // no-op: fallback toast below
          }
        }

        toast.error("A resposta demorou. Se a senha já foi salva, tente entrar no login.");
        return;
      }

      console.error("Unexpected error:", err);
      toast.error("Erro inesperado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/logo-finexis.png" alt="Finexis" className="h-10 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-foreground">Definir Senha</h1>
          <p className="text-muted-foreground mt-2 text-sm">Crie sua senha para acessar o dashboard</p>
        </div>

        <div className="glass-card rounded-xl p-8">
          {initializingSession ? (
            <div className="text-center py-4">
              <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">Verificando seu convite...</p>
            </div>
          ) : sessionError ? (
            <div className="text-center py-2 space-y-3">
              <p className="text-sm text-destructive">{sessionError}</p>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => window.location.reload()}
                  className="w-full py-2.5 rounded-lg font-medium text-primary-foreground btn-primary-gradient"
                >
                  Tentar novamente
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="w-full py-2.5 rounded-lg font-medium border border-border text-foreground hover:bg-secondary transition-colors"
                >
                  Ir para login
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSetPassword} className="space-y-5">
              <div>
                <label htmlFor="invite-email" className="text-sm font-medium text-foreground mb-1.5 block">E-mail de acesso</label>
                <div className="w-full px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm">
                  {inviteEmail || "E-mail do convite"}
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">Este e-mail vem do convite e não pode ser alterado.</p>
              </div>

              <div>
                <label htmlFor="full-name" className="text-sm font-medium text-foreground mb-1.5 block">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="full-name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Seu nome completo"
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="new-password" className="text-sm font-medium text-foreground mb-1.5 block">Nova Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="new-password"
                    name="new_password"
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirm-password" className="text-sm font-medium text-foreground mb-1.5 block">Confirmar Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    id="confirm-password"
                    name="confirm_password"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg font-semibold text-primary-foreground btn-primary-gradient flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {loading ? "Salvando..." : "Definir Senha e Entrar"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default SetPassword;
