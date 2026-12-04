import type { UniverseData } from "./types";

export interface ActivityChange {
  /** Human label for the room that changed, e.g. "the planner". */
  label: string;
  /** Where to look when the notice is opened. */
  href: string;
}

/**
 * The shared rooms worth telling the other person about. Settings and profiles
 * are left out on purpose so a theme or widget change never pings anyone.
 */
const WATCHED: { key: keyof UniverseData; label: string; href: string }[] = [
  { key: "events", label: "the planner", href: "/planner" },
  { key: "loveNotes", label: "a love note", href: "/close" },
  { key: "moods", label: "a check-in", href: "/close" },
  { key: "prayers", label: "a prayer request", href: "/faith" },
  { key: "intentions", label: "a prayer intention", href: "/faith" },
  { key: "spiritualReflections", label: "a reflection", href: "/faith" },
  { key: "readingPlans", label: "your reading plan", href: "/reading" },
  { key: "trips", label: "a trip", href: "/money" },
  { key: "goals", label: "a shared goal", href: "/money" },
  { key: "moneyTalks", label: "a money note", href: "/money" },
  { key: "memories", label: "a memory", href: "/memories" },
  { key: "keepsakes", label: "a keepsake", href: "/memories" },
  { key: "prayerCards", label: "the prayer board", href: "/prayer-board" },
  { key: "musicNotes", label: "a music note", href: "/" },
  { key: "openWhen", label: "an open-when letter", href: "/memories" },
  { key: "rituals", label: "a ritual", href: "/close" },
];

/**
 * Compares two snapshots of the shared document and returns the rooms that
 * changed. Used only for the partner's updates, never for your own edits.
 */
export function describeChanges(previous: UniverseData, next: UniverseData): ActivityChange[] {
  const changes: ActivityChange[] = [];
  for (const section of WATCHED) {
    const before = JSON.stringify(previous[section.key] ?? null);
    const after = JSON.stringify(next[section.key] ?? null);
    if (before !== after) changes.push({ label: section.label, href: section.href });
  }
  return changes;
}
