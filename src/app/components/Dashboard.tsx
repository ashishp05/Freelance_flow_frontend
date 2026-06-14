import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Briefcase, Clock, AlertCircle, ArrowRight, Sparkles, CheckCircle2, Circle, AlertTriangle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";

const revenueData = [
  { month: "Jan", revenue: 12400, target: 15000 },
  { month: "Feb", revenue: 18200, target: 15000 },
  { month: "Mar", revenue: 14800, target: 17000 },
  { month: "Apr", revenue: 22600, target: 19000 },
  { month: "May", revenue: 19400, target: 20000 },
  { month: "Jun", revenue: 28100, target: 22000 },
  { month: "Jul", revenue: 24600, target: 23000 },
];

const projectHealth = [
  { name: "On Track", value: 8, color: "#10b981" },
  { name: "At Risk", value: 3, color: "#f59e0b" },
  { name: "Overdue", value: 1, color: "#ef4444" },
];

const taskData = [
  { day: "Mon", done: 8, pending: 4 },
  { day: "Tue", done: 12, pending: 3 },
  { day: "Wed", done: 6, pending: 7 },
  { day: "Thu", done: 14, pending: 2 },
  { day: "Fri", done: 10, pending: 5 },
];

const projects = [
  { id: 1, name: "Brand Refresh — Meridian Co.", client: "Meridian Co.", status: "on-track", progress: 72, budget: 18000, spent: 13200, due: "Jul 28", health: "green" },
  { id: 2, name: "E-commerce Platform", client: "Nuvora Labs", status: "at-risk", progress: 45, budget: 42000, spent: 22100, due: "Jul 15", health: "yellow" },
  { id: 3, name: "Mobile App MVP", client: "Solis Ventures", status: "on-track", progress: 89, budget: 28000, spent: 25400, due: "Aug 5", health: "green" },
  { id: 4, name: "Dashboard Redesign", client: "Arca Systems", status: "overdue", progress: 30, budget: 9500, spent: 6800, due: "Jul 1", health: "red" },
];

const aiInsights = [
  { icon: "💡", text: "Nuvora Labs project burn rate is 18% above estimate. Consider a scope review before week 3.", urgency: "warning" },
  { icon: "🎯", text: "Solis Ventures MVP is 89% complete — draft closure docs and testimonial request now.", urgency: "action" },
  { icon: "💰", text: "Invoice #INV-047 for $6,200 is 12 days overdue. Send automated reminder today.", urgency: "urgent" },
  { icon: "📈", text: "Your Q3 revenue is trending 23% above Q2. July is on pace to be your best month.", urgency: "positive" },
];

const recentActivity = [
  { time: "2h ago", text: "AI generated SOW for TechStart Inc. — 14 milestones, $34K budget", type: "ai" },
  { time: "4h ago", text: "Invoice #INV-049 sent to Meridian Co. — $4,500", type: "invoice" },
  { time: "Yesterday", text: "Solis Ventures approved milestone 7 of 8", type: "milestone" },
  { time: "Yesterday", text: "New change request from Nuvora Labs (+$3,200)", type: "change" },
  { time: "2d ago", text: "Weekly report delivered to 4 clients automatically", type: "report" },
];

const statCards = [
  { label: "Monthly Revenue", value: "$28,100", change: "+23%", positive: true, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  { label: "Active Projects", value: "12", change: "+2 this month", positive: true, icon: Briefcase, color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-950/30" },
  { label: "Pending Invoices", value: "$14,800", change: "3 overdue", positive: false, icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/30" },
  { label: "Avg Project Time", value: "34 days", change: "-4 days vs last qtr", positive: true, icon: Clock, color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-950/30" },
];

const healthColors: Record<string, string> = { green: "text-emerald-500", yellow: "text-amber-500", red: "text-red-500" };
const healthIcons: Record<string, typeof CheckCircle2> = { green: CheckCircle2, yellow: AlertTriangle, red: AlertCircle };

export function Dashboard({ onNavigate }: { onNavigate: (page: string, projectId?: number) => void }) {
  return (
    <div className="p-6 space-y-6 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>Good morning, Alex</h1>
          <p className="text-muted-foreground mt-0.5" style={{ fontSize: "14px" }}>Here's what's happening across your projects today.</p>
        </div>
        <Button onClick={() => onNavigate("new-project")} className="bg-primary text-primary-foreground gap-2">
          <Sparkles size={15} />
          New Project with AI
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <Card key={s.label} className="p-5 border-border bg-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground" style={{ fontSize: "12px", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</p>
                <p className="text-foreground mt-2" style={{ fontSize: "24px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</p>
                <div className={`flex items-center gap-1 mt-1.5 ${s.positive ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}`} style={{ fontSize: "12px" }}>
                  {s.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {s.change}
                </div>
              </div>
              <div className={`p-2.5 rounded-lg ${s.bg}`}>
                <s.icon size={18} className={s.color} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 p-5 border-border bg-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Revenue Overview</p>
              <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Actual vs target — last 7 months</p>
            </div>
            <Badge variant="secondary" className="text-xs">2025</Badge>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
              <Area type="monotone" dataKey="target" stroke="#e5e7eb" strokeWidth={1.5} strokeDasharray="4 4" fill="none" name="Target" />
              <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Project Health */}
        <Card className="p-5 border-border bg-card">
          <p className="text-foreground mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>Project Health</p>
          <p className="text-muted-foreground mb-4" style={{ fontSize: "12px" }}>12 active projects</p>
          <div className="flex justify-center">
            <PieChart width={160} height={160}>
              <Pie data={projectHealth} cx={75} cy={75} innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                {projectHealth.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-2 mt-3">
            {projectHealth.map((p) => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  <span className="text-foreground" style={{ fontSize: "13px" }}>{p.name}</span>
                </div>
                <span className="text-muted-foreground" style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace" }}>{p.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Active Projects */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Active Projects</h2>
            <button onClick={() => onNavigate("projects")} className="text-primary flex items-center gap-1 hover:underline" style={{ fontSize: "13px" }}>View all <ArrowRight size={13} /></button>
          </div>
          <Card className="border-border bg-card overflow-hidden">
            <div className="divide-y divide-border">
              {projects.map((p) => {
                const HealthIcon = healthIcons[p.health];
                return (
                  <div key={p.id} className="p-4 hover:bg-muted/30 cursor-pointer transition-colors" onClick={() => onNavigate("project-detail", p.id)}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <HealthIcon size={13} className={healthColors[p.health]} />
                          <span className="text-foreground truncate" style={{ fontSize: "13px", fontWeight: 500 }}>{p.name}</span>
                        </div>
                        <p className="text-muted-foreground mb-2" style={{ fontSize: "12px" }}>{p.client} · Due {p.due}</p>
                        <div className="flex items-center gap-3">
                          <Progress value={p.progress} className="flex-1 h-1.5" />
                          <span className="text-muted-foreground shrink-0" style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{p.progress}%</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>${(p.spent / 1000).toFixed(1)}k</p>
                        <p className="text-muted-foreground" style={{ fontSize: "11px" }}>of ${(p.budget / 1000).toFixed(0)}k</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* AI Insights + Activity */}
        <div className="space-y-4">
          {/* AI Insights */}
          <div>
            <h2 className="text-foreground mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>AI Insights</h2>
            <div className="space-y-2">
              {aiInsights.map((insight, i) => (
                <Card key={i} className={`p-3 border-border bg-card cursor-pointer hover:bg-muted/20 transition-colors ${insight.urgency === "urgent" ? "border-l-2 border-l-red-500" : insight.urgency === "warning" ? "border-l-2 border-l-amber-500" : insight.urgency === "positive" ? "border-l-2 border-l-emerald-500" : "border-l-2 border-l-primary"}`}>
                  <div className="flex gap-2">
                    <span style={{ fontSize: "14px" }}>{insight.icon}</span>
                    <p className="text-foreground" style={{ fontSize: "12px", lineHeight: "1.5" }}>{insight.text}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-foreground mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>Recent Activity</h2>
            <div className="space-y-2">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-foreground" style={{ fontSize: "12px", lineHeight: "1.5" }}>{a.text}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
