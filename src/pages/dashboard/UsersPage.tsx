import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { UserPlus, Loader2, Trash2, Copy, Check, Link as LinkIcon, RefreshCw } from "lucide-react";
import { Navigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface UserWithRole {
  user_id: string;
  email: string;
  full_name: string | null;
  role: string;
  role_id: string;
}

const ROLE_OPTIONS = ["admin", "manager", "viewer"];
const ROLE_LABELS: Record<string, string> = {
  admin: "Administrador",
  manager: "Gerente",
  viewer: "Visualizador",
};

const UsersPage = () => {
  const { hasRole, user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("viewer");
  const [inviting, setInviting] = useState(false);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserWithRole | null>(null);
  const [deletingRoleId, setDeletingRoleId] = useState<string | null>(null);
  const [regeneratingUserId, setRegeneratingUserId] = useState<string | null>(null);
  const [userLinkMap, setUserLinkMap] = useState<Record<string, string>>({});
  const [copiedUserId, setCopiedUserId] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const { data: roles, error: rolesError } = await supabase
        .from("user_roles")
        .select("id, user_id, role");

      if (rolesError) throw rolesError;
      if (!roles || roles.length === 0) {
        setUsers([]);
        return;
      }

      const userIds = [...new Set(roles.map((r: { user_id: string }) => r.user_id))];
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("id, email, full_name")
        .in("id", userIds);

      if (profilesError) throw profilesError;

      const merged: UserWithRole[] = roles.map((r: { id: string; user_id: string; role: string }) => {
        const profile = profiles?.find((p: { id: string }) => p.id === r.user_id);
        return {
          user_id: r.user_id,
          email: profile?.email || "—",
          full_name: profile?.full_name || null,
          role: r.role,
          role_id: r.id,
        };
      });

      setUsers(merged);
    } catch (err) {
      console.error("Erro ao buscar usuários:", err);
      toast.error("Erro ao carregar usuários.");
    }
  };

  useEffect(() => {
    void fetchUsers();
  }, []);

  if (!hasRole("admin")) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) {
      toast.error("Informe o e-mail do usuário.");
      return;
    }

    setInviting(true);
    setGeneratedLink("");

    try {
      const { data, error } = await supabase.functions.invoke("invite-user", {
        body: { email: inviteEmail, role: inviteRole, siteUrl: window.location.origin },
      });

      if (error) throw error;

      const response = data as { inviteLink?: string; error?: string } | null;
      if (response?.error) {
        toast.error(response.error);
        return;
      }

      const link = response?.inviteLink;
      if (link) {
        setGeneratedLink(link);
        toast.success("Convite criado! Copie o link e envie para o usuário.");
      } else {
        toast.success("Usuário criado com sucesso.");
      }

      setInviteEmail("");
      await fetchUsers();
    } catch (err) {
      console.error("Erro ao convidar usuário:", err);
      toast.error("Erro ao criar convite.");
    } finally {
      setInviting(false);
    }
  };

  const handleRegenerateLink = async (user: UserWithRole) => {
    setRegeneratingUserId(user.user_id);
    try {
      const { data, error } = await supabase.functions.invoke("invite-user", {
        body: { email: user.email, role: user.role, siteUrl: window.location.origin },
      });

      if (error) throw error;

      const response = data as { inviteLink?: string; error?: string } | null;
      if (response?.error) {
        toast.error(response.error);
        return;
      }

      const link = response?.inviteLink;
      if (link) {
        setUserLinkMap((prev) => ({ ...prev, [user.user_id]: link }));
        toast.success("Novo link gerado! Copie e envie para o usuário.");
      }
    } catch (err) {
      console.error("Erro ao regenerar link:", err);
      toast.error("Erro ao gerar novo link.");
    } finally {
      setRegeneratingUserId(null);
    }
  };

  const handleCopyLink = async (link?: string, userId?: string) => {
    const linkToCopy = link || generatedLink;
    try {
      await navigator.clipboard.writeText(linkToCopy);
      if (userId) {
        setCopiedUserId(userId);
        setTimeout(() => setCopiedUserId(null), 2000);
      } else {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
      toast.success("Link copiado!");
    } catch {
      toast.error("Erro ao copiar. Selecione e copie manualmente.");
    }
  };

  const confirmDeleteRole = async () => {
    if (!userToDelete) return;

    if (!currentUser) {
      toast.error("Aguarde o carregamento da sessão e tente novamente.");
      setUserToDelete(null);
      return;
    }

    if (userToDelete.user_id === currentUser.id) {
      toast.error("Você não pode remover seu próprio acesso.");
      setUserToDelete(null);
      return;
    }

    if (userToDelete.role === "admin") {
      const adminCount = users.filter((u) => u.role === "admin").length;
      if (adminCount <= 1) {
        toast.error("Não é possível remover o último administrador.");
        setUserToDelete(null);
        return;
      }
    }

    setDeletingRoleId(userToDelete.role_id);

    try {
      const { error } = await supabase.from("user_roles").delete().eq("id", userToDelete.role_id);

      if (error) {
        toast.error("Erro ao remover usuário.");
        return;
      }

      toast.success("Usuário removido com sucesso.");
      await fetchUsers();
    } catch (err) {
      console.error("Erro ao deletar perfil:", err);
      toast.error("Erro ao remover usuário.");
    } finally {
      setDeletingRoleId(null);
      setUserToDelete(null);
    }
  };

  const isPending = (u: UserWithRole) => !u.full_name || u.full_name.trim() === "";

  return (
    <DashboardLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Usuários</h1>
          <button
            onClick={() => {
              setShowInviteForm(!showInviteForm);
              setGeneratedLink("");
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-primary-foreground btn-primary-gradient"
          >
            <UserPlus className="w-4 h-4" />
            Convidar Usuário
          </button>
        </div>

        {showInviteForm && (
          <div className="glass-card rounded-xl p-6 mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Convidar Novo Usuário</h2>
            <form onSubmit={handleInvite} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="email@exemplo.com"
                className="flex-1 px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="px-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {ROLE_LABELS[r]}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={inviting}
                className="px-6 py-2.5 rounded-lg text-sm font-medium text-primary-foreground btn-primary-gradient disabled:opacity-60 flex items-center gap-2"
              >
                {inviting && <Loader2 className="w-4 h-4 animate-spin" />}
                Gerar Link de Convite
              </button>
            </form>

            {generatedLink && (
              <div className="mt-4 p-4 bg-secondary/50 border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <LinkIcon className="w-4 h-4 text-primary" />
                  <p className="text-sm font-medium text-foreground">Link de convite gerado:</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={generatedLink}
                    readOnly
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-foreground text-xs font-mono select-all focus:outline-none"
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                  />
                  <button
                    onClick={() => handleCopyLink()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-primary-foreground btn-primary-gradient shrink-0"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copiado!" : "Copiar"}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Envie este link para o usuário. Ele poderá definir o nome e a senha de acesso.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="glass-card rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted-foreground font-medium">E-mail</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden md:table-cell">Nome</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Perfil</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.role_id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="p-4 text-foreground">{u.email}</td>
                  <td className="p-4 text-muted-foreground hidden md:table-cell">{u.full_name || "—"}</td>
                  <td className="p-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-primary/20 text-primary capitalize">
                      {ROLE_LABELS[u.role] || u.role}
                    </span>
                  </td>
                  <td className="p-4">
                    {isPending(u) ? (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-yellow-500/20 text-yellow-400">
                        Pendente
                      </span>
                    ) : (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-green-500/20 text-green-400">
                        Ativo
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {/* Regenerate link for pending users */}
                      {isPending(u) && (
                        <>
                          <button
                            onClick={() => handleRegenerateLink(u)}
                            disabled={regeneratingUserId === u.user_id}
                            className="text-muted-foreground hover:text-primary transition-colors disabled:opacity-60"
                            title="Gerar novo link de convite"
                          >
                            {regeneratingUserId === u.user_id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <RefreshCw className="w-4 h-4" />
                            )}
                          </button>
                          {userLinkMap[u.user_id] && (
                            <button
                              onClick={() => handleCopyLink(userLinkMap[u.user_id], u.user_id)}
                              className="text-muted-foreground hover:text-primary transition-colors"
                              title="Copiar link"
                            >
                              {copiedUserId === u.user_id ? (
                                <Check className="w-4 h-4 text-green-400" />
                              ) : (
                                <Copy className="w-4 h-4" />
                              )}
                            </button>
                          )}
                        </>
                      )}
                      {/* Delete */}
                      {currentUser && u.user_id !== currentUser.id && (
                        <button
                          onClick={() => setUserToDelete(u)}
                          disabled={deletingRoleId === u.role_id}
                          className="text-muted-foreground hover:text-destructive transition-colors disabled:opacity-60"
                          title="Remover usuário"
                        >
                          {deletingRoleId === u.role_id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AlertDialog open={!!userToDelete} onOpenChange={(open) => !open && setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Deseja mesmo deletar este usuário?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação removerá o acesso de <span className="font-medium text-foreground">{userToDelete?.email}</span> ao dashboard.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={!!deletingRoleId}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteRole}
              disabled={!!deletingRoleId}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deletingRoleId ? "Removendo..." : "Sim, deletar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default UsersPage;
