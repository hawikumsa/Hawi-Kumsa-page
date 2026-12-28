export function ScoreDial({
  total,
  bandLabel,
  size = 168,
}: {
  total: number;
  bandLabel?: string;
  size?: number;
}) {
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, total / 32));
  const dash = circumference * progress;

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        role="img"
        aria-label={`Score ${total} out of 32${bandLabel ? `, ${bandLabel}` : ""}`}
      >
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(18,18,18,0.14)" strokeWidth="2" />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="butt"
          transform="rotate(-90 80 80)"
        />
        <text
          x="80"
          y="78"
          textAnchor="middle"
          fontFamily="var(--font-instrument-serif), Georgia, serif"
          fontSize="46"
          fill="#121212"
        >
          {total}
        </text>
        <text
          x="80"
          y="98"
          textAnchor="middle"
          fontFamily="var(--font-ibm-plex-mono), monospace"
          fontSize="8"
          letterSpacing="1.6"
          fill="#6F685E"
        >
          OUT OF 32
        </text>
      </svg>
    </div>
  );
}
