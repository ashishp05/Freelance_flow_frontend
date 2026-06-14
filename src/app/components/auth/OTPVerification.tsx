import React, { useState, useEffect, useRef } from "react";
import { Loader2, ShieldCheck, Mail, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Alert, AlertDescription } from "../ui/alert";

interface OTPVerificationProps {
  onNavigate: (page: string) => void;
  onVerifySuccess: () => void;
}

export function OTPVerification({ onNavigate, onVerifySuccess }: OTPVerificationProps) {
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [timer, setTimer] = useState(59);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const inputRefs = useRef<HTMLInputElement[]>([]);

  // Ticking countdown timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // Handle inputs sequence
  const handleChange = (element: HTMLInputElement, index: number) => {
    const value = element.value;
    if (isNaN(Number(value))) return;

    const newCode = [...code];
    newCode[index] = value.substring(value.length - 1); // Only take last character
    setCode(newCode);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Backspace key trigger focus backward
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const fullCode = code.join("");
    if (fullCode.length < 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Mock error logic
      if (fullCode === "111111") {
        setError("Invalid verification code. Please enter '999999' or another sequence to verify.");
      } else {
        setSuccess("Code verified successfully!");
        setTimeout(() => {
          onVerifySuccess();
        }, 800);
      }
    }, 1800);
  };

  const handleResend = () => {
    if (timer > 0) return;
    setError(null);
    setSuccess("A new 6-digit verification code has been dispatched.");
    setTimer(59);
    setCode(Array(6).fill(""));
    setTimeout(() => inputRefs.current[0].focus(), 100);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button
        onClick={() => onNavigate("register")}
        className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-semibold transition-colors"
      >
        <ArrowLeft size={13} /> Back to Register
      </button>

      <div className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
          <ShieldCheck size={24} />
        </div>
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "22px", fontWeight: 700 }}>
          Verify your account
        </h2>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto leading-relaxed">
          We've sent a 6-digit confirmation code to your device. Enter it below to complete authorization.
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

      <form onSubmit={handleVerify} className="space-y-6">
        {/* OTP Input grid */}
        <div className="flex justify-between gap-2.5 max-w-xs mx-auto">
          {code.map((data, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              ref={(el) => { if (el) inputRefs.current[index] = el; }}
              value={data}
              onChange={(e) => handleChange(e.target, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              disabled={isLoading}
              className="w-11 h-12 rounded-xl text-center text-lg font-bold text-foreground bg-input-background border border-border focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
            />
          ))}
        </div>

        {/* Resend and Timer controls */}
        <div className="text-center text-xs font-medium space-y-2">
          <p className="text-muted-foreground">
            Didn't receive the code?{" "}
            {timer > 0 ? (
              <span className="text-foreground font-semibold">Resend in {timer}s</span>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                className="text-primary hover:underline font-bold inline-flex items-center gap-1"
              >
                <RefreshCw size={11} className="inline" /> Resend OTP
              </button>
            )}
          </p>
          <button
            type="button"
            onClick={() => onNavigate("register")}
            className="text-primary hover:underline text-[11px] block mx-auto"
          >
            Change Email / Phone Number
          </button>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors"
        >
          {isLoading ? (
            <span className="flex items-center gap-1.5 justify-center">
              <Loader2 size={15} className="animate-spin" /> Verifying Code...
            </span>
          ) : (
            "Verify & Continue"
          )}
        </Button>
      </form>

      {/* Sandbox guidance info */}
      <div className="p-3 bg-muted/40 border border-border rounded-xl text-[10px] text-muted-foreground text-center">
        💡 Test validation states: Entering <strong className="text-foreground">111111</strong> triggers an input failure error. Any other input succeeds.
      </div>
    </div>
  );
}
