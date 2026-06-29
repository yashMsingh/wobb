import { memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Users, Trash2, ListX } from "lucide-react";
import { useInfluencerStore } from "@/store/useInfluencerStore";
import { formatNumber } from "@/utils/formatters";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import type { Platform } from "@/types";

interface SelectedListProps {
  isOpen: boolean;
  onClose: () => void;
}

const PLATFORM_COLOR: Record<Platform, string> = {
  instagram: "#e1306c",
  youtube: "#ff0000",
  tiktok: "#69c9d0",
};

const PLATFORM_LABEL: Record<Platform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  tiktok: "TikTok",
};

export const SelectedList = memo(function SelectedList({
  isOpen,
  onClose,
}: SelectedListProps) {
  const { selectedList, removeFromList, clearList } = useInfluencerStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              zIndex: 40,
              backdropFilter: "blur(2px)",
            }}
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(420px, 95vw)",
              background: "var(--bg-surface)",
              borderLeft: "1px solid var(--border)",
              zIndex: 50,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: "20px 24px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Users size={18} color="white" />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "var(--text-primary)",
                    }}
                  >
                    My List
                  </div>
                  <div
                    style={{ fontSize: 12, color: "var(--text-muted)" }}
                  >
                    {selectedList.length}{" "}
                    {selectedList.length === 1 ? "influencer" : "influencers"}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {selectedList.length > 0 && (
                  <button
                    className="btn-danger"
                    onClick={clearList}
                    title="Clear all"
                  >
                    <Trash2 size={13} />
                    Clear
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="btn-ghost"
                  style={{ padding: "8px 10px" }}
                  aria-label="Close list"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* List content */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {selectedList.length === 0 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    height: "100%",
                    minHeight: 300,
                    color: "var(--text-muted)",
                  }}
                >
                  <ListX size={48} strokeWidth={1} />
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: "var(--text-secondary)",
                        marginBottom: 4,
                      }}
                    >
                      Your list is empty
                    </div>
                    <div style={{ fontSize: 13 }}>
                      Add influencers from the search results
                    </div>
                  </div>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {selectedList.map((entry, idx) => (
                    <motion.div
                      key={entry.user_id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                      transition={{ delay: idx * 0.03 }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "12px 14px",
                        marginBottom: 8,
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        borderRadius: 12,
                      }}
                    >
                      <img
                        src={entry.picture}
                        alt={entry.fullname}
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: "50%",
                          objectFit: "cover",
                          flexShrink: 0,
                          border: "2px solid rgba(124,58,237,0.3)",
                        }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(entry.fullname)}&background=7c3aed&color=fff`;
                        }}
                      />

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 4,
                            fontSize: 14,
                            fontWeight: 600,
                            color: "var(--text-primary)",
                            overflow: "hidden",
                            whiteSpace: "nowrap",
                            textOverflow: "ellipsis",
                          }}
                        >
                          @{entry.username}
                          <VerifiedBadge verified={entry.is_verified} />
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: "var(--text-muted)",
                            marginTop: 2,
                          }}
                        >
                          {formatNumber(entry.followers)} followers
                        </div>
                        <div style={{ marginTop: 4 }}>
                          <span
                            className="badge"
                            style={{
                              fontSize: 10,
                              color: PLATFORM_COLOR[entry.platform],
                              background: `${PLATFORM_COLOR[entry.platform]}1a`,
                              border: `1px solid ${PLATFORM_COLOR[entry.platform]}33`,
                            }}
                          >
                            {PLATFORM_LABEL[entry.platform]}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromList(entry.user_id)}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          border: "1px solid rgba(239,68,68,0.2)",
                          background: "rgba(239,68,68,0.08)",
                          color: "#f87171",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "all 0.15s ease",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background =
                            "rgba(239,68,68,0.2)";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background =
                            "rgba(239,68,68,0.08)";
                        }}
                        aria-label={`Remove ${entry.fullname} from list`}
                        title="Remove from list"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
});
