import { PawPrint } from "lucide-react";
import { Panel, TinyStar } from "@/components/kit/panel";
import { MascotAvatar, type CompanionName } from "@/components/kit/bits";
import { cn } from "@/lib/utils";

const FRIENDS: { name: CompanionName; title: string; trait: string; note: string }[] = [
  { name: "siamese", title: "Siamese", trait: "Calm & loving", note: "Loves cozy afternoons" },
  { name: "orange", title: "Orange cat", trait: "Playful & energetic", note: "Brings the sunshine" },
  { name: "black", title: "Black cat", trait: "Mischievous & loyal", note: "Loves midnight talks" },
  { name: "parakeet", title: "Blue parakeet", trait: "Cheerful & curious", note: "Brings good news" },
  { name: "betta", title: "Betta fish", trait: "Peaceful & graceful", note: "Reminds us to slow down" },
];

export function AnimalsPanel({ className }: { className?: string }) {
  return (
    <Panel
      title="Our Animal Friends"
      icon={<PawPrint className="h-3.5 w-3.5 text-sage" aria-hidden />}
      action={<TinyStar className="text-[hsl(342_55%_72%)]" />}
      className={cn("dotty", className)}
      bodyClassName="p-2.5"
    >
      <ul className="stagger-fade flex flex-col gap-1">
        {FRIENDS.map((friend, index) => (
          <li
            key={friend.name}
            className="flex items-start gap-2.5 rounded-xl border border-transparent px-1.5 py-1.5 transition duration-300 hover:-translate-y-0.5 hover:border-border/70 hover:bg-card/80"
          >
            <MascotAvatar
              name={friend.name}
              delay={index * 0.35}
              motion={
                friend.name === "orange"
                  ? "hop"
                  : friend.name === "black"
                    ? "bob"
                    : friend.name === "parakeet"
                      ? "hop"
                      : friend.name === "betta"
                        ? "swim"
                        : "sway"
              }
              className="h-10 w-10"
            />
            <div className="min-w-0">
              <p className="truncate text-[0.76rem] font-bold leading-tight">{friend.title}</p>
              <p className="text-[0.64rem] font-semibold leading-tight text-ink-soft">{friend.trait}</p>
              <p className="text-[0.62rem] leading-tight text-muted-foreground">{friend.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
