"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, Globe, ExternalLink } from "lucide-react";
import contact from "@/data/contact.json";
import about from "@/data/about.json";
import { useModalStore } from "@/hooks/useChatStore";
import { cn } from "@/lib/utils";

function ModalShell({
  title,
  onClose,
  children,
  isDark,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  isDark?: boolean;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[400] flex items-end justify-center p-4 sm:items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ y: 40, scale: 0.96 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 40, scale: 0.96 }}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "relative w-full max-w-md rounded-3xl border p-6 shadow-ai",
          isDark
            ? "border-white/10 bg-zinc-900/95 text-zinc-100"
            : "border-black/8 bg-white/95 text-zinc-900"
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 hover:bg-black/5 dark:hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function LinkRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-3 rounded-2xl border border-black/5 p-3 dark:border-white/10">
      <span className="text-[#c45d3e]">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-zinc-500">{label}</p>
        <p className="truncate text-sm font-medium">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-80">
        {inner}
      </a>
    );
  }
  return inner;
}

export default function PortfolioModals({ isDark }: { isDark?: boolean }) {
  const { activeModal, closeModal } = useModalStore();

  return (
    <AnimatePresence>
      {activeModal === "contact" && (
        <ModalShell title="Contact Hiệp" onClose={closeModal} isDark={isDark}>
          <div className="space-y-2">
            <LinkRow icon={<Mail className="h-4 w-4" />} label="Email" value={contact.email} href={`mailto:${contact.email}`} />
            <LinkRow icon={<Globe className="h-4 w-4" />} label="Facebook" value="GhostDider" href={contact.facebook} />
            {contact.github !== "https://github.com/yourusername" && (
              <LinkRow icon={<ExternalLink className="h-4 w-4" />} label="GitHub" value="GitHub" href={contact.github} />
            )}
            {contact.linkedin !== "https://linkedin.com/in/yourprofile" && (
              <LinkRow icon={<ExternalLink className="h-4 w-4" />} label="LinkedIn" value="LinkedIn" href={contact.linkedin} />
            )}
          </div>
        </ModalShell>
      )}

      {activeModal === "instagram" && (
        <ModalShell title="Instagram" onClose={closeModal} isDark={isDark}>
          {contact.instagram ? (
            <LinkRow icon={<ExternalLink className="h-4 w-4" />} label="Instagram" value="@profile" href={contact.instagram} />
          ) : (
            <p className="text-sm text-zinc-500">
              Instagram is not available in the portfolio yet. Contact via email or Facebook.
            </p>
          )}
        </ModalShell>
      )}

      {activeModal === "phone" && (
        <ModalShell title="Phone" onClose={closeModal} isDark={isDark}>
          {contact.phone ? (
            <LinkRow icon={<Phone className="h-4 w-4" />} label="Phone" value={contact.phone} href={`tel:${contact.phone}`} />
          ) : (
            <p className="text-sm text-zinc-500">
              Phone number is not listed. Please use email: {contact.email}
            </p>
          )}
        </ModalShell>
      )}
    </AnimatePresence>
  );
}

export function downloadCv() {
  const link = document.createElement("a");
  link.href = about.cvUrl;
  link.download = "Hiep-CV.pdf";
  link.target = "_blank";
  link.click();
}
