import React, { useState } from "react";
import { ShieldAlert, Mail, MessageSquare, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { Alert, AlertDescription } from "../ui/alert";

interface AccountLockedProps {
  onNavigate: (page: string) => void;
}

export function AccountLocked({ onNavigate }: AccountLockedProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleUnlockRequest = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setMessage("A security recovery link has been dispatched to your primary email address.");
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in py-2">
      <div className="text-center space-y-3">
        {/* Lock warning graphic */}
        <div className="mx-auto w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-2">
          <ShieldAlert size={28} />
        </div>
        <h2 className="text-foreground tracking-tight font-bold" style={{ fontSize: "22px" }}>
          Workspace Locked
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto">
          Too many failed login attempts were registered (5/5). For your security, this account has been locked temporarily.
        </p>
      </div>

      {message && (
        <Alert className="border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
          <AlertDescription className="text-xs font-medium">{message}</AlertDescription>
        </Alert>
      )}

      {/* Security details checklist */}
      <div className="p-4 rounded-xl border border-border bg-muted/40 text-left space-y-2.5 text-xs">
        <div className="flex justify-between">
          <span className="text-muted-foreground">IP Address:</span>
          <span className="text-foreground font-semibold">192.168.1.104</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Lock duration:</span>
          <span className="text-red-500 font-semibold">30 minutes</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Reason:</span>
          <span className="text-foreground font-medium">Repeated invalid passwords</span>
        </div>
      </div>

      {/* Recovery Buttons */}
      <div className="space-y-3">
        <Button
          onClick={handleUnlockRequest}
          disabled={isLoading}
          className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-11 text-sm font-semibold transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 size={15} className="animate-spin" /> Sending link...
            </>
          ) : (
            <>
              <Mail size={15} /> Recover via Email link
            </>
          )}
        </Button>

        <Button
          variant="outline"
          onClick={() => window.open("mailto:support@freelanceflow.ai")}
          className="w-full h-11 border border-border bg-card text-foreground hover:bg-muted text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors"
        >
          <MessageSquare size={15} />
          Contact Support Desk
        </Button>
      </div>

      <div className="text-center pt-2">
        <button
          onClick={() => onNavigate("login")}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-semibold transition-colors"
        >
          <ArrowLeft size={13} /> Back to Sign In
        </button>
      </div>
    </div>
  );
}
