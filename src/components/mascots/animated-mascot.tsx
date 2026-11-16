import type { ReactElement } from "react";
import { cn } from "@/lib/utils";
import type { CompanionName } from "@/components/kit/bits";

const FUR = {
  cream: "#F6E7D3",
  creamShade: "#E7D2B8",
  chocolate: "#6B4B3A",
  chocolateSoft: "#8A6650",
  orange: "#F2B36A",
  orangeShade: "#E39A4E",
  charcoal: "#423B36",
  charcoalSoft: "#5A514A",
  pink: "#E9A7A0",
  blue: "#8FC9EA",
  blueDeep: "#6FA8DB",
  yellow: "#F4E3A0",
  red: "#E4695E",
  eye: "#3A2E28",
  gold: "#F3C55B",
  dark: "#2E2A27",
};

interface MascotProps {
  delay?: number;
  className?: string;
}

function Siamese({ delay = 0 }: MascotProps) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <path
        className="mc-tail"
        style={{ animationDelay: `${delay}s` }}
        d="M82 96c14 3 24-5 20-16"
        fill="none"
        stroke={FUR.chocolate}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g className="mc-breathe">
        <ellipse cx="60" cy="88" rx="28" ry="23" fill={FUR.cream} />
        <ellipse cx="60" cy="96" rx="17" ry="13" fill="#FCF5E9" />
        <ellipse cx="47" cy="107" rx="7.5" ry="5" fill={FUR.creamShade} />
        <ellipse cx="73" cy="107" rx="7.5" ry="5" fill={FUR.creamShade} />
      </g>
      <g className="mc-head">
        <path d="M42 30 36 11l19 11z" fill={FUR.chocolate} />
        <path d="M40.5 27 38.5 18l9 5z" fill={FUR.pink} />
        <path d="M78 30 84 11 65 22z" fill={FUR.chocolate} />
        <path d="M79.5 27 81.5 18l-9 5z" fill={FUR.pink} />
        <circle cx="60" cy="41" r="23" fill={FUR.cream} />
        <ellipse cx="60" cy="48" rx="12.5" ry="9" fill={FUR.chocolate} opacity="0.5" />
        <ellipse cx="60" cy="54" rx="6" ry="3.4" fill="#F8EDDC" opacity="0.75" />
        <g className="mc-blink" style={{ animationDelay: `${delay + 0.5}s` }}>
          <ellipse cx="51" cy="41" rx="5.2" ry="5.6" fill="#FFF9EE" />
          <ellipse cx="69" cy="41" rx="5.2" ry="5.6" fill="#FFF9EE" />
          <ellipse cx="51.6" cy="41.4" rx="3.1" ry="3.7" fill={FUR.eye} />
          <ellipse cx="69.6" cy="41.4" rx="3.1" ry="3.7" fill={FUR.eye} />
          <circle cx="52.8" cy="39.8" r="1.1" fill="#fff" />
          <circle cx="70.8" cy="39.8" r="1.1" fill="#fff" />
        </g>
        <path d="M60 48l-3.2 3h6.4z" fill="#D98B8B" />
        <path d="M57 55q3 2 6 0" stroke="#6B4B3A" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.6" />
        <ellipse cx="43" cy="48" rx="4.4" ry="2.6" fill={FUR.pink} opacity="0.45" />
        <ellipse cx="77" cy="48" rx="4.4" ry="2.6" fill={FUR.pink} opacity="0.45" />
      </g>
    </svg>
  );
}

function OrangeCat({ delay = 0 }: MascotProps) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <path
        className="mc-tail"
        style={{ animationDelay: `${delay}s` }}
        d="M84 96c15 2 23-8 17-18"
        fill="none"
        stroke={FUR.orange}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g className="mc-breathe">
        <ellipse cx="60" cy="88" rx="29" ry="23" fill={FUR.orange} />
        <ellipse cx="60" cy="95" rx="18" ry="14" fill="#FBE8D2" />
        <ellipse cx="47" cy="107" rx="8" ry="5" fill={FUR.orangeShade} />
        <ellipse cx="73" cy="107" rx="8" ry="5" fill={FUR.orangeShade} />
        <path d="M42 82h8M44 88h7M72 82h8M70 88h7" stroke={FUR.orangeShade} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="mc-head">
        <path d="M42 30 35 11l20 10z" fill={FUR.orange} />
        <path d="M40.5 26.5 38.5 17l9 5z" fill={FUR.pink} />
        <path d="M78 30 85 11 65 21z" fill={FUR.orange} />
        <path d="M79.5 26.5 81.5 17l-9 5z" fill={FUR.pink} />
        <circle cx="60" cy="41" r="23.5" fill={FUR.orange} />
        <path d="M60 18v8M47 21l4 7M73 21l-4 7" stroke={FUR.orangeShade} strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="60" cy="50" rx="13" ry="9" fill="#FBE8D2" />
        <g className="mc-blink" style={{ animationDelay: `${delay + 0.9}s` }}>
          <ellipse cx="51" cy="40" rx="4.2" ry="4.8" fill={FUR.eye} />
          <ellipse cx="69" cy="40" rx="4.2" ry="4.8" fill={FUR.eye} />
          <circle cx="52.6" cy="38.4" r="1.4" fill="#fff" />
          <circle cx="70.6" cy="38.4" r="1.4" fill="#fff" />
        </g>
        <path d="M60 48l-3.4 3.2h6.8z" fill="#D98B8B" />
        <path
          d="M56.4 54q3.6 3.4 7.2 0M60 51.4v2.4"
          stroke={FUR.chocolateSoft}
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="42" cy="49" rx="4.6" ry="2.8" fill={FUR.pink} opacity="0.5" />
        <ellipse cx="78" cy="49" rx="4.6" ry="2.8" fill={FUR.pink} opacity="0.5" />
      </g>
    </svg>
  );
}

function BlackCat({ delay = 0 }: MascotProps) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <path
        className="mc-tail"
        style={{ animationDelay: `${delay}s` }}
        d="M84 94c16 0 22-10 13-20"
        fill="none"
        stroke={FUR.charcoal}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g className="mc-breathe">
        <ellipse cx="60" cy="88" rx="28" ry="23" fill={FUR.charcoal} />
        <ellipse cx="60" cy="95" rx="16" ry="12" fill={FUR.charcoalSoft} />
        <ellipse cx="47" cy="107" rx="7.5" ry="5" fill={FUR.charcoalSoft} />
        <ellipse cx="73" cy="107" rx="7.5" ry="5" fill={FUR.charcoalSoft} />
      </g>
      <g className="mc-head">
        <path d="M42 30 34 9l22 11z" fill={FUR.charcoal} />
        <path d="M41 26 39 16l10 6z" fill="#8C6B72" />
        <path d="M78 30 86 9 64 20z" fill={FUR.charcoal} />
        <path d="M79 26 81 16l-10 6z" fill="#8C6B72" />
        <circle cx="60" cy="41" r="23.5" fill={FUR.charcoal} />
        <g className="mc-blink" style={{ animationDelay: `${delay + 1.3}s` }}>
          <ellipse cx="50.5" cy="40" rx="5" ry="5.6" fill={FUR.gold} />
          <ellipse cx="69.5" cy="40" rx="5" ry="5.6" fill={FUR.gold} />
          <ellipse cx="50.5" cy="40" rx="1.7" ry="4" fill={FUR.eye} />
          <ellipse cx="69.5" cy="40" rx="1.7" ry="4" fill={FUR.eye} />
          <circle cx="48.8" cy="37.8" r="1.3" fill="#fff" />
          <circle cx="67.8" cy="37.8" r="1.3" fill="#fff" />
        </g>
        <path d="M60 48l-3.2 3h6.4z" fill="#C97F86" />
        <path
          d="M60 51.5q-4 3.8-8.4 1M60 51.5q4 3.8 8.4 1"
          stroke="#A08C80"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M28 44h9M83 44h9M28 50l9 1M83 50l-9 1" stroke={FUR.charcoalSoft} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Parakeet({ delay = 0 }: MascotProps) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <g className="mc-bob" style={{ animationDelay: `${delay}s` }}>
        <path d="M48 82 26 114l12-4 20-22z" fill={FUR.blueDeep} />
        <path d="M64 84 60 118l10-8 4-22z" fill="#5C93C4" />
        <ellipse cx="60" cy="72" rx="22" ry="27" fill={FUR.blue} />
        <ellipse cx="61" cy="80" rx="13" ry="16" fill="#B7E0F5" opacity="0.7" />
        <path className="mc-wing" d="M47 62c-8 7-9 19-2 24 5 3 10-1 12-8 2-8 0-13-10-16z" fill={FUR.blueDeep} />
        <path d="M49 78c3-5 6-8 9-9" stroke="#5C93C4" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="60" cy="40" r="20" fill={FUR.yellow} />
        <ellipse cx="66" cy="44" rx="12" ry="11" fill="#F7EDB8" opacity="0.6" />
        <g className="mc-blink" style={{ animationDelay: `${delay + 0.7}s` }}>
          <circle cx="54" cy="38" r="3.6" fill={FUR.eye} />
          <circle cx="55.4" cy="36.6" r="1.2" fill="#fff" />
        </g>
        <path d="M70 44l12 5-12 4z" fill="#E8A46A" />
        <path d="M74 49l8 1-8 2z" fill="#CE8449" />
        <path
          d="M46 62c3 4 8 5 12 3"
          stroke={FUR.blueDeep}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        <ellipse cx="50" cy="58" rx="3" ry="2" fill={FUR.pink} opacity="0.45" />
      </g>
      <path d="M52 106h6M64 106h6" stroke="#E8A46A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function BettaFish({ delay = 0 }: MascotProps) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <circle cx="60" cy="62" r="45" fill="#D8EEF8" opacity="0.55" />
      <circle cx="60" cy="62" r="41" fill="none" stroke="#BFE2F1" strokeWidth="2" opacity="0.8" />
      <g className="mc-bob" style={{ animationDelay: `${delay}s` }}>
        <path
          className="mc-fin"
          d="M78 62c18-16 30-8 26 4-3 9-14 14-26 8z"
          fill={FUR.red}
          opacity="0.9"
        />
        <path
          className="mc-fin2"
          d="M46 74c-18 8-24 20-8 22 12 2 20-6 22-14z"
          fill={FUR.red}
          opacity="0.85"
        />
        <path className="mc-fin3" d="M52 42c4-14 16-16 18-4 1 8-6 14-14 14z" fill="#E4695E" opacity="0.8" />
        <ellipse cx="58" cy="64" rx="27" ry="19" fill={FUR.blueDeep} />
        <ellipse cx="54" cy="68" rx="18" ry="12" fill="#9AC4EA" opacity="0.55" />
        <path d="M48 50c8-3 16 0 20 6" stroke="#5E8FBF" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="42" cy="60" r="3.4" fill="#2F3B48" />
        <circle cx="43" cy="58.8" r="1.1" fill="#fff" />
        <path d="M35 68q5 4 10 0" stroke="#2F3B48" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      <circle className="mc-bubble" cx="44" cy="44" r="3" fill="#fff" opacity="0.7" />
      <circle className="mc-bubble" cx="52" cy="36" r="2" fill="#fff" opacity="0.6" style={{ animationDelay: "1.6s" }} />
      <path d="M40 100c6-4 14-4 20 0" stroke="#A9D7C3" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

const CHARACTERS: Record<CompanionName, (props: MascotProps) => ReactElement> = {
  siamese: Siamese,
  orange: OrangeCat,
  black: BlackCat,
  parakeet: Parakeet,
  betta: BettaFish,
};

/** Fully animated companions: they blink, breathe, sway and swim on their own. */
export function AnimatedMascot({
  name,
  className,
  delay = 0,
}: {
  name: CompanionName;
  className?: string;
  delay?: number;
}) {
  const Character = CHARACTERS[name];
  return (
    <span className={cn("inline-flex h-full w-full items-end justify-center", className)} aria-hidden>
      <Character delay={delay} />
    </span>
  );
}
