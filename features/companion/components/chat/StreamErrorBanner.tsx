"use client";

import { RefreshCw, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreamErrorBannerProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function StreamErrorBanner({
  message = "Something went wrong while generating a response.",
  onRetry,
  className,
}: StreamErrorBannerProps) {
  return (
    <div
      role="alert"
      className={cn(
        "chat-error flex items-start gap-3 rounded-2xl border px-3.5 py-3",
        className
      )}
    >
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-[var(--chat-text)]">
          Generation failed
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--chat-muted)]">
          {message}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="chat-action-btn mt-2"
          >
            <RefreshCw className="h-3 w-3" />
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
