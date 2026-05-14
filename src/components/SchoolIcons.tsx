import { useId } from "react";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const gid = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 40 48" fill="none" aria-hidden>
      <path
        d="M4 10c0-4 3.5-7 8-8 6-1.5 12-1.5 18 0 4.5 1 8 4 8 8v22c0 6-4.5 11-10 14l-6 3-6-3C10 51 4 46 4 40V10Z"
        fill="#FCF9F6"
        stroke="#94A3B8"
        strokeWidth="1.5"
      />
      <path d="M8 14h24v10H8z" fill="#0B1B3A" />
      <path d="M20 12v20" stroke="#0B1B3A" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M16 34h8l-4 6-4-6Z" fill="#0B1B3A" />
      <path
        d="M6 40c4 2 8 3 14 3s10-1 14-3"
        stroke={`url(#ribbon-${gid})`}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={`ribbon-${gid}`} x1="6" y1="40" x2="34" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0B1B3A" />
          <stop offset="0.5" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#0B1B3A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`h-8 w-8 shrink-0 ${className}`}
      viewBox="0 0 36 36"
      width={32}
      height={32}
      fill="none"
      aria-hidden
    >
      <circle cx="18" cy="18" r="17" fill="#1E9FE8" fillOpacity="0.22" />
      <path
        d="M10 18.5 15.5 24 26 13"
        stroke="#0B1B3A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconCheckSmall({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={`shrink-0 text-brand-sky ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="9" fill="currentColor" fillOpacity="0.25" />
      <path
        d="M5.5 10.2 8.2 12.8 14.5 7.2"
        stroke="#0B1B3A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconGradCap({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 10.5 12 6l9 4.5-9 4.5-9-4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M6 12v4.5S9 20 12 20s6-3.5 6-3.5V12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 10v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconDocument({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 3h8l5 5v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M15 3v5h5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMapPin({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconCalendar({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="14" r="1" fill="currentColor" />
      <circle cx="12" cy="14" r="1" fill="currentColor" />
      <circle cx="16" cy="14" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconBanknote({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 9v6M18 9v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconDownload({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 4v11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 12l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 20h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconInfo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 10v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="7" r="1.2" fill="currentColor" />
    </svg>
  );
}
