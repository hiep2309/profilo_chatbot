"use client";

import { Plus, Sparkles, PanelLeftClose, PanelLeft, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import FriendshipCard from "./FriendshipCard";
import { SUGGESTED_QUESTIONS } from "@/hooks/useChat";
import { useCompanionStore } from "@/hooks/useCompanionStore";
import { groupSessionsByDate } from "@/lib/conversation-utils";
import type { ConversationSession } from "@/types/chat";
import { cn } from "@/lib/utils";
import type { SuggestedQuestion } from "@/types/chat";

interface ChatSidebarProps {
  onNewChat: () => void;
  onPrompt: (q: SuggestedQuestion) => void;
  onOpenSession: (sessionId: string) => void;
  sessions: ConversationSession[];
  activeSessionId: string | null;
  collapsed?: boolean;
  onToggle?: () => void;
  className?: string;
}

export default function ChatSidebar({
  onNewChat,
  onPrompt,
  onOpenSession,
  sessions,
  activeSessionId,
  collapsed,
  onToggle,
  className,
}: ChatSidebarProps) {
  const memory = useCompanionStore((s) => s.memory);
  const grouped = groupSessionsByDate(sessions);

  if (collapsed) {
    return (
      <div className={cn("flex flex-col items-center gap-2 border-r border-white/[0.06] py-3", className)}>
        <Button variant="ghost" size="icon" onClick={onToggle} aria-label="Expand sidebar">
          <PanelLeft className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onNewChat} aria-label="New chat">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <aside
      className={cn(
        "flex w-[240px] shrink-0 flex-col border-r border-white/[0.06] bg-[#0d1220]/80",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.06] p-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-semibold text-white">Hiệp AI</span>
        </div>
        {onToggle && (
          <Button variant="ghost" size="icon" onClick={onToggle} className="hidden md:flex" aria-label="Collapse">
            <PanelLeftClose className="h-4 w-4" />
          </Button>
        )}
      </div>

      <div className="p-3">
        <Button onClick={onNewChat} className="w-full justify-start gap-2" size="sm">
          <Plus className="h-4 w-4" />
          New chat
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        {grouped.length > 0 && (
          <div className="mb-4">
            <p className="mb-2 px-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
              History
            </p>
            <div className="space-y-3">
              {grouped.map((group) => (
                <div key={group.label}>
                  <p className="mb-1 px-2 text-[10px] text-slate-600">{group.label}</p>
                  <div className="space-y-0.5">
                    {group.items.map((session) => (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => onOpenSession(session.id)}
                        className={cn(
                          "flex w-full items-start gap-2 rounded-xl px-2 py-2 text-left text-xs transition",
                          session.id === activeSessionId
                            ? "bg-blue-500/15 text-blue-100"
                            : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        )}
                      >
                        <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                        <span className="line-clamp-2 leading-snug">{session.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mb-2 px-1 text-[10px] font-medium uppercase tracking-wider text-slate-500">
          Suggestions
        </p>
        <div className="space-y-1">
          {SUGGESTED_QUESTIONS.slice(0, 6).map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onPrompt(q)}
              className="w-full rounded-xl px-3 py-2 text-left text-xs text-slate-400 transition hover:bg-white/5 hover:text-slate-200"
            >
              {q.label}
            </button>
          ))}
        </div>
      </ScrollArea>

      <div className="space-y-3 border-t border-white/[0.06] p-3">
        <FriendshipCard />
        {memory.userName && (
          <p className="text-center text-[10px] text-slate-500">
            Remembering <span className="text-blue-300">{memory.userName}</span>
            {memory.favoriteLanguage && (
              <> · prefers {memory.favoriteLanguage.toUpperCase()}</>
            )}
          </p>
        )}
      </div>
    </aside>
  );
}
