import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight, Smartphone } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Alert, AlertDescription } from "../ui/alert";

interface LoginProps {
  onNavigate: (page: string) => void;
  onLoginSuccess: () => void;
}

export function Login({ onNavigate, onLoginSuccess }: LoginProps) {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validation rules
    if (!emailOrPhone.trim()) {
      setError("Please enter your email address or mobile number.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      // Simulate account lock logic on 3 failed attempts
      if (emailOrPhone === "lock@freelanceflow.ai") {
        onNavigate("locked");
        return;
      }

      onLoginSuccess();
    }, 1500);
  };

  const handleSocialLogin = (platform: string) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-1">
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "24px", fontWeight: 700 }}>
          Welcome back
        </h2>
        <p className="text-muted-foreground text-sm">
          Enter your credentials to access your client portal and workspace.
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="border-red-500/20 bg-red-500/10 text-red-500 rounded-xl">
          <AlertDescription className="text-xs font-medium">{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        {/* Email or Phone field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/80 block">Email or Mobile Number</label>
          <div className="relative">
            {emailOrPhone.match(/^\d+$/) ? (
              <Smartphone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            ) : (
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            )}
            <Input
              type="text"
              placeholder="e.g. alex@company.com or +15550199"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              disabled={isLoading}
              className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Password field */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-foreground/80 block">Password</label>
            <button
              type="button"
              onClick={() => onNavigate("forgot-password")}
              className="text-xs font-medium text-primary hover:underline hover:text-primary/95 transition-all"
            >
              Forgot Password?
            </button>
          </div>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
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
        </div>

        {/* Remember me */}
        <div className="flex items-center gap-2">
          <Checkbox id="remember" className="rounded border-border text-primary focus:ring-primary h-4 w-4" />
          <label htmlFor="remember" className="text-xs text-muted-foreground cursor-pointer select-none font-medium">
            Remember this device for 30 days
          </label>
        </div>

        {/* Login Button */}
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
              Sign In <ArrowRight size={15} />
            </span>
          )}
        </Button>
      </form>

      {/* Social Login Divider */}
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t border-border"></div>
        <span className="flex-shrink mx-3 text-muted-foreground text-[10px] font-semibold tracking-wider uppercase">Or continue with</span>
        <div className="flex-grow border-t border-border"></div>
      </div>

      {/* Social Login Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          disabled={isLoading}
          onClick={() => handleSocialLogin("Google")}
          className="h-10 border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          {/* Google Icon SVG */}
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
          onClick={() => handleSocialLogin("Apple")}
          className="h-10 border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          {/* Apple Icon SVG */}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="mr-1.5">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.1.09 2.23-.55 2.95-1.39Z" />
          </svg>
          Apple
        </Button>
      </div>

      <div className="text-center text-xs text-muted-foreground pt-2 font-medium">
        Don't have an account?{" "}
        <button
          onClick={() => onNavigate("register")}
          disabled={isLoading}
          className="text-primary hover:underline font-semibold"
        >
          Create an Account
        </button>
      </div>

      {/* Security sandbox reminder info */}
      <div className="p-3 bg-muted/40 border border-border rounded-xl text-[10px] text-muted-foreground text-center">
        💡 Enter <strong className="text-foreground">lock@freelanceflow.ai</strong> to test Screen 8 (Account Locked) verification flows.
      </div>
    </div>
  );
}
