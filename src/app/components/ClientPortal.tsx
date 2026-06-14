import { useState } from "react";
import { CheckCircle2, Clock, Circle, FileText, Download, MessageSquare, AlertCircle, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const clients = [
  { id: 1, name: "Meridian Co.", contact: "Sarah Chen", avatar: "SC", project: "Brand Refresh", progress: 72, status: "on-track", lastUpdate: "2 days ago", invoicesDue: 1 },
  { id: 2, name: "Solis Ventures", contact: "David Park", avatar: "DP", project: "Mobile App MVP", progress: 89, status: "on-track", lastUpdate: "Yesterday", invoicesDue: 1 },
  { id: 3, name: "Nuvora Labs", contact: "Priya Singh", avatar: "PS", project: "E-commerce Platform", progress: 45, status: "at-risk", lastUpdate: "3 days ago", invoicesDue: 1 },
  { id: 4, name: "Arca Systems", contact: "Tom Walsh", avatar: "TW", project: "Dashboard Redesign", progress: 30, status: "overdue", lastUpdate: "1 week ago", invoicesDue: 0 },
];

const updates = [
  { date: "Jul 7, 2025", title: "Milestone 3 Kickoff — Visual Identity Design", body: "We've completed discovery and brand strategy phases on time. This week we begin logo exploration across three distinct directions. Mood boards and initial concepts will be ready for your review by July 10th.", type: "milestone" },
  { date: "Jun 22, 2025", title: "Milestone 2 Complete — Brand Strategy Approved", body: "The brand positioning framework and messaging pillars have been finalized and approved. All deliverables for this milestone are attached. Invoice #INV-046 has been issued.", type: "completion" },
  { date: "Jun 5, 2025", title: "Discovery Phase Underway", body: "Kickoff meeting summary attached. We've completed the brand audit and competitive landscape analysis. Key insights from the research phase have been documented.", type: "update" },
];

const deliverables = [
  { name: "Competitive Analysis Report", status: "approved", date: "Jun 9", size: "8.1 MB" },
  { name: "Brand Strategy Framework", status: "approved", date: "Jun 22", size: "3.4 MB" },
  { name: "Mood Board — Direction A", status: "approved", date: "Jun 30", size: "12 MB" },
  { name: "Logo Concepts v1", status: "in-review", date: "Jul 2", size: "—" },
  { name: "Brand Guidelines Draft", status: "upcoming", date: "Jul 18", size: "—" },
];

const milestonePortal = [
  { name: "Discovery & Research", payment: 3600, status: "paid", date: "Jun 10" },
  { name: "Brand Strategy", payment: 3600, status: "paid", date: "Jun 22" },
  { name: "Visual Identity Design", payment: 4500, status: "active", date: "Jul 8" },
  { name: "Brand Guide Document", payment: 3150, status: "upcoming", date: "Jul 18" },
  { name: "Final Delivery", payment: 3150, status: "upcoming", date: "Jul 28" },
];

const statusBadge: Record<string, string> = {
  "on-track": "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
  "at-risk": "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  overdue: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
};

const deliverableStatus: Record<string, { icon: typeof CheckCircle2; cls: string; label: string }> = {
  approved: { icon: CheckCircle2, cls: "text-emerald-500", label: "Approved" },
  "in-review": { icon: Clock, cls: "text-amber-500", label: "In Review" },
  upcoming: { icon: Circle, cls: "text-muted-foreground", label: "Upcoming" },
};

export function ClientPortal({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [selected, setSelected] = useState(1);
  const client = clients.find(c => c.id === selected)!;

  return (
    <div className="p-6 space-y-5 max-w-[1400px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-foreground" style={{ fontSize: "22px", fontWeight: 600 }}>Client Portal</h1>
          <p className="text-muted-foreground" style={{ fontSize: "14px" }}>Manage client visibility, updates, and communication</p>
        </div>
        <Button onClick={() => onNavigate("client-workspace")} variant="outline" className="gap-2" style={{ fontSize: "13px" }}>
          <ExternalLink size={13} /> Preview Client View
        </Button>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Client List */}
        <div className="col-span-3 space-y-2">
          {clients.map(c => (
            <Card
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`p-4 cursor-pointer border transition-all ${selected === c.id ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/20"}`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center" style={{ fontSize: "11px", fontWeight: 700 }}>
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground truncate" style={{ fontSize: "13px", fontWeight: 500 }}>{c.name}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{c.contact}</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-2" style={{ fontSize: "11px" }}>{c.project}</p>
              <div className="flex items-center gap-2">
                <Progress value={c.progress} className="h-1 flex-1" />
                <span className="text-muted-foreground" style={{ fontSize: "10px", fontFamily: "'JetBrains Mono', monospace" }}>{c.progress}%</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className={`px-1.5 py-0.5 rounded text-xs ${statusBadge[c.status]}`} style={{ fontSize: "10px" }}>{c.status.replace("-", " ")}</span>
                {c.invoicesDue > 0 && <span className="text-amber-600 dark:text-amber-400" style={{ fontSize: "10px" }}>Invoice due</span>}
              </div>
            </Card>
          ))}
        </div>

        {/* Client Detail */}
        <div className="col-span-9">
          <Card className="border-border bg-card overflow-hidden">
            {/* Client Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center" style={{ fontWeight: 700 }}>
                  {client.avatar}
                </div>
                <div>
                  <p className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>{client.name}</p>
                  <p className="text-muted-foreground" style={{ fontSize: "13px" }}>{client.contact} · {client.project}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="gap-2" style={{ fontSize: "12px" }}>
                  <MessageSquare size={12} /> Message Client
                </Button>
                <Button className="bg-primary text-primary-foreground gap-2" style={{ fontSize: "12px" }}>
                  Send Update
                </Button>
              </div>
            </div>

            <Tabs defaultValue="overview" className="p-5">
              <TabsList className="mb-5">
                {["overview", "updates", "deliverables", "milestones"].map(t => (
                  <TabsTrigger key={t} value={t} className="capitalize" style={{ fontSize: "13px" }}>{t}</TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="overview">
                <div className="grid grid-cols-3 gap-4 mb-5">
                  {[
                    { label: "Project Progress", value: `${client.progress}%`, sub: "Overall completion" },
                    { label: "Last Update", value: client.lastUpdate, sub: "Sent to client" },
                    { label: "Budget Used", value: "73%", sub: "$13,200 of $18,000" },
                  ].map(s => (
                    <div key={s.label} className="p-4 rounded-lg bg-muted/30 border border-border">
                      <p className="text-muted-foreground" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{s.label}</p>
                      <p className="text-foreground mt-1" style={{ fontSize: "24px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "12px" }}>{s.sub}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={13} className="text-primary" />
                    <span className="text-primary" style={{ fontSize: "13px", fontWeight: 500 }}>Client Portal Preview</span>
                  </div>
                  <p className="text-foreground" style={{ fontSize: "13px", lineHeight: "1.7" }}>
                    <strong>{client.name}</strong> sees a clean, professional view of their project — progress, milestones, documents, invoices, and updates. They cannot see internal notes, profitability metrics, or other clients' information.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="updates">
                <div className="space-y-4">
                  {updates.map((u, i) => (
                    <div key={i} className="border-l-2 border-primary pl-4">
                      <p className="text-muted-foreground mb-1" style={{ fontSize: "11px" }}>{u.date}</p>
                      <p className="text-foreground mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>{u.title}</p>
                      <p className="text-muted-foreground" style={{ fontSize: "13px", lineHeight: "1.7" }}>{u.body}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="deliverables">
                <div className="space-y-2">
                  {deliverables.map((d, i) => {
                    const s = deliverableStatus[d.status];
                    return (
                      <div key={i} className="flex items-center gap-3 py-3 border-b border-border last:border-0">
                        <s.icon size={15} className={s.cls} />
                        <div className="flex-1">
                          <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{d.name}</p>
                          <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{d.date} · {d.size}</p>
                        </div>
                        <Badge variant="secondary" style={{ fontSize: "10px" }}>{s.label}</Badge>
                        {d.status !== "upcoming" && (
                          <button className="text-muted-foreground hover:text-foreground transition-colors">
                            <Download size={14} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="milestones">
                <div className="space-y-3">
                  {milestonePortal.map((m, i) => (
                    <div key={i} className="flex items-center gap-4 py-3 border-b border-border last:border-0">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center ${m.status === "paid" ? "bg-emerald-100 dark:bg-emerald-950/50" : m.status === "active" ? "bg-primary/10" : "bg-muted"}`}>
                        {m.status === "paid" ? <CheckCircle2 size={13} className="text-emerald-500" /> : m.status === "active" ? <Clock size={13} className="text-primary" /> : <Circle size={13} className="text-muted-foreground" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{m.name}</p>
                        <p className="text-muted-foreground" style={{ fontSize: "11px" }}>Due {m.date}</p>
                      </div>
                      <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>${m.payment.toLocaleString()}</p>
                      <Badge variant={m.status === "paid" ? "secondary" : "outline"} style={{ fontSize: "10px" }}>
                        {m.status === "paid" ? "Paid" : m.status === "active" ? "In Progress" : "Upcoming"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </div>
    </div>
  );
}
