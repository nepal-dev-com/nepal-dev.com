import type { ReactNode } from "react";

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-6 text-crimson-text"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 20 9 7l4 7 2.5-4L22 20Z" />
      </svg>
      <span>
        nepal-dev<span className="text-ink-soft">.com</span>
      </span>
    </span>
  );
}

export function StatusPill() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink">
      <span className="relative flex size-2">
        <span className="absolute inset-0 animate-pulse-dot rounded-full bg-crimson" />
        <span className="relative size-2 rounded-full bg-crimson" />
      </span>
      Coming soon
    </span>
  );
}

export function Arrow({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={`size-4 ${direction === "up" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2.5v11M3.5 9 8 13.5 12.5 9" />
    </svg>
  );
}

// The Nepali flag's double-pennant outline, used where the trail ends.
export function Pennant({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 32" className={className}>
      <path
        d="M3 2v29"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M4 3 21 11H10l11 10H4Z" fill="currentColor" />
    </svg>
  );
}

const avatarTints = [
  "bg-crimson text-white",
  "bg-blue text-white",
  "bg-ink text-paper",
];

export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");
  const tint = avatarTints[name.length % avatarTints.length];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${tint}`}
    >
      {initials}
    </span>
  );
}

export function ButtonLink({
  href,
  tone = "crimson",
  children,
}: {
  href: string;
  tone?: "crimson" | "paper";
  children: ReactNode;
}) {
  const tones = {
    crimson: "bg-crimson text-white hover:bg-[#b80f30]",
    paper: "bg-[#fffdf8] text-[#1f1a17] hover:bg-[#f3ead9]",
  };
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium transition-[background-color,transform] duration-300 ease-out-expo active:scale-[0.97] ${tones[tone]}`}
    >
      {children}
    </a>
  );
}
