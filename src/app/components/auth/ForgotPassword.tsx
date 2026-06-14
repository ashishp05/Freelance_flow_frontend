import React, { useState } from "react";
import { Mail, Smartphone, ArrowLeft, Loader2, KeyRound } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Alert, AlertDescription } from "../ui/alert";

interface ForgotPasswordProps {
  onNavigate: (page: string) => void;
}

export function ForgotPassword({ onNavigate }: ForgotPasswordProps) {
  const [method, setMethod] = useState<"email" | "mobile">("email");
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!inputValue.trim()) {
      setError(`Please enter your ${method === "email" ? "email address" : "mobile number"}.`);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess(`A password reset link has been dispatched to ${inputValue}.`);
      
      // Auto-navigate to reset screen after a delay for presentation flow
      setTimeout(() => {
        onNavigate("reset-password");
      }, 1500);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => onNavigate("login")}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-semibold transition-colors"
      >
        <ArrowLeft size={13} /> Back to Login
      </button>

      <div className="space-y-2">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
          <KeyRound size={20} />
        </div>
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "22px", fontWeight: 700 }}>
          Forgot password?
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          No worries. Choose how you would prefer to recover your credentials, and we'll send you a secure link.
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

      {/* Choice Card Options */}
      <div className="grid grid-cols-2 gap-3">
        <Card
          onClick={() => { setMethod("email"); setInputValue(""); setError(null); }}
          className={`p-3.5 border cursor-pointer rounded-xl text-left transition-all ${method === "email" ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border bg-card hover:bg-muted/40"}`}
        >
          <Mail size={16} className={`mb-2 ${method === "email" ? "text-primary" : "text-muted-foreground"}`} />
          <h3 className="text-xs font-bold text-foreground">Email Recovery</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">Send a link to your email inbox</p>
        </Card>

        <Card
          onClick={() => { setMethod("mobile"); setInputValue(""); setError(null); }}
          className={`p-3.5 border cursor-pointer rounded-xl text-left transition-all ${method === "mobile" ? "border-primary bg-primary/5 ring-1 ring-primary/20" : "border-border bg-card hover:bg-muted/40"}`}
        >
          <Smartphone size={16} className={`mb-2 ${method === "mobile" ? "text-primary" : "text-muted-foreground"}`} />
          <h3 className="text-xs font-bold text-foreground">Mobile Recovery</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">Send a code via SMS alert</p>
        </Card>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground/80 block">
            {method === "email" ? "Registered Email Address" : "Registered Mobile Number"}
          </label>
          <div className="relative">
            {method === "email" ? (
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            ) : (
              <Smartphone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            )}
            <Input
              type={method === "email" ? "email" : "tel"}
              placeholder={method === "email" ? "e.g. alex@company.com" : "e.g. +1 (555) 019-9000"}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              className="pl-10 h-11 rounded-xl border border-border bg-input-background focus:ring-primary focus:border-primary text-sm placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
        >
          {isLoading ? (
            <span className="flex items-center gap-1.5 justify-center">
              <Loader2 size={15} className="animate-spin" /> Dispatching...
            </span>
          ) : (
            "Send Reset Instructions"
          )}
        </Button>
      </form>
    </div>
  );
}
