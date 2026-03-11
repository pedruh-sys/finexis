import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { FileText, UserPlus, CalendarDays } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const STATUS_LABELS: Record<string, string> = {
  new: "Novo",
  contacted: "Contactado",
  qualified: "Qualificado",
  converted: "Convertido",
  lost: "Perdido",
};

const chartConfig: ChartConfig = {
  new: { label: "Novo", color: "hsl(142, 71%, 45%)" },
  contacted: { label: "Contactado", color: "hsl(217, 91%, 60%)" },
  qualified: { label: "Qualificado", color: "hsl(48, 96%, 53%)" },
  converted: { label: "Convertido", color: "hsl(262, 83%, 58%)" },
  lost: { label: "Perdido", color: "hsl(0, 84%, 60%)" },
};

interface Lead {
  id: string;
  status: string;
  created_at: string;
}

const DashboardHome = () => {
  const [stats, setStats] = useState({ total: 0, newLeads: 0, thisMonth: 0 });
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      const { data: leads } = await supabase.from("leads").select("id, status, created_at");
      if (!leads) return;

      const now = new Date();
      const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

      setStats({
        total: leads.length,
        newLeads: leads.filter((l: Lead) => l.status === "new").length,
        thisMonth: leads.filter((l: Lead) => l.created_at >= firstOfMonth).length,
      });

      // Build monthly chart data (last 6 months)
      const monthsData: Record<string, Record<string, number>> = {};
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        monthsData[key] = { new: 0, contacted: 0, qualified: 0, converted: 0, lost: 0 };
      }

      leads.forEach((lead: Lead) => {
        const d = new Date(lead.created_at);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        if (monthsData[key] && monthsData[key][lead.status] !== undefined) {
          monthsData[key][lead.status]++;
        }
      });

      const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
      const formatted = Object.entries(monthsData).map(([key, statuses]) => {
        const month = parseInt(key.split("-")[1]) - 1;
        return { month: monthNames[month], ...statuses };
      });

      setChartData(formatted);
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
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

        {/* Monthly Leads Chart */}
        <div className="glass-card rounded-xl p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Leads por Mês e Status</h2>
          {chartData.length > 0 ? (
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                <XAxis dataKey="month" className="text-muted-foreground" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend
                  formatter={(value: string) => STATUS_LABELS[value] || value}
                  wrapperStyle={{ fontSize: 12 }}
                />
                <Bar dataKey="new" stackId="a" fill="hsl(142, 71%, 45%)" radius={[0, 0, 0, 0]} />
                <Bar dataKey="contacted" stackId="a" fill="hsl(217, 91%, 60%)" />
                <Bar dataKey="qualified" stackId="a" fill="hsl(48, 96%, 53%)" />
                <Bar dataKey="converted" stackId="a" fill="hsl(262, 83%, 58%)" />
                <Bar dataKey="lost" stackId="a" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          ) : (
            <p className="text-muted-foreground text-center py-8">Carregando dados...</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardHome;
