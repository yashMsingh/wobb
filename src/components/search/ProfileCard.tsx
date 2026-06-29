import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Check, TrendingUp } from "lucide-react";
import type { Platform, UserProfileSummary } from "@/types";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { formatNumber } from "@/utils/formatters";
import { useInfluencerStore } from "@/store/useInfluencerStore";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
}

export const ProfileCard = memo(function ProfileCard({
  profile,
  platform,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const addToList = useInfluencerStore((s) => s.addToList);
  const removeFromList = useInfluencerStore((s) => s.removeFromList);
  const isInList = useInfluencerStore((s) => s.isInList);

  const added = isInList(profile.user_id);

  const handleCardClick = useCallback(() => {
    navigate(`/profile/${profile.username}?platform=${platform}`);
  }, [navigate, profile.username, platform]);

  const handleAddClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (added) {
        removeFromList(profile.user_id);
      } else {
        addToList({
          user_id: profile.user_id,
          username: profile.username,
          fullname: profile.fullname,
          picture: profile.picture,
          platform,
          followers: profile.followers,
          is_verified: profile.is_verified,
          addedAt: Date.now(),
        });
      }
    },
    [added, addToList, removeFromList, profile, platform]
  );

  const engagementPct =
    profile.engagement_rate !== undefined
      ? (profile.engagement_rate * 100).toFixed(2) + "%"
      : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      onClick={handleCardClick}
      className="glass-card"
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "16px 20px",
        marginBottom: 10,
        cursor: "pointer",
        width: "100%",
      }}
      role="article"
      aria-label={`${profile.fullname} influencer profile`}
    >
      {/* Avatar */}
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            padding: 2,
            background: "linear-gradient(135deg, #7c3aed, #4f46e5, #818cf8)",
          }}
        >
          <img
            src={profile.picture}
            alt={profile.fullname}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              display: "block",
              background: "var(--bg-card)",
            }}
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.fullname)}&background=7c3aed&color=fff`;
            }}
          />
        </div>
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            marginBottom: 2,
          }}
        >
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: "var(--text-primary)",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            @{profile.username}
          </span>
          <VerifiedBadge verified={profile.is_verified} />
        </div>

        <div
          style={{
            fontSize: 13,
            color: "var(--text-secondary)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            marginBottom: 6,
          }}
        >
          {profile.fullname}
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              color: "var(--text-muted)",
              background: "rgba(255,255,255,0.04)",
              padding: "2px 8px",
              borderRadius: 999,
              border: "1px solid var(--border)",
            }}
          >
            {formatNumber(profile.followers)} followers
          </span>
          {engagementPct && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 12,
                color: "#34d399",
                background: "rgba(16,185,129,0.1)",
                padding: "2px 8px",
                borderRadius: 999,
                border: "1px solid rgba(16,185,129,0.2)",
              }}
            >
              <TrendingUp size={11} />
              {engagementPct}
            </span>
          )}
        </div>
      </div>

      {/* Add to List button */}
      <motion.button
        onClick={handleAddClick}
        whileTap={{ scale: 0.9 }}
        id={`add-to-list-${profile.user_id}`}
        aria-label={added ? `Remove ${profile.fullname} from list` : `Add ${profile.fullname} to list`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 5,
          padding: "8px 14px",
          borderRadius: 999,
          border: added
            ? "1px solid rgba(16,185,129,0.4)"
            : "1px solid rgba(124,58,237,0.4)",
          background: added
            ? "rgba(16,185,129,0.12)"
            : "rgba(124,58,237,0.12)",
          color: added ? "#34d399" : "#a78bfa",
          cursor: "pointer",
          fontSize: 13,
          fontWeight: 600,
          flexShrink: 0,
          transition: "all 0.2s ease",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {added ? <Check size={14} /> : <Plus size={14} />}
        {added ? "Added" : "Add"}
      </motion.button>
    </motion.div>
  );
});
