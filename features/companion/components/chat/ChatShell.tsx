"use client";

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Shared chat surface tokens via CSS variables — dark/light ready */
export function ChatShell({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("chat-ui", className)} {...props}>
      {children}
    </div>
  );
}
