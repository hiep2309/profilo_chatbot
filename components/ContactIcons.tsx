import type { ReactNode } from "react";

/** Brand-accurate contact icons (real-world logos) */
export function EmailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#EA4335" />
      <path d="M3.5 6.5 12 13l8.5-6.5" stroke="#fff" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 18.5 10 12M20.5 18.5 14 12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path
        d="M16.5 12.5h-2.3V20h-3.1v-7.5H9.3V9.8h1.8V8.1c0-1.8 1.1-3.1 3.2-3.1.6 0 1.3.1 1.9.2v2.2h-1.1c-.9 0-1.1.4-1.1 1.1v1.3h2.3l-.3 2.7z"
        fill="#fff"
      />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        d="M7.1 9.3H4.6V19h2.5V9.3zM5.85 4.5A1.45 1.45 0 1 0 5.86 7.4a1.45 1.45 0 0 0-.01-2.9zM19.4 19h-2.5v-5.1c0-1.4-.5-2.3-1.8-2.3-.9 0-1.5.6-1.7 1.2-.1.2-.1.5-.1.8V19h-2.5s.05-8.1 0-9.7h2.5v1.4c.4-.6 1.1-1.5 2.7-1.5 2 0 3.4 1.3 3.4 4.1V19z"
        fill="#fff"
      />
    </svg>
  );
}

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <circle className="contact-brand-github-bg" cx="12" cy="12" r="11" fill="#181717" />
      <path
        className="contact-brand-github-mark"
        fill="#fff"
        d="M12 4.5c-4.1 0-7.5 3.4-7.5 7.5 0 3.3 2.1 6.1 5.1 7.1.4.1.5-.2.5-.4v-1.4c-2.1.5-2.5-.9-2.5-.9-.3-.9-.8-1.1-.8-1.1-.7-.5.1-.5.1-.5.7.1 1.1.8 1.1.8.7 1.1 1.7.8 2.2.6.1-.5.3-.8.5-1-1.7-.2-3.4-.8-3.4-3.7 0-.8.3-1.5.8-2-.1-.2-.3-.9.1-1.9 0 0 .6-.2 2.1.8a7 7 0 0 1 3.8 0c1.4-1 2.1-.8 2.1-.8.4 1 .2 1.7.1 1.9.5.5.8 1.2.8 2 0 2.9-1.8 3.5-3.5 3.7.3.2.5.7.5 1.4v2.1c0 .2.1.5.5.4 3-.9 5.1-3.8 5.1-7.1 0-4.1-3.4-7.5-7.5-7.5z"
      />
    </svg>
  );
}

export const contactBrandIcons: Record<string, (props: { className?: string }) => ReactNode> = {
  email: EmailIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};
