/**
 * Formats a raw follower / view count into a human-readable string.
 * e.g. 1_500_000 → "1.5M"
 */
export function formatNumber(count: number): string {
  if (count >= 1_000_000) return (count / 1_000_000).toFixed(1) + "M";
  if (count >= 1_000) return (count / 1_000).toFixed(1) + "K";
  return count.toLocaleString();
}

/**
 * Formats a raw follower count with the "followers" suffix for display.
 */
export function formatFollowers(count: number): string {
  return formatNumber(count);
}

/**
 * Formats an engagement rate (decimal fraction 0–1) as a percentage string.
 * Bug fix: original ProfileDetailPage multiplied by 10000 instead of 100.
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || rate === null) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}
