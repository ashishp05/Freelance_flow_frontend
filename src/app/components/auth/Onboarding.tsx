import React, { useState } from "react";
import { Briefcase, Users, Target, Check, ChevronRight, Sparkles, Layout, Globe, Activity, Terminal } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

interface OnboardingProps {
  onComplete: () => void;
}

const roles = [
  { id: "freelancer", label: "Freelancer", desc: "Independent contractor or solo operator", icon: Briefcase },
  { id: "agency", label: "Agency", desc: "Boutique agency or consultancy shop", icon: Users },
  { id: "consultant", label: "Consultant", desc: "Expert advisory services provider", icon: Globe },
  { id: "developer", label: "Developer", desc: "Software engineer or technical contractor", icon: Terminal },
  { id: "designer", label: "Designer", desc: "UI/UX, brand, or graphic visual designer", icon: Layout },
  { id: "marketing", label: "Marketing", desc: "SEO, SEM, social media, or copy consultant", icon: Activity },
];

const goalsList = [
  { id: "clients", label: "Manage Clients", desc: "Centralize portal views, communications, and SOW updates" },
  { id: "projects", label: "Track Projects", desc: "Visual projects timeline tracking (Kanban board, Gantt chart)" },
  { id: "invoices", label: "Generate Invoices", desc: "Integrate Stripe billing engines and payment collections" },
  { id: "ai", label: "Automate Updates", desc: "Dispatch automatic change requests and status summaries" },
  { id: "revenue", label: "Grow Revenue", desc: "Evaluate cash flow metrics and AI forecasting statistics" },
];

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("Technology");
  const [teamSize, setTeamSize] = useState("Solo");
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((id) => id !== goalId) : [...prev, goalId]
    );
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in w-full max-w-lg mx-auto bg-card border border-border p-6 md:p-8 rounded-2xl shadow-xl">
      {/* Wizard Header & Progress */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-primary font-bold uppercase tracking-wider">Onboarding wizard</span>
          <span className="text-muted-foreground font-semibold">Step {step} of 4</span>
        </div>
        <Progress value={step * 25} className="h-1.5 bg-muted rounded-full" />
      </div>

      {/* STEP 1: Role Selection */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-foreground tracking-tight font-bold" style={{ fontSize: "20px" }}>
              What describes you best?
            </h2>
            <p className="text-muted-foreground text-xs">
              We'll customize your workspace features to fit your professional workflow model.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
            {roles.map((r) => {
              const IconComp = r.icon;
              return (
                <Card
                  key={r.id}
                  onClick={() => setSelectedRole(r.id)}
                  className={`p-3.5 border cursor-pointer rounded-xl text-left transition-all ${selectedRole === r.id ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border bg-card hover:bg-muted/40"}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${selectedRole === r.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                      <IconComp size={15} />
                    </div>
                    {selectedRole === r.id && (
                      <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-white">
                        <Check size={10} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <h3 className="text-xs font-bold text-foreground">{r.label}</h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal">{r.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: Business details */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-foreground tracking-tight font-bold" style={{ fontSize: "20px" }}>
              Business profile
            </h2>
            <p className="text-muted-foreground text-xs">
              Provide basic information about your freelance brand or agency setup.
            </p>
          </div>

          <div className="space-y-4">
            {/* Business Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground/80 block">Business / Agency Name</label>
              <Input
                type="text"
                placeholder="e.g. Alex Kim Consulting"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
              />
            </div>

            {/* Industry Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground/80 block">Industry Sector</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-border bg-input-background text-foreground text-sm focus:ring-2 focus:ring-primary focus:border-primary outline-none appearance-none"
                style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg fill='none' height='24' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><polyline points='6 9 12 15 18 9'></polyline></svg>\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", backgroundSize: "14px" }}
              >
                {["Technology", "Design & Creative Services", "Advisory & Consulting", "Marketing & Copywriting", "Legal & Financial", "Healthcare & Wellness"].map((ind) => (
                  <option key={ind} value={ind} className="bg-card text-foreground">{ind}</option>
                ))}
              </select>
            </div>

            {/* Team Size Segmented Control */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground/80 block">Workspace Team Size</label>
              <div className="grid grid-cols-4 p-1 bg-muted rounded-xl">
                {["Solo", "2–5", "6–10", "11+"].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTeamSize(sz)}
                    className={`py-2 text-xs font-semibold rounded-lg transition-all ${teamSize === sz ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Workspace Goals */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-foreground tracking-tight font-bold" style={{ fontSize: "20px" }}>
              What are your core goals?
            </h2>
            <p className="text-muted-foreground text-xs">
              Select all goals that match. We'll set up shortcuts for these on your control panels.
            </p>
          </div>

          <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
            {goalsList.map((g) => {
              const active = selectedGoals.includes(g.id);
              return (
                <div
                  key={g.id}
                  onClick={() => toggleGoal(g.id)}
                  className={`flex items-start gap-3 p-3 border rounded-xl cursor-pointer transition-all ${active ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/40"}`}
                >
                  <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center ${active ? "border-primary bg-primary text-white" : "border-border bg-card"}`}>
                    {active && <Check size={10} strokeWidth={3} />}
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-foreground">{g.label}</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal">{g.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 4: Success / platform preview welcome screen */}
      {step === 4 && (
        <div className="space-y-5 text-center py-2 animate-fade-in">
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
            <Sparkles size={24} />
          </div>
          <div className="space-y-1.5 max-w-sm mx-auto">
            <h2 className="text-foreground tracking-tight font-bold" style={{ fontSize: "20px" }}>
              Workspace configured!
            </h2>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Welcome to FreelanceFlow AI, {businessName || "Alex"}! We've preconfigured your smart invoices, active client feeds, and AI SOW drafts.
            </p>
          </div>

          {/* Miniature graphical representation / wireframe mock of the dashboard */}
          <Card className="p-3 border border-border bg-muted/30 rounded-xl overflow-hidden select-none">
            <div className="flex gap-2 mb-2 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <div className="h-2 w-20 bg-muted rounded ml-1" />
            </div>
            <div className="grid grid-cols-3 gap-2 text-left">
              <div className="p-2 rounded bg-card border border-border space-y-1">
                <div className="h-1 w-6 bg-muted rounded" />
                <div className="h-2 w-10 bg-primary/20 rounded" />
              </div>
              <div className="p-2 rounded bg-card border border-border space-y-1">
                <div className="h-1 w-6 bg-muted rounded" />
                <div className="h-2 w-10 bg-emerald-500/20 rounded" />
              </div>
              <div className="p-2 rounded bg-card border border-border space-y-1">
                <div className="h-1 w-6 bg-muted rounded" />
                <div className="h-2 w-10 bg-amber-500/20 rounded" />
              </div>
            </div>
            <div className="h-12 w-full bg-card border border-border rounded mt-2 flex items-center justify-center">
              <span className="text-[9px] text-muted-foreground font-semibold">Generating interactive gantt timelines...</span>
            </div>
          </Card>
        </div>
      )}

      {/* Step buttons footer */}
      <div className="flex gap-2 pt-2">
        {step > 1 && (
          <Button variant="outline" onClick={handleBack} className="rounded-xl flex-1 text-xs h-10 font-semibold border border-border bg-card">
            Back
          </Button>
        )}
        <Button
          onClick={handleNext}
          disabled={step === 1 && !selectedRole}
          className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 text-xs font-semibold flex-1 flex items-center justify-center gap-1.5 transition-colors shadow-lg shadow-primary/20"
        >
          {step === 4 ? (
            "Enter Dashboard"
          ) : (
            <>
              Continue <ChevronRight size={13} />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
