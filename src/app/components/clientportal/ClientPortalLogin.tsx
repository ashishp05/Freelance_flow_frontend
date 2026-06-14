import React, { useState } from "react";
import { Lock, Mail, Smartphone, ArrowRight, Loader2, Link2, KeyRound } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Alert, AlertDescription } from "../ui/alert";

interface ClientPortalLoginProps {
  onLoginSuccess: () => void;
  onNavigateFreelancer: () => void;
}

export function ClientPortalLogin({ onLoginSuccess, onNavigateFreelancer }: ClientPortalLoginProps) {
  const [method, setMethod] = useState<"password" | "otp" | "magic-link">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    if (method === "password" && !password) {
      setError("Please enter your password.");
      return;
    }

    if (method === "otp" && !otp) {
      setError("Please enter the verification OTP.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  const handleMagicLink = () => {
    setError(null);
    setSuccess(null);
    if (!email.trim()) {
      setError("Please enter your email to request a magic link.");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess("A secure magic sign-in link has been sent to your email.");
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0b0d12] text-foreground p-4 relative overflow-hidden" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Visual background details */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#161922_1px,transparent_1px),linear-gradient(to_bottom,#161922_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-[120px] animate-pulse" />

      <Card className="w-full max-w-md p-6 md:p-8 bg-card border border-border rounded-2xl shadow-2xl space-y-6 z-10">
        
        {/* Brand logo & header */}
        <div className="text-center space-y-2">
          <div className="mx-auto w-10 h-10 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20 text-white font-extrabold text-lg">
            FF
          </div>
          <h1 className="text-foreground font-bold tracking-tight mt-3" style={{ fontSize: "22px" }}>
            Client Portal Access
          </h1>
          <p className="text-muted-foreground text-xs leading-normal max-w-xs mx-auto">
            Authorized project stakeholders only. Access contract documentation, active deliverables, and invoice billing.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="border-red-500/20 bg-red-500/10 text-red-500 rounded-xl">
            <AlertDescription className="text-xs font-medium">{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
            <AlertDescription className="text-xs font-medium">{success}</AlertDescription>
          </Alert>
        )}

        {/* Tab Controls for Auth Methods */}
        <div className="grid grid-cols-3 p-1 bg-muted rounded-xl text-center">
          <button
            onClick={() => { setMethod("password"); setError(null); }}
            className={`py-1.5 text-[10px] font-bold rounded-lg transition-all ${method === "password" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            Password
          </button>
          <button
            onClick={() => { setMethod("otp"); setError(null); }}
            className={`py-1.5 text-[10px] font-bold rounded-lg transition-all ${method === "otp" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            One-Time OTP
          </button>
          <button
            onClick={() => { setMethod("magic-link"); setError(null); }}
            className={`py-1.5 text-[10px] font-bold rounded-lg transition-all ${method === "magic-link" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            Magic Link
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email address */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground/80 block">Client Email Address</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="e.g. sarah@meridian.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
              />
            </div>
          </div>

          {/* Password Entry */}
          {method === "password" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-foreground/80 block">Password</label>
                <button
                  type="button"
                  className="text-xs font-medium text-primary hover:underline hover:text-primary/95 transition-all"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
          )}

          {/* OTP Entry */}
          {method === "otp" && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground/80 block">Verification OTP Code</label>
              <div className="relative">
                <Smartphone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter 6-digit OTP code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  disabled={isLoading}
                  className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
          )}

          {/* Submit Actions */}
          {method !== "magic-link" ? (
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-1.5 justify-center">
                  <Loader2 size={15} className="animate-spin" /> Verifying...
                </span>
              ) : (
                <span className="flex items-center gap-1 justify-center">
                  Enter Portal <ArrowRight size={15} />
                </span>
              )}
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleMagicLink}
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
            >
              {isLoading ? (
                <span className="flex items-center gap-1.5 justify-center">
                  <Loader2 size={15} className="animate-spin" /> Requesting link...
                </span>
              ) : (
                <span className="flex items-center gap-1.5 justify-center">
                  <Link2 size={15} /> Send Magic Link
                </span>
              )}
            </Button>
          )}
        </form>

        <div className="border-t border-border pt-4 text-center">
          <button
            onClick={onNavigateFreelancer}
            className="text-xs text-muted-foreground hover:text-foreground font-semibold inline-flex items-center gap-1"
          >
            ← Access Freelancer Admin Console
          </button>
        </div>

      </Card>
    </div>
  );
}
