"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  language?: string;
  className?: string;
}

export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={cn("chat-code group relative my-3 overflow-hidden rounded-xl", className)}>
      <div className="chat-code__bar flex items-center justify-between gap-2 px-3 py-2">
        <span className="text-[11px] font-medium uppercase tracking-wider opacity-60">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          className="chat-code__copy inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] opacity-70 transition hover:opacity-100"
        >
          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="chat-code__pre overflow-x-auto px-3.5 pb-3.5 pt-1 text-[13px] leading-relaxed">
        <code className={language ? `language-${language}` : undefined}>{code}</code>
      </pre>
    </div>
  );
}
