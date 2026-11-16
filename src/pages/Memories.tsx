import { useMemo, useState } from "react";
import {
  CalendarHeart,
  Camera,
  Heart,
  Lock,
  Mail,
  MailOpen,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Stamp,
} from "lucide-react";
import { toast } from "sonner";
import { makeId, useUniverse } from "@/store/universe";
import { formatDateIn } from "@/lib/time";
import { PageHeading, MascotAvatar, Pill } from "@/components/kit/bits";
import { Panel, StickyNote } from "@/components/kit/panel";
import { EmptyState, SectionCard, SelectField, TextField, TextareaField } from "@/components/kit/controls";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Memory, OpenWhenLetter, PersonId } from "@/lib/types";

const KINDS: Memory["kind"][] = ["letter", "photo", "moment", "milestone", "date"];

const PALETTES: Record<Memory["palette"], string> = {
  peach: "bg-peach-soft",
  powder: "bg-powder-soft",
  butter: "bg-butter-soft",
  sage: "bg-sage-soft/80",
  lilac: "bg-lilac",
};

const OCCASIONS = [
  "When you miss me",
  "When you need encouragement",
  "When you had a difficult day",
  "When you accomplish something",
  "On your birthday",
  "On our anniversary",
  "When we finally see each other",
];

export default function Memories() {
  const { data, mutate } = useUniverse();
  const [filter, setFilter] = useState<"all" | Memory["kind"]>("all");
  const [query, setQuery] = useState("");
  const [memoryDraft, setMemoryDraft] = useState<Memory | null>(null);
  const [letterDraft, setLetterDraft] = useState<OpenWhenLetter | null>(null);
  const [openLetter, setOpenLetter] = useState<OpenWhenLetter | null>(null);
  const [editingAnniversary, setEditingAnniversary] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const memories = useMemo(() => {
    return [...data.memories]
      .filter((memory) => (filter === "all" ? true : memory.kind === filter))
      .filter((memory) =>
        query.trim()
          ? `${memory.title} ${memory.body} ${memory.tags.join(" ")}`
              .toLowerCase()
              .includes(query.toLowerCase())
          : true,
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [data.memories, filter, query]);

  const saveMemory = () => {
    if (!memoryDraft || !memoryDraft.title.trim()) {
      toast("Give this memory a title");
      return;
    }
    mutate((state) => {
      const exists = state.memories.some((memory) => memory.id === memoryDraft.id);
      return {
        ...state,
        memories: exists
          ? state.memories.map((memory) => (memory.id === memoryDraft.id ? memoryDraft : memory))
          : [memoryDraft, ...state.memories],
      };
    });
    setMemoryDraft(null);
    toast("A new memory has found its home");
  };

  const saveLetter = () => {
    if (!letterDraft || !letterDraft.title.trim()) {
      toast("A letter needs a title");
      return;
    }
    mutate((state) => {
      const exists = state.openWhen.some((letter) => letter.id === letterDraft.id);
      return {
        ...state,
        openWhen: exists
          ? state.openWhen.map((letter) => (letter.id === letterDraft.id ? letterDraft : letter))
          : [...state.openWhen, letterDraft],
      };
    });
    setLetterDraft(null);
    toast("Sealed and kept");
  };

  return (
    <div className="flex flex-col gap-3">
      <PageHeading eyebrow="our little time capsule" title="Memories & Letters">
        <Button variant="soft" size="sm" onClick={() => setLetterDraft({ id: makeId("ow"), occasion: OCCASIONS[0], title: "", body: "", from: "you" })}>
          <Mail className="h-3.5 w-3.5" /> Seal a letter
        </Button>
        <Button
          variant="note"
          size="sm"
          onClick={() =>
            setMemoryDraft({
              id: makeId("memory"),
              title: "",
              date: today,
              body: "",
              tags: [],
              kind: "moment",
              visibility: "shared",
              author: "you",
              palette: "peach",
            })
          }
        >
          <Plus className="h-3.5 w-3.5" /> Add a memory
        </Button>
      </PageHeading>

      <div className="flex flex-wrap items-center gap-1.5">
        {(["all", ...KINDS] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            onClick={() => setFilter(kind)}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[0.64rem] font-bold capitalize transition",
              filter === kind
                ? "border-sage/50 bg-sage text-primary-foreground"
                : "border-border/70 bg-card/80 text-muted-foreground hover:text-ink",
            )}
          >
            {kind}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-1.5 rounded-full border border-border/70 bg-card/80 px-2.5 py-1">
          <Search className="h-3 w-3 text-muted-foreground" aria-hidden />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search our scrapbook"
            className="w-36 bg-transparent text-[0.68rem] outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
        <div className="xl:col-span-8">
          {memories.length === 0 ? (
            <SectionCard title="An empty page, for now">
              <EmptyState
                icon={<Camera className="h-5 w-5" />}
                title="Nothing kept here yet"
                note="Start with one memory: a first call, a parcel, an ordinary evening. Add a date and a few lines, and it lives here."
                action={
                  <Button
                    size="sm"
                    variant="note"
                    className="mt-1"
                    onClick={() =>
                      setMemoryDraft({
                        id: makeId("memory"),
                        title: "",
                        date: today,
                        body: "",
                        tags: [],
                        kind: "moment",
                        visibility: "shared",
                        author: "you",
                        palette: "peach",
                      })
                    }
                  >
                    <Plus className="h-3 w-3" /> Keep our first memory
                  </Button>
                }
              />
            </SectionCard>
          ) : (
            <div className="columns-1 gap-3 sm:columns-2 [&>*]:mb-3">
              {memories.map((memory, index) => (
                <article
                  key={memory.id}
                  className={cn(
                    "grain relative break-inside-avoid rounded-xl border border-border/70 p-3 shadow-card",
                    PALETTES[memory.palette],
                    index % 4 === 0 ? "rotate-[0.5deg]" : index % 4 === 2 ? "-rotate-[0.4deg]" : "",
                  )}
                >
                  <span className="washi absolute -top-2 left-4 h-4 w-12 rotate-[-4deg] rounded-[2px] opacity-80" />
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[0.58rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        {memory.kind} · {formatDateIn(new Date(memory.date), "UTC", true)}
                      </p>
                      <h3 className="hand text-[1.2rem] leading-tight text-ink/85">{memory.title}</h3>
                    </div>
                    {memory.visibility === "private" ? (
                      <Pill tone="cream">
                        <Lock className="h-2.5 w-2.5" /> private
                      </Pill>
                    ) : (
                      <Heart className="mt-1 h-3 w-3 shrink-0 text-coral/70" aria-hidden />
                    )}
                  </div>
                  <p className="font-read text-[0.78rem] leading-snug text-ink-soft">{memory.body}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1">
                    {memory.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-card/70 px-1.5 py-0.5 text-[0.54rem] font-semibold text-ink-soft"
                      >
                        #{tag}
                      </span>
                    ))}
                    <span className="ml-auto flex items-center gap-1 text-[0.54rem] text-muted-foreground">
                      <MascotAvatar
                        name={memory.author === "you" ? data.people.you.companion : data.people.me.companion}
                        className="h-3.5 w-3.5"
                      />
                      {memory.author === "you" ? data.people.you.nickname : data.people.me.nickname}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 xl:col-span-4">
          <Panel
            title="Open when…"
            icon={<MailOpen className="h-3.5 w-3.5 text-sage" aria-hidden />}
            action={<span>{data.openWhen.length} letters</span>}
          >
            <ul className="flex flex-col gap-2">
              {data.openWhen.map((letter) => {
                const sealed = letter.sealUntil ? letter.sealUntil > today : false;
                return (
                  <li key={letter.id} className="rounded-xl border border-border/70 bg-card/85 p-2.5 shadow-sm">
                    <p className="text-[0.56rem] font-bold uppercase tracking-wide text-sage">{letter.occasion}</p>
                    <p className="hand text-[1.05rem] leading-tight">{letter.title}</p>
                    {sealed ? (
                      <p className="mt-1 flex items-center gap-1 text-[0.62rem] text-muted-foreground">
                        <Lock className="h-3 w-3" /> Sealed until{" "}
                        {formatDateIn(new Date(letter.sealUntil!), "UTC", true)}
                      </p>
                    ) : (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="mt-1 h-6 px-1.5 text-[0.6rem]"
                        onClick={() => setOpenLetter(letter)}
                      >
                        <MailOpen className="h-3 w-3" /> Open this letter
                      </Button>
                    )}
                  </li>
                );
              })}
              {data.openWhen.length === 0 && (
                <li className="rounded-lg border border-dashed border-border/80 bg-card/60 px-2 py-2 text-[0.62rem] leading-snug text-muted-foreground">
                  No letters yet. Write one for a hard day, a birthday, or the day you finally see each other.
                </li>
              )}
            </ul>
          </Panel>

          <Panel title="Our dates" icon={<CalendarHeart className="h-3.5 w-3.5 text-sage" aria-hidden />}>
            <ul className="flex flex-col gap-1.5 text-[0.68rem]">
              <li className="flex items-center justify-between gap-2 rounded-lg bg-blush/70 px-2 py-1.5">
                <span className="font-semibold">Our anniversary</span>
                {editingAnniversary ? (
                  <input
                    type="date"
                    autoFocus
                    aria-label="Our anniversary date"
                    value={data.settings.anniversary}
                    onChange={(event) =>
                      mutate((state) => ({
                        ...state,
                        settings: { ...state.settings, anniversary: event.target.value },
                      }))
                    }
                    onBlur={() => {
                      setEditingAnniversary(false);
                      toast("Anniversary saved", { description: "Your day counter and dates now use it." });
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") event.currentTarget.blur();
                      if (event.key === "Escape") setEditingAnniversary(false);
                    }}
                    className="h-7 rounded-lg border border-border bg-card px-1.5 text-[0.68rem] font-bold text-ink"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingAnniversary(true)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-bold transition hover:bg-card/80"
                    aria-label="Edit our anniversary date"
                    title="Edit our anniversary"
                  >
                    {data.settings.anniversary
                      ? formatDateIn(new Date(data.settings.anniversary), "UTC", true)
                      : "Set our date"}
                    <Pencil className="h-2.5 w-2.5 text-muted-foreground" aria-hidden />
                  </button>
                )}
              </li>
              {data.memories
                .filter((memory) => memory.kind === "date" || memory.kind === "milestone")
                .slice(0, 3)
                .map((memory) => (
                  <li key={memory.id} className="flex items-center justify-between gap-2 rounded-lg bg-muted/50 px-2 py-1.5">
                    <span className="truncate font-semibold">{memory.title}</span>
                    <button
                      type="button"
                      onClick={() => setMemoryDraft({ ...memory })}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-muted-foreground transition hover:bg-card/80 hover:text-ink"
                      aria-label={`Edit the date for ${memory.title}`}
                      title="Edit this date"
                    >
                      {formatDateIn(new Date(memory.date), "UTC")}
                      <Pencil className="h-2.5 w-2.5" aria-hidden />
                    </button>
                  </li>
                ))}
              <li className="px-1 pt-0.5 text-[0.58rem] text-muted-foreground">
                Tap any date to change it — memories open with their full details.
              </li>
            </ul>
          </Panel>

          <StickyNote tone="blush" className="mx-auto w-[88%] rotate-[1.2deg]">
            a new memory has found its home.
          </StickyNote>

          <Panel title="Stamps & keepsakes" icon={<Stamp className="h-3.5 w-3.5 text-sage" aria-hidden />}>
            <p className="text-[0.66rem] leading-snug text-muted-foreground">
              Photos and scans can be attached once secure storage is connected — until then, write it down so the
              feeling is never lost.
            </p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-dashed border-border bg-card text-sage">
                <Camera className="h-4 w-4" />
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-lg border border-dashed border-border bg-card text-sage">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-[0.58rem] text-muted-foreground">coming with your backend</span>
            </div>
          </Panel>
        </div>
      </div>

      <Dialog open={Boolean(memoryDraft)} onOpenChange={(open) => !open && setMemoryDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-[1.5rem]">Keep this one</DialogTitle>
            <DialogDescription className="text-[0.75rem]">
              A moment, a photo caption, a letter — whatever you want to find again.
            </DialogDescription>
          </DialogHeader>
          {memoryDraft && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <TextField
                label="Title"
                value={memoryDraft.title}
                onChange={(event) => setMemoryDraft({ ...memoryDraft, title: event.target.value })}
                className="sm:col-span-2"
              />
              <TextField
                label="Date"
                type="date"
                value={memoryDraft.date}
                onChange={(event) => setMemoryDraft({ ...memoryDraft, date: event.target.value })}
              />
              <SelectField
                label="Kind"
                value={memoryDraft.kind}
                onChange={(value) => setMemoryDraft({ ...memoryDraft, kind: value as Memory["kind"] })}
                options={KINDS.map((kind) => ({ value: kind, label: kind }))}
              />
              <TextareaField
                label="The memory"
                value={memoryDraft.body}
                onChange={(event) => setMemoryDraft({ ...memoryDraft, body: event.target.value })}
                className="sm:col-span-2"
              />
              <TextField
                label="Tags (comma separated)"
                value={memoryDraft.tags.join(", ")}
                onChange={(event) =>
                  setMemoryDraft({
                    ...memoryDraft,
                    tags: event.target.value
                      .split(",")
                      .map((tag) => tag.trim())
                      .filter(Boolean),
                  })
                }
                className="sm:col-span-2"
              />
              <SelectField
                label="Visibility"
                value={memoryDraft.visibility}
                onChange={(value) =>
                  setMemoryDraft({ ...memoryDraft, visibility: value as Memory["visibility"] })
                }
                options={[
                  { value: "shared", label: "Shared with my partner" },
                  { value: "private", label: "Private draft" },
                ]}
              />
              <SelectField
                label="Paper colour"
                value={memoryDraft.palette}
                onChange={(value) => setMemoryDraft({ ...memoryDraft, palette: value as Memory["palette"] })}
                options={(Object.keys(PALETTES) as Memory["palette"][]).map((palette) => ({
                  value: palette,
                  label: palette,
                }))}
              />
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="soft" size="sm" onClick={() => setMemoryDraft(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveMemory}>
              Keep it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(letterDraft)} onOpenChange={(open) => !open && setLetterDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-[1.5rem]">A letter for a future moment</DialogTitle>
            <DialogDescription className="text-[0.75rem]">
              Sealed letters stay hidden until the date you choose.
            </DialogDescription>
          </DialogHeader>
          {letterDraft && (
            <div className="space-y-2.5">
              <SelectField
                label="Open this when…"
                value={letterDraft.occasion}
                onChange={(value) => setLetterDraft({ ...letterDraft, occasion: value })}
                options={OCCASIONS.map((occasion) => ({ value: occasion, label: occasion }))}
              />
              <TextField
                label="Title"
                value={letterDraft.title}
                onChange={(event) => setLetterDraft({ ...letterDraft, title: event.target.value })}
                placeholder="Read this on the quiet nights"
              />
              <TextareaField
                label="The letter"
                value={letterDraft.body}
                onChange={(event) => setLetterDraft({ ...letterDraft, body: event.target.value })}
              />
              <SelectField
                label="From"
                value={letterDraft.from}
                onChange={(value) => setLetterDraft({ ...letterDraft, from: value as PersonId })}
                options={[
                  { value: "you", label: data.people.you.name },
                  { value: "me", label: data.people.me.name },
                ]}
              />
              <TextField
                label="Seal until (optional)"
                type="date"
                value={letterDraft.sealUntil ?? ""}
                onChange={(event) =>
                  setLetterDraft({ ...letterDraft, sealUntil: event.target.value || undefined })
                }
                hint="Leave empty so it can be opened any time."
              />
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="soft" size="sm" onClick={() => setLetterDraft(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveLetter}>
              <Mail className="h-3.5 w-3.5" /> Seal it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(openLetter)} onOpenChange={(open) => !open && setOpenLetter(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-[1.6rem]">{openLetter?.title}</DialogTitle>
            <DialogDescription className="text-[0.7rem]">
              {openLetter?.occasion} · from{" "}
              {openLetter?.from === "you" ? data.people.you.nickname : data.people.me.nickname}
            </DialogDescription>
          </DialogHeader>
          <p className="whitespace-pre-line rounded-xl bg-butter-soft/70 p-3 font-read text-[0.85rem] leading-relaxed text-ink-soft">
            {openLetter?.body}
          </p>
          <DialogFooter>
            <Button size="sm" variant="soft" onClick={() => setOpenLetter(null)}>
              Close gently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
