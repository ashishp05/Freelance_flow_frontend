import { useState } from "react";
import { Search, Filter, Plus, MoreHorizontal, Calendar, DollarSign, Users, ChevronRight, GripVertical, CheckCircle2, AlertTriangle, AlertCircle, Circle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";

const allProjects = [
  { id: 1, name: "Brand Refresh", client: "Meridian Co.", status: "on-track", phase: "In Progress", progress: 72, budget: 18000, spent: 13200, due: "2025-07-28", tags: ["Design", "Branding"], tasks: { done: 18, total: 25 }, health: "green" },
  { id: 2, name: "E-commerce Platform", client: "Nuvora Labs", status: "at-risk", phase: "In Progress", progress: 45, budget: 42000, spent: 22100, due: "2025-07-15", tags: ["Dev", "UX"], tasks: { done: 9, total: 20 }, health: "yellow" },
  { id: 3, name: "Mobile App MVP", client: "Solis Ventures", status: "on-track", phase: "Review", progress: 89, budget: 28000, spent: 25400, due: "2025-08-05", tags: ["Dev", "Mobile"], tasks: { done: 22, total: 25 }, health: "green" },
  { id: 4, name: "Dashboard Redesign", client: "Arca Systems", status: "overdue", phase: "Blocked", progress: 30, budget: 9500, spent: 6800, due: "2025-07-01", tags: ["Design"], tasks: { done: 6, total: 20 }, health: "red" },
  { id: 5, name: "SEO & Content Strategy", client: "Bloom Digital", status: "on-track", phase: "In Progress", progress: 60, budget: 7200, spent: 3900, due: "2025-08-20", tags: ["Marketing"], tasks: { done: 12, total: 20 }, health: "green" },
  { id: 6, name: "CRM Integration", client: "Vertex Corp.", status: "on-track", phase: "Planning", progress: 15, budget: 22000, spent: 3300, due: "2025-09-10", tags: ["Dev", "Integration"], tasks: { done: 3, total: 20 }, health: "green" },
];

const kanbanColumns = [
  { id: "planning", label: "Planning", color: "bg-slate-400", count: 2 },
  { id: "in-progress", label: "In Progress", color: "bg-indigo-500", count: 3 },
  { id: "review", label: "Review", color: "bg-amber-500", count: 2 },
  { id: "done", label: "Done", color: "bg-emerald-500", count: 4 },
];

const kanbanCards: Record<string, { id: number; title: string; client: string; due: string; priority: string; assignee: string }[]> = {
  planning: [
    { id: 6, title: "CRM Integration", client: "Vertex Corp.", due: "Sep 10", priority: "medium", assignee: "AK" },
    { id: 7, title: "API Documentation", client: "Nexo Labs", due: "Sep 20", priority: "low", assignee: "SR" },
  ],
  "in-progress": [
    { id: 1, title: "Brand Refresh", client: "Meridian Co.", due: "Jul 28", priority: "high", assignee: "AK" },
    { id: 2, title: "E-commerce Platform", client: "Nuvora Labs", due: "Jul 15", priority: "urgent", assignee: "AK" },
    { id: 5, title: "SEO & Content Strategy", client: "Bloom Digital", due: "Aug 20", priority: "medium", assignee: "SR" },
  ],
  review: [
    { id: 3, title: "Mobile App MVP", client: "Solis Ventures", due: "Aug 5", priority: "high", assignee: "AK" },
    { id: 8, title: "Landing Page", client: "Prism Co.", due: "Jul 22", priority: "medium", assignee: "MT" },
  ],
  done: [
    { id: 9, title: "Logo Design", client: "Folio Inc.", due: "Jun 30", priority: "low", assignee: "AK" },
    { id: 10, title: "Pitch Deck", client: "Arc Capital", due: "Jun 15", priority: "high", assignee: "AK" },
    { id: 11, title: "Brand Guide", client: "Folio Inc.", due: "Jun 25", priority: "medium", assignee: "SR" },
    { id: 12, title: "Social Kit", client: "Bloom Digital", due: "Jun 28", priority: "low", assignee: "MT" },
  ],
};

const priorityColors: Record<string, string> = {
  urgent: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-400",
  medium: "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400",
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
};

const healthIcons: Record<string, { icon: typeof CheckCircle2; cls: string }> = {
  green: { icon: CheckCircle2, cls: "text-emerald-500" },
  yellow: { icon: AlertTriangle, cls: "text-amber-500" },
  red: { icon: AlertCircle, cls: "text-red-500" },
};

export function Projects({ onNavigate }: { onNavigate: (page: string, projectId?: number) => void }) {
  const [view, setView] = useState<"list" | "kanban">("list");
  const [search, setSearch] = useState("");

  const filtered = allProjects.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.client.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-5 max-w-[1600px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>Projects</h1>
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Manage all your client projects in one place</p>
        </div>
        <Button onClick={() => onNavigate("new-project")} className="bg-primary text-primary-foreground gap-2">
          <Plus size={15} /> New Project
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="pl-9" style={{ fontSize: "13px" }} />
        </div>
        <Button variant="outline" className="gap-2" style={{ fontSize: "13px" }}>
          <Filter size={13} /> Filter
        </Button>
        <div className="flex rounded-lg border border-border overflow-hidden ml-auto">
          {(["list", "kanban"] as const).map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 capitalize transition-colors ${view === v ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`} style={{ fontSize: "13px" }}>
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "list" ? (
        /* List View */
        <Card className="border-border bg-card overflow-hidden">
          <div className="grid border-b border-border px-4 py-2.5" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr auto", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            {["Project", "Client", "Status", "Progress", "Budget", "Due", ""].map(h => (
              <div key={h} className="text-muted-foreground">{h}</div>
            ))}
          </div>
          <div className="divide-y divide-border">
            {filtered.map(p => {
              const { icon: HIcon, cls } = healthIcons[p.health];
              return (
                <div key={p.id} className="grid items-center px-4 py-3 hover:bg-muted/20 cursor-pointer transition-colors" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr auto" }} onClick={() => onNavigate("project-detail", p.id)}>
                  <div className="flex items-center gap-2">
                    <HIcon size={13} className={cls} />
                    <div>
                      <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{p.name}</p>
                      <div className="flex gap-1 mt-0.5">
                        {p.tags.map(t => <span key={t} className="text-muted-foreground" style={{ fontSize: "10px" }}>{t}</span>)}
                      </div>
                    </div>
                  </div>
                  <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{p.client}</span>
                  <Badge variant={p.status === "on-track" ? "secondary" : "destructive"} style={{ fontSize: "11px", width: "fit-content" }}>
                    {p.phase}
                  </Badge>
                  <div className="flex items-center gap-2 pr-6">
                    <Progress value={p.progress} className="h-1.5 flex-1" />
                    <span className="text-muted-foreground shrink-0" style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{p.progress}%</span>
                  </div>
                  <div>
                    <p className="text-foreground" style={{ fontSize: "13px", fontFamily: "'JetBrains Mono', monospace" }}>${(p.spent / 1000).toFixed(1)}k / ${(p.budget / 1000).toFixed(0)}k</p>
                  </div>
                  <span className="text-muted-foreground" style={{ fontSize: "13px" }}>{new Date(p.due).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  <button className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground">
                    <MoreHorizontal size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        /* Kanban View */
        <div className="grid grid-cols-4 gap-4">
          {kanbanColumns.map(col => (
            <div key={col.id} className="space-y-3">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${col.color}`} />
                <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 600 }}>{col.label}</span>
                <span className="text-muted-foreground ml-auto" style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace" }}>{col.count}</span>
              </div>
              <div className="space-y-2">
                {(kanbanCards[col.id] || []).map(card => (
                  <Card key={card.id} className="p-3 border-border bg-card cursor-pointer hover:border-primary/30 hover:-translate-y-0.5 transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{card.title}</p>
                      <GripVertical size={12} className="text-muted-foreground shrink-0 mt-0.5" />
                    </div>
                    <p className="text-muted-foreground mb-3" style={{ fontSize: "12px" }}>{card.client}</p>
                    <div className="flex items-center justify-between">
                      <Badge className={`text-xs px-1.5 py-0 ${priorityColors[card.priority]}`} variant="secondary">
                        {card.priority}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: "11px" }}>
                          <Calendar size={10} />
                          {card.due}
                        </div>
                        <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center" style={{ fontSize: "10px", fontWeight: 700 }}>
                          {card.assignee}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
                <button className="w-full py-2 rounded-lg border border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors flex items-center justify-center gap-1.5" style={{ fontSize: "12px" }}>
                  <Plus size={12} /> Add card
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
