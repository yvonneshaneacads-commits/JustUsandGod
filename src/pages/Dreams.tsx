import { useState } from "react";
import {
  Check,
  Flag,
  Pencil,
  Plus,
  Sparkles,
  Star,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import { makeId, useUniverse } from "@/store/universe";
import { currency } from "@/lib/time";
import { PageHeading, Pill } from "@/components/kit/bits";
import { Panel, StickyNote } from "@/components/kit/panel";
import { SectionCard, SelectField, TextField, TextareaField } from "@/components/kit/controls";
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
import type { Dream } from "@/lib/types";

const HORIZONS: { value: Dream["horizon"]; label: string; note: string; tone: string }[] = [
  { value: 1, label: "One year", note: "Small, doable, gentle", tone: "bg-sage-soft/70" },
  { value: 3, label: "Three years", note: "Possibility taking shape", tone: "bg-powder-soft/70" },
  { value: 5, label: "Five years", note: "The life we're aiming at", tone: "bg-lilac/70" },
];

const STATUS_LABELS: Record<Dream["status"], string> = {
  dreaming: "Dreaming",
  planning: "Planning",
  progress: "In progress",
  achieved: "Achieved",
  reimagined: "Reimagined",
};

const emptyDream = (horizon: Dream["horizon"]): Dream => ({
  id: makeId("dream"),
  horizon,
  title: "",
  description: "",
  why: "",
  status: "dreaming",
  milestones: [],
  budget: undefined,
});

export default function Dreams() {
  const { data, mutate } = useUniverse();
  const [draft, setDraft] = useState<Dream | null>(null);
  const [milestoneDraft, setMilestoneDraft] = useState<{ dreamId: string } | null>(null);
  const [lifeNote, setLifeNote] = useState(data.lifeNote);
  const [milestoneText, setMilestoneText] = useState("");

  const saveDream = () => {
    if (!draft || !draft.title.trim()) {
      toast("Name the dream first");
      return;
    }
    mutate((state) => {
      const exists = state.dreams.some((dream) => dream.id === draft.id);
      return {
        ...state,
        dreams: exists
          ? state.dreams.map((dream) => (dream.id === draft.id ? draft : dream))
          : [...state.dreams, draft],
      };
    });
    setDraft(null);
    toast("Dream saved", { description: "It can change shape whenever you both do." });
  };

  const addMilestone = () => {
    if (!milestoneDraft || !milestoneText.trim()) return;
    mutate((state) => ({
      ...state,
      dreams: state.dreams.map((dream) =>
        dream.id === milestoneDraft.dreamId
          ? {
              ...dream,
              milestones: [
                ...dream.milestones,
                { id: makeId("ms"), text: milestoneText, done: false },
              ],
            }
          : dream,
      ),
    }));
    setMilestoneDraft(null);
    setMilestoneText("");
  };

  return (
    <div className="flex flex-col gap-3.5">
      <PageHeading eyebrow="one year, three years, five" title="Our Dreams Board" mascot="parakeet">
        <Button variant="note" size="sm" onClick={() => setDraft(emptyDream(1))}>
          <Plus className="h-3.5 w-3.5" /> New dream
        </Button>
      </PageHeading>

      <p className="rounded-xl border border-dashed border-border/80 bg-card/60 px-3 py-1.5 text-[0.64rem] leading-snug text-muted-foreground">
        Start with one dream per horizon — a small habit for this year, a possibility for three, the life you are
        aiming at for five. You can move anything between them later.
      </p>

      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-12">
        <SectionCard
          className="xl:col-span-8"
          title="The kind of life we want to build"
          subtitle="Beyond the numbers — what our ordinary days should feel like."
          action={<Sparkles className="h-4 w-4 text-sage" aria-hidden />}
        >
          <textarea
            value={lifeNote}
            onChange={(event) => setLifeNote(event.target.value)}
            placeholder="Write the kind of life you want to build together…"
            rows={3}
            className="w-full rounded-xl border border-input bg-butter-soft/50 px-3 py-2 font-read text-[0.85rem] leading-snug text-ink-soft"
          />
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[0.6rem] text-muted-foreground">Saved as one shared aspiration, editable any time.</p>
            <Button
              size="sm"
              variant="soft"
              onClick={() => {
                mutate((state) => ({ ...state, lifeNote }));
                toast("Saved our shared vision");
              }}
            >
              Save
            </Button>
          </div>
        </SectionCard>

        <Panel
          className="xl:col-span-4"
          title="Dreams linked to funds"
          icon={<Target className="h-3.5 w-3.5 text-sage" aria-hidden />}
        >
          <ul className="flex flex-col gap-1.5">
            {data.dreams
              .filter((dream) => dream.goalId)
              .map((dream) => {
                const goal = data.goals.find((item) => item.id === dream.goalId);
                const saved = goal?.contributions.reduce((sum, c) => sum + c.amount, 0) ?? 0;
                return (
                  <li key={dream.id} className="flex items-center justify-between gap-2 rounded-lg bg-muted/50 px-2 py-1.5">
                    <span className="min-w-0">
                      <span className="block truncate text-[0.68rem] font-bold">{dream.title}</span>
                      <span className="block truncate text-[0.56rem] text-muted-foreground">
                        {goal ? `${goal.title} · ${currency(saved)} of ${currency(goal.target)}` : "No fund linked"}
                      </span>
                    </span>
                    <Star className="h-3 w-3 shrink-0 text-[hsl(42_70%_60%)]" aria-hidden />
                  </li>
                );
              })}
            {!data.dreams.some((dream) => dream.goalId) && (
              <li className="text-[0.62rem] text-muted-foreground">Link a dream to a fund when you edit it.</li>
            )}
          </ul>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
        {HORIZONS.map((horizon) => {
          const dreams = data.dreams.filter((dream) => dream.horizon === horizon.value);
          return (
            <section key={horizon.value} className={cn("paper-card grain flex flex-col p-3", horizon.tone)}>
              <header className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <p className="hand text-[1.2rem] leading-none text-ink/80">Our {horizon.label.toLowerCase()} vision</p>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-wide text-muted-foreground">
                    {horizon.note}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Add a ${horizon.label} dream`}
                  onClick={() => setDraft(emptyDream(horizon.value))}
                  className="grid h-7 w-7 place-items-center rounded-full border border-border/70 bg-card text-sage hover:bg-muted"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </header>

              <ul className="flex flex-1 flex-col gap-2">
                {dreams.length === 0 && (
                  <li className="rounded-xl border border-dashed border-border/80 bg-card/60 p-3 text-[0.64rem] text-muted-foreground">
                    Nothing pinned here yet. Dreams can arrive slowly.
                  </li>
                )}
                {dreams.map((dream) => {
                  const doneMilestones = dream.milestones.filter((m) => m.done).length;
                  return (
                    <li key={dream.id} className="rounded-xl border border-border/70 bg-card/90 p-2.5 shadow-sm">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-[0.8rem] font-bold leading-tight">{dream.title}</p>
                        <button
                          type="button"
                          aria-label={`Edit ${dream.title}`}
                          onClick={() => setDraft({ ...dream })}
                          className="shrink-0 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-sage"
                        >
                          <Pencil className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[0.66rem] leading-snug text-ink-soft">{dream.description}</p>
                      {dream.why && (
                        <p className="mt-1 border-l-2 border-sage/30 pl-1.5 font-read text-[0.62rem] italic leading-snug text-muted-foreground">
                          {dream.why}
                        </p>
                      )}
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <Pill tone="cream" className="capitalize">
                          {STATUS_LABELS[dream.status]}
                        </Pill>
                        {dream.budget ? <Pill tone="butter">{currency(dream.budget)}</Pill> : null}
                        {dream.goalId && (
                          <Pill tone="sage">
                            <Target className="h-2.5 w-2.5" />
                            {data.goals.find((goal) => goal.id === dream.goalId)?.title ?? "fund"}
                          </Pill>
                        )}
                      </div>
                      {dream.milestones.length > 0 && (
                        <ul className="mt-1.5 flex flex-col gap-0.5">
                          {dream.milestones.map((milestone) => (
                            <li key={milestone.id}>
                              <button
                                type="button"
                                onClick={() =>
                                  mutate((state) => ({
                                    ...state,
                                    dreams: state.dreams.map((item) =>
                                      item.id === dream.id
                                        ? {
                                            ...item,
                                            milestones: item.milestones.map((m) =>
                                              m.id === milestone.id ? { ...m, done: !m.done } : m,
                                            ),
                                          }
                                        : item,
                                    ),
                                  }))
                                }
                                className="flex w-full items-start gap-1 text-left text-[0.62rem]"
                              >
                                <span
                                  className={cn(
                                    "mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded border",
                                    milestone.done
                                      ? "border-sage bg-sage text-primary-foreground"
                                      : "border-border bg-card",
                                  )}
                                >
                                  {milestone.done && <Check className="h-2.5 w-2.5" />}
                                </span>
                                <span className={cn(milestone.done && "text-muted-foreground line-through")}>
                                  {milestone.text}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-1 flex items-center justify-between gap-1">
                        <span className="text-[0.54rem] text-muted-foreground">
                          {doneMilestones}/{dream.milestones.length} steps
                        </span>
                        <button
                          type="button"
                          onClick={() => setMilestoneDraft({ dreamId: dream.id })}
                          className="inline-flex items-center gap-0.5 text-[0.56rem] font-bold text-sage hover:underline"
                        >
                          <Flag className="h-2.5 w-2.5" /> next step
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      <StickyNote tone="butter" className="mx-auto w-fit rotate-[-1deg] px-4">
        flexible aspirations, not deadlines. we&apos;re allowed to change our minds.
      </StickyNote>

      <Dialog open={Boolean(draft)} onOpenChange={(open) => !open && setDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-[1.5rem]">Pin a dream to the board</DialogTitle>
            <DialogDescription className="text-[0.75rem]">
              Date-free by default. Move it between horizons as your plans grow.
            </DialogDescription>
          </DialogHeader>
          {draft && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <TextField
                label="Dream"
                value={draft.title}
                onChange={(event) => setDraft({ ...draft, title: event.target.value })}
                className="sm:col-span-2"
                placeholder="The same city, one lease"
              />
              <TextareaField
                label="What does it look like?"
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
                className="sm:col-span-2"
              />
              <TextareaField
                label="Why does it matter to us?"
                value={draft.why}
                onChange={(event) => setDraft({ ...draft, why: event.target.value })}
                className="sm:col-span-2"
              />
              <SelectField
                label="Horizon"
                value={String(draft.horizon)}
                onChange={(value) => setDraft({ ...draft, horizon: Number(value) as Dream["horizon"] })}
                options={HORIZONS.map((horizon) => ({ value: String(horizon.value), label: horizon.label }))}
              />
              <SelectField
                label="Status"
                value={draft.status}
                onChange={(value) => setDraft({ ...draft, status: value as Dream["status"] })}
                options={Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))}
              />
              <TextField
                label="Budget (optional)"
                type="number"
                value={draft.budget ?? ""}
                onChange={(event) =>
                  setDraft({ ...draft, budget: event.target.value ? Number(event.target.value) : undefined })
                }
              />
              <SelectField
                label="Linked fund"
                value={draft.goalId ?? ""}
                onChange={(value) => setDraft({ ...draft, goalId: value || undefined })}
                options={[
                  { value: "", label: "Not linked yet" },
                  ...data.goals.map((goal) => ({ value: goal.id, label: goal.title })),
                ]}
              />
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="soft" size="sm" onClick={() => setDraft(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={saveDream}>
              Save dream
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(milestoneDraft)} onOpenChange={(open) => !open && setMilestoneDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="hand text-[1.5rem]">The next small step</DialogTitle>
          </DialogHeader>
          <TextField
            label="Step"
            value={milestoneText}
            onChange={(event) => setMilestoneText(event.target.value)}
            placeholder="Research three neighbourhoods"
          />
          <DialogFooter className="gap-2">
            <Button variant="soft" size="sm" onClick={() => setMilestoneDraft(null)}>
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={addMilestone}
            >
              Add step
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
