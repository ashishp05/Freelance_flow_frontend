import { useState } from "react";
import { ArrowLeft, CheckCircle2, Circle, Clock, DollarSign, FileText, AlertTriangle, Plus, ChevronDown, ExternalLink, Sparkles, Download, Send } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { AIContextModal } from "./AIContextModal";

const project = {
  id: 1,
  name: "Brand Refresh",
  client: "Meridian Co.",
  clientContact: "Sarah Chen, Creative Director",
  status: "In Progress",
  health: "on-track",
  progress: 72,
  budget: 18000,
  spent: 13200,
  startDate: "2025-06-02",
  dueDate: "2025-07-28",
  description: "Complete visual identity overhaul including logo redesign, brand guide, marketing collateral, and digital asset library.",
};

const milestones = [
  { id: 1, name: "Discovery & Research", due: "Jun 10", status: "done", payment: 3600, tasks: 5, doneTasks: 5 },
  { id: 2, name: "Brand Strategy", due: "Jun 22", status: "done", payment: 3600, tasks: 4, doneTasks: 4 },
  { id: 3, name: "Visual Identity Design", due: "Jul 8", status: "in-progress", payment: 4500, tasks: 8, doneTasks: 6 },
  { id: 4, name: "Brand Guide Document", due: "Jul 18", status: "pending", payment: 3150, tasks: 5, doneTasks: 0 },
  { id: 5, name: "Final Delivery", due: "Jul 28", status: "pending", payment: 3150, tasks: 3, doneTasks: 0 },
];

const tasks = [
  { id: 1, title: "Competitive landscape analysis", milestone: "Discovery", status: "done", due: "Jun 8", assignee: "Alex K." },
  { id: 2, title: "Client brand audit interview", milestone: "Discovery", status: "done", due: "Jun 9", assignee: "Alex K." },
  { id: 3, title: "Mood board creation (3 directions)", milestone: "Visual Identity", status: "done", due: "Jun 30", assignee: "Alex K." },
  { id: 4, title: "Logo concepts — direction A", milestone: "Visual Identity", status: "done", due: "Jul 2", assignee: "Alex K." },
  { id: 5, title: "Logo concepts — direction B", milestone: "Visual Identity", status: "done", due: "Jul 2", assignee: "Alex K." },
  { id: 6, title: "Client review & feedback session", milestone: "Visual Identity", status: "in-progress", due: "Jul 8", assignee: "Alex K." },
  { id: 7, title: "Logo refinements (selected direction)", milestone: "Visual Identity", status: "pending", due: "Jul 12", assignee: "Alex K." },
  { id: 8, title: "Color palette & typography system", milestone: "Visual Identity", status: "pending", due: "Jul 14", assignee: "Alex K." },
];

const documents = [
  { name: "Brand Brief (Client)", type: "PDF", size: "2.4 MB", date: "Jun 2", tag: "Client Doc" },
  { name: "Discovery Call Notes", type: "AI Summary", size: "—", date: "Jun 5", tag: "AI Generated" },
  { name: "Competitive Analysis", type: "Slides", size: "8.1 MB", date: "Jun 9", tag: "Deliverable" },
  { name: "Statement of Work", type: "PDF", size: "340 KB", date: "Jun 2", tag: "AI Generated" },
  { name: "Logo Concepts v1", type: "Figma", size: "—", date: "Jul 2", tag: "Deliverable" },
  { name: "Invoice #INV-041", type: "PDF", size: "120 KB", date: "Jun 22", tag: "Invoice" },
];

const changeRequests = [
  { id: "CR-001", title: "Add 2 additional logo variations", impact: "+$800", status: "approved", date: "Jun 28" },
  { id: "CR-002", title: "Include motion brand guidelines", impact: "+$1,200", status: "pending", date: "Jul 5" },
];

const ganttData = [
  { name: "Discovery & Research", start: 0, duration: 12, phase: "done" },
  { name: "Brand Strategy", start: 10, duration: 15, phase: "done" },
  { name: "Visual Identity", start: 22, duration: 20, phase: "in-progress" },
  { name: "Brand Guide", start: 40, duration: 12, phase: "pending" },
  { name: "Final Delivery", start: 50, duration: 6, phase: "pending" },
];

const statusStyle: Record<string, string> = {
  done: "text-emerald-600 dark:text-emerald-400",
  "in-progress": "text-indigo-600 dark:text-indigo-400",
  pending: "text-muted-foreground",
};

const statusIcon: Record<string, typeof CheckCircle2> = {
  done: CheckCircle2,
  "in-progress": Clock,
  pending: Circle,
};

export function ProjectDetail({ projectId, onBack }: { projectId: number; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  const handleExecuteAI = (prompt: string, goal: string, formValues: any) => {
    setIsAIModalOpen(false);
    alert(`AI Action executed successfully!\nGoal: ${goal}\nPrompt compiled dynamically using context.\nDocumentation logged under /project-docs.`);
  };

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-foreground" style={{ fontSize: "20px", fontWeight: 600 }}>{project.name}</h1>
            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border-0">On Track</Badge>
          </div>
          <p className="text-muted-foreground" style={{ fontSize: "13px" }}>{project.client} · {project.clientContact}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" style={{ fontSize: "13px" }}>
            <ExternalLink size={13} /> Client Portal
          </Button>
          <Button onClick={() => setIsAIModalOpen(true)} variant="outline" className="gap-2" style={{ fontSize: "13px" }}>
            <Sparkles size={13} /> AI Actions
          </Button>
          <Button className="bg-primary text-primary-foreground gap-2" style={{ fontSize: "13px" }}>
            <Send size={13} /> Send Update
          </Button>
        </div>
      </div>

      <AIContextModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        initialGoal="Generate SOW"
        onExecute={handleExecuteAI}
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: "Budget", value: `$${project.budget.toLocaleString()}`, sub: `$${project.spent.toLocaleString()} spent`, icon: DollarSign },
          { label: "Timeline", value: "56 days", sub: `Due ${new Date(project.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`, icon: Clock },
          { label: "Tasks", value: "13/25", sub: "52% complete", icon: CheckCircle2 },
          { label: "Invoiced", value: "$7,200", sub: "$10,800 remaining", icon: FileText },
        ].map(s => (
          <Card key={s.label} className="p-4 border-border bg-card">
            <div className="flex items-center gap-2 mb-2">
              <s.icon size={13} className="text-primary" />
              <span className="text-muted-foreground" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{s.label}</span>
            </div>
            <p className="text-foreground" style={{ fontSize: "20px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</p>
            <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{s.sub}</p>
          </Card>
        ))}
      </div>

      {/* Progress Bar */}
      <Card className="p-4 border-border bg-card">
        <div className="flex justify-between items-center mb-2">
          <span className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>Overall Progress</span>
          <span className="text-primary" style={{ fontSize: "13px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{project.progress}%</span>
        </div>
        <Progress value={project.progress} className="h-2" />
        <div className="flex justify-between mt-2">
          <span className="text-muted-foreground" style={{ fontSize: "11px" }}>Started Jun 2</span>
          <span className="text-muted-foreground" style={{ fontSize: "11px" }}>Due Jul 28</span>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-muted">
          {["overview", "tasks", "gantt", "documents", "changes"].map(t => (
            <TabsTrigger key={t} value={t} className="capitalize" style={{ fontSize: "13px" }}>{t === "changes" ? "Change Requests" : t}</TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Milestones */}
            <Card className="p-5 border-border bg-card">
              <h3 className="text-foreground mb-4" style={{ fontSize: "14px", fontWeight: 600 }}>Milestones & Payments</h3>
              <div className="space-y-3">
                {milestones.map(m => {
                  const Icon = statusIcon[m.status];
                  return (
                    <div key={m.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                      <Icon size={15} className={statusStyle[m.status]} />
                      <div className="flex-1">
                        <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{m.name}</p>
                        <p className="text-muted-foreground" style={{ fontSize: "11px" }}>Due {m.due} · {m.doneTasks}/{m.tasks} tasks</p>
                      </div>
                      <div className="text-right">
                        <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>${m.payment.toLocaleString()}</p>
                        <Badge variant={m.status === "done" ? "secondary" : "outline"} style={{ fontSize: "10px" }}>
                          {m.status === "done" ? "Paid" : m.status === "in-progress" ? "Active" : "Upcoming"}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* AI Insights + Change Requests */}
            <div className="space-y-4">
              <Card className="p-5 border-border bg-card">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={14} className="text-primary" />
                  <h3 className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>AI Project Intelligence</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { emoji: "⏱️", text: "At current velocity, you'll complete by Jul 24 — 4 days ahead of schedule." },
                    { emoji: "💰", text: "Budget utilization is 73%. Remaining $4,800 covers estimated scope." },
                    { emoji: "⚠️", text: "Motion guidelines CR-002 pending — approve or reject before milestone 4 begins." },
                    { emoji: "📋", text: "Draft final handover package now to save time at project closure." },
                  ].map((i, idx) => (
                    <div key={idx} className="flex gap-2.5">
                      <span style={{ fontSize: "14px" }}>{i.emoji}</span>
                      <p className="text-foreground" style={{ fontSize: "12px", lineHeight: "1.6" }}>{i.text}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-5 border-border bg-card">
                <h3 className="text-foreground mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>Change Requests</h3>
                {changeRequests.map(cr => (
                  <div key={cr.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-foreground" style={{ fontSize: "13px" }}>{cr.title}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{cr.id} · {cr.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-600 dark:text-emerald-400" style={{ fontSize: "13px", fontWeight: 600 }}>{cr.impact}</p>
                      <Badge variant={cr.status === "approved" ? "secondary" : "outline"} style={{ fontSize: "10px" }}>{cr.status}</Badge>
                    </div>
                  </div>
                ))}
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="mt-4">
          <Card className="border-border bg-card overflow-hidden">
            <div className="divide-y divide-border">
              {tasks.map(t => {
                const Icon = statusIcon[t.status];
                return (
                  <div key={t.id} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/20 transition-colors">
                    <Icon size={15} className={statusStyle[t.status]} />
                    <div className="flex-1">
                      <p className="text-foreground" style={{ fontSize: "13px", fontWeight: t.status !== "done" ? 500 : 400, textDecoration: t.status === "done" ? "line-through" : "none", color: t.status === "done" ? "var(--muted-foreground)" : "" }}>
                        {t.title}
                      </p>
                      <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{t.milestone}</p>
                    </div>
                    <span className="text-muted-foreground" style={{ fontSize: "12px" }}>Due {t.due}</span>
                    <span className="text-muted-foreground" style={{ fontSize: "12px" }}>{t.assignee}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="gantt" className="mt-4">
          <Card className="p-6 border-border bg-card">
            <h3 className="text-foreground mb-5" style={{ fontSize: "14px", fontWeight: 600 }}>Project Timeline</h3>
            <div className="space-y-3">
              {ganttData.map((row, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-44 shrink-0">
                    <p className="text-foreground" style={{ fontSize: "12px", fontWeight: 500 }}>{row.name}</p>
                  </div>
                  <div className="flex-1 relative h-7 bg-muted rounded">
                    <div
                      className={`absolute h-full rounded transition-all ${row.phase === "done" ? "bg-emerald-500" : row.phase === "in-progress" ? "bg-primary" : "bg-muted-foreground/20"}`}
                      style={{ left: `${row.start * (100 / 56)}%`, width: `${row.duration * (100 / 56)}%` }}
                    >
                      {row.phase !== "pending" && (
                        <span className="absolute inset-0 flex items-center px-2 text-white" style={{ fontSize: "10px", fontWeight: 600 }}>
                          {row.duration}d
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-5">
              {[{ color: "bg-emerald-500", label: "Complete" }, { color: "bg-primary", label: "In Progress" }, { color: "bg-muted-foreground/20", label: "Upcoming" }].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded ${l.color}`} />
                  <span className="text-muted-foreground" style={{ fontSize: "11px" }}>{l.label}</span>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-4">
          <Card className="border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Project Documents</p>
              <Button className="bg-primary text-primary-foreground gap-1.5" style={{ fontSize: "12px" }}>
                <Plus size={12} /> Upload
              </Button>
            </div>
            <div className="divide-y divide-border">
              {documents.map((d, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3 hover:bg-muted/20 transition-colors">
                  <FileText size={15} className="text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{d.name}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{d.type} · {d.size} · {d.date}</p>
                  </div>
                  <Badge variant="secondary" style={{ fontSize: "10px" }}>{d.tag}</Badge>
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Download size={14} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="changes" className="mt-4 space-y-3">
          {changeRequests.map(cr => (
            <Card key={cr.id} className="p-5 border-border bg-card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground mb-1" style={{ fontSize: "11px", fontFamily: "'JetBrains Mono', monospace" }}>{cr.id}</p>
                  <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 500 }}>{cr.title}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "12px" }}>Requested {cr.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600 dark:text-emerald-400" style={{ fontSize: "18px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{cr.impact}</p>
                  <Badge variant={cr.status === "approved" ? "secondary" : "outline"}>{cr.status}</Badge>
                </div>
              </div>
              {cr.status === "pending" && (
                <div className="flex gap-2 mt-4">
                  <Button className="bg-primary text-primary-foreground" style={{ fontSize: "13px" }}>Approve</Button>
                  <Button variant="outline" style={{ fontSize: "13px" }}>Decline</Button>
                </div>
              )}
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
