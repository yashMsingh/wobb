import { useMemo, useCallback, useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { PlatformFilter } from "@/components/search/PlatformFilter";
import { ProfileList } from "@/components/search/ProfileList";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";
import { useInfluencerStore } from "@/store/useInfluencerStore";
import { Sparkles } from "lucide-react";

const DEBOUNCE_MS = 300;

export function SearchPage() {
  const platform = useInfluencerStore((s) => s.platform);
  const searchQuery = useInfluencerStore((s) => s.searchQuery);
  const setPlatform = useInfluencerStore((s) => s.setPlatform);
  const setSearchQuery = useInfluencerStore((s) => s.setSearchQuery);

  // Local debounced value for filtering — avoids re-filtering on every keystroke
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);

  const filteredProfiles = useMemo(
    () => filterProfiles(allProfiles, debouncedQuery),
    [allProfiles, debouncedQuery]
  );

  const handlePlatformChange = useCallback(
    (p: typeof platform) => {
      setPlatform(p);
      setDebouncedQuery("");
    },
    [setPlatform]
  );

  return (
    <Layout>
      {/* Hero heading */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 12px",
            background: "rgba(124,58,237,0.12)",
            border: "1px solid rgba(124,58,237,0.25)",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            color: "#a78bfa",
            marginBottom: 16,
            letterSpacing: "0.04em",
          }}
        >
          <Sparkles size={12} />
          INFLUENCER DISCOVERY
        </div>
        <h1
          style={{
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 800,
            color: "var(--text-primary)",
            margin: "0 0 8px",
            letterSpacing: "-0.02em",
          }}
        >
          Find Your Perfect{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Influencers
          </span>
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "var(--text-secondary)",
            maxWidth: 480,
          }}
        >
          Browse top creators across Instagram, YouTube, and TikTok. Add them to
          your list for outreach.
        </p>
      </div>

      {/* Filters */}
      <PlatformFilter
        selected={platform}
        onChange={handlePlatformChange}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Results meta */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
          padding: "0 2px",
        }}
      >
        <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
          {debouncedQuery ? (
            <>
              <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
                {filteredProfiles.length}
              </span>{" "}
              of {allProfiles.length} results
            </>
          ) : (
            <>
              <span style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
                {allProfiles.length}
              </span>{" "}
              influencers
            </>
          )}
        </span>
      </div>

      {/* Profile list */}
      <ProfileList profiles={filteredProfiles} platform={platform} />
    </Layout>
  );
}
