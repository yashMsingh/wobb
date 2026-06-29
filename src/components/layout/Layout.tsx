import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Users, Search } from "lucide-react";
import { useInfluencerStore } from "@/store/useInfluencerStore";
import { SelectedList } from "@/components/list/SelectedList";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [listOpen, setListOpen] = useState(false);
  const count = useInfluencerStore((s) => s.selectedList.length);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Navbar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: "rgba(13, 15, 26, 0.90)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 9,
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Search size={16} color="white" />
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 800,
                background: "linear-gradient(135deg, #a78bfa, #818cf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Wobb
            </span>
            <span
              style={{
                fontSize: 13,
                color: "var(--text-muted)",
                fontWeight: 400,
                marginLeft: -4,
              }}
            >
              Influencer Search
            </span>
          </Link>

          {/* Right side — List button */}
          <button
            id="open-list-btn"
            onClick={() => setListOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              background:
                count > 0
                  ? "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(79,70,229,0.15))"
                  : "rgba(255,255,255,0.04)",
              border: `1px solid ${count > 0 ? "rgba(124,58,237,0.4)" : "var(--border)"}`,
              borderRadius: 999,
              color: count > 0 ? "#a78bfa" : "var(--text-secondary)",
              cursor: "pointer",
              fontSize: 14,
              fontWeight: 500,
              transition: "all 0.2s ease",
              fontFamily: "'Inter', sans-serif",
            }}
            aria-label={`Open influencer list (${count} selected)`}
          >
            <Users size={16} />
            <span>My List</span>
            {count > 0 && (
              <span className="badge-count">{count}</span>
            )}
          </button>
        </div>
      </header>

      {/* Page content */}
      <main style={{ flex: 1 }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "32px 24px",
          }}
        >
          {children}
        </div>
      </main>

      {/* Slide-out list drawer */}
      <SelectedList isOpen={listOpen} onClose={() => setListOpen(false)} />
    </div>
  );
}
