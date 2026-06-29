interface StatCardProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  highlight?: boolean;
}

import React from "react";

export function StatCard({ label, value, icon, highlight }: StatCardProps) {
  return (
    <div
      style={{
        background: highlight
          ? "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(79,70,229,0.1))"
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${highlight ? "rgba(124,58,237,0.3)" : "rgba(255,255,255,0.07)"}`,
        borderRadius: 12,
        padding: "16px 20px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 12,
          color: highlight ? "#a78bfa" : "var(--text-muted)",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {icon}
        {label}
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: highlight ? "#c4b5fd" : "var(--text-primary)",
          lineHeight: 1.2,
        }}
      >
        {value}
      </div>
    </div>
  );
}
