import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FileText, UserPlus, CalendarDays } from "lucide-react";

const DashboardHome = () => {
  const [stats, setStats] = useState({ total: 0, newLeads: 0, thisMonth: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const { data: leads } = await supabase.from("leads").select("id, status, created_at");
      if (!leads) return;

      const now = new Date();
      const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

      setStats({
        total: leads.length,
        newLeads: leads.filter((l: any) => l.status === "new").length,
        thisMonth: leads.filter((l: any) => l.created_at >= firstOfMonth).length,
      });
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total de Leads", value: stats.total, icon: FileText, color: "text-primary" },
    { label: "Leads Novos", value: stats.newLeads, icon: UserPlus, color: "text-green-400" },
    { label: "Leads do Mês", value: stats.thisMonth, icon: CalendarDays, color: "text-accent" },
  ];

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-6">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card) => (
            <div key={card.label} className="glass-card rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">{card.label}</span>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <p className="text-3xl font-bold text-foreground">{card.value}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardHome;
