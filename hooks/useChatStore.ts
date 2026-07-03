import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { UIMessage } from "ai";
import type { ConversationSession } from "@/types/chat";
import { createSession } from "@/lib/conversation-utils";

export type ModalType = "contact" | "instagram" | "phone" | null;

const MAX_SESSIONS = 24;

interface ChatUIState {
  isOpen: boolean;
  isDark: boolean;
  estimatedMs: number | null;
  setOpen: (open: boolean) => void;
  toggleOpen: () => void;
  setDark: (dark: boolean) => void;
  setEstimatedMs: (ms: number | null) => void;
}

interface ModalState {
  activeModal: ModalType;
  openModal: (modal: Exclude<ModalType, null>) => void;
  closeModal: () => void;
}

interface ConversationState {
  persistedMessages: UIMessage[];
  sessions: ConversationSession[];
  activeSessionId: string | null;
  chatId: string;
  _hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;
  setPersistedMessages: (messages: UIMessage[]) => void;
  archiveAndClear: (currentMessages: UIMessage[]) => void;
  loadSession: (sessionId: string) => UIMessage[] | null;
  upsertActiveSession: (messages: UIMessage[]) => void;
  clearConversation: () => void;
}

export const useChatUI = create<ChatUIState>((set) => ({
  isOpen: false,
  isDark: false,
  estimatedMs: null,
  setOpen: (open) => set({ isOpen: open }),
  toggleOpen: () => set((s) => ({ isOpen: !s.isOpen })),
  setDark: (dark) => set({ isDark: dark }),
  setEstimatedMs: (ms) => set({ estimatedMs: ms }),
}));

export const useModalStore = create<ModalState>((set) => ({
  activeModal: null,
  openModal: (modal) => set({ activeModal: modal }),
  closeModal: () => set({ activeModal: null }),
}));

export const useConversationStore = create<ConversationState>()(
  persist(
    (set, get) => ({
      persistedMessages: [],
      sessions: [],
      activeSessionId: null,
      chatId: "hiep-portfolio-chat",
      _hasHydrated: false,
      setHasHydrated: (v) => set({ _hasHydrated: v }),

      setPersistedMessages: (messages) => {
        set({ persistedMessages: messages });
        get().upsertActiveSession(messages);
      },

      upsertActiveSession: (messages) => {
        if (messages.length === 0) return;
        const { sessions, activeSessionId } = get();
        const title = createSession(messages).title;
        const now = Date.now();

        if (activeSessionId) {
          set({
            sessions: sessions.map((s) =>
              s.id === activeSessionId ? { ...s, messages, title, updatedAt: now } : s
            ),
          });
          return;
        }

        const newSession = createSession(messages);
        set({
          activeSessionId: newSession.id,
          sessions: [newSession, ...sessions].slice(0, MAX_SESSIONS),
        });
      },

      archiveAndClear: (currentMessages) => {
        const { sessions, activeSessionId } = get();
        if (currentMessages.length > 0) {
          const archived = createSession(currentMessages);
          const withoutDup = sessions.filter((s) => s.id !== activeSessionId);
          set({
            sessions: [archived, ...withoutDup].slice(0, MAX_SESSIONS),
            persistedMessages: [],
            activeSessionId: null,
          });
          return;
        }
        set({ persistedMessages: [], activeSessionId: null });
      },

      loadSession: (sessionId) => {
        const session = get().sessions.find((s) => s.id === sessionId);
        if (!session) return null;
        set({
          persistedMessages: session.messages,
          activeSessionId: session.id,
        });
        return session.messages;
      },

      clearConversation: () => {
        set({ persistedMessages: [], activeSessionId: null });
      },
    }),
    {
      name: "hiep-ai-conversation",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        persistedMessages: state.persistedMessages,
        sessions: state.sessions,
        activeSessionId: state.activeSessionId,
        chatId: state.chatId,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export function useConversationHydrated() {
  return useConversationStore((s) => s._hasHydrated);
}
