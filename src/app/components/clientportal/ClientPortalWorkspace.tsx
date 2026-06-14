import React, { useState } from "react";
import { 
  Zap, LayoutDashboard, Briefcase, FileText, CheckCircle2, AlertTriangle, Clock, 
  ArrowRight, Download, Send, MessageSquare, Star, Sparkles, UploadCloud, FileSearch, 
  UserCheck, ShieldCheck, HelpCircle, Activity, Calendar, FileMinus, ArrowUpRight, Check, X, ShieldAlert 
} from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Alert, AlertDescription } from "../ui/alert";

interface ClientPortalWorkspaceProps {
  onSignOut: () => void;
}

type Tab = 
  | "dashboard" 
  | "overview" 
  | "milestones" 
  | "deliverables" 
  | "documents" 
  | "approvals" 
  | "changes" 
  | "billing" 
  | "chat" 
  | "timeline" 
  | "handover";

export function ClientPortalWorkspace({ onSignOut }: ClientPortalWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [dark, setDark] = useState(false);

  // INTERACTIVE STATES
  // Deliverables approvals
  const [delivStatus, setDelivStatus] = useState<Record<string, string>>({
    "Mood Board Concepts": "Submitted",
    "Logo System Vectors": "Draft",
    "Brand Guidelines Draft": "Draft"
  });

  // Approvals items lists
  const [approvals, setApprovals] = useState([
    { id: "app-1", type: "Change Request", name: "Motion Brand Guidelines Addition", impact: "+$1,200, +1 week", status: "pending", desc: "Include full logo motion parameters and video animations guide in final deliverables package." },
    { id: "app-2", type: "Deliverable", name: "Logo Concepts v1 Direction Sheets", impact: "Visual identity phase gate", status: "pending", desc: "Approve selected moodboards vector drawings to finalize logo system vector exports." }
  ]);

  // Billing list
  const [invoices, setInvoices] = useState([
    { id: "INV-041", name: "Discovery Phase Deposit", amount: 3600, issued: "Jun 2", due: "Jun 10", status: "Paid" },
    { id: "INV-046", name: "Brand Strategy Milestone Complete", amount: 3600, issued: "Jun 12", due: "Jun 22", status: "Paid" },
    { id: "INV-049", name: "Visual Identity Phase Milestone Complete", amount: 4500, issued: "Jul 1", due: "Jul 15", status: "Pending" }
  ]);

  // Chat message logs
  const [messages, setMessages] = useState([
    { role: "freelancer", text: "Hi Sarah! I've loaded the strategy position matrices. Feel free to download deliverables or check timeline milestones.", time: "Yesterday, 3:12 PM", name: "Alex Kim" },
    { role: "client", text: "Thanks Alex. We are reviewing vectors today. I'll approve the logo milestone checklist once the board votes.", time: "Yesterday, 4:45 PM", name: "Sarah Chen" }
  ]);
  const [chatInput, setChatInput] = useState("");

  // Feedback states
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [recommendScore, setRecommendScore] = useState(10);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const toggleDark = () => {
    setDark(d => {
      document.documentElement.classList.toggle("dark", !d);
      return !d;
    });
  };

  // State handlers
  const handleApproveItem = (id: string, type: string, name: string) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: "approved" } : a));
    
    // Auto-update deliverables or invoice if associated
    if (type === "Deliverable") {
      setDelivStatus(prev => ({ ...prev, [name]: "Approved" }));
    }
    alert(`Success: Approved "${name}" successfully! Documentation logs updated under /project-docs.`);
  };

  const handleRejectItem = (id: string, type: string, name: string) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: "rejected" } : a));
    alert(`Change Request rejected: "${name}".`);
  };

  const handlePayInvoice = (id: string) => {
    setInvoices(prev => prev.map(i => i.id === id ? { ...i, status: "Paid" } : i));
    alert(`Payment processed successfully for Invoice ${id}! Transaction logged in Stripe sandbox.`);
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, { role: "client", text: chatInput, time: "Just now", name: "Sarah Chen" }]);
    setChatInput("");
    // Simulate auto freelancer response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "freelancer", text: "Got it! Thanks for the details. I will review the updates tomorrow morning.", time: "Just now", name: "Alex Kim" }]);
    }, 1200);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackSubmitted(true);
    alert("Thank you for your feedback! Ratings logged in our system history.");
  };

  return (
    <div className={`min-h-screen w-full flex flex-col bg-background text-foreground transition-colors duration-200 ${dark ? "dark" : ""}`} style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      
      {/* Client top nav */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-extrabold text-sm">
            FF
          </div>
          <div className="text-left">
            <span className="text-sm font-bold text-foreground block leading-tight">Meridian Co. Portal</span>
            <span className="text-[10px] text-muted-foreground">Collaboration Node · Alex Kim Studio</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden xl:flex items-center gap-1">
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "overview", label: "Project Info", icon: Briefcase },
            { id: "milestones", label: "Milestones", icon: Calendar },
            { id: "deliverables", label: "Deliverables", icon: CheckCircle2 },
            { id: "documents", label: "Files", icon: FileText },
            { id: "approvals", label: "Approvals", icon: UserCheck },
            { id: "changes", label: "Change Scope", icon: AlertTriangle },
            { id: "billing", label: "Payments", icon: FileText },
            { id: "chat", label: "Chat & Review", icon: MessageSquare },
            { id: "timeline", label: "Timeline", icon: Clock },
            { id: "handover", label: "Handover", icon: Zap },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as Tab)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Icon size={13} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Small screen navigation helper selector */}
        <div className="xl:hidden">
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value as Tab)}
            className="h-9 px-3 rounded-lg border border-border bg-muted/30 text-xs font-semibold outline-none"
          >
            <option value="dashboard">Dashboard</option>
            <option value="overview">Project Info</option>
            <option value="milestones">Milestones</option>
            <option value="deliverables">Deliverables</option>
            <option value="documents">Files</option>
            <option value="approvals">Approvals</option>
            <option value="changes">Change Scope</option>
            <option value="billing">Payments</option>
            <option value="chat">Chat & Review</option>
            <option value="timeline">Timeline</option>
            <option value="handover">Handover</option>
          </select>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          {/* Light/Dark Toggle */}
          <button onClick={toggleDark} className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>
          
          {/* Sign Out */}
          <button onClick={onSignOut} className="p-2 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-500 transition-colors" title="Sign Out of Portal">
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Main page content area */}
      <main className="flex-1 p-6 overflow-y-auto max-w-[1200px] mx-auto w-full space-y-6">

        {/* AI INSIGHTS BAR */}
        <Card className="p-4 border-l-4 border-l-primary bg-primary/5 border border-border flex items-center justify-between rounded-r-xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20 text-primary">
              <Sparkles size={16} className="animate-pulse" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold text-foreground">AI Client Intelligence Summary</h4>
              <p className="text-[10.5px] text-muted-foreground">
                This week 3 visual deliverables were completed. Project overall progress increased to **72%** (On Schedule). **Action item**: Next approval request is pending review.
              </p>
            </div>
          </div>
          <Badge className="bg-primary/20 text-primary border-primary/30 text-[9px] font-bold">AI Insight</Badge>
        </Card>

        {/* ACTIVE TAB RENDER */}
        
        {/* TABS 1: CLIENT DASHBOARD (Screen 2) */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Top Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
              {[
                { label: "Overall Progress", value: "72%", sub: "On Track", color: "text-emerald-500", icon: CheckCircle2 },
                { label: "Current Milestone", value: "Milestone 3", sub: "Visual Design", color: "text-primary", icon: Calendar },
                { label: "Upcoming Deadline", value: "July 8", sub: "Review target", color: "text-amber-500", icon: Clock },
                { label: "Pending Approval", value: approvals.filter(a => a.status === "pending").length + " Items", sub: "Requires Action", color: "text-red-500", icon: ShieldAlert },
                { label: "Outstanding Billing", value: "$4,500", sub: "Invoice Pending", color: "text-indigo-500", icon: FileText }
              ].map(card => (
                <Card key={card.label} className="p-4 border border-border bg-card">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider leading-tight">{card.label}</span>
                    <card.icon size={13} className={card.color} />
                  </div>
                  <p className="text-foreground mt-2 font-bold font-mono text-xl">{card.value}</p>
                  <p className="text-muted-foreground text-[10px]">{card.sub}</p>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Visual Project Health Indicator */}
              <Card className="p-5 border border-border bg-card space-y-4 text-center flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-foreground text-left">Project Health Status</h3>
                  <div className="relative w-36 h-36 mx-auto flex items-center justify-center my-4">
                    {/* Ring layout */}
                    <div className="absolute inset-0 rounded-full border-8 border-muted" />
                    <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent border-r-transparent animate-spin" style={{ animationDuration: "3s" }} />
                    <div className="text-center space-y-1">
                      <span className="text-emerald-500 font-extrabold text-2xl font-mono">ON TRACK</span>
                      <span className="text-[9px] text-muted-foreground block uppercase font-bold">Health Score: 94%</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-around pt-3 border-t border-border/60 text-xs">
                  {["On Track", "At Risk", "Delayed", "Completed"].map(st => (
                    <div key={st} className="flex flex-col items-center">
                      <span className={`w-2 h-2 rounded-full mb-1 ${st === "On Track" ? "bg-emerald-500" : st === "At Risk" ? "bg-amber-500" : st === "Delayed" ? "bg-red-500" : "bg-primary"}`} />
                      <span className="text-[9px] text-muted-foreground font-semibold">{st}</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Recent Activity Timeline */}
              <Card className="lg:col-span-2 p-5 border border-border bg-card space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-foreground">Recent Activity Timeline</h3>
                  <Badge variant="outline" className="text-[9px]">Activity Log</Badge>
                </div>
                <div className="relative border-l border-border pl-4 space-y-4 pt-1 ml-2">
                  {[
                    { time: "Yesterday, 3:12 PM", title: "Deliverable submitted for review", desc: "Alex Kim uploaded 'Logo Concepts v1 Direction Sheets'", tag: "Deliverable" },
                    { time: "Jun 22, 2026", title: "Milestone 2 Completed", desc: "Brand Strategy framework approved and locked", tag: "Milestone" },
                    { time: "Jun 22, 2026", title: "Invoice Paid", desc: "Stripe marked Invoice #INV-046 ($3,600) as PAID", tag: "Invoice" },
                    { time: "Jun 12, 2026", title: "New Deliverable Draft Added", desc: "Alex Kim shared 'Competitive Analysis Report'", tag: "File Upload" }
                  ].map((act, index) => (
                    <div key={index} className="relative">
                      {/* Timeline dot */}
                      <span className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-background" />
                      <p className="text-[9px] text-muted-foreground">{act.time}</p>
                      <h4 className="text-xs font-bold text-foreground mt-0.5">{act.title}</h4>
                      <p className="text-[11px] text-muted-foreground leading-normal mt-0.5">{act.desc}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* TABS 2: PROJECT OVERVIEW (Screen 3) */}
        {activeTab === "overview" && (
          <Card className="p-6 border border-border bg-card space-y-6 text-left">
            <div>
              <h2 className="text-foreground tracking-tight font-extrabold text-xl">Brand Refresh — Meridian Co.</h2>
              <p className="text-muted-foreground text-xs mt-1">Complete visual identity overhaul including logo redesign, brand positioning rules, and creative templates.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-border/60 py-5">
              {/* Timeline Info */}
              <div className="space-y-1.5">
                <h4 className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Project Timeline</h4>
                <p className="text-foreground text-sm font-semibold">Start: June 2, 2026</p>
                <p className="text-foreground text-sm font-semibold">End: July 28, 2026</p>
                <p className="text-[10px] text-primary font-bold bg-primary/10 px-2 py-0.5 rounded w-fit">8 Weeks Duration</p>
              </div>
              
              {/* Financial info */}
              <div className="space-y-1.5">
                <h4 className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Project Budget</h4>
                <p className="text-foreground text-sm font-semibold">Total Allocated: $18,000</p>
                <p className="text-foreground text-sm font-semibold">Total Spent: $7,200 (40%)</p>
                <p className="text-emerald-500 text-sm font-bold font-mono">Remaining: $10,800</p>
              </div>

              {/* Progress bars */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-bold text-foreground">
                  <span>Overall Completion Progress</span>
                  <span>72%</span>
                </div>
                <Progress value={72} className="h-2 rounded bg-muted" />
                <p className="text-[10px] text-muted-foreground">3 of 5 Milestones Completed Successfully</p>
              </div>
            </div>

            {/* AI Generated summary */}
            <div className="p-4 bg-muted/30 border border-border/80 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                <Sparkles size={14} className="text-primary" />
                <span>AI Project Context Executive Summary</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Meridian Co. Brand Refresh is currently **72% complete** and on track for the final target deadline of **July 28**. 
                Milestone 1 (Research) and Milestone 2 (Strategy) are fully completed, approved, and billed. The design concepts moodboard has been delivered and is currently under client review in the approvals gate. 
                Remaining budget sits at **$10,800 (60%)** which is healthy and sufficient to fund remaining asset layouts and guideline packages.
              </p>
            </div>
          </Card>
        )}

        {/* TABS 3: MILESTONES (Screen 4) */}
        {activeTab === "milestones" && (
          <div className="space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground mb-3">Project Milestones Log</h3>
            {[
              { name: "Milestone 1: Discovery & Research", desc: "Analyze B2B competitor visuals and conduct client audit interviews.", due: "Jun 10, 2026", status: "Completed", payment: "$3,600", active: false },
              { name: "Milestone 2: Brand Strategy Positionings", desc: "Lock brand message frameworks and value-add pillars.", due: "Jun 22, 2026", status: "Completed", payment: "$3,600", active: false },
              { name: "Milestone 3: Visual Identity Concept Designs", desc: "Draft three visual concept board layouts for logo selection.", due: "Jul 8, 2026", status: "In Progress", payment: "$4,500", active: true },
              { name: "Milestone 4: Guidelines Document Package", desc: "Format final Google font type setups and style manuals.", due: "Jul 18, 2026", status: "Not Started", payment: "$3,150", active: false },
              { name: "Milestone 5: Handover Handshake", desc: "Zip final vector files and present to board.", due: "Jul 28, 2026", status: "Not Started", payment: "$3,150", active: false }
            ].map((m, idx) => (
              <Card key={idx} className={`p-4 border ${m.active ? "border-primary bg-primary/5" : "border-border bg-card"} rounded-xl flex items-center justify-between gap-4`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-foreground">{m.name}</h4>
                    <Badge variant={m.status === "Completed" ? "secondary" : m.status === "In Progress" ? "destructive" : "outline"} className="text-[9px]">
                      {m.status}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{m.desc}</p>
                  <p className="text-[10px] text-muted-foreground font-semibold">Due: {m.due} · Payment Value: {m.payment}</p>
                </div>

                {m.active && (
                  <Button onClick={() => handleApproveItem("app-2", "Deliverable", "Logo Concepts v1 Direction Sheets")} className="bg-primary hover:bg-primary/90 text-white rounded-lg px-3.5 text-[10px] font-bold h-8 shrink-0">
                    Approve Milestone
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}

        {/* TABS 4: DELIVERABLES (Screen 5) */}
        {activeTab === "deliverables" && (
          <div className="space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground mb-3">Project Deliverables Hub</h3>
            <Card className="border border-border bg-card overflow-hidden">
              <div className="grid border-b border-border px-4 py-2.5 bg-muted/30 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr auto" }}>
                <div>Deliverable Name</div>
                <div>Status</div>
                <div>Version</div>
                <div>Upload Date</div>
                <div>Actions</div>
              </div>
              <div className="divide-y divide-border">
                {[
                  { name: "Competitive Landscape Report", desc: "PDF analysis deck", tag: "Approved", version: "v1.2", date: "Jun 9, 2026" },
                  { name: "Brand Strategy Framework Matrix", desc: "Positioning matrices", tag: "Approved", version: "v1.0", date: "Jun 22, 2026" },
                  { name: "Mood Board Concepts", desc: "Logo design moodboards", tag: delivStatus["Mood Board Concepts"], version: "v1.4", date: "Jul 2, 2026" },
                  { name: "Logo System Vectors", desc: "Complete high-res logos package", tag: delivStatus["Logo System Vectors"], version: "v0.1 (Draft)", date: "Jul 10, 2026" }
                ].map((d, index) => (
                  <div key={index} className="grid items-center px-4 py-3 hover:bg-muted/10 text-xs" style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr auto" }}>
                    <div>
                      <p className="font-semibold text-foreground">{d.name}</p>
                      <p className="text-[10px] text-muted-foreground">{d.desc}</p>
                    </div>
                    <div>
                      <Badge variant={d.tag === "Approved" ? "secondary" : d.tag === "Submitted" ? "destructive" : "outline"} className="text-[9px]">
                        {d.tag}
                      </Badge>
                    </div>
                    <span className="font-mono text-muted-foreground">{d.version}</span>
                    <span className="text-muted-foreground">{d.date}</span>
                    <div className="flex gap-1.5">
                      <Button variant="outline" className="h-7 px-2.5 text-[9px] rounded-lg border border-border bg-card" title="Download file">
                        <Download size={10} />
                      </Button>
                      {d.tag === "Submitted" && (
                        <Button onClick={() => handleApproveItem("app-2", "Deliverable", d.name)} className="h-7 px-2.5 text-[9px] rounded-lg bg-primary text-white hover:bg-primary/90">
                          Approve
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* TABS 5: DOCUMENT HUB (Screen 6) */}
        {activeTab === "documents" && (
          <div className="space-y-4 text-left">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-foreground">Central Document Hub</h3>
              <div className="relative w-44">
                <Input placeholder="Search documents..." className="h-8 pl-8 text-[11px] rounded-lg bg-muted/40 border border-border" />
                <FileSearch size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Category Filter panel */}
              <Card className="p-4 border border-border bg-card space-y-2.5 h-fit rounded-xl">
                <h4 className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Categories</h4>
                {["All Documents", "Proposals", "SOW Documents", "Contracts", "Meeting Notes", "Invoices", "Reports"].map((cat, idx) => (
                  <button key={idx} className={`w-full text-left text-xs font-semibold py-1.5 px-2.5 rounded-lg transition-colors block ${idx === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                    {cat}
                  </button>
                ))}
              </Card>

              {/* Document Lists Grid */}
              <div className="md:col-span-3 space-y-2.5">
                {[
                  { name: "Signed Design Agreement & Contract", cat: "Contracts", size: "2.4 MB", date: "Jun 2, 2026" },
                  { name: "Brand Overhaul Statement of Work", cat: "SOW Documents", size: "340 KB", date: "Jun 2, 2026" },
                  { name: "Competitor Research Analysis Report", cat: "Reports", size: "8.1 MB", date: "Jun 9, 2026" },
                  { name: "Discovery Phase Brief Notes", cat: "Meeting Notes", size: "120 KB", date: "Jun 5, 2026" },
                  { name: "Invoice #INV-041 (Receipt)", cat: "Invoices", size: "115 KB", date: "Jun 10, 2026" }
                ].map((doc, idx) => (
                  <Card key={idx} className="p-3.5 border border-border bg-card rounded-xl flex items-center justify-between gap-4 hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                        <FileText size={16} />
                      </div>
                      <div className="text-left space-y-0.5">
                        <h4 className="text-xs font-bold text-foreground leading-snug">{doc.name}</h4>
                        <p className="text-[10px] text-muted-foreground">Category: {doc.cat} · Size: {doc.size} · Uploaded {doc.date}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="h-8 px-3 text-[10px] rounded-lg border border-border bg-card flex items-center gap-1">
                      <Download size={11} /> Download
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TABS 6: APPROVAL CENTER (Screen 7) */}
        {activeTab === "approvals" && (
          <div className="space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground mb-3">Client Approval Center</h3>
            {approvals.filter(a => a.status === "pending").length === 0 ? (
              <Card className="p-12 text-center border border-dashed border-border bg-card rounded-xl space-y-2">
                <CheckCircle2 size={32} className="text-emerald-500 mx-auto" />
                <h4 className="text-xs font-bold text-foreground">Zero Approvals Pending</h4>
                <p className="text-[11px] text-muted-foreground">You are fully up to date! There are no active change requests or deliverables awaiting review.</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {approvals.map((app) => (
                  <Card key={app.id} className={`p-5 border ${app.status === "approved" ? "border-emerald-500/25 bg-emerald-500/5" : app.status === "rejected" ? "border-red-500/25 bg-red-500/5" : "border-border bg-card"} rounded-xl space-y-4`}>
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-[9px] font-bold text-primary border-primary/20 bg-primary/5 uppercase">{app.type}</Badge>
                          <h4 className="text-xs font-bold text-foreground">{app.name}</h4>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed mt-1">{app.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-extrabold text-foreground block font-mono">{app.impact}</span>
                        <span className="text-[10px] text-muted-foreground block">Project Impact</span>
                      </div>
                    </div>

                    {app.status === "pending" ? (
                      <div className="flex gap-2 pt-2 border-t border-border/60">
                        <Button 
                          onClick={() => handleApproveItem(app.id, app.type, app.name)}
                          className="bg-primary hover:bg-primary/90 text-white rounded-lg px-4 text-xs font-bold h-9"
                        >
                          Approve Action
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleRejectItem(app.id, app.type, app.name)}
                          className="h-9 px-4 text-xs font-bold rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
                        >
                          Reject
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => setActiveTab("chat")}
                          className="h-9 px-3 rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
                        >
                          <MessageSquare size={14} />
                        </Button>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-border/60 flex items-center gap-1.5 text-xs font-bold">
                        {app.status === "approved" ? (
                          <>
                            <CheckCircle2 size={13} className="text-emerald-500" />
                            <span className="text-emerald-600">Action approved successfully</span>
                          </>
                        ) : (
                          <>
                            <X size={13} className="text-red-500" />
                            <span className="text-red-500">Action declined</span>
                          </>
                        )}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TABS 7: CHANGE REQUESTS (Screen 8) */}
        {activeTab === "changes" && (
          <div className="space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground mb-3">Scope Change Request Board</h3>
            <Card className="p-5 border border-border bg-card rounded-2xl space-y-5">
              <div className="flex justify-between items-center">
                <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[9px] uppercase font-bold">Pending Client Action</Badge>
                <span className="text-[10px] text-muted-foreground font-mono">Reference ID: CR-002</span>
              </div>

              {/* Visual Comparison Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-3.5 border border-border bg-muted/20 rounded-xl space-y-2">
                  <h4 className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Original Design Scope</h4>
                  <p className="text-xs text-foreground font-semibold">Standard Static Guideline document package</p>
                  <p className="text-[10.5px] text-muted-foreground leading-normal">
                    Deliver a static 40-page Brand Guideline manual in PDF format outlining logo spacings, core color swatches, and standard typography layouts.
                  </p>
                </Card>

                <Card className="p-3.5 border border-primary/20 bg-primary/5 rounded-xl space-y-2">
                  <h4 className="text-[10px] text-primary uppercase font-bold tracking-wider">Requested Change Expansion</h4>
                  <p className="text-xs text-primary font-bold">Include Motion Brand Guidelines manual</p>
                  <p className="text-[10.5px] text-muted-foreground leading-normal">
                    Include full interactive vector animation guide detailing logo motion parameters, transitions timing guides, and supply 3 video intro assets.
                  </p>
                </Card>
              </div>

              {/* AI Impact Analysis */}
              <div className="p-4 bg-muted/30 border border-border rounded-xl space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                  <Sparkles size={14} className="text-primary" />
                  <span>AI Scope Impact & Feasibility Report</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-muted-foreground">Financial Adjustment:</span>
                    <strong className="text-emerald-500 font-mono block text-sm">+$1,200 (Design retainer extension)</strong>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Schedule Adjustment:</span>
                    <strong className="text-amber-500 block text-sm">+5 development days (Delivery shifts to Aug 2)</strong>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-1">
                <Button 
                  onClick={() => handleApproveItem("app-1", "Change Request", "Motion Brand Guidelines Addition")}
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 px-4 text-xs font-bold flex-1"
                >
                  Approve Scope Extension
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => handleRejectItem("app-1", "Change Request", "Motion Brand Guidelines Addition")}
                  className="h-10 px-4 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground flex-1"
                >
                  Decline Request
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setActiveTab("chat")}
                  className="h-10 px-4 rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground"
                >
                  Discuss Change
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* TABS 8: BILLING & INVOICES (Screen 9) */}
        {activeTab === "billing" && (
          <div className="space-y-4 text-left">
            <h3 className="text-sm font-bold text-foreground mb-3">Billing & Invoices Dashboard</h3>
            <Card className="border border-border bg-card overflow-hidden">
              <div className="grid border-b border-border px-4 py-2.5 bg-muted/30 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" style={{ gridTemplateColumns: "1fr 2fr 1fr 1.5fr auto" }}>
                <div>Invoice ID</div>
                <div>Milestone Description</div>
                <div>Amount</div>
                <div>Payment Status</div>
                <div>Action</div>
              </div>
              <div className="divide-y divide-border">
                {invoices.map((inv) => (
                  <div key={inv.id} className="grid items-center px-4 py-3.5 hover:bg-muted/10 text-xs" style={{ gridTemplateColumns: "1fr 2fr 1fr 1.5fr auto" }}>
                    <span className="font-mono font-bold text-foreground">{inv.id}</span>
                    <div>
                      <p className="font-semibold text-foreground">{inv.name}</p>
                      <p className="text-[10px] text-muted-foreground">Issued: {inv.issued} · Due: {inv.due}</p>
                    </div>
                    <span className="font-mono font-bold text-foreground">${inv.amount.toLocaleString()}</span>
                    <div>
                      <Badge variant={inv.status === "Paid" ? "secondary" : "outline"} className="text-[9px]">
                        {inv.status}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="h-8 px-2.5 text-[9px] rounded-lg border border-border bg-card" title="Download invoice pdf">
                        <Download size={10} />
                      </Button>
                      {inv.status === "Pending" && (
                        <Button onClick={() => handlePayInvoice(inv.id)} className="h-8 px-3 text-[10px] rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
                          Pay Now
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* TABS 9: COMMUNICATION & FEEDBACK (Screen 10 & 12) */}
        {activeTab === "chat" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 text-left">
            {/* Chat thread panels */}
            <Card className="lg:col-span-2 p-5 border border-border bg-card flex flex-col h-[480px] rounded-2xl">
              <h3 className="text-xs font-bold text-foreground mb-4">Project Communications Desk</h3>
              
              {/* Message History logs */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex gap-3.5 ${m.role === "client" ? "justify-end" : "justify-start"}`}>
                    <div className="space-y-1 max-w-[70%]">
                      <div className="flex justify-between items-center text-[9px] text-muted-foreground gap-2">
                        <span className="font-bold">{m.name}</span>
                        <span>{m.time}</span>
                      </div>
                      <div className={`p-3 text-xs leading-normal rounded-xl ${m.role === "client" ? "bg-primary text-primary-foreground" : "bg-muted border border-border text-foreground"}`}>
                        {m.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendChat} className="flex gap-2 border-t border-border pt-3">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask Alex a question or type comment details..."
                  className="h-10 text-xs rounded-xl bg-input-background border border-border focus:ring-primary focus:border-primary flex-1"
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 px-4">
                  <Send size={14} />
                </Button>
              </form>
            </Card>

            {/* Testimonials and rating sheet (Screen 12) */}
            <Card className="p-5 border border-border bg-card rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-foreground">Feedback & Performance Reviews</h3>
                <p className="text-muted-foreground text-[11px] leading-normal">
                  Provide ratings, submit recommendations scorecards, and document testimonials for Alex Kim Consulting.
                </p>
              </div>

              {feedbackSubmitted ? (
                <div className="p-8 text-center space-y-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <CheckCircle2 size={24} className="text-emerald-500 mx-auto" />
                  <h4 className="text-xs font-bold text-foreground">Testimonial Submitted</h4>
                  <p className="text-[10px] text-muted-foreground">Your recommendation score has been logged successfully. Thank you!</p>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-3.5 pt-1">
                  {/* Star Rating select */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Experience Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-muted-foreground hover:text-amber-500 transition-colors"
                        >
                          <Star size={16} fill={star <= rating ? "var(--color-primary)" : "none"} className={star <= rating ? "text-primary" : "text-muted-foreground/60"} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recommendation Score Slider */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-semibold">
                      <span className="text-foreground/80">Net Promoter Recommendation Score</span>
                      <span className="text-primary font-bold font-mono">{recommendScore}/10</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={recommendScore}
                      onChange={(e) => setRecommendScore(Number(e.target.value))}
                      className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Text testimonial */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Write Testimonial Review</label>
                    <textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      placeholder="Share details of your experience working with Alex..."
                      className="w-full h-20 p-2.5 rounded-xl border border-border bg-input-background text-xs outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-9 text-xs font-semibold">
                    Submit Recommendation
                  </Button>
                </form>
              )}
            </Card>
          </div>
        )}

        {/* TABS 10: TIMELINE SCHEDULER (Screen 11) */}
        {activeTab === "timeline" && (
          <Card className="p-5 border border-border bg-card text-left space-y-5">
            <div>
              <h3 className="text-xs font-bold text-foreground">Interactive Project Timeline</h3>
              <p className="text-muted-foreground text-xs">Gantt schedule visualizing key deliverables, milestones checkpoints, and invoices.</p>
            </div>

            <div className="space-y-4 border-t border-border/60 pt-4">
              {[
                { name: "Discovery & Research Phase", duration: "12 days", offset: 0, width: 20, status: "completed", type: "Milestone" },
                { name: "Competitor Research Analysis Report", duration: "1 deliverable", offset: 10, width: 15, status: "completed", type: "Deliverable" },
                { name: "Brand Strategy Positions Phase", duration: "15 days", offset: 20, width: 25, status: "completed", type: "Milestone" },
                { name: "Logo System Design Explorations", duration: "Active focus", offset: 45, width: 30, status: "in-progress", type: "Deliverable" },
                { name: "Milestone 4: Guideline Docs package", duration: "10 days", offset: 75, width: 15, status: "pending", type: "Milestone" },
                { name: "Final Handover Handshake complete", duration: "Close gate", offset: 90, width: 10, status: "pending", type: "Milestone" }
              ].map((row, i) => (
                <div key={i} className="flex items-center gap-4 text-xs">
                  <div className="w-56 shrink-0">
                    <span className="text-[9px] font-bold text-primary bg-primary/10 px-1.5 py-0.25 rounded uppercase mr-1.5">{row.type}</span>
                    <span className="font-semibold text-foreground">{row.name}</span>
                  </div>
                  <div className="flex-1 relative h-6 bg-muted/40 rounded border border-border/40 overflow-hidden">
                    <div
                      className={`absolute h-full rounded transition-all flex items-center px-2 text-white font-bold text-[9px] ${row.status === "completed" ? "bg-emerald-500" : row.status === "in-progress" ? "bg-primary animate-pulse" : "bg-muted-foreground/35"}`}
                      style={{ left: `${row.offset}%`, width: `${row.width}%` }}
                    >
                      {row.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-3 border-t border-border/60">
              {[{ color: "bg-emerald-500", label: "Completed Gates" }, { color: "bg-primary", label: "Active Operations" }, { color: "bg-muted-foreground/35", label: "Future Schedules" }].map(leg => (
                <div key={leg.label} className="flex items-center gap-1.5 text-[10px]">
                  <div className={`w-2.5 h-2.5 rounded ${leg.color}`} />
                  <span className="text-muted-foreground font-semibold">{leg.label}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* TABS 11: HANDOVER & CLOSURE (Screen 13) */}
        {activeTab === "handover" && (
          <Card className="p-6 border border-border bg-card text-center space-y-6">
            <div className="relative mx-auto w-16 h-16 flex items-center justify-center text-primary bg-primary/10 rounded-full animate-bounce">
              <Zap size={28} />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h2 className="text-foreground tracking-tight font-extrabold text-xl">Project Completed Successfully!</h2>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Alex Kim Consulting has finalized all deliverables under the Brand Refresh scope. Thank you for a successful partnership!
              </p>
            </div>

            {/* Final Project Metrics Summary */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-left max-w-2xl mx-auto">
              {[
                { label: "Total Deliverables", value: "8 assets" },
                { label: "Total Milestones", value: "5 completed" },
                { label: "Project Duration", value: "56 days" },
                { label: "Final Cost", value: "$18,000" }
              ].map(met => (
                <div key={met.label} className="p-3 border border-border bg-muted/20 rounded-xl text-center">
                  <span className="text-[9px] text-muted-foreground font-bold block uppercase">{met.label}</span>
                  <strong className="text-foreground text-sm block mt-1 font-mono">{met.value}</strong>
                </div>
              ))}
            </div>

            {/* Handover Download Card */}
            <Card className="p-5 border border-primary/20 bg-primary/5 max-w-xl mx-auto space-y-4 rounded-2xl text-left">
              <div>
                <h4 className="text-xs font-bold text-primary flex items-center gap-1">
                  <Download size={13} /> Complete Handover Archive Package
                </h4>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal">
                  Download the final compiled bundle including vector SVG source files, PDF brand guide documentation, corporate slide templates, and access credentials.
                </p>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={() => alert("Downloading complete project handover archive ZIP...")}
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 px-4 text-xs font-bold flex-1 flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
                >
                  <Download size={14} /> Download Project Archive
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setActiveTab("chat")}
                  className="h-10 px-4 rounded-xl border border-primary/20 bg-card text-primary font-bold hover:bg-primary/5"
                >
                  Leave Testimonial Review
                </Button>
              </div>
            </Card>

            <div className="text-center pt-2">
              <button 
                onClick={() => alert("Redirecting to project creator wizard...")}
                className="text-primary hover:underline text-xs font-bold"
              >
                ⚡ Start a New Project Engagement with Alex Kim
              </button>
            </div>
          </Card>
        )}

      </main>
    </div>
  );
}
