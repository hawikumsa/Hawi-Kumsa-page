export function Crest({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <title>Lucid Elegance crest</title>
      <rect
        x="0.75"
        y="0.75"
        width="46.5"
        height="46.5"
        fill="none"
        stroke="#c6a15b"
        strokeWidth="1"
      />
      <rect
        x="4.25"
        y="4.25"
        width="39.5"
        height="39.5"
        fill="none"
        stroke="#c6a15b"
        strokeWidth="0.5"
        opacity="0.55"
      />
      <path d="M14 15.5v17h9.5" fill="none" stroke="#f7f4ee" strokeWidth="1.4" />
      <path d="M24.5 32.5h9.5v-17" fill="none" stroke="#f7f4ee" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="1.4" fill="#c6a15b" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-serif tracking-[0.2em] ${
          compact ? "text-[0.95rem]" : "text-[1.05rem]"
        }`}
      >
        LUCID ELEGANCE
      </span>
      <span className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.24em] text-brass">
        Addis Ababa · London
      </span>
    </span>
  );
}
