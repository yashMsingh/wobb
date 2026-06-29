# Wobb Influencer Search

A polished, production-ready influencer discovery tool built on top of the Wobb assignment starter. Search, filter, and curate influencer lists across Instagram, YouTube, and TikTok.

## 🚀 Live Demo

> Deploy URL goes here after deployment

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run lint     # ESLint check
```

---

## What Changed

### 1. Bugs Fixed

| Bug | Location | Fix |
|-----|----------|-----|
| Engagement rate displayed at ×10000 instead of ×100 | `ProfileDetailPage` | Corrected multiplier; now uses shared `formatEngagementRate` util |
| "Engagements" stat card showed the rate string instead of the engagement count | `ProfileDetailPage` | Now displays the actual `user.engagements` number |
| Username search was case-sensitive | `dataHelpers.filterProfiles` | Both username and fullname comparisons now lowercased |
| Hardcoded `w-[700px]` on ProfileCard broke mobile | `ProfileCard` | Removed; replaced with responsive flex layout |
| `clickCount` stale state closure — logged wrong count, entire feature was noise | `SearchPage` | Removed entirely |
| Dead `SearchBar.tsx` component — defined but never imported | `SearchBar.tsx` | Removed (absorbed into PlatformFilter) |
| Redundant `loaded` + `profileData` dual state | `ProfileDetailPage` | Unified into a single `status` enum |
| Wrong `import.meta.glob` generic type | `profileLoader.ts` | Fixed to `{ default: ProfileDetailResponse }` |
| `react-beautiful-dnd` incompatible with React 19 | `package.json` | Removed; replaced with `framer-motion` |
| No React Context existed — stated in brief but missing | entire app | Added Zustand from scratch |

### 2. UI/UX Redesign

Complete redesign from the ground up:

- **Dark mode** design with deep navy/slate base
- **Glass-morphism cards** with gradient borders on hover
- **Inter font** from Google Fonts
- **Gradient brand accent** (purple → indigo) consistent across the app
- **Sticky navbar** with logo and list count badge
- **Gradient avatar rings** on profile cards
- **Platform-specific colors** (Instagram pink, YouTube red, TikTok cyan)
- **Skeleton loading** on the profile detail page
- **Responsive layout** — works on mobile (375px) and desktop (1440px)
- **Micro-animations** via framer-motion on hover, tap, and list transitions

### 3. Zustand State Management

Replaced (non-existent) React Context with a **Zustand store** (`src/store/useInfluencerStore.ts`):

- `platform` — active platform filter
- `searchQuery` — current search input
- `selectedList` — curated influencer list, **persisted to localStorage** via `zustand/middleware persist`
- Selector-based subscriptions so components only re-render when their slice changes

### 4. Add to List Feature

Fully implemented:

- **Add** from search card or profile detail page
- **Duplicate prevention** — `addToList` checks `user_id` before inserting
- **Remove** per entry from the slide-out drawer, or from the detail page button
- **Clear all** button in the drawer
- **Persistent** across page refreshes (localStorage)
- **Slide-out drawer** with `framer-motion` animations, empty state, platform badges
- Count badge on the navbar updates reactively

### 5. Code Quality

New folder structure:

```
src/
├── components/
│   ├── layout/     Layout.tsx
│   ├── list/       SelectedList.tsx
│   ├── profile/    StatCard.tsx
│   ├── search/     ProfileCard, ProfileList, PlatformFilter
│   └── ui/         VerifiedBadge
├── pages/
├── store/          useInfluencerStore.ts
├── types/
└── utils/
```

- `React.memo` on `ProfileCard`, `ProfileList`, `SelectedList`
- Proper TypeScript types including new `ListEntry` interface
- `useCallback` on all event handlers
- Clean separation of concerns

### 6. Performance Optimizations

- `useMemo` on `allProfiles` and `filteredProfiles` in `SearchPage`
- **Debounced search** (300ms) — avoids filtering on every keystroke
- `React.memo` on `ProfileCard` and `ProfileList` — avoids re-rendering the list when only the drawer state changes
- Selector subscriptions in Zustand — components subscribe to only the slice they need
- Lazy profile loading via `import.meta.glob` (already present, now correctly typed)

---

## Libraries Added

| Library | Version | Reason |
|---------|---------|--------|
| `zustand` | ^5.0 | State management with `persist` middleware |
| `framer-motion` | ^12.0 | Animations and micro-interactions |
| `lucide-react` | ^0.525 | Consistent icon set |

**Removed:**
- `react-beautiful-dnd` — incompatible with React 19 (this was a planted bug)

---

## Assumptions

- Profile JSON files are keyed by username (e.g., `mrbeast.json`). The URL at `/profile/:username` must match the filename exactly.
- Engagement rate in the raw data is a **decimal fraction** (e.g., `0.012` = 1.2%), not a percentage.
- The "Add to List" feature is scoped per-session with localStorage persistence; no backend is required.

## Trade-offs

- **No backend / API** — data is static JSON. A real app would paginate and fetch from an API.
- **framer-motion** adds ~50KB gzipped but provides significantly better animation DX than hand-rolled CSS.
- **Zustand persist** stores the entire `selectedList` in localStorage. For very large lists this could be optimized with compression or an IndexedDB adapter.

## Remaining Improvements

- [ ] Unit tests (Vitest + React Testing Library)
- [ ] Infinite scroll / virtualized list for large result sets
- [ ] Sorting (by followers, engagement rate)
- [ ] Additional filters (min/max followers, verified only)
- [ ] Export list as CSV
- [ ] Accessibility audit (screen reader testing)
