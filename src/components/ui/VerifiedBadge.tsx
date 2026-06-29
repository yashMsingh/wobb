interface VerifiedBadgeProps {
  verified: boolean;
  size?: "sm" | "md";
}

export function VerifiedBadge({ verified, size = "sm" }: VerifiedBadgeProps) {
  if (!verified) return null;

  const dimension = size === "md" ? 16 : 13;

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Verified"
      style={{ display: "inline-block", verticalAlign: "middle", marginLeft: 4, flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="12" fill="#4f46e5" />
      <path
        d="M9 12.75L11.25 15 15 9.75"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
