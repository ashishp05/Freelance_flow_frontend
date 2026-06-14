import React, { useState, useEffect } from "react";
import { User, Mail, Smartphone, Key, Monitor, ShieldCheck, Laptop, Tablet, AlertTriangle, LogOut, CheckCircle2, CloudLightning, ShieldAlert, Sparkles, Check } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner"; // Sonner is in dependencies!

export function Settings({ defaultTab = "profile" }: { defaultTab?: string }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);
  
  // Profile Settings States
  const [name, setName] = useState("Alex Kim");
  const [email, setEmail] = useState("alex@company.com");
  const [phone, setPhone] = useState("+1 (555) 019-9000");
  const [emailVerified, setEmailVerified] = useState(true);
  const [phoneVerified, setPhoneVerified] = useState(false);
  
  const [googleConnected, setGoogleConnected] = useState(true);
  const [appleConnected, setAppleConnected] = useState(false);
  
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  
  // Session Management States
  const [sessions, setSessions] = useState([
    { id: "s1", device: "Chrome on macOS", location: "San Francisco, US (IP: 192.168.1.104)", current: true, time: "Active Now", type: "desktop" },
    { id: "s2", device: "Safari on iPhone 15 Pro", location: "San Francisco, US (IP: 192.168.1.5)", current: false, time: "2 hours ago", type: "mobile" },
    { id: "s3", device: "Firefox on Windows PC", location: "San Jose, US (IP: 73.14.88.92)", current: false, time: "Yesterday, 4:18 PM", type: "desktop" }
  ]);

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setTimeout(() => {
      setIsSavingProfile(false);
      alert("Personal profile settings successfully updated!");
    }, 1200);
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Error: Confirm password does not match new password!");
      return;
    }
    setIsSavingPassword(true);
    setTimeout(() => {
      setIsSavingPassword(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      alert("Credentials successfully updated!");
    }, 1200);
  };

  const handleVerifyPhone = () => {
    setPhoneVerified(true);
    alert("Mobile number verified successfully!");
  };

  const handleTerminateSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
    alert("Session successfully terminated.");
  };

  const handleTerminateAll = () => {
    setSessions(prev => prev.filter(s => s.current));
    alert("All other active device sessions terminated.");
  };

  return (
    <div className="p-6 space-y-6 max-w-[1000px] mx-auto animate-fade-in">
      <div>
        <h1 className="text-foreground font-bold tracking-tight" style={{ fontSize: "22px" }}>Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account information, auth credentials, and active device sessions.</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="bg-muted border border-border/60 p-1 rounded-xl">
          <TabsTrigger value="profile" className="rounded-lg text-xs font-semibold px-4 py-2 capitalize transition-all">
            Profile Settings
          </TabsTrigger>
          <TabsTrigger value="sessions" className="rounded-lg text-xs font-semibold px-4 py-2 capitalize transition-all">
            Session Security
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: PROFILE SETTINGS */}
        <TabsContent value="profile" className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Avatar & Verification card */}
            <Card className="p-5 border border-border bg-card flex flex-col items-center justify-center space-y-4 rounded-2xl text-center">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center font-bold text-3xl shadow-lg shadow-primary/20 select-none">
                  AK
                </div>
                <button className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold">
                  Change Photo
                </button>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground">Alex Kim</h3>
                <p className="text-muted-foreground text-[11px]">Personal Account · Pro Plan Member</p>
              </div>

              {/* Status Badges */}
              <div className="w-full space-y-2.5 pt-3 border-t border-border/60">
                {/* Email verification status */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-muted/40 border border-border/40">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Mail size={13} />
                    <span>Email Address</span>
                  </div>
                  {emailVerified ? (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  ) : (
                    <button className="text-primary hover:underline font-bold text-[10px]">Verify</button>
                  )}
                </div>

                {/* Mobile verification status */}
                <div className="flex items-center justify-between text-xs p-2 rounded-xl bg-muted/40 border border-border/40">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Smartphone size={13} />
                    <span>Mobile Number</span>
                  </div>
                  {phoneVerified ? (
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Verified
                    </span>
                  ) : (
                    <button onClick={handleVerifyPhone} className="text-primary hover:underline font-bold text-[10px] bg-primary/10 px-2 py-0.5 rounded-full">
                      Verify Now
                    </button>
                  )}
                </div>
              </div>
            </Card>

            {/* Profile fields form */}
            <Card className="lg:col-span-2 p-5 border border-border bg-card rounded-2xl space-y-5">
              <h3 className="text-sm font-bold text-foreground">Personal Information</h3>
              <form onSubmit={handleProfileUpdate} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground/80 block">Full Name</label>
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-10 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground/80 block">Primary Email</label>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-10 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/80 block">Mobile Number</label>
                  <Input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-xs"
                  />
                </div>

                <Button type="submit" disabled={isSavingProfile} className="bg-primary hover:bg-primary/90 text-white rounded-xl h-10 text-xs font-semibold px-4 transition-colors">
                  {isSavingProfile ? "Saving changes..." : "Save Profile Settings"}
                </Button>
              </form>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Connected Accounts */}
            <Card className="p-5 border border-border bg-card rounded-2xl space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground">Connected Accounts</h3>
                <p className="text-muted-foreground text-xs">Configure third-party social logins associated with this account.</p>
              </div>

              <div className="space-y-3 pt-2">
                {/* Google Connection Row */}
                <div className="flex items-center justify-between p-3 border border-border bg-muted/20 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-border/80 flex items-center justify-center">
                      <svg width="14" height="14" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.41 0-6.19-2.78-6.19-6.19s2.78-6.19 6.19-6.19c1.55 0 2.96.57 4.05 1.51l3.05-3.05C18.99 1.94 15.82 1 12.24 1 5.92 1 12s4.92 11 11.24 11c6.16 0 11.23-4.5 11.23-11 0-.74-.08-1.48-.23-2.185H12.24Z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">Google Single Sign-On</h4>
                      <p className="text-[10px] text-muted-foreground">Connected as alex@company.com</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setGoogleConnected(!googleConnected)}
                    className={`h-8 px-3 rounded-lg text-[10px] font-semibold border ${googleConnected ? "bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20" : "bg-primary text-white hover:bg-primary/90"}`}
                  >
                    {googleConnected ? "Disconnect" : "Connect"}
                  </Button>
                </div>

                {/* Apple Connection Row */}
                <div className="flex items-center justify-between p-3 border border-border bg-muted/20 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-border/80 flex items-center justify-center text-black">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.1.09 2.23-.55 2.95-1.39Z" stroke="none"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-foreground">Apple ID Integration</h4>
                      <p className="text-[10px] text-muted-foreground">{appleConnected ? "Connected" : "Not connected yet"}</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setAppleConnected(!appleConnected)}
                    className={`h-8 px-3 rounded-lg text-[10px] font-semibold border ${appleConnected ? "bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20" : "bg-primary text-white hover:bg-primary/90"}`}
                  >
                    {appleConnected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Change Password Block */}
            <Card className="p-5 border border-border bg-card rounded-2xl space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-foreground">Change Password</h3>
                <p className="text-muted-foreground text-xs">Maintain lock security by updating passwords routinely.</p>
              </div>

              <form onSubmit={handlePasswordUpdate} className="space-y-3 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-semibold text-foreground/80 block">Current Password</label>
                  <Input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-9 rounded-xl border border-border bg-input-background text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">New Password</label>
                    <Input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 8 char"
                      className="h-9 rounded-xl border border-border bg-input-background text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-semibold text-foreground/80 block">Confirm Password</label>
                    <Input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new"
                      className="h-9 rounded-xl border border-border bg-input-background text-xs"
                    />
                  </div>
                </div>
                <Button type="submit" disabled={isSavingPassword} className="bg-primary hover:bg-primary/90 text-white rounded-xl h-9 text-xs font-semibold px-4 transition-colors w-full mt-1.5">
                  {isSavingPassword ? "Updating..." : "Update Password"}
                </Button>
              </form>
            </Card>
          </div>
        </TabsContent>

        {/* TAB 2: SESSION MANAGEMENT */}
        <TabsContent value="sessions" className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Session Stats Panel */}
            <Card className="p-5 border border-border bg-card rounded-2xl flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="text-sm font-bold text-foreground">Session Security</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Evaluate logs of active browser sessions authorized to access this freelancer workspace. Automatically logs out inactive devices.
                </p>
              </div>

              <div className="space-y-1.5 border-t border-border/60 pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last security check:</span>
                  <span className="text-foreground font-semibold">Today, 10:14 AM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Authorized Devices:</span>
                  <span className="text-primary font-bold">{sessions.length} sessions</span>
                </div>
              </div>

              <Button
                variant="outline"
                onClick={handleTerminateAll}
                disabled={sessions.length <= 1}
                className="w-full bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20 rounded-xl h-10 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5"
              >
                <LogOut size={13} />
                Sign Out Other Devices
              </Button>
            </Card>

            {/* List of active sessions */}
            <Card className="lg:col-span-2 p-5 border border-border bg-card rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-foreground">Authorized Browsers & Devices</h3>
                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">MERN Session Logs</span>
              </div>

              <div className="divide-y divide-border/60">
                {sessions.map((sess) => (
                  <div key={sess.id} className="py-3.5 flex items-start justify-between first:pt-0 last:pb-0 gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-muted border border-border/40 text-muted-foreground">
                        {sess.type === "desktop" ? <Laptop size={16} /> : <Tablet size={16} />}
                      </div>
                      <div className="text-left space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-foreground">{sess.device}</h4>
                          {sess.current && (
                            <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.25 rounded">
                              Current Session
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-muted-foreground">{sess.location}</p>
                        <p className="text-[9px] text-muted-foreground/60">{sess.time}</p>
                      </div>
                    </div>

                    {!sess.current && (
                      <button
                        onClick={() => handleTerminateSession(sess.id)}
                        className="text-[10px] font-bold text-red-500 hover:underline shrink-0"
                      >
                        Terminate
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
