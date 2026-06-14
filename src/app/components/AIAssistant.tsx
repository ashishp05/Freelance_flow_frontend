import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Copy, RotateCcw, Zap, FileText, DollarSign, Mail, BarChart2, CheckCircle2, FileSearch, ShieldCheck, AlertCircle, Eye } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { AIContextModal } from "./AIContextModal";

type Message = { 
  role: "user" | "assistant"; 
  content: string; 
  time: string; 
  complianceLogs?: string[]; 
  isDocumentUpdate?: boolean; 
  goalUpdated?: string;
};

const quickActions = [
  { id: "Generate Proposal", label: "Generate Proposal", prompt: "Generate a professional project proposal for website rebranding. Budget $18,000, 8-week timeline." },
  { id: "Generate SOW", label: "Generate SOW", prompt: "Draft a Statement of Work detailing visual identity layout design and client board revisions." },
  { id: "Generate Deliverables", label: "Generate Deliverables", prompt: "Summarize B2B pitch decks templates and branding styles deliverables." },
  { id: "Generate Tasks", label: "Generate Tasks", prompt: "Identify tasks for logo refinement and Google fonts typography integrations." },
  { id: "Generate Timeline", label: "Generate Timeline", prompt: "Build Gantt and calendar milestones details for 8 weeks brand refresh." },
  { id: "Generate Invoice", label: "Generate Invoice", prompt: "Create draft INV-049 for Milestone 3 brand guidelines completion." },
  { id: "Generate Weekly Update", label: "Generate Weekly Update", prompt: "Outline weekly status report for Meridian Co. client portal visibility." },
  { id: "Generate Client Email", label: "Generate Client Email", prompt: "Write email to Sarah Chen regarding logo concept reviews next week." },
  { id: "Generate Change Request", label: "Generate Change Request", prompt: "Include motion brand guidelines addition impact (+$1,200)." },
  { id: "Generate Contract", label: "Generate Contract", prompt: "Write consulting contract terms for design and asset packages." },
  { id: "Generate Meeting Summary", label: "Generate Meeting Summary", prompt: "Draft executive summary from Meridian Co. kickoff zoom call transcripts." },
];

const mockAIOUTPUTS: Record<string, string> = {
  "Generate Proposal": `## Project Proposal — Brand Refresh
**Client**: Meridian Co.  
**Prepared for**: Sarah Chen, Creative Director  
**Estimated Cost**: $18,000  

---

### Executive Summary
We propose a complete visual identity rebranding campaign for Meridian Co. over a strict 8-week timeline. This project will deliver modern B2B consulting visuals, high-conversion presentation structures, and clear digital guidelines.

### Proposed Phases
1. **Discovery & Research** (Weeks 1–2): B2B consulting firm benchmark analyses.
2. **Brand Strategy & Layouts** (Weeks 3–4): Audience mapping, typography systems, and core palette setups.
3. **Visual Identity Delivery** (Weeks 5–6): Vector logo refinement directions (A & B).
4. **Digital Guidebook Handover** (Weeks 7–8): Pitch templates, Figma assets, and guidelines manuals.`,

  "Generate SOW": `## Statement of Work (SOW) — Meridian Co.
**Activity**: Brand Refresh Visual Identity  
**Budget Allocation**: $18,000  
**Target Completion**: July 28, 2026  

---

### 1. Project Objectives
To design and package visual brand assets for Meridian Co., ensuring B2B credibility, consistency in google fonts pairings, and dark-mode compatibility.

### 2. Scope of Services & Milestones
* **Milestone 1**: Competitive Analysis Deck — Delivered on schedule.
* **Milestone 2**: Core Positioning pillars — Approved.
* **Milestone 3**: 3 Design Concept Moodboards — Currently in Review.
* **Milestone 4**: High-res vector deliverables kit — Due July 28.`,

  "Generate Deliverables": `## Deliverables Specification Sheet
**Project**: Brand Refresh (Meridian Co.)  
**Source Rules**: Connected to \`requirements.md\`  

---

### Phase 3 Visual Artifacts
1. **Core Brand Identity System**
   - 1 Primary SVG Logo (Light & Dark variant support).
   - 2 Secondary logo configurations.
   - Comprehensive vector assets archive.
2. **Typography pairing configurations** (Google Fonts pairings: Inter & JetBrains Mono).
3. **Corporate presentation templates** (16:9 widescreen format, 12 slide layouts).`,

  "Generate Weekly Update": `### Weekly Progress Report — Brand Refresh
**Date**: June 14, 2026  
**Client**: Meridian Co. (Sarah Chen)  
**Status**: On Track (72% complete)  

---

#### 1. Key Accomplishments This Week:
* Refined Logo Design concepts (Directions A & B).
* Pre-loaded client guidelines dashboard views.
* Synced initial mood board concepts internally.

#### 2. Scheduled for Next Week:
* Client feedback review and board presentation.
* Finalize colors and fonts.
* Launch Invoice #INV-049 for verification.`,

  "Generate Client Email": `Subject: FreelanceFlow Update: Brand Refresh Milestone 2 Approved & Next Steps

Hi Sarah,

Great news — we've finalized and saved the Brand Strategy positioning models under your Client Portal! 

Next week, we are kicking off Phase 3 (Visual Identity Design). I will send over the three logo concept directions for your review by Wednesday.

A quick reminder: Invoice #INV-046 ($3,600) for the strategy milestone has been marked as fully paid. Thank you!

Best regards,
Alex Kim
FreelanceFlow Studio`,
};

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi Alex! I'm your FreelanceFlow AI context assistant. Before starting any generation action, I will open the Context Collection Modal. This helps me read your `/project-docs` files to guarantee consistency with previous project decisions.\n\nWhich AI action would you like to run today?",
      time: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentLogs, setCurrentLogs] = useState<string[]>([]);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalGoal, setModalGoal] = useState("Generate Proposal");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, currentLogs]);

  // Open modal for action
  const handleQuickAction = (goalId: string, promptText: string) => {
    setModalGoal(goalId);
    setInput(promptText);
    setIsModalOpen(true);
  };

  const handleCustomSubmit = () => {
    if (!input.trim()) return;
    setModalGoal("Generate Proposal");
    setIsModalOpen(true);
  };

  // Execute from context modal
  const handleExecuteAI = (compiledPrompt: string, targetGoal: string, formValues: any) => {
    setIsModalOpen(false);
    
    // Push user command log
    setMessages(prev => [
      ...prev,
      {
        role: "user",
        content: `Execute goal: **${targetGoal}**\n*Custom Request*: "${formValues.userRequest}"`,
        time: "Just now"
      }
    ]);

    setLoading(true);
    setCurrentLogs([]);

    // Enforce Consistency Rules by displaying loaded context logs
    const fileLogs = [
      "🔍 [Consistency Check] Opening project-docs directory...",
      "📖 Reading project-overview.md (Single Source of Truth)...",
      "📖 Reading requirements.md (Brand identity requirements loaded)...",
      "📖 Reading deliverables.md (Evaluating project milestone statuses)...",
      "📖 Reading tasks.md (Verifying active checklist item states)...",
      "📖 Reading change-log.md (Checking history baseline configuration)...",
      "⚡ Constructing final prompt template dynamically...",
      "🤖 Dispatched compiled query to Gemini LLM models..."
    ];

    // Stream logs step by step in UI
    fileLogs.forEach((log, index) => {
      setTimeout(() => {
        setCurrentLogs(prev => [...prev, log]);
      }, (index + 1) * 350);
    });

    // Simulate complete AI response after logging finishes
    setTimeout(() => {
      const responseText = mockAIOUTPUTS[targetGoal] || `## AI Assistant Output — ${targetGoal}
Based on the context parsed from your \`project-docs\`, here is the custom generated output matching your requirements.

- Project Name: ${formValues.projectName}
- Company: ${formValues.companyName}
- Budget: ${formValues.budget}

The generated details are fully aligned with the active timeline of ${formValues.timeline}.`;

      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: responseText,
          time: "Just now",
          complianceLogs: fileLogs,
          isDocumentUpdate: true,
          goalUpdated: targetGoal
        }
      ]);
      setLoading(false);
      setCurrentLogs([]);
      setInput("");
    }, (fileLogs.length + 1) * 350 + 500);
  };

  return (
    <div className="flex h-full animate-fade-in" style={{ height: "calc(100vh - 56px)" }}>
      {/* Sidebar — Quick Actions */}
      <div className="w-72 shrink-0 border-r border-border bg-card p-4 space-y-4 overflow-y-auto flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-1">
            <Sparkles size={13} className="text-primary animate-pulse" />
            <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 700 }}>Context Quick Actions</p>
          </div>
          <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
            {quickActions.map(a => (
              <button 
                key={a.id} 
                onClick={() => handleQuickAction(a.id, a.prompt)} 
                className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left hover:bg-muted transition-colors group text-xs text-foreground font-medium"
              >
                <FileText size={12} className="text-primary shrink-0 opacity-70 group-hover:opacity-100" />
                <span className="truncate">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-3 space-y-3">
          <div className="flex items-center gap-1 text-xs font-bold text-foreground">
            <ShieldCheck size={13} className="text-emerald-500" />
            <span>Consistency Rules Active</span>
          </div>
          <p className="text-[10px] text-muted-foreground leading-normal">
            AI is locked to the project's documentation. Before producing outputs, the model reads requirements, tasks, and change logs.
          </p>
          <div className="p-2.5 bg-muted/40 rounded-xl space-y-1.5 text-[10px]">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Source Folder:</span>
              <span className="text-foreground font-bold font-mono">/project-docs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">History Log:</span>
              <span className="text-foreground font-bold font-mono">ai-history.md</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Header */}
        <div className="px-6 py-4 border-b border-border flex items-center gap-3 bg-card shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles size={15} className="text-primary" />
          </div>
          <div className="text-left">
            <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>FreelanceFlow AI Assistant</p>
            <p className="text-muted-foreground text-xs">Context Collection System & Consistency Engine</p>
          </div>
          <Badge className="ml-auto bg-primary/10 text-primary border-0" style={{ fontSize: "10.5px" }}>Context Mode Active</Badge>
        </div>

        {/* Messages Console */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles size={13} className="text-primary" />
                </div>
              )}
              <div className="space-y-2 max-w-[75%]">
                <div className={`${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-card border border-border text-foreground"} rounded-2xl px-4 py-3 text-left`}>
                  <div className="whitespace-pre-wrap text-xs leading-relaxed">
                    {m.content.startsWith("#") ? (
                      <div dangerouslySetInnerHTML={{ 
                        __html: m.content
                          .replace(/^# (.+)$/m, '<strong class="text-sm font-bold block mb-1">$1</strong>')
                          .replace(/^## (.+)$/m, '<strong class="text-xs font-bold block mt-2 mb-1">$1</strong>')
                          .replace(/^### (.+)$/m, '<strong class="text-[11px] font-bold block mt-1.5 mb-1">$1</strong>')
                          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\n/g, '<br/>') 
                      }} />
                    ) : m.content}
                  </div>
                  
                  {m.role === "assistant" && (
                    <div className="flex gap-3 mt-3 pt-2 border-t border-border/60 text-[10px] text-muted-foreground">
                      <button className="hover:text-foreground transition-colors flex items-center gap-1">
                        <Copy size={11} /> Copy Prompt Result
                      </button>
                      <button className="hover:text-foreground transition-colors flex items-center gap-1">
                        <RotateCcw size={11} /> Regenerate
                      </button>
                    </div>
                  )}
                </div>

                {/* Automation Log Alert for updates to project documentation */}
                {m.isDocumentUpdate && (
                  <Card className="p-3 border border-emerald-500/20 bg-emerald-500/10 rounded-xl space-y-1.5 text-left animate-fade-in">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={13} />
                      <span>Documentation Log Sync Completed Successfully</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-normal">
                      The AI goal output was synced back automatically. The following documentation files inside <strong className="text-foreground">/project-docs</strong> have been updated:
                    </p>
                    <div className="flex gap-2 text-[9px] font-mono">
                      <span className="bg-muted px-1.5 py-0.5 rounded border border-border text-foreground">ai-history.md (Appended)</span>
                      <span className="bg-muted px-1.5 py-0.5 rounded border border-border text-foreground">change-log.md (Appended)</span>
                    </div>
                  </Card>
                )}
              </div>
              {m.role === "user" && (
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  AK
                </div>
              )}
            </div>
          ))}

          {/* Compliance Check File-Reading Loader */}
          {loading && (
            <div className="space-y-3 text-left">
              {/* Compliance logs */}
              {currentLogs.map((log, logIdx) => (
                <div key={logIdx} className="flex gap-2 items-center text-[10px] text-primary/80 font-mono pl-10 animate-fade-in">
                  <FileSearch size={11} className="text-primary animate-pulse" />
                  <span>{log}</span>
                </div>
              ))}

              <div className="flex gap-3 pt-1">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Sparkles size={13} className="text-primary" />
                </div>
                <div className="bg-card border border-border rounded-2xl px-4 py-3 flex items-center gap-1.5">
                  {[0, 150, 300].map(d => (
                    <div key={d} className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: `${d}ms` }} />
                  ))}
                  <span className="text-xs text-muted-foreground ml-2 font-medium">Gemini synthesizing context...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input panel */}
        <div className="px-6 py-4 border-t border-border bg-card shrink-0">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleCustomSubmit(); } }}
                placeholder="Type your AI request... (Will trigger the Context Collection Modal before sending)"
                className="w-full rounded-xl border border-border bg-input-background px-4 py-3 text-xs text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                style={{ minHeight: "52px", maxHeight: "140px" }}
              />
            </div>
            <Button 
              onClick={handleCustomSubmit} 
              disabled={!input.trim() || loading} 
              className="bg-primary text-primary-foreground h-[52px] px-5 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/20"
            >
              <Send size={15} />
            </Button>
          </div>
          <p className="text-muted-foreground mt-2 text-center text-[10px] font-medium">
            Tapping Enter or Send opens the Context Collection Modal to assemble requirements first.
          </p>
        </div>
      </div>

      {/* Reusable Context Collection Modal */}
      <AIContextModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialGoal={modalGoal}
        onExecute={handleExecuteAI}
      />
    </div>
  );
}
