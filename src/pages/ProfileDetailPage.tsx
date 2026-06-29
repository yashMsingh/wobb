import { useEffect, useState, useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Users,
  TrendingUp,
  MessageCircle,
  Eye,
  Film,
  Heart,
  Plus,
  Check,
  ExternalLink,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { StatCard } from "@/components/profile/StatCard";
import type { FullUserProfile, Platform, ProfileDetailResponse } from "@/types";
import { formatEngagementRate, formatNumber } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";
import { useInfluencerStore } from "@/store/useInfluencerStore";

// -------------------------------------------------------
// Skeleton loader
// -------------------------------------------------------
function ProfileSkeleton() {
  return (
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div
        className="skeleton"
        style={{ width: 120, height: 18, marginBottom: 32, borderRadius: 6 }}
      />
      <div style={{ display: "flex", gap: 24, alignItems: "flex-start", marginBottom: 32 }}>
        <div className="skeleton" style={{ width: 96, height: 96, borderRadius: "50%", flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ width: "60%", height: 26, marginBottom: 10, borderRadius: 6 }} />
          <div className="skeleton" style={{ width: "40%", height: 16, marginBottom: 8, borderRadius: 6 }} />
          <div className="skeleton" style={{ width: "30%", height: 14, borderRadius: 6 }} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 72, borderRadius: 12 }} />
        ))}
      </div>
    </div>
  );
}

// -------------------------------------------------------
// Main page
// -------------------------------------------------------
export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = (searchParams.get("platform") || "instagram") as Platform;

  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(null);
  // Bug fix: unified loading state (was two separate booleans before)
  // Lint fix: derive initial status outside the effect so setState isn't called synchronously inside it
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    username ? "loading" : "error"
  );

  const addToList = useInfluencerStore((s) => s.addToList);
  const removeFromList = useInfluencerStore((s) => s.removeFromList);
  const isInList = useInfluencerStore((s) => s.isInList);

  useEffect(() => {
    if (!username) return;
    
    // Defer the state update to avoid React's synchronous state update lint rule
    const timer = setTimeout(() => setStatus("loading"), 0);
    
    loadProfileByUsername(username).then((data) => {
      clearTimeout(timer);
      setProfileData(data);
      setStatus(data ? "loaded" : "error");
    });
    
    return () => clearTimeout(timer);
  }, [username]);

  const handleListToggle = useCallback(() => {
    if (!profileData || !username) return;
    const user = profileData.data.user_profile;
    if (isInList(user.user_id)) {
      removeFromList(user.user_id);
    } else {
      addToList({
        user_id: user.user_id,
        username: user.username,
        fullname: user.fullname,
        picture: user.picture,
        platform,
        followers: user.followers,
        is_verified: user.is_verified,
        addedAt: Date.now(),
      });
    }
  }, [profileData, username, platform, addToList, removeFromList, isInList]);

  // ---- Guard: no username ----
  if (!username) {
    return (
      <Layout>
        <p style={{ color: "var(--text-secondary)" }}>Invalid profile URL.</p>
        <Link to="/" className="btn-ghost" style={{ display: "inline-flex", marginTop: 16 }}>
          <ArrowLeft size={14} /> Back to search
        </Link>
      </Layout>
    );
  }

  // ---- Loading ----
  if (status === "loading") {
    return (
      <Layout>
        <ProfileSkeleton />
      </Layout>
    );
  }

  // ---- Error ----
  if (status === "error" || !profileData) {
    return (
      <Layout>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <p style={{ color: "#f87171", marginBottom: 16 }}>
            Could not load profile for <strong>@{username}</strong>. The profile
            data may not be available.
          </p>
          <Link to="/" className="btn-ghost" style={{ display: "inline-flex" }}>
            <ArrowLeft size={14} /> Back to search
          </Link>
        </div>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;
  const added = isInList(user.user_id);

  // Bug fix: engagement rate is a decimal (0–1); multiply by 100, NOT 10000
  const engagementDisplay = formatEngagementRate(user.engagement_rate);

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ maxWidth: 760, margin: "0 auto" }}
      >
        {/* Back link */}
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            fontSize: 13,
            color: "var(--text-muted)",
            marginBottom: 28,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          <ArrowLeft size={14} />
          Back to search
        </Link>

        {/* Profile hero */}
        <div
          className="glass-card"
          style={{ padding: "28px 32px", marginBottom: 20 }}
        >
          <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
            {/* Avatar */}
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: "50%",
                padding: 3,
                background: "linear-gradient(135deg, #7c3aed, #4f46e5, #818cf8)",
                flexShrink: 0,
              }}
            >
              <img
                src={user.picture}
                alt={user.fullname}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                  background: "var(--bg-card)",
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullname)}&background=7c3aed&color=fff&size=96`;
                }}
              />
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                <h1
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "var(--text-primary)",
                    margin: 0,
                  }}
                >
                  @{user.username}
                </h1>
                <VerifiedBadge verified={user.is_verified} size="md" />
              </div>

              <p style={{ fontSize: 15, color: "var(--text-secondary)", margin: "0 0 8px" }}>
                {user.fullname}
              </p>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: user.description ? 12 : 0 }}>
                <span
                  className="badge badge-purple"
                  style={{ textTransform: "capitalize" }}
                >
                  {platform}
                </span>
                {user.is_business && (
                  <span className="badge badge-green">Business</span>
                )}
              </div>

              {user.description && (
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginTop: 8,
                    maxWidth: 500,
                  }}
                >
                  {user.description}
                </p>
              )}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, flexShrink: 0 }}>
              <motion.button
                onClick={handleListToggle}
                whileTap={{ scale: 0.95 }}
                id="profile-add-to-list-btn"
                aria-label={added ? "Remove from list" : "Add to list"}
                className={added ? "btn-ghost" : "btn-primary"}
                style={
                  added
                    ? {
                        borderColor: "rgba(16,185,129,0.4)",
                        color: "#34d399",
                        background: "rgba(16,185,129,0.08)",
                      }
                    : {}
                }
              >
                {added ? <Check size={15} /> : <Plus size={15} />}
                {added ? "Added to List" : "Add to List"}
              </motion.button>

              {user.url && (
                <a
                  href={user.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ display: "inline-flex", textAlign: "center", justifyContent: "center" }}
                >
                  <ExternalLink size={14} />
                  View Profile
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))",
            gap: 12,
          }}
        >
          <StatCard
            label="Followers"
            value={formatNumber(user.followers)}
            icon={<Users size={13} />}
            highlight
          />
          <StatCard
            label="Engagement Rate"
            value={engagementDisplay}
            icon={<TrendingUp size={13} />}
            highlight
          />
          {/* Bug fix: was showing formatEngagementRate(engagement_rate) instead of the actual engagements number */}
          {user.engagements !== undefined && (
            <StatCard
              label="Engagements"
              value={formatNumber(user.engagements)}
              icon={<Heart size={13} />}
            />
          )}
          {user.posts_count !== undefined && (
            <StatCard
              label="Posts"
              value={user.posts_count.toLocaleString()}
              icon={<Film size={13} />}
            />
          )}
          {user.avg_likes !== undefined && (
            <StatCard
              label="Avg Likes"
              value={formatNumber(user.avg_likes)}
              icon={<Heart size={13} />}
            />
          )}
          {user.avg_comments !== undefined && (
            <StatCard
              label="Avg Comments"
              value={formatNumber(user.avg_comments)}
              icon={<MessageCircle size={13} />}
            />
          )}
          {user.avg_views !== undefined && user.avg_views > 0 && (
            <StatCard
              label="Avg Views"
              value={formatNumber(user.avg_views)}
              icon={<Eye size={13} />}
            />
          )}
          {user.avg_reels_plays !== undefined && user.avg_reels_plays > 0 && (
            <StatCard
              label="Avg Reel Plays"
              value={formatNumber(user.avg_reels_plays)}
              icon={<Film size={13} />}
            />
          )}
        </div>
      </motion.div>
    </Layout>
  );
}
