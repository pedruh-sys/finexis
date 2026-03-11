import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Eye, X, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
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

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string | null;
  role: string | null;
  phone: string | null;
  message: string | null;
  status: string;
  created_at: string;
}

const STATUS_OPTIONS = ["new", "contacted", "qualified", "converted", "lost"];
const STATUS_LABELS: Record<string, string> = {
  new: "Novo",
  contacted: "Contactado",
  qualified: "Qualificado",
  converted: "Convertido",
  lost: "Perdido",
};
const STATUS_COLORS: Record<string, string> = {
  new: "bg-green-500/20 text-green-400",
  contacted: "bg-blue-500/20 text-blue-400",
  qualified: "bg-yellow-500/20 text-yellow-400",
  converted: "bg-primary/20 text-primary",
  lost: "bg-red-500/20 text-red-300",
};

const LeadsPage = () => {
  const { hasRole, roles } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);
  const [deleting, setDeleting] = useState(false);
  const canEdit = roles.includes("admin") || roles.includes("manager");

  const fetchLeads = async () => {
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    setLeads((data as Lead[]) || []);
  };

  useEffect(() => { fetchLeads(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("leads").update({ status }).eq("id", id);
    if (error) {
      toast.error("Erro ao atualizar status.");
      return;
    }
    toast.success("Status atualizado!");
    fetchLeads();
    if (selectedLead?.id === id) setSelectedLead({ ...selectedLead, status });
  };

  const deleteLead = async () => {
    if (!leadToDelete) return;
    setDeleting(true);
    try {
      const { error } = await supabase.from("leads").delete().eq("id", leadToDelete.id);
      if (error) {
        toast.error("Erro ao deletar lead.");
        return;
      }
      toast.success("Lead deletado com sucesso!");
      if (selectedLead?.id === leadToDelete.id) setSelectedLead(null);
      fetchLeads();
    } finally {
      setDeleting(false);
      setLeadToDelete(null);
    }
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-6">Leads</h1>

        <div className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-muted-foreground font-medium">Nome</th>
                  <th className="text-left p-4 text-muted-foreground font-medium hidden md:table-cell">Empresa</th>
                  <th className="text-left p-4 text-muted-foreground font-medium hidden lg:table-cell">Email</th>
                  <th className="text-left p-4 text-muted-foreground font-medium hidden lg:table-cell">Telefone</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Data</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Ações</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                    <td className="p-4 text-foreground font-medium">{lead.name}</td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{lead.company || "—"}</td>
                    <td className="p-4 text-muted-foreground hidden lg:table-cell">{lead.email}</td>
                    <td className="p-4 text-muted-foreground hidden lg:table-cell">{lead.phone || "—"}</td>
                    <td className="p-4 text-muted-foreground">
                      {format(new Date(lead.created_at), "dd/MM/yyyy", { locale: ptBR })}
                    </td>
                    <td className="p-4">
                      {canEdit ? (
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className={`text-xs px-2.5 py-1 rounded-full border-0 cursor-pointer ${STATUS_COLORS[lead.status] || "bg-secondary text-foreground"}`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                          ))}
                        </select>
                      ) : (
                        <span className={`text-xs px-2.5 py-1 rounded-full ${STATUS_COLORS[lead.status]}`}>
                          {STATUS_LABELS[lead.status] || lead.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="Ver detalhes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {canEdit && (
                          <button
                            onClick={() => setLeadToDelete(lead)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                            title="Deletar lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {leads.length === 0 && (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-muted-foreground">
                      Nenhum lead encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Detail Modal */}
        {selectedLead && (
          <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelectedLead(null)}>
            <div className="bg-card rounded-xl max-w-lg w-full p-6 border border-border" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Detalhes do Lead</h2>
                <button onClick={() => setSelectedLead(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3 text-sm">
                <DetailRow label="Nome" value={selectedLead.name} />
                <DetailRow label="Empresa" value={selectedLead.company} />
                <DetailRow label="Cargo / Segmento" value={selectedLead.role} />
                <DetailRow label="E-mail" value={selectedLead.email} />
                <DetailRow label="Telefone" value={selectedLead.phone} />
                <DetailRow label="Data" value={format(new Date(selectedLead.created_at), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })} />
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Mensagem</p>
                  <p className="text-foreground bg-secondary rounded-lg p-3">{selectedLead.message || "—"}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!leadToDelete} onOpenChange={(open) => !open && setLeadToDelete(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Tem certeza que deseja deletar?</AlertDialogTitle>
              <AlertDialogDescription>
                O lead <strong>{leadToDelete?.name}</strong> ({leadToDelete?.email}) será removido permanentemente. Esta ação não pode ser desfeita.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancelar</AlertDialogCancel>
              <AlertDialogAction
                onClick={deleteLead}
                disabled={deleting}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {deleting ? "Deletando..." : "Deletar"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </DashboardLayout>
  );
};

const DetailRow = ({ label, value }: { label: string; value: string | null }) => (
  <div>
    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-0.5">{label}</p>
    <p className="text-foreground">{value || "—"}</p>
  </div>
);

export default LeadsPage;
