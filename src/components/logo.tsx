import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="Apsollutions logo"
    >
      <defs>
        <linearGradient id="aps-mark" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e40af" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#aps-mark)" />
      <path
        d="M12.4 27.6 20 12l7.6 15.6"
        fill="none"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.1 22.3h7.8"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="27.6" cy="12.4" r="2.2" fill="#7dd3fc" />
    </svg>
  );
}

export function Logo({
  tone = "light",
  showTagline = false,
  className = "",
}: {
  tone?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Apsollutions — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark className="size-9 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[19px] font-semibold tracking-tight ${
            tone === "dark" ? "text-white" : "text-ink-900"
          }`}
        >
          <span className="text-brand-600">A</span>psollutions
        </span>
        {showTagline ? (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-300">
            Websites &amp; software
          </span>
        ) : null}
      </span>
    </Link>
  );
}
