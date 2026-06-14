import { useState } from "react";
import {
  LayoutDashboard, Briefcase, Users, FileText, BarChart2, Sparkles,
  Settings as SettingsIcon, Bell, Search, Sun, Moon, ChevronDown, Plus, LogOut,
  Zap, Menu, X, ShieldAlert, Sliders, Eye, EyeOff
} from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { Projects } from "./components/Projects";
import { ProjectDetail } from "./components/ProjectDetail";
import { NewProject } from "./components/NewProject";
import { Invoices } from "./components/Invoices";
import { ClientPortal } from "./components/ClientPortal";
import { Analytics } from "./components/Analytics";
import { AIAssistant } from "./components/AIAssistant";
import { Settings } from "./components/Settings";

// Auth Experience Screens
import { AuthLayout } from "./components/auth/AuthLayout";
import { Login } from "./components/auth/Login";
import { Register } from "./components/auth/Register";
import { OTPVerification } from "./components/auth/OTPVerification";
import { ForgotPassword } from "./components/auth/ForgotPassword";
import { ResetPassword } from "./components/auth/ResetPassword";
import { PasswordChangedSuccess } from "./components/auth/PasswordChangedSuccess";
import { Onboarding } from "./components/auth/Onboarding";
import { AccountLocked } from "./components/auth/AccountLocked";

// Client Portal Experience Screens
import { ClientPortalLogin } from "./components/clientportal/ClientPortalLogin";
import { ClientPortalWorkspace } from "./components/clientportal/ClientPortalWorkspace";

type Page =
  | "dashboard"
  | "projects"
  | "project-detail"
  | "new-project"
  | "invoices"
  | "clients"
  | "analytics"
  | "ai"
  | "settings"
  | "login"
  | "register"
  | "otp"
  | "forgot-password"
  | "reset-password"
  | "password-success"
  | "onboarding"
  | "locked"
  | "client-login"
  | "client-workspace";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: Briefcase, badge: "12" },
  { id: "clients", label: "Client Portal", icon: Users },
  { id: "invoices", label: "Invoices", icon: FileText, badge: "2", badgeColor: "bg-red-500" },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "ai", label: "AI Assistant", icon: Sparkles },
];

export default function App() {
  const [page, setPage] = useState<Page>("login"); // Start on login page to present new designs first
  const [projectId, setProjectId] = useState<number>(1);
  const [dark, setDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dynamic Authentication Session Management
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [settingsTab, setSettingsTab] = useState<"profile" | "sessions">("profile");

  // Floating Design sandbox controller
  const [showSandbox, setShowSandbox] = useState(true);

  const navigate = (p: string, id?: number) => {
    setPage(p as Page);
    if (id) setProjectId(id);
    setSidebarOpen(false);
  };

  const toggleDark = () => {
    setDark(d => {
      document.documentElement.classList.toggle("dark", !d);
      return !d;
    });
  };

  const handleSandboxNavigate = (screenId: string) => {
    switch (screenId) {
      case "login":
        setIsAuthenticated(false);
        setPage("login");
        break;
      case "register":
        setIsAuthenticated(false);
        setPage("register");
        break;
      case "otp":
        setIsAuthenticated(false);
        setPage("otp");
        break;
      case "forgot-password":
        setIsAuthenticated(false);
        setPage("forgot-password");
        break;
      case "reset-password":
        setIsAuthenticated(false);
        setPage("reset-password");
        break;
      case "password-success":
        setIsAuthenticated(false);
        setPage("password-success");
        break;
      case "onboarding":
        setIsAuthenticated(false);
        setPage("onboarding");
        break;
      case "locked":
        setIsAuthenticated(false);
        setPage("locked");
        break;
      case "client-login":
        setIsAuthenticated(false);
        setPage("client-login");
        break;
      case "client-workspace":
        setIsAuthenticated(false);
        setPage("client-workspace");
        break;
      case "profile":
        setIsAuthenticated(true);
        setPage("settings");
        setSettingsTab("profile");
        break;
      case "sessions":
        setIsAuthenticated(true);
        setPage("settings");
        setSettingsTab("sessions");
        break;
    }
  };

  const renderPage = () => {
    switch (page) {
      case "dashboard": return <Dashboard onNavigate={navigate} />;
      case "projects": return <Projects onNavigate={navigate} />;
      case "project-detail": return <ProjectDetail projectId={projectId} onBack={() => setPage("projects")} />;
      case "new-project": return <NewProject onBack={() => setPage("projects")} onNavigate={navigate} />;
      case "invoices": return <Invoices />;
      case "clients": return <ClientPortal onNavigate={navigate} />;
      case "analytics": return <Analytics />;
      case "ai": return <AIAssistant />;
      case "settings": return <Settings defaultTab={settingsTab} />;
      default: return <Dashboard onNavigate={navigate} />;
    }
  };

  const activePage = page === "project-detail" || page === "new-project" ? "projects" : page;

  // Unauthenticated/Auth flows render
  if (!isAuthenticated) {
    if (page === "client-login") {
      return (
        <div className="relative min-h-screen w-full flex bg-[#0b0d12]">
          <ClientPortalLogin
            onLoginSuccess={() => setPage("client-workspace")}
            onNavigateFreelancer={() => { setPage("login"); }}
          />
          {renderSandboxBar()}
        </div>
      );
    }

    if (page === "client-workspace") {
      return (
        <div className="relative min-h-screen w-full flex flex-col bg-background">
          <ClientPortalWorkspace
            onSignOut={() => setPage("client-login")}
          />
          {renderSandboxBar()}
        </div>
      );
    }

    if (page === "onboarding") {
      // Centered wizard screen for onboarding
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-[#0b0d12] relative overflow-hidden p-4">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#161922_1px,transparent_1px),linear-gradient(to_bottom,#161922_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25" />
          <div className="absolute top-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-[140px]" />

          <div className="w-full max-w-lg z-10">
            <Onboarding onComplete={() => { setIsAuthenticated(true); setPage("dashboard"); }} />
          </div>

          {/* Render sandbox toolbar inside */}
          {renderSandboxBar()}
        </div>
      );
    }

    return (
      <div className="relative min-h-screen w-full flex">
        <AuthLayout dark={dark} toggleDark={toggleDark}>
          {page === "login" && (
            <Login
              onNavigate={navigate}
              onLoginSuccess={() => { setIsAuthenticated(true); setPage("dashboard"); }}
            />
          )}
          {page === "register" && <Register onNavigate={navigate} />}
          {page === "otp" && (
            <OTPVerification
              onNavigate={navigate}
              onVerifySuccess={() => setPage("onboarding")}
            />
          )}
          {page === "forgot-password" && <ForgotPassword onNavigate={navigate} />}
          {page === "reset-password" && <ResetPassword onNavigate={navigate} />}
          {page === "password-success" && <PasswordChangedSuccess onNavigate={navigate} />}
          {page === "locked" && <AccountLocked onNavigate={navigate} />}
        </AuthLayout>

        {/* Render sandbox toolbar */}
        {renderSandboxBar()}
      </div>
    );
  }

  // Authenticated workspace flow render
  return (
    <div className="flex h-screen bg-background overflow-hidden relative" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-50 lg:z-auto flex flex-col w-60 h-full bg-sidebar border-r border-sidebar-border transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-sidebar-border">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="text-sidebar-foreground" style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "-0.01em" }}>FreelanceFlow</span>
          <span className="ml-auto text-primary text-xs font-bold px-1.5 py-0.5 rounded bg-primary/10">AI</span>
        </div>

        {/* User profile details */}
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div
            onClick={() => { setPage("settings"); setSettingsTab("profile"); }}
            className="flex items-center gap-2.5 cursor-pointer hover:bg-sidebar-accent rounded-lg px-2 py-2 -mx-2 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0" style={{ fontSize: "12px", fontWeight: 700 }}>AK</div>
            <div className="flex-1 min-w-0">
              <p className="text-sidebar-foreground truncate" style={{ fontSize: "13px", fontWeight: 500 }}>Alex Kim</p>
              <p className="text-sidebar-foreground/50" style={{ fontSize: "11px" }}>Pro Plan</p>
            </div>
            <ChevronDown size={13} className="text-sidebar-foreground/50" />
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="text-sidebar-foreground/40 px-3 mb-2" style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Workspace</p>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all text-left group ${activePage === item.id ? "bg-primary/20 text-primary" : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}
            >
              <item.icon size={15} className={activePage === item.id ? "text-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground"} />
              <span style={{ fontSize: "13px", fontWeight: activePage === item.id ? 600 : 400 }}>{item.label}</span>
              {item.badge && (
                <span className={`ml-auto px-1.5 py-0.5 rounded-full text-white ${item.badgeColor || "bg-sidebar-foreground/20"}`} style={{ fontSize: "10px", fontWeight: 700 }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Actions settings & signout */}
        <div className="px-3 py-4 border-t border-sidebar-border space-y-0.5">
          <button onClick={() => navigate("new-project")} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            <Plus size={13} />
            <span style={{ fontSize: "13px", fontWeight: 500 }}>New Project</span>
          </button>

          {/* Settings button */}
          <button
            onClick={() => { setPage("settings"); setSettingsTab("profile"); }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors ${page === "settings" ? "bg-sidebar-accent text-white" : "text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent"}`}
          >
            <SettingsIcon size={14} />
            <span style={{ fontSize: "13px" }}>Settings</span>
          </button>

          {/* Sign out button */}
          <button
            onClick={() => { setIsAuthenticated(false); setPage("login"); }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sidebar-foreground/50 hover:text-foreground hover:bg-sidebar-accent transition-colors"
          >
            <LogOut size={14} />
            <span style={{ fontSize: "13px" }}>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main panel body */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar header */}
        <header className="h-14 flex items-center gap-3 px-4 lg:px-6 border-b border-border bg-card shrink-0">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground p-1">
            <Menu size={18} />
          </button>

          {/* Breadcrumb pathing */}
          <div className="hidden sm:flex items-center gap-2 text-muted-foreground" style={{ fontSize: "13px" }}>
            <span>FreelanceFlow</span>
            <span>/</span>
            <span className="text-foreground capitalize font-medium">
              {page === "project-detail" ? "Projects / Brand Refresh" : page === "new-project" ? "Projects / New" : page === "ai" ? "AI Assistant" : page === "settings" ? `Settings / ${settingsTab === "profile" ? "Profile" : "Sessions"}` : page.charAt(0).toUpperCase() + page.slice(1)}
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Search mock */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-muted/30 text-muted-foreground cursor-pointer hover:bg-muted/50 transition-colors">
              <Search size={13} />
              <span style={{ fontSize: "13px" }}>Search...</span>
              <kbd className="px-1.5 py-0.5 rounded text-xs border border-border ml-8" style={{ fontSize: "10px" }}>⌘K</kbd>
            </div>

            {/* Dark mode */}
            <button onClick={toggleDark} className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Notifications mock */}
            <button className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>

            {/* Avatar info */}
            <div
              onClick={() => { setPage("settings"); setSettingsTab("profile"); }}
              className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all"
              style={{ fontSize: "11px", fontWeight: 700 }}
            >
              AK
            </div>
          </div>
        </header>

        {/* Main active subpage content */}
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>

      {/* Render sandbox toolbar inside dashboard workspace */}
      {renderSandboxBar()}
    </div>
  );

  // Reusable bottom sandbox bar for PM/Lead designer testing all 12 screens + client portals
  function renderSandboxBar() {
    return (
      <>
        {/* Toggle button */}
        <button
          onClick={() => setShowSandbox(!showSandbox)}
          className="fixed bottom-4 right-4 z-50 p-3 bg-primary text-white rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center justify-center"
          title="Toggle UI Sandbox Panel"
        >
          {showSandbox ? <X size={18} /> : <Sliders size={18} />}
        </button>


      </>
    );
  }
}
