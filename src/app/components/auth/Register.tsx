import React, { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, Check, ShieldAlert, Smartphone } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Alert, AlertDescription } from "../ui/alert";

interface RegisterProps {
  onNavigate: (page: string) => void;
}

export function Register({ onNavigate }: RegisterProps) {
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Password requirements calculation
  const reqs = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const strengthScore = Object.values(reqs).filter(Boolean).length;
  
  const getStrengthLabel = () => {
    if (!password) return { text: "Too short", color: "bg-muted-foreground/30", textCls: "text-muted-foreground" };
    if (strengthScore <= 1) return { text: "Weak", color: "bg-red-500", textCls: "text-red-500" };
    if (strengthScore === 2) return { text: "Fair", color: "bg-orange-500", textCls: "text-orange-500" };
    if (strengthScore === 3) return { text: "Good", color: "bg-yellow-500", textCls: "text-amber-500 dark:text-amber-400" };
    return { text: "Strong Password", color: "bg-emerald-500", textCls: "text-emerald-500" };
  };

  const strength = getStrengthLabel();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (method === "email" && !email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (method === "mobile" && !mobile.trim()) {
      setError("Please enter your mobile phone number.");
      return;
    }
    if (strengthScore < 3) {
      setError("Please choose a stronger password matching the security criteria.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please verify.");
      return;
    }
    if (!agreeTerms) {
      setError("You must read and agree to the Terms of Service.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onNavigate("otp");
    }, 2000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="space-y-1">
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "24px", fontWeight: 700 }}>
          Create your account
        </h2>
        <p className="text-muted-foreground text-sm">
          Get started with your AI-driven freelance operations workspace today.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="border-red-500/20 bg-red-500/10 text-red-500 rounded-xl">
          <AlertDescription className="text-xs font-medium">{error}</AlertDescription>
        </Alert>
      )}

      {/* Segmented Controls for Email vs Phone Signup */}
      <div className="grid grid-cols-2 p-1 bg-muted rounded-xl">
        <button
          onClick={() => { setMethod("email"); setError(null); }}
          className={`py-2 text-xs font-semibold rounded-lg transition-all ${method === "email" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          Register using Email
        </button>
        <button
          onClick={() => { setMethod("mobile"); setError(null); }}
          className={`py-2 text-xs font-semibold rounded-lg transition-all ${method === "mobile" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
        >
          Register using Mobile
        </button>
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-foreground/80 block">Full Name</label>
          <div className="relative">
            <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="e.g. Alex Kim"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={isLoading}
              className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Email or Phone field based on tab selection */}
        {method === "email" ? (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground/80 block">Email Address</label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-foreground/80 block">Mobile Number</label>
            <div className="relative">
              <Smartphone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="tel"
                placeholder="+1 (555) 019-9000"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                disabled={isLoading}
                className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
              />
            </div>
          </div>
        )}

        {/* Password */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-foreground/80 block">Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="pl-10 pr-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {/* Interactive Password Strength Display */}
          {password && (
            <div className="space-y-2 mt-2 p-2.5 bg-muted/40 rounded-lg border border-border/60">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-muted-foreground font-medium">Strength:</span>
                <span className={`font-semibold ${strength.textCls}`}>{strength.text}</span>
              </div>
              <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden flex gap-0.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-full flex-1 transition-all duration-300 ${step <= strengthScore ? strength.color : "bg-muted-foreground/20"}`}
                  />
                ))}
              </div>
              {/* Requirements Checklist */}
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1 text-[10px]">
                {[
                  { label: "8+ characters", met: reqs.length },
                  { label: "1 uppercase letter", met: reqs.upper },
                  { label: "1 number", met: reqs.number },
                  { label: "1 special character", met: reqs.special },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-1">
                    <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${item.met ? "bg-emerald-500/10 text-emerald-500" : "text-muted-foreground/40"}`}>
                      <Check size={9} strokeWidth={3} />
                    </div>
                    <span className={item.met ? "text-foreground/80 font-medium" : "text-muted-foreground"}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-foreground/80 block">Confirm Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
              className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Terms Acceptance */}
        <div className="flex items-start gap-2.5 pt-1">
          <Checkbox
            id="terms"
            checked={agreeTerms}
            onCheckedChange={(checked) => setAgreeTerms(!!checked)}
            className="rounded border-border text-primary focus:ring-primary h-4 w-4 mt-0.5"
          />
          <label htmlFor="terms" className="text-xs text-muted-foreground leading-normal cursor-pointer select-none">
            I agree to the{" "}
            <a href="#" className="text-primary hover:underline font-semibold">Terms of Service</a> and{" "}
            <a href="#" className="text-primary hover:underline font-semibold">Privacy Policy</a>.
          </label>
        </div>

        {/* Register Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
        >
          {isLoading ? (
            <span className="flex items-center gap-1.5 justify-center">
              <Loader2 size={15} className="animate-spin" /> Creating Account...
            </span>
          ) : (
            <span className="flex items-center gap-1 justify-center">
              Create Account <ArrowRight size={15} />
            </span>
          )}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-border"></div>
        <span className="flex-shrink mx-3 text-muted-foreground text-[10px] font-semibold tracking-wider uppercase">Or sign up with</span>
        <div className="flex-grow border-t border-border"></div>
      </div>

      {/* Social Register */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          disabled={isLoading}
          onClick={() => onNavigate("onboarding")}
          className="h-10 border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" className="mr-1.5">
            <path
              fill="#EA4335"
              d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.41 0-6.19-2.78-6.19-6.19s2.78-6.19 6.19-6.19c1.55 0 2.96.57 4.05 1.51l3.05-3.05C18.99 1.94 15.82 1 12.24 1 5.92 1 1 5.92 1 12s4.92 11 11.24 11c6.16 0 11.23-4.5 11.23-11 0-.74-.08-1.48-.23-2.185H12.24Z"
            />
          </svg>
          Google
        </Button>
        <Button
          variant="outline"
          disabled={isLoading}
          onClick={() => onNavigate("onboarding")}
          className="h-10 border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.1.09 2.23-.55 2.95-1.39Z" />
          </svg>
          Apple
        </Button>
      </div>

      <div className="text-center text-xs text-muted-foreground pt-2 font-medium">
        Already have an account?{" "}
        <button
          onClick={() => onNavigate("login")}
          disabled={isLoading}
          className="text-primary hover:underline font-semibold"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
