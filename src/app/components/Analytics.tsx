import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Clock, Target, Zap } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

const monthlyRevenue = [
  { month: "Jan", revenue: 12400, expenses: 3200, profit: 9200 },
  { month: "Feb", revenue: 18200, expenses: 4100, profit: 14100 },
  { month: "Mar", revenue: 14800, expenses: 3600, profit: 11200 },
  { month: "Apr", revenue: 22600, expenses: 5200, profit: 17400 },
  { month: "May", revenue: 19400, expenses: 4800, profit: 14600 },
  { month: "Jun", revenue: 26800, expenses: 5900, profit: 20900 },
  { month: "Jul", revenue: 28100, expenses: 6100, profit: 22000 },
];

const projectTypes = [
  { name: "Web Development", value: 42, color: "#4f46e5" },
  { name: "Design", value: 28, color: "#06b6d4" },
  { name: "Strategy", value: 18, color: "#10b981" },
  { name: "Marketing", value: 12, color: "#f59e0b" },
];

const taskCompletion = [
  { week: "W1", done: 22, total: 28 },
  { week: "W2", done: 31, total: 35 },
  { week: "W3", done: 18, total: 25 },
  { week: "W4", done: 27, total: 30 },
  { week: "W5", done: 35, total: 38 },
  { week: "W6", done: 29, total: 32 },
];

const clientRevenue = [
  { client: "Solis Ventures", revenue: 28000, projects: 1 },
  { client: "Nuvora Labs", revenue: 22100, projects: 1 },
  { client: "Meridian Co.", revenue: 18000, projects: 2 },
  { client: "Arca Systems", revenue: 9500, projects: 1 },
  { client: "Bloom Digital", revenue: 7200, projects: 2 },
];

const predictions = [
  { month: "Aug", projected: 31200 },
  { month: "Sep", projected: 34800 },
  { month: "Oct", projected: 29600 },
];

const kpis = [
  { label: "Avg Project Value", value: "$22,400", change: "+18%", positive: true, icon: DollarSign },
  { label: "Utilization Rate", value: "84%", change: "+6pp", positive: true, icon: Target },
  { label: "Avg Project Length", value: "38 days", change: "-4d", positive: true, icon: Clock },
  { label: "Client Retention", value: "91%", change: "+3%", positive: true, icon: Zap },
];

export function Analytics() {
  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      <div>
        <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>Analytics</h1>
        <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Business intelligence and performance insights</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <Card key={k.label} className="p-5 border-border bg-card">
            <div className="flex items-center justify-between mb-3">
              <k.icon size={15} className="text-primary" />
              <div className={`flex items-center gap-1 text-xs ${k.positive ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                {k.positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {k.change}
              </div>
            </div>
            <p className="text-foreground" style={{ fontSize: "26px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{k.value}</p>
            <p className="text-muted-foreground mt-0.5" style={{ fontSize: "12px" }}>{k.label}</p>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card className="p-5 border-border bg-card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Revenue, Expenses & Profit</p>
            <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Year to date — Jan to Jul 2025</p>
          </div>
          <div className="flex gap-4">
            {[{ color: "#4f46e5", label: "Revenue" }, { color: "#10b981", label: "Profit" }, { color: "#f87171", label: "Expenses" }].map(l => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={monthlyRevenue}>
            <defs>
              {["#4f46e5", "#10b981", "#f87171"].map((c, i) => (
                <linearGradient key={i} id={`g${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={c} stopOpacity={0.12} />
                  <stop offset="95%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
            <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} fill="url(#g0)" name="Revenue" />
            <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#g1)" name="Profit" />
            <Area type="monotone" dataKey="expenses" stroke="#f87171" strokeWidth={2} fill="url(#g2)" name="Expenses" />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Project Type Mix */}
        <Card className="p-5 border-border bg-card">
          <p className="text-foreground mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>Revenue by Type</p>
          <p className="text-muted-foreground mb-4" style={{ fontSize: "12px" }}>Based on 2025 projects</p>
          <div className="flex justify-center mb-4">
            <PieChart width={160} height={160}>
              <Pie data={projectTypes} cx={75} cy={75} innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {projectTypes.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            </PieChart>
          </div>
          <div className="space-y-2">
            {projectTypes.map(p => (
              <div key={p.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  <span className="text-foreground" style={{ fontSize: "12px" }}>{p.name}</span>
                </div>
                <span className="text-muted-foreground" style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{p.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Clients */}
        <Card className="p-5 border-border bg-card">
          <p className="text-foreground mb-4" style={{ fontSize: "14px", fontWeight: 600 }}>Top Clients by Revenue</p>
          <div className="space-y-3">
            {clientRevenue.map((c, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-foreground" style={{ fontSize: "12px", fontWeight: 500 }}>{c.client}</span>
                  <span className="text-foreground" style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>${(c.revenue / 1000).toFixed(0)}k</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(c.revenue / 28000) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Task Completion */}
        <Card className="p-5 border-border bg-card">
          <p className="text-foreground mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>Weekly Task Completion</p>
          <p className="text-muted-foreground mb-4" style={{ fontSize: "12px" }}>Completed vs assigned tasks</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={taskCompletion} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "8px", fontSize: "12px" }} />
              <Bar dataKey="total" fill="var(--muted)" radius={[3, 3, 0, 0]} name="Assigned" />
              <Bar dataKey="done" fill="#4f46e5" radius={[3, 3, 0, 0]} name="Completed" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Revenue Forecast */}
      <Card className="p-5 border-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Revenue Forecast</p>
            <p className="text-muted-foreground" style={{ fontSize: "12px" }}>AI-powered prediction based on pipeline and velocity</p>
          </div>
          <Badge className="bg-primary/10 text-primary border-0">AI Prediction</Badge>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {predictions.map(p => (
            <div key={p.month} className="p-4 rounded-lg bg-muted/30 border border-border text-center">
              <p className="text-muted-foreground" style={{ fontSize: "12px", fontWeight: 600 }}>{p.month} 2025</p>
              <p className="text-foreground mt-1" style={{ fontSize: "26px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>
                ${(p.projected / 1000).toFixed(1)}k
              </p>
              <p className="text-emerald-600 dark:text-emerald-400" style={{ fontSize: "12px" }}>Projected</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
