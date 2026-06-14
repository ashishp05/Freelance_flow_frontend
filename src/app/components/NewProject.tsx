import { useState } from "react";
import { ArrowLeft, Sparkles, Upload, CheckCircle2, Loader2, FileText, DollarSign, Calendar, Users, AlertTriangle, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

const aiOutput = {
  sow: "This Statement of Work outlines the complete Brand Refresh engagement for TechStart Inc., including visual identity design, brand guidelines, and digital asset production. The project will be executed across 5 structured phases over 10 weeks.",
  milestones: [
    { name: "Discovery & Strategy", due: "Week 2", payment: 5100, tasks: 6 },
    { name: "Visual Identity Design", due: "Week 5", payment: 8500, tasks: 10 },
    { name: "Brand Guidelines", due: "Week 7", payment: 6800, tasks: 7 },
    { name: "Digital Asset Library", due: "Week 9", payment: 5100, tasks: 8 },
    { name: "Final Delivery & Handover", due: "Week 10", payment: 8500, tasks: 5 },
  ],
  risks: [
    { level: "medium", risk: "Client review delays could push timeline by 1–2 weeks" },
    { level: "low", risk: "Scope creep risk if additional brand touchpoints are requested" },
    { level: "high", risk: "$34K budget is aggressive for 10 weeks — recommend 25% contingency buffer" },
  ],
  totalBudget: 34000,
  timeline: "10 weeks",
  deliverables: ["Logo system (primary, secondary, variants)", "Brand guidelines document (40+ pages)", "Color & typography system", "Icon library (50 icons)", "Social media kit", "Digital asset library"],
};

export function NewProject({ onBack, onNavigate }: { onBack: () => void; onNavigate: (page: string) => void }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [form, setForm] = useState({ client: "", contact: "", budget: "", timeline: "", requirements: "" });

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setGenerated(true); setStep(3); }, 2500);
  };

  return (
    <div className="p-6 max-w-[860px] space-y-5">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-foreground" style={{ fontSize: "20px", fontWeight: 600 }}>Create New Project</h1>
          <p className="text-muted-foreground" style={{ fontSize: "13px" }}>AI will generate your SOW, milestones, and project plan automatically</p>
        </div>
      </div>

      {/* Steps */}
      <div className="flex items-center gap-0">
        {[
          { n: 1, label: "Client Details" },
          { n: 2, label: "Requirements" },
          { n: 3, label: "AI Generation" },
          { n: 4, label: "Review & Launch" },
        ].map((s, i) => (
          <div key={s.n} className="flex items-center">
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= s.n ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {step > s.n ? <CheckCircle2 size={14} /> : s.n}
              </div>
              <span className={`hidden sm:block text-xs font-medium ${step >= s.n ? "text-foreground" : "text-muted-foreground"}`}>{s.label}</span>
            </div>
            {i < 3 && <div className={`w-16 h-px mx-3 ${step > s.n ? "bg-primary" : "bg-border"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Client Details */}
      {step === 1 && (
        <Card className="p-6 border-border bg-card space-y-5">
          <h2 className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>Client Information</h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Client / Company Name", key: "client", placeholder: "e.g. TechStart Inc.", icon: Users },
              { label: "Primary Contact", key: "contact", placeholder: "e.g. James Wright, CEO", icon: Users },
              { label: "Project Budget ($)", key: "budget", placeholder: "e.g. 34000", icon: DollarSign },
              { label: "Timeline", key: "timeline", placeholder: "e.g. 10 weeks", icon: Calendar },
            ].map(f => (
              <div key={f.key}>
                <label className="text-foreground mb-1.5 block" style={{ fontSize: "13px", fontWeight: 500 }}>{f.label}</label>
                <div className="relative">
                  <f.icon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={(form as Record<string, string>)[f.key]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    placeholder={f.placeholder}
                    className="pl-9"
                    style={{ fontSize: "13px" }}
                  />
                </div>
              </div>
            ))}
          </div>
          <Button onClick={() => setStep(2)} className="bg-primary text-primary-foreground gap-2">
            Next: Requirements <ChevronRight size={14} />
          </Button>
        </Card>
      )}

      {/* Step 2: Requirements */}
      {step === 2 && (
        <Card className="p-6 border-border bg-card space-y-5">
          <h2 className="text-foreground" style={{ fontSize: "15px", fontWeight: 600 }}>Project Requirements</h2>
          <div>
            <label className="text-foreground mb-1.5 block" style={{ fontSize: "13px", fontWeight: 500 }}>Describe the project requirements</label>
            <textarea
              value={form.requirements}
              onChange={e => setForm(prev => ({ ...prev, requirements: e.target.value }))}
              placeholder="e.g. Complete brand refresh for a SaaS startup. Needs new logo, color palette, typography system, brand guidelines document, and social media kit. Target audience is enterprise B2B. Modern, trustworthy, tech-forward aesthetic..."
              className="w-full rounded-lg border border-border bg-input-background p-3 text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              style={{ fontSize: "13px", height: "140px" }}
            />
          </div>
          <div>
            <label className="text-foreground mb-3 block" style={{ fontSize: "13px", fontWeight: 500 }}>Or upload supporting documents</label>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/40 transition-colors cursor-pointer">
              <Upload size={24} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>Drop files here or click to upload</p>
              <p className="text-muted-foreground mt-1" style={{ fontSize: "12px" }}>Meeting notes, briefs, contracts, chat exports — AI will extract requirements</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={handleGenerate} disabled={loading} className="bg-primary text-primary-foreground gap-2">
              {loading ? <><Loader2 size={14} className="animate-spin" /> Generating with AI...</> : <><Sparkles size={14} /> Generate Project Plan</>}
            </Button>
          </div>
        </Card>
      )}

      {/* Step 3: AI Generated Plan */}
      {step === 3 && generated && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-primary/5 border border-primary/20">
            <Sparkles size={15} className="text-primary" />
            <p className="text-primary" style={{ fontSize: "13px", fontWeight: 500 }}>AI has generated your complete project plan — review and customize before launching</p>
          </div>

          {/* SOW */}
          <Card className="p-5 border-border bg-card">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={14} className="text-primary" />
              <h3 className="text-foreground" style={{ fontSize: "14px", fontWeight: 600 }}>Statement of Work (AI Generated)</h3>
              <Badge className="ml-auto bg-primary/10 text-primary border-0" style={{ fontSize: "10px" }}>Draft</Badge>
            </div>
            <p className="text-foreground" style={{ fontSize: "13px", lineHeight: "1.7" }}>{aiOutput.sow}</p>
          </Card>

          {/* Key Numbers */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Budget", value: `$${aiOutput.totalBudget.toLocaleString()}` },
              { label: "Timeline", value: aiOutput.timeline },
              { label: "Milestones", value: `${aiOutput.milestones.length} phases` },
            ].map(s => (
              <Card key={s.label} className="p-4 border-border bg-card text-center">
                <p className="text-muted-foreground" style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{s.label}</p>
                <p className="text-foreground mt-1" style={{ fontSize: "22px", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</p>
              </Card>
            ))}
          </div>

          {/* Milestones */}
          <Card className="p-5 border-border bg-card">
            <h3 className="text-foreground mb-4" style={{ fontSize: "14px", fontWeight: 600 }}>Milestone Plan</h3>
            <div className="space-y-3">
              {aiOutput.milestones.map((m, i) => (
                <div key={i} className="flex items-center gap-4 py-2.5 border-b border-border last:border-0">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center" style={{ fontSize: "12px", fontWeight: 700 }}>{i + 1}</div>
                  <div className="flex-1">
                    <p className="text-foreground" style={{ fontSize: "13px", fontWeight: 500 }}>{m.name}</p>
                    <p className="text-muted-foreground" style={{ fontSize: "11px" }}>{m.tasks} tasks · due {m.due}</p>
                  </div>
                  <p className="text-foreground" style={{ fontSize: "14px", fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>${m.payment.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Deliverables + Risks */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5 border-border bg-card">
              <h3 className="text-foreground mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>Deliverables</h3>
              <ul className="space-y-2">
                {aiOutput.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span className="text-foreground" style={{ fontSize: "12px" }}>{d}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-5 border-border bg-card">
              <h3 className="text-foreground mb-3" style={{ fontSize: "14px", fontWeight: 600 }}>Risk Analysis</h3>
              <div className="space-y-3">
                {aiOutput.risks.map((r, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <AlertTriangle size={13} className={r.level === "high" ? "text-red-500 mt-0.5" : r.level === "medium" ? "text-amber-500 mt-0.5" : "text-slate-400 mt-0.5"} />
                    <div>
                      <Badge variant="outline" style={{ fontSize: "9px", marginBottom: "4px" }}>{r.level}</Badge>
                      <p className="text-foreground" style={{ fontSize: "12px", lineHeight: "1.5" }}>{r.risk}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button className="bg-primary text-primary-foreground gap-2" onClick={() => onNavigate("projects")}>
              <CheckCircle2 size={14} /> Launch Project
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
