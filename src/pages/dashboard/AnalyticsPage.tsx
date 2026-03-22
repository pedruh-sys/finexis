import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { BarChart3, Eye, Users, Monitor, Globe, ArrowUpRight, Megaphone } from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, Legend,
  AreaChart, Area,
} from "recharts";

const COLORS = [
  "hsl(142, 71%, 45%)",
  "hsl(217, 91%, 60%)",
  "hsl(48, 96%, 53%)",
  "hsl(262, 83%, 58%)",
  "hsl(0, 84%, 60%)",
  "hsl(180, 70%, 45%)",
  "hsl(30, 90%, 55%)",
];

interface PageView {
  id: string;
  page_path: string;
  page_title: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  device_type: string | null;
  browser: string | null;
  os: string | null;
  visitor_id: string | null;
  session_id: string | null;
  event_type: string;
  event_label: string | null;
  created_at: string;
}

type Period = "7d" | "30d" | "90d";

const AnalyticsPage = () => {
  const [views, setViews] = useState<PageView[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<Period>("30d");

  const periodDays = { "7d": 7, "30d": 30, "90d": 90 };

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const since = new Date(Date.now() - periodDays[period] * 86400000).toISOString();
      const { data } = await supabase
        .from("page_views")
        .select("*")
        .gte("created_at", since)
        .order("created_at", { ascending: true });
      setViews((data as PageView[]) || []);
      setLoading(false);
    };
    fetch();
  }, [period]);

  // Compute stats
  const totalViews = views.filter(v => v.event_type === "pageview").length;
  const uniqueVisitors = new Set(views.map(v => v.visitor_id).filter(Boolean)).size;
  const uniqueSessions = new Set(views.map(v => v.session_id).filter(Boolean)).size;
  const conversions = views.filter(v => v.event_type === "conversion" || v.event_type === "contact_form").length;

  // Views per day
  const dailyMap: Record<string, { views: number; visitors: Set<string> }> = {};
  views.filter(v => v.event_type === "pageview").forEach(v => {
    const day = v.created_at.slice(0, 10);
    if (!dailyMap[day]) dailyMap[day] = { views: 0, visitors: new Set() };
    dailyMap[day].views++;
    if (v.visitor_id) dailyMap[day].visitors.add(v.visitor_id);
  });
  const dailyData = Object.entries(dailyMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, d]) => ({
      date: new Date(date).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }),
      views: d.views,
      visitors: d.visitors.size,
    }));

  // Top pages
  const pageMap: Record<string, number> = {};
  views.filter(v => v.event_type === "pageview").forEach(v => {
    pageMap[v.page_path] = (pageMap[v.page_path] || 0) + 1;
  });
  const topPages = Object.entries(pageMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([path, count]) => ({ path, count }));

  // UTM sources
  const utmMap: Record<string, number> = {};
  views.filter(v => v.utm_source).forEach(v => {
    const key = `${v.utm_source}${v.utm_medium ? ` / ${v.utm_medium}` : ""}`;
    utmMap[key] = (utmMap[key] || 0) + 1;
  });
  const utmData = Object.entries(utmMap)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({ name, value }));

  // Campaigns
  const campaignMap: Record<string, number> = {};
  views.filter(v => v.utm_campaign).forEach(v => {
    campaignMap[v.utm_campaign!] = (campaignMap[v.utm_campaign!] || 0) + 1;
  });
  const campaignData = Object.entries(campaignMap)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({ name, value }));

  // Devices
  const deviceMap: Record<string, number> = {};
  views.filter(v => v.device_type).forEach(v => {
    deviceMap[v.device_type!] = (deviceMap[v.device_type!] || 0) + 1;
  });
  const deviceData = Object.entries(deviceMap).map(([name, value]) => ({ name, value }));

  // Browsers
  const browserMap: Record<string, number> = {};
  views.filter(v => v.browser).forEach(v => {
    browserMap[v.browser!] = (browserMap[v.browser!] || 0) + 1;
  });
  const browserData = Object.entries(browserMap)
    .sort(([, a], [, b]) => b - a)
    .map(([name, value]) => ({ name, value }));

  // Referrers
  const refMap: Record<string, number> = {};
  views.filter(v => v.referrer && v.referrer.length > 0).forEach(v => {
    try {
      const host = new URL(v.referrer!).hostname;
      refMap[host] = (refMap[host] || 0) + 1;
    } catch {
      refMap[v.referrer!] = (refMap[v.referrer!] || 0) + 1;
    }
  });
  const refData = Object.entries(refMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([name, value]) => ({ name, value }));

  const chartConfigLine: ChartConfig = {
    views: { label: "Visualizações", color: "hsl(217, 91%, 60%)" },
    visitors: { label: "Visitantes", color: "hsl(142, 71%, 45%)" },
  };

  const chartConfigPie: ChartConfig = {
    desktop: { label: "Desktop", color: COLORS[0] },
    mobile: { label: "Mobile", color: COLORS[1] },
    tablet: { label: "Tablet", color: COLORS[2] },
  };

  const cards = [
    { label: "Visualizações", value: totalViews, icon: Eye, color: "text-primary" },
    { label: "Visitantes Únicos", value: uniqueVisitors, icon: Users, color: "text-green-400" },
    { label: "Sessões", value: uniqueSessions, icon: Monitor, color: "text-accent" },
    { label: "Conversões", value: conversions, icon: ArrowUpRight, color: "text-purple-400" },
  ];

  return (
    <DashboardLayout>
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
            {(["7d", "30d", "90d"] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  period === p
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {p === "7d" ? "7 dias" : p === "30d" ? "30 dias" : "90 dias"}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="text-muted-foreground text-center py-16">Carregando dados...</p>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {cards.map((card) => (
                <div key={card.label} className="glass-card rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-foreground">{card.label}</span>
                    <card.icon className={`w-4 h-4 ${card.color}`} />
                  </div>
                  <p className="text-2xl font-bold text-foreground">{card.value}</p>
                </div>
              ))}
            </div>

            {/* Views over time */}
            <div className="glass-card rounded-xl p-6 mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Visualizações e Visitantes por Dia</h2>
              {dailyData.length > 0 ? (
                <ChartContainer config={chartConfigLine} className="h-[300px] w-full">
                  <AreaChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                    <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Area type="monotone" dataKey="views" name="Visualizações" stroke="hsl(217, 91%, 60%)" fill="hsl(217, 91%, 60%)" fillOpacity={0.15} />
                    <Area type="monotone" dataKey="visitors" name="Visitantes" stroke="hsl(142, 71%, 45%)" fill="hsl(142, 71%, 45%)" fillOpacity={0.15} />
                  </AreaChart>
                </ChartContainer>
              ) : (
                <p className="text-muted-foreground text-center py-8">Nenhum dado no período.</p>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Device distribution */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Dispositivos</h2>
                {deviceData.length > 0 ? (
                  <ChartContainer config={chartConfigPie} className="h-[250px] w-full">
                    <PieChart>
                      <Pie data={deviceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={45} label={({ name, value }) => `${name}: ${value}`}>
                        {deviceData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ChartContainer>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Sem dados.</p>
                )}
              </div>

              {/* Browsers */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Navegadores</h2>
                {browserData.length > 0 ? (
                  <ChartContainer config={chartConfigPie} className="h-[250px] w-full">
                    <BarChart data={browserData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                      <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <YAxis dataKey="name" type="category" width={80} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="value" name="Visitas" fill="hsl(217, 91%, 60%)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ChartContainer>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Sem dados.</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* UTM Sources */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Origem do Tráfego (UTM)
                </h2>
                {utmData.length > 0 ? (
                  <div className="space-y-2">
                    {utmData.map((item, i) => (
                      <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="text-sm text-foreground">{item.name}</span>
                        </div>
                        <span className="text-sm font-bold text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Nenhum tráfego com UTM no período.</p>
                )}
              </div>

              {/* Campaigns */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Megaphone className="w-4 h-4" /> Campanhas
                </h2>
                {campaignData.length > 0 ? (
                  <div className="space-y-2">
                    {campaignData.map((item, i) => (
                      <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="text-sm text-foreground">{item.name}</span>
                        </div>
                        <span className="text-sm font-bold text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Nenhuma campanha rastreada.</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Top pages */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Páginas Mais Visitadas</h2>
                {topPages.length > 0 ? (
                  <div className="space-y-2">
                    {topPages.map((p, i) => (
                      <div key={p.path} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                        <span className="text-sm text-foreground font-mono">{p.path}</span>
                        <span className="text-sm font-bold text-foreground">{p.count}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Sem dados.</p>
                )}
              </div>

              {/* Referrers */}
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Referências</h2>
                {refData.length > 0 ? (
                  <div className="space-y-2">
                    {refData.map((r) => (
                      <div key={r.name} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                        <span className="text-sm text-foreground">{r.name}</span>
                        <span className="text-sm font-bold text-foreground">{r.value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Sem referências externas.</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
