import type { UniverseData } from "./types";
import { relativeTime } from "./time";

export interface Notice {
  id: string;
  kind: "note" | "prayer" | "reading" | "money" | "plan" | "mood";
  title: string;
  detail: string;
  href: string;
  when: string;
}

export function buildNotifications(data: UniverseData): Notice[] {
  const notices: Notice[] = [];
  const partner = data.people.me;
  const you = data.people.you;

  const latestNote = [...data.loveNotes]
    .filter((note) => !note.revealOn || note.revealOn <= new Date().toISOString().slice(0, 10))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];

  if (latestNote) {
    notices.push({
      id: `note-${latestNote.id}`,
      kind: "note",
      title: `A new note from ${latestNote.from === "me" ? partner.name : you.name}`,
      detail: latestNote.text,
      href: "/close",
      when: relativeTime(latestNote.createdAt),
    });
  }

  const pendingPrayers = data.prayers.filter(
    (prayer) => prayer.visibility === "shared" && ["new", "updated", "praying"].includes(prayer.status),
  );
  if (pendingPrayers.length) {
    notices.push({
      id: "prayers",
      kind: "prayer",
      title: `${pendingPrayers.length} prayer ${pendingPrayers.length === 1 ? "request needs" : "requests need"} an update`,
      detail: pendingPrayers[0].title,
      href: "/faith",
      when: relativeTime(pendingPrayers[0].createdAt),
    });
  }

  const plan = data.readingPlans[0];
  if (plan) {
    const done = plan.chapters.filter((c) => c.progress.you === "done" && c.progress.me === "done").length;
    notices.push({
      id: "reading",
      kind: "reading",
      title: "Your shared reading is waiting",
      detail: `${done}/${plan.chapters.length} chapters finished · ${plan.title}`,
      href: "/reading",
      when: "today",
    });
  }

  const visit = data.goals[0];
  if (visit) {
    const saved = visit.contributions.reduce((sum, c) => sum + c.amount, 0);
    notices.push({
      id: "money",
      kind: "money",
      title: `${visit.title.charAt(0).toUpperCase()}${visit.title.slice(1)} is ${Math.round(
        (saved / visit.target) * 100,
      )}% there`,
      detail: "One tiny step closer to the life we're dreaming of.",
      href: "/money",
      when: "2 days ago",
    });
  }

  notices.push({
    id: "plan",
    kind: "plan",
    title: "Sunday check-in is waiting for you",
    detail: "Our weekly reflection has room for three more notes.",
    href: "/planner",
    when: "this week",
  });

  return notices;
}
