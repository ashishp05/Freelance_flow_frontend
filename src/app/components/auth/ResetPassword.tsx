import React, { useState } from "react";
import { Lock, Eye, EyeOff, Loader2, Check, ShieldCheck, HelpCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Alert, AlertDescription } from "../ui/alert";
import { Card } from "../ui/card";

interface ResetPasswordProps {
  onNavigate: (page: string) => void;
}

export function ResetPassword({ onNavigate }: ResetPasswordProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Requirements calculation
  const reqs = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const strengthScore = Object.values(reqs).filter(Boolean).length;
  
  const getStrengthLabel = () => {
    if (!password) return { text: "Weak", color: "bg-muted-foreground/30", textCls: "text-muted-foreground" };
    if (strengthScore <= 1) return { text: "Weak", color: "bg-red-500", textCls: "text-red-500" };
    if (strengthScore === 2) return { text: "Fair", color: "bg-orange-500", textCls: "text-orange-500" };
    if (strengthScore === 3) return { text: "Good", color: "bg-yellow-500", textCls: "text-amber-500 dark:text-amber-400" };
    return { text: "Strong Password", color: "bg-emerald-500", textCls: "text-emerald-500" };
  };

  const strength = getStrengthLabel();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (strengthScore < 3) {
      setError("Please choose a stronger password matching the security criteria.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please verify.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onNavigate("password-success");
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
          <Lock size={20} />
        </div>
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "22px", fontWeight: 700 }}>
          Choose a new password
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Create a secure, complex password to safeguard your freelance workspace details.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="border-red-500/20 bg-red-500/10 text-red-500 rounded-xl">
          <AlertDescription className="text-xs font-medium">{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleReset} className="space-y-4">
        {/* Password */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/80 block">New Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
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

          {/* Interactive Strength Meter */}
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
              {/* Checklist */}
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
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/80 block">Confirm New Password</label>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isLoading}
              className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Security Tips Card */}
        <Card className="p-3.5 border border-border bg-card/60 rounded-xl space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
            <HelpCircle size={14} className="text-primary" />
            <span>Password Security Tips</span>
          </div>
          <ul className="text-[10px] text-muted-foreground space-y-1.5 list-disc list-inside leading-normal pl-0.5">
            <li>Avoid common patterns like "123456" or your birth date</li>
            <li>Incorporate uppercase letters, numbers, and unique symbols</li>
            <li>Do not reuse passwords from other financial/SaaS portals</li>
            <li>Change passwords periodically to reduce credential leak risks</li>
          </ul>
        </Card>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
        >
          {isLoading ? (
            <span className="flex items-center gap-1.5 justify-center">
              <Loader2 size={15} className="animate-spin" /> Saving Password...
            </span>
          ) : (
            "Reset Password"
          )}
        </Button>
      </form>
    </div>
  );
}
