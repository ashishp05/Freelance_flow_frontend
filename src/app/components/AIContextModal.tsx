import React, { useState, useEffect } from "react";
import { X, Sparkles, FolderOpen, User, Terminal, FileText, ChevronRight, HelpCircle, Loader2, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface AIContextModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
  onExecute: (prompt: string, goal: string, formValues: any) => void;
}

const aiGoals = [
  { id: "Generate Proposal", label: "Generate Proposal" },
  { id: "Generate SOW", label: "Generate SOW" },
  { id: "Generate Deliverables", label: "Generate Deliverables" },
  { id: "Generate Tasks", label: "Generate Tasks" },
  { id: "Generate Timeline", label: "Generate Timeline" },
  { id: "Generate Invoice", label: "Generate Invoice" },
  { id: "Generate Weekly Update", label: "Generate Weekly Update" },
  { id: "Generate Client Email", label: "Generate Client Email" },
  { id: "Generate Change Request", label: "Generate Change Request" },
  { id: "Generate Contract", label: "Generate Contract" },
  { id: "Generate Meeting Summary", label: "Generate Meeting Summary" },
];

export function AIContextModal({ isOpen, onClose, initialGoal = "Generate Proposal", onExecute }: AIContextModalProps) {
  const [activeTab, setActiveTab] = useState("project-client");
  const [goal, setGoal] = useState(initialGoal);

  // Form Fields State
  const [form, setForm] = useState({
    // Project info
    projectName: "Brand Refresh",
    projectType: "Visual Identity Design",
    projectDescription: "Brand positioning, color system, and design guideline document templates.",
    budget: "$18,000",
    timeline: "8 weeks",
    status: "In Progress",
    // Client info
    clientName: "Sarah Chen",
    companyName: "Meridian Co.",
    industry: "Consulting",
    clientEmail: "sarah@meridian.com",
    // Tech info
    techStack: "Figma, Illustrator, React, Tailwind CSS",
    platformType: "B2B SaaS / Web Portal",
    integrations: "Stripe, Slack notifications",
    teamSize: "Solo (1 Designer)",
    // Context
    notes: "Client prefers a modern, trustworthy, high-tech B2B aesthetic. Focus on dark mode compatible colors.",
    meetingSummary: "Kickoff meeting on June 2: Sarah requested 3 initial logo directions. Timeline is strict due to board meeting in late July.",
    requirements: "4 color palette, 2 typography scales (header/body), standard responsive presentation templates.",
    userRequest: "Draft a modern visual deliverables checklist reflecting board feedback.",
  });

  useEffect(() => {
    if (initialGoal) {
      setGoal(initialGoal);
    }
  }, [initialGoal]);

  const handleInputChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Construct Prompt dynamically
  const constructPrompt = () => {
    return `You are an expert Project Manager, Business Analyst, Technical Architect, and Client Communication Specialist.

Generate the requested output using the following project context.

Project Context:

Project Name:
${form.projectName}

Project Type:
${form.projectType}

Project Description:
${form.projectDescription}

Budget:
${form.budget}

Timeline:
${form.timeline}

Client Name:
${form.clientName}

Company:
${form.companyName}

Industry:
${form.industry}

Technology Stack:
${form.techStack}

Additional Notes:
${form.notes}

User Request:
${form.userRequest}

Instructions:
* Generate highly professional output.
* Avoid generic responses.
* Use project-specific language.
* Use client-specific terminology.
* Consider project budget and timeline.
* Maintain consistency with previous project documents.
* Ensure outputs are realistic and actionable.
* Format output professionally.`;
  };

  const handleRun = () => {
    const finalPrompt = constructPrompt();
    onExecute(finalPrompt, goal, form);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-border bg-muted/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles size={14} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground">AI Context Collector</h3>
              <p className="text-[10.5px] text-muted-foreground">Gather context from documentation before running AI goals</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
            <X size={15} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          
          {/* AI Goal Dropdown (Required) */}
          <div className="p-3.5 bg-primary/5 border border-primary/20 rounded-xl space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-primary flex items-center gap-1">
                <Sparkles size={12} /> Target AI Action Goal (Required)
              </label>
              <span className="text-[9px] text-primary/70 font-semibold bg-primary/10 px-2 py-0.5 rounded">Re-usable Action</span>
            </div>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-primary/30 bg-card text-foreground text-xs focus:ring-2 focus:ring-primary outline-none"
            >
              {aiGoals.map((g) => (
                <option key={g.id} value={g.id}>{g.label}</option>
              ))}
            </select>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="bg-muted p-1 rounded-xl w-full grid grid-cols-3">
              <TabsTrigger value="project-client" className="rounded-lg text-[11px] font-semibold py-1.5 flex items-center gap-1 justify-center capitalize transition-all">
                <FolderOpen size={12} /> Project & Client
              </TabsTrigger>
              <TabsTrigger value="tech-context" className="rounded-lg text-[11px] font-semibold py-1.5 flex items-center gap-1 justify-center capitalize transition-all">
                <Terminal size={12} /> Tech & Context
              </TabsTrigger>
              <TabsTrigger value="prompt-preview" className="rounded-lg text-[11px] font-semibold py-1.5 flex items-center gap-1 justify-center capitalize transition-all">
                <FileText size={12} /> Prompt Preview
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: Project & Client */}
            <TabsContent value="project-client" className="space-y-4 outline-none">
              <div className="grid grid-cols-2 gap-4">
                {/* Project Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Project Name</label>
                  <Input
                    type="text"
                    value={form.projectName}
                    onChange={(e) => handleInputChange("projectName", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                {/* Project Type */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Project Type</label>
                  <Input
                    type="text"
                    value={form.projectType}
                    onChange={(e) => handleInputChange("projectType", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                {/* Budget */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Project Budget</label>
                  <Input
                    type="text"
                    value={form.budget}
                    onChange={(e) => handleInputChange("budget", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                {/* Timeline */}
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Project Timeline</label>
                  <Input
                    type="text"
                    value={form.timeline}
                    onChange={(e) => handleInputChange("timeline", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-foreground/80 block">Project Description</label>
                <textarea
                  value={form.projectDescription}
                  onChange={(e) => handleInputChange("projectDescription", e.target.value)}
                  className="w-full h-16 p-2 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none resize-none"
                />
              </div>

              <div className="border-t border-border/60 pt-3 flex items-center justify-between text-xs font-bold text-foreground">
                <span>Client Information</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Client Contact Name</label>
                  <Input
                    type="text"
                    value={form.clientName}
                    onChange={(e) => handleInputChange("clientName", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Company Name</label>
                  <Input
                    type="text"
                    value={form.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Client Email</label>
                  <Input
                    type="email"
                    value={form.clientEmail}
                    onChange={(e) => handleInputChange("clientEmail", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Client Industry</label>
                  <Input
                    type="text"
                    value={form.industry}
                    onChange={(e) => handleInputChange("industry", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: Technical & Context */}
            <TabsContent value="tech-context" className="space-y-4 outline-none">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Technology Stack</label>
                  <Input
                    type="text"
                    value={form.techStack}
                    onChange={(e) => handleInputChange("techStack", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Platform Type</label>
                  <Input
                    type="text"
                    value={form.platformType}
                    onChange={(e) => handleInputChange("platformType", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Required Integrations</label>
                  <Input
                    type="text"
                    value={form.integrations}
                    onChange={(e) => handleInputChange("integrations", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Development Team Size</label>
                  <Input
                    type="text"
                    value={form.teamSize}
                    onChange={(e) => handleInputChange("teamSize", e.target.value)}
                    className="h-9 text-xs rounded-lg border border-border"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Additional Notes</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    className="w-full h-16 p-2 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none resize-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-foreground/80 block">Meeting Summary / Transcripts</label>
                  <textarea
                    value={form.meetingSummary}
                    onChange={(e) => handleInputChange("meetingSummary", e.target.value)}
                    className="w-full h-16 p-2 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none resize-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-foreground/80 block">Document Uploads (Figma briefs, PDFs)</label>
                <div className="p-4 border border-dashed border-border rounded-lg text-center bg-muted/10 text-muted-foreground select-none">
                  <p className="text-xs font-semibold text-foreground">brief_meridian_refresh.pdf (1.2 MB)</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Mock documents attached for prompt integration</p>
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: Prompt Preview */}
            <TabsContent value="prompt-preview" className="space-y-4 outline-none">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-foreground block">User Request (Instruction to AI)</label>
                <textarea
                  value={form.userRequest}
                  onChange={(e) => handleInputChange("userRequest", e.target.value)}
                  placeholder="e.g. Generate a proposal based on the context above"
                  className="w-full h-16 p-2 rounded-lg border border-border bg-card text-xs focus:ring-1 focus:ring-primary outline-none resize-none"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-foreground block">Constructed Prompt Output Preview</label>
                  <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Ready to Send</span>
                </div>
                <pre className="w-full h-44 p-3 rounded-lg border border-border bg-muted/40 text-[9.5px] font-mono text-foreground overflow-y-auto whitespace-pre-wrap leading-normal select-all">
                  {constructPrompt()}
                </pre>
              </div>
            </TabsContent>
          </Tabs>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-border bg-muted/20 flex gap-2 justify-end">
          <Button variant="outline" onClick={onClose} className="h-9 text-xs font-semibold px-4 rounded-xl border border-border bg-card">
            Cancel
          </Button>
          <Button onClick={handleRun} className="h-9 text-xs font-semibold px-4 rounded-xl bg-primary text-white hover:bg-primary/90 flex items-center gap-1.5 shadow-lg shadow-primary/20">
            <Sparkles size={13} /> Execute with AI Context
          </Button>
        </div>

      </div>
    </div>
  );
}
