import React from "react";
import { Zap, Sparkles, CheckCircle } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  dark: boolean;
  toggleDark: () => void;
}

export function AuthLayout({ children, dark, toggleDark }: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full flex bg-background text-foreground transition-colors duration-300" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      
      {/* Left panel: Brand Visuals (Hidden on tablet/mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0b0d12] text-[#e5e7eb] relative overflow-hidden flex-col justify-between p-12 border-r border-sidebar-border">
        {/* Animated Background Gradients & Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#161922_1px,transparent_1px),linear-gradient(to_bottom,#161922_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px]" />

        {/* Logo and Brand */}
        <div className="flex items-center gap-2.5 z-10">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <Zap size={16} className="text-white" />
          </div>
          <span className="text-white" style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.01em" }}>FreelanceFlow</span>
          <span className="text-primary text-xs font-bold px-1.5 py-0.5 rounded bg-primary/10">AI</span>
        </div>

        {/* Middle Value Prop */}
        <div className="space-y-6 z-10 max-w-lg my-auto">
          <Badge className="bg-primary/20 text-primary border-primary/30 text-xs px-3 py-1 font-semibold rounded-full w-fit">
            <Sparkles size={12} className="inline mr-1" /> Core Engine v2.0
          </Badge>
          <h1 className="text-white text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            Supercharge your <span className="text-primary">freelance</span> operations.
          </h1>
          <p className="text-[#8b92a8] text-base leading-relaxed">
            The next-generation workspace for freelancers and agencies. Automate onboarding, draft smart statements of work, track budgets, and manage clients in a single beautiful command center.
          </p>

          {/* Micro-Features Checklist */}
          <div className="space-y-3 pt-4">
            {[
              "Automate client onboarding with smart AI proposals",
              "Integrated Stripe sandbox invoicing & automated reminders",
              "Gantt & Kanban view synchronizations for stakeholders",
              "Real-time business analytics and AI cashflow forecasting"
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                <span className="text-[#a5b4fc] text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial Panel */}
        <div className="z-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 mt-auto">
          <p className="text-sm text-sidebar-foreground/80 italic leading-relaxed">
            "FreelanceFlow AI has saved me over 15 hours a week in client contracts and invoicing. The automated reminders alone got my invoices paid 4 days faster!"
          </p>
          <div className="flex items-center gap-3 mt-4">
            <div className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs">
              MH
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Marcus Harris</p>
              <p className="text-xs text-[#8b92a8]">Lead Product UX Designer & Consultant</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel: Active Card */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between relative p-6 md:p-12 overflow-y-auto">
        {/* Top Header Actions */}
        <div className="flex justify-end items-center gap-4 z-10">
          <button
            onClick={toggleDark}
            className="p-2.5 rounded-xl border border-border bg-card/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
            aria-label="Toggle Theme"
          >
            {dark ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            )}
          </button>
        </div>

        {/* Auth Content */}
        <div className="w-full max-w-md mx-auto my-auto py-8">
          {children}
        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-muted-foreground pt-4 mt-auto">
          <span>&copy; {new Date().getFullYear()} FreelanceFlow AI. All rights reserved.</span>
        </div>
      </div>
    </div>
  );
}

// Inline badge helper
function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`inline-flex items-center px-2 py-0.5 rounded text-xs border ${className}`}>
      {children}
    </div>
  );
}
