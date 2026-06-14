import React, { useState, useEffect } from "react";
import {
  DollarSign, FileText, Plus, Download, Send, Search, Clock, CheckCircle2,
  AlertCircle, MoreHorizontal, Sparkles, Calendar, Trash2, ArrowRight, User,
  Settings, RefreshCw, BarChart2, TrendingUp, Mail, ShieldAlert, Check,
  Eye,
  Loader2
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

type InvoiceStatus = "Draft" | "Sent" | "Viewed" | "Paid" | "Partial Paid" | "Overdue" | "Cancelled";

interface InvoiceItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
  tax: number; // percentage
}

export function Invoices() {
  const [activeSubTab, setActiveSubTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // INVOICE DATABASE STATE
  const [invoiceList, setInvoiceList] = useState([
    { id: "INV-049", project: "Brand Refresh", client: "Meridian Co.", clientEmail: "sarah@meridian.com", amount: 4500, issued: "2026-07-01", due: "2026-07-15", status: "Sent" as InvoiceStatus, items: [{ description: "Visual Identity Design Milestone", qty: 1, rate: 4500, tax: 0 }] },
    { id: "INV-048", project: "Mobile App MVP", client: "Solis Ventures", clientEmail: "david@solis.com", amount: 8750, issued: "2026-06-28", due: "2026-07-12", status: "Overdue" as InvoiceStatus, items: [{ description: "Mobile App Wireframing", qty: 1, rate: 8750, tax: 0 }] },
    { id: "INV-047", project: "E-commerce Platform", client: "Nuvora Labs", clientEmail: "priya@nuvora.com", amount: 6200, issued: "2026-06-20", due: "2026-07-04", status: "Overdue" as InvoiceStatus, items: [{ description: "Database Integration Phase", qty: 1, rate: 6200, tax: 0 }] },
    { id: "INV-046", project: "Brand Refresh", client: "Meridian Co.", clientEmail: "sarah@meridian.com", amount: 3600, issued: "2026-06-12", due: "2026-06-22", status: "Paid" as InvoiceStatus, items: [{ description: "Brand Strategy Complete", qty: 1, rate: 3600, tax: 0 }] },
    { id: "INV-045", project: "Dashboard Redesign", client: "Arca Systems", clientEmail: "tom@arca.com", amount: 3150, issued: "2026-06-10", due: "2026-06-24", status: "Paid" as InvoiceStatus, items: [{ description: "UX Wireframes Feedback", qty: 1, rate: 3150, tax: 0 }] },
    { id: "INV-044", project: "Logo Design", client: "Folio Inc.", clientEmail: "jenny@folio.com", amount: 2400, issued: "2026-05-28", due: "2026-06-11", status: "Paid" as InvoiceStatus, items: [{ description: "Initial Logo Directions", qty: 1, rate: 2400, tax: 0 }] }
  ]);

  // Selected invoice for detail/pdf preview view
  const [selectedInvId, setSelectedInvId] = useState("INV-049");
  const selectedInvoice = invoiceList.find(i => i.id === selectedInvId) || invoiceList[0];

  // CREATE INVOICE STATE
  const [createStep, setCreateStep] = useState(1);
  const [newInvoice, setNewInvoice] = useState({
    client: "Meridian Co.",
    clientEmail: "sarah@meridian.com",
    project: "Brand Refresh",
    invoiceNo: "INV-050",
    issueDate: "2026-06-14",
    dueDate: "2026-06-28",
    currency: "USD",
    taxRate: 8,
    discountRate: 0,
    items: [
      { id: "1", description: "Design Consultation Retainer", qty: 10, rate: 150, tax: 8 }
    ] as InvoiceItem[]
  });

  // CREATE LINE ITEM FORM STATE
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemQty, setNewItemQty] = useState(1);
  const [newItemRate, setNewItemRate] = useState(100);

  // AI INVOICE GENERATOR INPUTS
  const [aiInputs, setAiInputs] = useState({
    projectName: "Meridian Co. Brand Refresh",
    clientName: "Sarah Chen",
    deliverables: "Mood Board Concepts, Typography Pairings, Social Templates",
    milestone: "Visual Identity Concept Designs",
    budget: "$18,000"
  });
  const [isAILoading, setIsAILoading] = useState(false);

  // EMAIL DISPATCHER STATE
  const [emailSubject, setEmailSubject] = useState("Invoice INV-049 from Alex Kim Studio");
  const [emailMessage, setEmailMessage] = useState("Hi Sarah,\n\nI've generated the milestone invoice INV-049 ($4,500) for the completion of the visual design concepts. You can view details or pay securely in your client portal.\n\nThank you,\nAlex");
  const [emailSuccess, setEmailSuccess] = useState(false);

  // REMINDER EMAIL TEMPLATES
  const [activeTemplate, setActiveTemplate] = useState("friendly");
  const templates: Record<string, { subject: string; body: string }> = {
    friendly: {
      subject: "Friendly Payment Reminder: Invoice INV-049 [Alex Kim Studio]",
      body: "Hi Sarah,\n\nHope you are well! This is just a friendly reminder that invoice INV-049 ($4,500) is due tomorrow. You can view the details and pay securely via Stripe in your client portal.\n\nBest,\nAlex"
    },
    today: {
      subject: "Action Required: Invoice INV-049 Due Today [Alex Kim Studio]",
      body: "Hi Sarah,\n\nI'm writing to let you know that invoice INV-049 ($4,500) is due today. Let me know if you have any questions regarding payment instructions.\n\nBest,\nAlex"
    },
    overdue: {
      subject: "Overdue Alert: Invoice INV-049 is past due [Alex Kim Studio]",
      body: "Hi Sarah,\n\nOur records show that invoice INV-049 ($4,500) is now past due. We would appreciate it if you could review the payment details and process it today. Let me know if you need any adjustments.\n\nBest,\nAlex"
    },
    final: {
      subject: "FINAL NOTICE: Overdue Payment Invoice INV-049 [Alex Kim Studio]",
      body: "Hi Sarah,\n\nThis is a final notice regarding invoice INV-049 ($4,500) which is now overdue. Please settle this payment immediately through the client portal to avoid project delays.\n\nRegards,\nAlex"
    }
  };

  useEffect(() => {
    // Keep email view updated when template selection changes
    if (templates[activeTemplate]) {
      setEmailSubject(templates[activeTemplate].subject);
      setEmailMessage(templates[activeTemplate].body);
    }
  }, [activeTemplate]);

  // RECURRING INVOICES
  const [recurringSubscriptions, setRecurringSubscriptions] = useState([
    { id: "SUB-001", client: "Solis Ventures", amount: 2500, freq: "Monthly", nextBilling: "2026-07-05", status: "Active" },
    { id: "SUB-002", client: "Nuvora Labs", amount: 1200, freq: "Weekly", nextBilling: "2026-06-21", status: "Active" },
    { id: "SUB-003", client: "Bloom Digital", amount: 4500, freq: "Quarterly", nextBilling: "2026-09-01", status: "Paused" }
  ]);

  // Dynamic calculations for create form
  const calcSubtotal = () => {
    return newInvoice.items.reduce((sum, item) => sum + (item.qty * item.rate), 0);
  };
  const calcTax = () => {
    return newInvoice.items.reduce((sum, item) => sum + (item.qty * item.rate * (item.tax / 100)), 0);
  };
  const calcDiscount = () => {
    return calcSubtotal() * (newInvoice.discountRate / 100);
  };
  const calcTotal = () => {
    return calcSubtotal() + calcTax() - calcDiscount();
  };

  // HANDLERS
  const handleAddLineItem = () => {
    if (!newItemDesc.trim()) return;
    const newItem: InvoiceItem = {
      id: Math.random().toString(),
      description: newItemDesc,
      qty: newItemQty,
      rate: newItemRate,
      tax: newInvoice.taxRate
    };
    setNewInvoice(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
    setNewItemDesc("");
    setNewItemQty(1);
    setNewItemRate(100);
  };

  const handleRemoveLineItem = (id: string) => {
    setNewInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const handleLaunchInvoice = () => {
    const totalAmount = calcTotal();
    const created: InvoiceStatus = "Sent";
    const newInvObj = {
      id: newInvoice.invoiceNo,
      project: newInvoice.project,
      client: newInvoice.client,
      clientEmail: newInvoice.clientEmail,
      amount: totalAmount,
      issued: newInvoice.issueDate,
      due: newInvoice.dueDate,
      status: created,
      items: newInvoice.items.map(i => ({ description: i.description, qty: i.qty, rate: i.rate, tax: i.tax }))
    };
    setInvoiceList(prev => [newInvObj, ...prev]);
    setSelectedInvId(newInvoice.invoiceNo);
    alert(`Success: Invoice ${newInvoice.invoiceNo} generated and sent!`);

    // Auto reset wizard
    setCreateStep(1);
    setNewInvoice(prev => ({
      ...prev,
      invoiceNo: "INV-" + (parseInt(prev.invoiceNo.split("-")[1]) + 1).toString(),
      items: [{ id: "1", description: "Design Consultation Retainer", qty: 10, rate: 150, tax: 8 }]
    }));
    setActiveSubTab("all");
  };

  const handleAIGenerateInvoice = () => {
    setIsAILoading(true);
    setTimeout(() => {
      setIsAILoading(false);
      // Prepopulate line items based on input SOW details
      setNewInvoice(prev => ({
        ...prev,
        project: aiInputs.projectName.split(" ")[1] || aiInputs.projectName,
        client: aiInputs.clientName,
        items: [
          { id: "ai-1", description: "Design Moodboards Concepts (Visual Identity)", qty: 1, rate: 1500, tax: 0 },
          { id: "ai-2", description: "Core Typography and Google Font Pairings", qty: 1, rate: 1000, tax: 0 },
          { id: "ai-3", description: "Responsive Social Media Template layouts", qty: 5, rate: 400, tax: 0 }
        ]
      }));
      setCreateStep(4);
      setActiveSubTab("create");
      alert("AI successfully generated invoice line items based on completed deliverables! Redirecting to line items step.");
    }, 1800);
  };

  const handleSendEmail = () => {
    setEmailSuccess(true);
    setTimeout(() => {
      setEmailSuccess(false);
      alert(`Email reminder sent successfully to ${selectedInvoice.clientEmail}!`);
    }, 1200);
  };

  const handleCancelSubscription = (id: string) => {
    setRecurringSubscriptions(prev => prev.map(s => s.id === id ? { ...s, status: "Cancelled" } : s));
  };

  // Filter List
  const filtered = invoiceList.filter(inv => {
    const matchSearch = inv.client.toLowerCase().includes(search.toLowerCase()) || inv.id.toLowerCase().includes(search.toLowerCase()) || inv.project.toLowerCase().includes(search.toLowerCase());
    const matchFilter = statusFilter === "all" || inv.status.toLowerCase() === statusFilter.toLowerCase();
    return matchSearch && matchFilter;
  });

  return (
    <div className="p-6 space-y-6 max-w-[1400px] mx-auto animate-fade-in text-left">
      {/* Module Title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-foreground font-bold tracking-tight" style={{ fontSize: "22px" }}>Financial Billing Console</h1>
          <p className="text-muted-foreground text-sm">Manage billing invoices, schedule client reminders, and track payments.</p>
        </div>

        {/* Reusable Action triggers */}
        <div className="flex gap-2">
          <Button
            onClick={() => setActiveSubTab("ai-generator")}
            className="bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 rounded-xl text-xs font-semibold h-9 flex items-center gap-1.5"
          >
            <Sparkles size={13} className="animate-pulse" /> AI Billing Assistant
          </Button>
          <Button
            onClick={() => { setActiveSubTab("create"); setCreateStep(1); }}
            className="bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold h-9 flex items-center gap-1.5 shadow-lg shadow-primary/20"
          >
            <Plus size={14} /> Create Invoice
          </Button>
        </div>
      </div>

      {/* Sub tabs lists */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="space-y-4">
        <TabsList className="bg-muted p-1 rounded-xl w-full grid grid-cols-2 md:grid-cols-8 gap-0.5 text-center">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "all", label: "All Invoices" },
            { id: "create", label: "Invoice Wizard" },
            { id: "ai-generator", label: "AI Generator" },
            { id: "details", label: "Preview PDF" },
            { id: "reminders", label: "Reminders" },
            { id: "recurring", label: "Subscriptions" },
            { id: "analytics", label: "Analytics" }
          ].map(t => (
            <TabsTrigger key={t.id} value={t.id} className="rounded-lg text-[10.5px] font-bold py-1.5 capitalize transition-all truncate">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* SCREEN 1: INVOICE DASHBOARD */}
        <TabsContent value="dashboard" className="space-y-6 outline-none">
          {/* Top Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
            {[
              { label: "Total Revenue (YTD)", value: "$34,250", change: "+18% vs last year", color: "text-indigo-500", bg: "bg-indigo-50 dark:bg-indigo-950/20" },
              { label: "Pending Payments", value: "$4,500", change: "1 invoice active", color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-950/20" },
              { label: "Paid Invoices", value: "$9,150", change: "3 completed", color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/20" },
              { label: "Overdue Invoices", value: "$14,950", change: "2 past due", color: "text-red-500", bg: "bg-red-50 dark:bg-red-950/20" },
              { label: "This Month Earnings", value: "$8,100", change: "Collection target met", color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/20" }
            ].map((s, idx) => (
              <Card key={idx} className="p-4 border border-border bg-card">
                <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider leading-tight block">{s.label}</span>
                <p className="text-foreground mt-2 font-bold font-mono text-xl">{s.value}</p>
                <span className={`text-[10px] ${s.label.includes("Overdue") ? "text-red-500" : "text-muted-foreground"}`}>{s.change}</span>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Visual Revenue chart diagram (Paid vs Pending vs Overdue) */}
            <Card className="lg:col-span-2 p-5 border border-border bg-card space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold text-foreground">Monthly Billing Trends</h3>
                  <p className="text-[10px] text-muted-foreground">Paid vs Outstanding revenue allocations</p>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 text-[9px] font-bold">
                  Collection Rate: 84%
                </Badge>
              </div>

              {/* Graphic Bar Chart representing monthly revenue */}
              <div className="h-44 flex items-end justify-between gap-4 pt-4 px-2 select-none">
                {[
                  { month: "Jan", paid: 72, pending: 15, overdue: 13 },
                  { month: "Feb", paid: 85, pending: 5, overdue: 10 },
                  { month: "Mar", paid: 60, pending: 30, overdue: 10 },
                  { month: "Apr", paid: 90, pending: 5, overdue: 5 },
                  { month: "May", paid: 78, pending: 12, overdue: 10 },
                  { month: "Jun", paid: 40, pending: 20, overdue: 40 }
                ].map((col, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col h-32 rounded overflow-hidden justify-end">
                      <div className="bg-red-500" style={{ height: `${col.overdue}%` }} title="Overdue" />
                      <div className="bg-blue-500" style={{ height: `${col.pending}%` }} title="Pending" />
                      <div className="bg-emerald-500" style={{ height: `${col.paid}%` }} title="Paid" />
                    </div>
                    <span className="text-[10px] font-bold text-muted-foreground mt-1">{col.month}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 pt-2 border-t border-border/60">
                {[{ color: "bg-emerald-500", label: "Paid" }, { color: "bg-blue-500", label: "Pending" }, { color: "bg-red-500", label: "Overdue" }].map(leg => (
                  <div key={leg.label} className="flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                    <span className={`w-2 h-2 rounded-full ${leg.color}`} />
                    <span>{leg.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Financial Activity feed */}
            <Card className="p-5 border border-border bg-card space-y-4">
              <h3 className="text-xs font-bold text-foreground">Recent Financial Activity</h3>
              <div className="relative border-l border-border pl-4 space-y-4 pt-1 ml-2 text-xs">
                {[
                  { time: "2 hours ago", title: "Invoice #INV-049 viewed", desc: "Sarah Chen viewed brand refresh invoice.", color: "bg-blue-500" },
                  { time: "Yesterday", title: "Invoice #INV-046 Paid", desc: "Received $3,600 via Stripe Sandbox.", color: "bg-emerald-500" },
                  { time: "Yesterday", title: "Payment Reminder Sent", desc: "Dispatched final notice reminder for INV-047.", color: "bg-amber-500" },
                  { time: "3 days ago", title: "New Invoice Generated", desc: "Invoice INV-049 drafted for $4,500.", color: "bg-primary" }
                ].map((act, index) => (
                  <div key={index} className="relative text-left">
                    <span className={`absolute -left-[21px] top-1 w-2 h-2 rounded-full ring-4 ring-background ${act.color}`} />
                    <span className="text-[9px] text-muted-foreground">{act.time}</span>
                    <h4 className="font-bold text-foreground mt-0.5 leading-tight">{act.title}</h4>
                    <p className="text-[10px] text-muted-foreground leading-normal">{act.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* SCREEN 2: ALL INVOICES LISTING */}
        <TabsContent value="all" className="space-y-4 outline-none">
          <div className="flex gap-2 items-center bg-card p-4 rounded-xl border border-border">
            <div className="relative flex-1 max-w-xs">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by client or invoice number..."
                className="pl-9 text-xs h-9 rounded-lg"
              />
            </div>

            <div className="flex gap-1 ml-auto">
              {["all", "Paid", "Pending", "Overdue"].map(f => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${statusFilter.toLowerCase() === f.toLowerCase() ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <Card className="border border-border bg-card overflow-hidden">
            <div className="grid border-b border-border px-4 py-2.5 bg-muted/30 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" style={{ gridTemplateColumns: "1fr 1.5fr 1.5fr 1fr 1.5fr 1.2fr auto" }}>
              <div>Invoice</div>
              <div>Client</div>
              <div>Project</div>
              <div>Amount</div>
              <div>Issue / Due Date</div>
              <div>Status</div>
              <div>Actions</div>
            </div>

            <div className="divide-y divide-border">
              {filtered.map(inv => (
                <div
                  key={inv.id}
                  onClick={() => { setSelectedInvId(inv.id); }}
                  className={`grid items-center px-4 py-3 hover:bg-muted/10 cursor-pointer text-xs ${inv.id === selectedInvId ? "bg-primary/5" : ""}`}
                  style={{ gridTemplateColumns: "1fr 1.5fr 1.5fr 1fr 1.5fr 1.2fr auto" }}
                >
                  <span className="font-mono font-bold text-foreground">{inv.id}</span>
                  <span className="font-semibold text-foreground">{inv.client}</span>
                  <span className="text-muted-foreground">{inv.project}</span>
                  <span className="font-mono font-bold text-foreground">${inv.amount.toLocaleString()}</span>
                  <div className="text-muted-foreground text-[10.5px]">
                    <p>Issued: {inv.issued}</p>
                    <p>Due: {inv.due}</p>
                  </div>
                  <div>
                    <Badge variant={inv.status === "Paid" ? "secondary" : inv.status === "Overdue" ? "outline" : "destructive"} className="text-[9px]">
                      {inv.status}
                    </Badge>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedInvId(inv.id); setActiveSubTab("details"); }}
                      className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                      title="View Details"
                    >
                      <Eye size={13} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedInvId(inv.id); setActiveSubTab("reminders"); }}
                      className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-primary"
                      title="Send Reminders"
                    >
                      <Send size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* SCREEN 3: INVOICE GENERATOR WIZARD */}
        <TabsContent value="create" className="space-y-4 outline-none">
          <Card className="p-6 border border-border bg-card rounded-2xl max-w-3xl mx-auto space-y-6">

            {/* Step progress dots */}
            <div className="flex justify-between items-center border-b border-border/60 pb-4">
              <h3 className="text-xs font-bold text-foreground uppercase tracking-wider">Invoice Wizard (Step {createStep} of 5)</h3>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(st => (
                  <span key={st} className={`w-2.5 h-2.5 rounded-full transition-all ${createStep >= st ? "bg-primary" : "bg-muted"}`} />
                ))}
              </div>
            </div>

            {/* STEP 1: CLIENT SELECTION */}
            {createStep === 1 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-foreground">Select Recipient Client</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Card
                    onClick={() => setNewInvoice(prev => ({ ...prev, client: "Meridian Co.", clientEmail: "sarah@meridian.com" }))}
                    className={`p-4 border cursor-pointer transition-all ${newInvoice.client === "Meridian Co." ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"}`}
                  >
                    <User size={18} className="text-primary mb-2" />
                    <h5 className="text-xs font-bold text-foreground">Meridian Co.</h5>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Contact: Sarah Chen (sarah@meridian.com)</p>
                  </Card>

                  <Card
                    onClick={() => setNewInvoice(prev => ({ ...prev, client: "Solis Ventures", clientEmail: "david@solis.com" }))}
                    className={`p-4 border cursor-pointer transition-all ${newInvoice.client === "Solis Ventures" ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"}`}
                  >
                    <User size={18} className="text-primary mb-2" />
                    <h5 className="text-xs font-bold text-foreground">Solis Ventures</h5>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Contact: David Park (david@solis.com)</p>
                  </Card>
                </div>

                <div className="flex justify-end pt-3">
                  <Button onClick={() => setCreateStep(2)} className="bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold h-9 px-4">
                    Continue to Projects <ArrowRight size={13} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2: PROJECT SELECTION */}
            {createStep === 2 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-foreground">Associate Project & Milestone</h4>
                <div className="space-y-3">
                  {[
                    { name: "Brand Refresh", milestone: "Visual Identity Concepts completion", due: "Milestone 3" },
                    { name: "Website Rebranding Wireframes", milestone: "Discovery complete", due: "Milestone 1" }
                  ].map((p, idx) => (
                    <Card
                      key={idx}
                      onClick={() => setNewInvoice(prev => ({ ...prev, project: p.name }))}
                      className={`p-3.5 border cursor-pointer transition-all flex justify-between items-center ${newInvoice.project === p.name ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40"}`}
                    >
                      <div className="text-left space-y-0.5">
                        <h5 className="text-xs font-bold text-foreground">{p.name}</h5>
                        <p className="text-[10px] text-muted-foreground">Milestone: {p.milestone}</p>
                      </div>
                      <Badge className="bg-primary/10 text-primary text-[9px]">{p.due}</Badge>
                    </Card>
                  ))}
                </div>

                <div className="flex justify-between pt-3">
                  <Button variant="outline" onClick={() => setCreateStep(1)} className="h-9 text-xs rounded-xl border border-border bg-card">Back</Button>
                  <Button onClick={() => setCreateStep(3)} className="bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold h-9 px-4">
                    Continue to Invoice Details <ArrowRight size={13} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 3: DETAILS */}
            {createStep === 3 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-foreground">Invoice Metadata Configurations</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Invoice Number</label>
                    <Input
                      value={newInvoice.invoiceNo}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, invoiceNo: e.target.value }))}
                      className="h-9 text-xs rounded-lg border border-border bg-input-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Currency</label>
                    <Input
                      value={newInvoice.currency}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, currency: e.target.value }))}
                      className="h-9 text-xs rounded-lg border border-border bg-input-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Issue Date</label>
                    <Input
                      type="date"
                      value={newInvoice.issueDate}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, issueDate: e.target.value }))}
                      className="h-9 text-xs rounded-lg border border-border bg-input-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Due Date</label>
                    <Input
                      type="date"
                      value={newInvoice.dueDate}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, dueDate: e.target.value }))}
                      className="h-9 text-xs rounded-lg border border-border bg-input-background"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-3">
                  <Button variant="outline" onClick={() => setCreateStep(2)} className="h-9 text-xs rounded-xl border border-border bg-card">Back</Button>
                  <Button onClick={() => setCreateStep(4)} className="bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold h-9 px-4">
                    Continue to Line Items <ArrowRight size={13} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 4: LINE ITEMS */}
            {createStep === 4 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-foreground">Add Billing Line Items</h4>

                {/* Line Items Table */}
                <div className="divide-y divide-border/60 border border-border rounded-xl bg-muted/10 overflow-hidden">
                  <div className="grid grid-cols-6 p-2.5 bg-muted/40 text-[10px] font-bold text-muted-foreground uppercase">
                    <div className="col-span-3">Description</div>
                    <div>Qty</div>
                    <div>Rate</div>
                    <div>Remove</div>
                  </div>
                  {newInvoice.items.map((item) => (
                    <div key={item.id} className="grid grid-cols-6 p-2.5 text-xs items-center">
                      <span className="col-span-3 text-foreground font-semibold">{item.description}</span>
                      <span className="text-muted-foreground font-mono">{item.qty}</span>
                      <span className="text-muted-foreground font-mono">${item.rate}</span>
                      <button onClick={() => handleRemoveLineItem(item.id)} className="p-1 hover:bg-red-500/10 rounded text-red-500 w-fit">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add Item Form */}
                <div className="p-3.5 bg-muted/20 border border-border/80 rounded-xl grid grid-cols-4 gap-2 items-end">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Item Description</label>
                    <Input
                      value={newItemDesc}
                      onChange={(e) => setNewItemDesc(e.target.value)}
                      placeholder="e.g. Visual identity vectors"
                      className="h-8 text-xs rounded-lg"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Qty</label>
                    <Input
                      type="number"
                      value={newItemQty}
                      onChange={(e) => setNewItemQty(Number(e.target.value))}
                      className="h-8 text-xs rounded-lg font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-muted-foreground uppercase">Rate</label>
                    <div className="flex gap-1.5">
                      <Input
                        type="number"
                        value={newItemRate}
                        onChange={(e) => setNewItemRate(Number(e.target.value))}
                        className="h-8 text-xs rounded-lg font-mono flex-1"
                      />
                      <Button type="button" onClick={handleAddLineItem} className="h-8 bg-primary text-white rounded-lg px-2">
                        Add
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Tax / Discount Settings */}
                <div className="grid grid-cols-2 gap-4 pt-1.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Tax Percentage (%)</label>
                    <Input
                      type="number"
                      value={newInvoice.taxRate}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, taxRate: Number(e.target.value) }))}
                      className="h-8 text-xs rounded-lg border border-border"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Discount Rate (%)</label>
                    <Input
                      type="number"
                      value={newInvoice.discountRate}
                      onChange={(e) => setNewInvoice(prev => ({ ...prev, discountRate: Number(e.target.value) }))}
                      className="h-8 text-xs rounded-lg border border-border"
                    />
                  </div>
                </div>

                {/* Summary Calculations */}
                <div className="p-3 border border-border bg-muted/40 rounded-xl text-xs space-y-1.5 w-60 ml-auto">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-mono text-foreground font-semibold">${calcSubtotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax ({newInvoice.taxRate}%):</span>
                    <span className="font-mono text-foreground font-semibold">${calcTax().toLocaleString()}</span>
                  </div>
                  {newInvoice.discountRate > 0 && (
                    <div className="flex justify-between text-red-500">
                      <span>Discount ({newInvoice.discountRate}%):</span>
                      <span className="font-mono font-semibold">-${calcDiscount().toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border/60 pt-1.5 font-bold text-foreground">
                    <span>Total Amount:</span>
                    <span className="font-mono text-primary">${calcTotal().toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex justify-between pt-3 border-t border-border/60">
                  <Button variant="outline" onClick={() => setCreateStep(3)} className="h-9 text-xs rounded-xl border border-border bg-card">Back</Button>
                  <Button onClick={() => setCreateStep(5)} className="bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold h-9 px-4">
                    Continue to Preview <ArrowRight size={13} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 5: PREVIEW */}
            {createStep === 5 && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-foreground">Confirm and Send Invoice</h4>

                {/* Print Template preview wrapper */}
                <Card className="p-6 border border-border bg-card rounded-xl shadow-sm text-left text-xs leading-normal">
                  <div className="flex justify-between pb-4 border-b border-border/60">
                    <div>
                      <h4 className="text-sm font-bold text-primary">Alex Kim Studio</h4>
                      <p className="text-muted-foreground text-[10px]">100 Pine Street, San Francisco, CA</p>
                    </div>
                    <div className="text-right">
                      <h4 className="text-sm font-bold text-foreground">{newInvoice.invoiceNo}</h4>
                      <p className="text-muted-foreground text-[10px]">Due Date: {newInvoice.dueDate}</p>
                    </div>
                  </div>
                  <div className="py-4 grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-bold uppercase">Bill To:</span>
                      <strong className="text-foreground">{newInvoice.client}</strong>
                      <p className="text-muted-foreground text-[10px]">{newInvoice.clientEmail}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground block font-bold uppercase">Details:</span>
                      <p className="text-muted-foreground text-[10px]">Associated Project: {newInvoice.project}</p>
                      <p className="text-muted-foreground text-[10px]">Issued On: {newInvoice.issueDate}</p>
                    </div>
                  </div>

                  {/* Items review */}
                  <div className="divide-y divide-border/60 border-y border-border/60 py-2.5">
                    {newInvoice.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between py-1 text-[11px]">
                        <span>{it.description} (x{it.qty})</span>
                        <strong className="font-mono text-foreground">${(it.qty * it.rate).toLocaleString()}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="text-right pt-4 space-y-1 max-w-[200px] ml-auto">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal:</span>
                      <span className="font-mono text-foreground font-semibold">${calcSubtotal().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Taxes:</span>
                      <span className="font-mono text-foreground font-semibold">${calcTax().toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold border-t border-border/60 pt-1 text-foreground">
                      <span>Grand Total:</span>
                      <span className="font-mono text-primary">${calcTotal().toLocaleString()}</span>
                    </div>
                  </div>
                </Card>

                <div className="flex justify-between pt-3">
                  <Button variant="outline" onClick={() => setCreateStep(4)} className="h-9 text-xs rounded-xl border border-border bg-card">Back</Button>
                  <Button onClick={handleLaunchInvoice} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold h-9 px-4 flex items-center gap-1">
                    <CheckCircle2 size={13} /> Approve & Dispatch Invoice
                  </Button>
                </div>
              </div>
            )}

          </Card>
        </TabsContent>

        {/* SCREEN 4: AI INVOICE GENERATOR CHATBOT */}
        {activeSubTab === "ai-generator" && (
          <Card className="p-6 border border-border bg-card rounded-2xl max-w-2xl mx-auto space-y-6">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Sparkles size={16} className="text-primary animate-pulse" />
                AI Smart Billing Assistant
              </h3>
              <p className="text-muted-foreground text-xs">
                Select an active client project and deliverables, and AI will automatically build invoice line items, calculate totals, and draft compliance terms.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              {/* Form Input cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-foreground/80 block">Select Target Project</label>
                  <Input
                    value={aiInputs.projectName}
                    onChange={(e) => setAiInputs(prev => ({ ...prev, projectName: e.target.value }))}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-foreground/80 block">Recipient Client</label>
                  <Input
                    value={aiInputs.clientName}
                    onChange={(e) => setAiInputs(prev => ({ ...prev, clientName: e.target.value }))}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-foreground/80 block">Deliverables Completed (Single Source of Truth)</label>
                <textarea
                  value={aiInputs.deliverables}
                  onChange={(e) => setAiInputs(prev => ({ ...prev, deliverables: e.target.value }))}
                  placeholder="e.g. Completed initial mood boards, set typography pairing options, set palette..."
                  className="w-full h-16 p-2 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-foreground/80 block">Milestone Reference</label>
                  <Input
                    value={aiInputs.milestone}
                    onChange={(e) => setAiInputs(prev => ({ ...prev, milestone: e.target.value }))}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-foreground/80 block">Allocated Budget Limit</label>
                  <Input
                    value={aiInputs.budget}
                    onChange={(e) => setAiInputs(prev => ({ ...prev, budget: e.target.value }))}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
              </div>

              <Button
                onClick={handleAIGenerateInvoice}
                disabled={isAILoading}
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg shadow-primary/20"
              >
                {isAILoading ? (
                  <>
                    <Loader2 size={14} className="animate-spin" /> Analyzing deliverables...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} /> Synthesize SOW & Generate Invoice Items
                  </>
                )}
              </Button>
            </div>
          </Card>
        )}

        {/* SCREEN 5 & 6: PRINTABLE PDF PREVIEW */}
        {activeSubTab === "details" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 outline-none">
            {/* Status Timeline & Audit logs (Screen 5) */}
            <Card className="p-5 border border-border bg-card rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-foreground">Invoice Tracking Details</h3>
                <div className="flex justify-between items-center text-xs p-2 rounded-xl bg-muted/40 border border-border/40">
                  <span className="text-muted-foreground">Invoice Number:</span>
                  <strong className="text-foreground font-mono">{selectedInvoice.id}</strong>
                </div>
                <div className="flex justify-between items-center text-xs p-2 rounded-xl bg-muted/40 border border-border/40">
                  <span className="text-muted-foreground">Issued Amount:</span>
                  <strong className="text-primary font-bold font-mono">${selectedInvoice.amount.toLocaleString()}</strong>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="space-y-4 border-t border-border/60 pt-4 text-xs">
                <h4 className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Lifecycle Tracking Log</h4>
                <div className="relative border-l border-border pl-4 space-y-4 pt-1 ml-2 text-left">
                  {[
                    { label: "Invoice Created", date: "June 14, 2026", done: true },
                    { label: "Sent to Client", date: "June 14, 2026", done: selectedInvoice.status !== "Draft" },
                    { label: "Viewed by Client", date: "June 14, 2026", done: selectedInvoice.status === "Viewed" || selectedInvoice.status === "Paid" },
                    { label: "Payment Collected", date: "June 15, 2026", done: selectedInvoice.status === "Paid" }
                  ].map((log, index) => (
                    <div key={index} className="relative">
                      <span className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-background ${log.done ? "bg-emerald-500" : "bg-muted-foreground/30"}`} />
                      <h5 className={`font-semibold ${log.done ? "text-foreground" : "text-muted-foreground"}`}>{log.label}</h5>
                      <p className="text-[9px] text-muted-foreground">{log.done ? log.date : "Pending"}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => alert("Downloading printable invoice PDF...")}
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 px-4 text-xs font-semibold flex-1 flex items-center justify-center gap-1.5"
                >
                  <Download size={14} /> Download PDF
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setActiveSubTab("reminders")}
                  className="h-10 px-4 text-xs font-semibold rounded-xl border border-border bg-card text-muted-foreground hover:text-foreground"
                >
                  Send Reminders
                </Button>
              </div>
            </Card>

            {/* Premium printable A4 invoice (Screen 6) */}
            <Card className="lg:col-span-2 p-8 border border-border bg-card rounded-2xl shadow-sm text-left text-xs leading-normal select-all">
              <div className="flex justify-between items-start pb-6 border-b border-border/60">
                <div>
                  <h3 className="text-base font-bold text-primary">Alex Kim Consulting</h3>
                  <p className="text-muted-foreground text-[10px]">100 Pine Street, San Francisco, CA</p>
                  <p className="text-muted-foreground text-[10px]">alex@company.com · +1 (555) 019-9000</p>
                </div>
                <div className="text-right space-y-1">
                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-bold tracking-wider font-mono">{selectedInvoice.id}</Badge>
                  <p className="text-muted-foreground text-[10px]">Issue Date: {selectedInvoice.issued}</p>
                  <p className="text-muted-foreground text-[10px]">Due Date: {selectedInvoice.due}</p>
                </div>
              </div>

              <div className="py-6 grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-muted-foreground block font-bold uppercase tracking-wider">Bill To:</span>
                  <strong className="text-foreground text-sm">{selectedInvoice.client}</strong>
                  <p className="text-muted-foreground text-[10px]">{selectedInvoice.clientEmail}</p>
                </div>
                <div>
                  <span className="text-[10px] text-muted-foreground block font-bold uppercase tracking-wider">Payment terms:</span>
                  <p className="text-muted-foreground text-[10px]">Net 14 days · Stripe Sandbox</p>
                  <p className="text-muted-foreground text-[10px]">Associated Project: {selectedInvoice.project}</p>
                </div>
              </div>

              {/* Line items details */}
              <div className="divide-y divide-border/60 border-y border-border/60 py-3">
                <div className="grid grid-cols-6 text-[10px] font-bold text-muted-foreground uppercase pb-1.5">
                  <div className="col-span-3">Item description</div>
                  <div>Quantity</div>
                  <div>Rate</div>
                  <div className="text-right">Amount</div>
                </div>
                {selectedInvoice.items.map((it, idx) => (
                  <div key={idx} className="grid grid-cols-6 py-2.5 text-xs items-center">
                    <span className="col-span-3 text-foreground font-semibold">{it.description}</span>
                    <span className="text-muted-foreground font-mono">{it.qty}</span>
                    <span className="text-muted-foreground font-mono">${it.rate.toLocaleString()}</span>
                    <strong className="font-mono text-foreground text-right">${(it.qty * it.rate).toLocaleString()}</strong>
                  </div>
                ))}
              </div>

              <div className="text-right pt-6 space-y-1 max-w-[240px] ml-auto text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal Amount:</span>
                  <span className="font-mono text-foreground font-semibold">${selectedInvoice.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold border-t border-border/60 pt-2 text-foreground text-sm">
                  <span>Grand Total (USD):</span>
                  <span className="font-mono text-primary">${selectedInvoice.amount.toLocaleString()}</span>
                </div>
              </div>

              <div className="pt-8 border-t border-border/60 mt-6 grid grid-cols-2 gap-4 text-[10px] text-muted-foreground leading-normal">
                <div>
                  <h5 className="font-bold text-foreground uppercase tracking-wider mb-1">Payment Instructions</h5>
                  <p>Invoices are settleable via Stripe sandbox checkouts. Select "Pay Now" link within your secure client portal view.</p>
                </div>
                <div>
                  <h5 className="font-bold text-foreground uppercase tracking-wider mb-1">Terms & Conditions</h5>
                  <p>Full design files vector archives handover completed upon settlement confirmation log receipt.</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* SCREEN 7 & 9: SEND INVOICE & AUTOMATED REMINDERS */}
        {activeSubTab === "reminders" && (
          <Card className="p-6 border border-border bg-card rounded-2xl max-w-2xl mx-auto space-y-5">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-1">
                <Mail size={15} className="text-primary" /> Send Invoice & Reminder Dispatcher
              </h3>
              <p className="text-muted-foreground text-xs">
                Configure template emails, choose reminder urgency intervals, and dispatch alerts to clients.
              </p>
            </div>

            {/* Email Reminder Template Segmented select */}
            <div className="space-y-2 pt-1">
              <label className="text-[10px] font-semibold text-foreground/80 block">Select Reminder Urgency Template</label>
              <div className="grid grid-cols-4 p-1 bg-muted rounded-xl text-center text-xs">
                {[
                  { id: "friendly", label: "Friendly" },
                  { id: "today", label: "Due Today" },
                  { id: "overdue", label: "Overdue" },
                  { id: "final", label: "Final Notice" }
                ].map((temp) => (
                  <button
                    key={temp.id}
                    onClick={() => setActiveTemplate(temp.id)}
                    className={`py-1.5 text-[10px] font-bold rounded-lg transition-all ${activeTemplate === temp.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {temp.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Send Interface form */}
            <div className="space-y-3.5 pt-1 border-t border-border/60">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-foreground/80 block">Recipient Email Address</label>
                <Input
                  value={selectedInvoice.clientEmail}
                  disabled
                  className="h-9 text-xs rounded-lg border border-border bg-muted/40 font-semibold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-foreground/80 block">Email Subject</label>
                <Input
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="h-9 text-xs rounded-lg border border-border bg-card"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-foreground/80 block">Email Message Body</label>
                <textarea
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  className="w-full h-32 p-3 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none"
                />
              </div>

              {/* Attachment Preview Card */}
              <div className="p-3 bg-muted/40 border border-border rounded-xl flex items-center justify-between text-[10px] text-muted-foreground select-none">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-primary" />
                  <span>Invoice_{selectedInvoice.id}.pdf (120 KB)</span>
                </div>
                <span>Attached Automatically</span>
              </div>

              <Button
                onClick={handleSendEmail}
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-10 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Send size={13} /> Dispatch Email & Send Portal Alert
              </Button>
            </div>
          </Card>
        )}

        {/* SCREEN 10: RECURRING INVOICES / SUBSCRIPTIONS */}
        {activeSubTab === "recurring" && (
          <div className="space-y-4 text-left">
            <div className="flex justify-between items-center mb-1">
              <div>
                <h3 className="text-sm font-bold text-foreground">Recurring Retainers & Subscriptions</h3>
                <p className="text-muted-foreground text-xs">Manage visibilities of ongoing weekly, monthly, and quarterly client retainer subscriptions.</p>
              </div>
              <Button
                onClick={() => alert("Retainer scheduling form opened.")}
                className="bg-primary text-white rounded-xl h-9 text-xs font-semibold flex items-center gap-1 shadow-lg shadow-primary/20"
              >
                <Plus size={14} /> Schedule Retainer
              </Button>
            </div>

            <Card className="border border-border bg-card overflow-hidden">
              <div className="grid border-b border-border px-4 py-2.5 bg-muted/30 text-[10px] font-bold text-muted-foreground uppercase tracking-wider" style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr auto" }}>
                <div>Subscription ID</div>
                <div>Client</div>
                <div>Billing Cycle</div>
                <div>Next Billing Date</div>
                <div>Action</div>
              </div>
              <div className="divide-y divide-border">
                {recurringSubscriptions.map((sub) => (
                  <div key={sub.id} className="grid items-center px-4 py-3 hover:bg-muted/10 text-xs" style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr auto" }}>
                    <div>
                      <span className="font-mono font-bold text-foreground">{sub.id}</span>
                      <p className="text-[10px] text-muted-foreground">Retainer: ${sub.amount.toLocaleString()} / cycle</p>
                    </div>
                    <span className="font-semibold text-foreground">{sub.client}</span>
                    <span className="text-muted-foreground font-semibold">{sub.freq}</span>
                    <span className="text-muted-foreground font-mono">{sub.nextBilling}</span>
                    <div className="flex gap-2">
                      <Badge variant={sub.status === "Active" ? "secondary" : "outline"} className="text-[9px]">
                        {sub.status}
                      </Badge>
                      {sub.status === "Active" && (
                        <button
                          onClick={() => handleCancelSubscription(sub.id)}
                          className="text-[10.5px] font-bold text-red-500 hover:underline"
                        >
                          Pause
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* SCREEN 8 & 12: FINANCIAL REVENUE ANALYTICS */}
        {activeSubTab === "analytics" && (
          <div className="space-y-6">
            {/* KPI Rows */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Avg Invoice Value", value: "$4,850", change: "+12% vs last qtr" },
                { label: "Collection Speed Rate", value: "8.4 Days", change: "-2 days lower" },
                { label: "Stripe Conversion Speed", value: "98.2%", change: "Success index" },
                { label: "Outstanding Liabilities", value: "$19,450", change: "5 invoices total" }
              ].map((kpi, idx) => (
                <Card key={idx} className="p-4 border border-border bg-card">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider leading-tight block">{kpi.label}</span>
                  <p className="text-foreground mt-2 font-bold font-mono text-xl">{kpi.value}</p>
                  <span className="text-[10px] text-emerald-500">{kpi.change}</span>
                </Card>
              ))}
            </div>

            {/* Visual breakdown grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-left">
              {/* Project Share Revenue */}
              <Card className="p-5 border border-border bg-card space-y-4">
                <h3 className="font-bold text-foreground">Revenue breakdown by Client Share</h3>
                <div className="space-y-3 pt-2">
                  {[
                    { name: "Solis Ventures", amount: 28000, color: "bg-primary" },
                    { name: "Nuvora Labs", amount: 22100, color: "bg-blue-500" },
                    { name: "Meridian Co.", amount: 18000, color: "bg-emerald-500" },
                    { name: "Arca Systems", amount: 9500, color: "bg-amber-500" }
                  ].map((row, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between font-bold mb-1">
                        <span>{row.name}</span>
                        <span className="font-mono">${row.amount.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 w-full bg-muted rounded overflow-hidden">
                        <div className={`h-full rounded ${row.color}`} style={{ width: `${(row.amount / 28000) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Payment statuses list */}
              <Card className="p-5 border border-border bg-card space-y-4">
                <h3 className="font-bold text-foreground">Outstandings & Collection rate metrics</h3>
                <div className="space-y-4 pt-2">
                  {[
                    { label: "Stripe Webhook checkout completions", rate: 94 },
                    { label: "Payment remainder notification conversions", rate: 72 },
                    { label: "Daily client portal log inspections", rate: 88 }
                  ].map((row, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between font-semibold">
                        <span>{row.label}</span>
                        <strong className="text-primary">{row.rate}% success</strong>
                      </div>
                      <Progress value={row.rate} className="h-1.5 bg-muted rounded" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

      </Tabs>
    </div>
  );
}
