import React from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "../ui/button";

interface PasswordChangedSuccessProps {
  onNavigate: (page: string) => void;
}

export function PasswordChangedSuccess({ onNavigate }: PasswordChangedSuccessProps) {
  return (
    <div className="space-y-6 text-center animate-fade-in py-4">
      {/* Animated Success Checkmark Graphic */}
      <div className="relative mx-auto w-20 h-20 flex items-center justify-center">
        {/* Pulsing Halos */}
        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping opacity-75" style={{ animationDuration: "2s" }} />
        <div className="absolute inset-2 bg-emerald-500/20 rounded-full animate-pulse" />
        <div className="absolute inset-4 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-500/30">
          <Check size={28} strokeWidth={3} className="animate-scale-up" />
        </div>
      </div>

      <div className="space-y-2 max-w-sm mx-auto">
        <h2 className="text-foreground tracking-tight" style={{ fontSize: "22px", fontWeight: 700 }}>
          Password reset successful
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Your credentials have been securely updated in our databases. You can now use your new password to sign in.
        </p>
      </div>

      {/* platform preview / extra value badge */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mx-auto animate-pulse">
        <Sparkles size={12} />
        <span>Client portal and workspace accounts updated</span>
      </div>

      <Button
        onClick={() => onNavigate("login")}
        className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-colors mt-2"
      >
        Return to Sign In
      </Button>
    </div>
  );
}
