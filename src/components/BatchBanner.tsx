import type { Batch } from "@/lib/study";

const themeGradients: Record<Batch["theme"], string> = {
  agni: "from-[#BD0B0D] via-[#8F0507] to-[#3A0203]",
  webinar: "from-[#0E5E6F] via-[#0B3C49] to-[#071F26]",
  agni3: "from-[#B91C1C] via-[#7F1D1D] to-[#2B0909]",
  endgame: "from-[#7C2D12] via-[#581C0C] to-[#1F0904]",
  asthra: "from-[#1E3A8A] via-[#172554] to-[#0B1120]",
  free: "from-[#047857] via-[#064E3B] to-[#022C22]",
};

/** Promotional batch poster card matching Screenshot 27. */
export function BatchBanner({ b }: { b: Batch }) {
  return (
    <div
      className={`relative h-[196px] overflow-hidden rounded-2xl bg-gradient-to-br ${themeGradients[b.theme]} text-white select-none`}
    >
      {/* Curved background accent shapes */}
      <svg
        viewBox="0 0 400 200"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <path d="M-20 140 Q120 80 260 210 L-20 210 Z" fill="#FFFFFF" fillOpacity="0.06" />
        <path d="M80 -10 Q200 100 320 -10 Z" fill="#000000" fillOpacity="0.16" />
      </svg>

      {/* Top-right PHYLUM logo mark */}
      <div className="absolute right-3.5 top-3 z-10 flex items-center gap-1.5">
        <span className="grid size-4 place-items-center rounded-[3px] bg-white text-[10px] font-black text-[#1B1C20]">
          <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden="true">
            <path d="M8 13V6" stroke="#0C7B6E" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M8 8C5.5 8 4 6.5 4 4.5c2 0 4 1.2 4 3.5Z" fill="#0C7B6E" />
            <path d="M8 7c2.5 0 4-1.5 4-3.5-2 0-4 1.2-4 3.5Z" fill="#18A38F" />
          </svg>
        </span>
        <span className="font-display text-[13px] font-extrabold tracking-wider text-white">
          PHYLUM
        </span>
      </div>

      {/* Circular AGNI emblem */}
      <div className="absolute left-[26%] top-2.5 z-10 flex flex-col items-center">
        <div className="grid size-[62px] place-items-center rounded-full border-2 border-[#F59E0B]/80 bg-gradient-to-b from-[#450A0A] to-[#1C0404] p-1 text-center shadow-[0_0_16px_rgba(245,158,11,0.35)]">
          <span className="text-[6.5px] font-bold uppercase tracking-wider text-[#FDE68A]">
            {b.badgeTop}
          </span>
          <span className="-my-1 font-display text-[14px] font-black leading-none tracking-tight text-[#FACC15]">
            {b.badgeMain}
          </span>
          <span className="text-[6.5px] font-bold uppercase tracking-widest text-white/90">
            ★ {b.badgeBottom} ★
          </span>
        </div>
      </div>

      {/* Left bold display title */}
      <div className="absolute bottom-11 left-3.5 z-10">
        <div className="font-display text-[36px] font-black leading-[0.88] tracking-tight text-[#EBE31D] drop-shadow-sm">
          {b.badgeMain}
        </div>
        <div className="mt-1 font-display text-[18px] font-extrabold leading-[1.02] tracking-tight text-white">
          {b.title}
        </div>
        <div className="font-display text-[18px] font-extrabold leading-[1.02] tracking-tight text-white/95">
          {b.subtitle}
        </div>
      </div>

      {/* Frosted language pill */}
      <span className="absolute bottom-3 left-3.5 z-20 rounded-lg bg-white/75 px-3 py-1 text-[13px] font-medium text-[#1F2329] backdrop-blur-sm">
        {b.language}
      </span>

      {/* Right-side illustrated faculty pair in PHYLUM polos */}
      <svg
        viewBox="0 0 185 170"
        className="absolute bottom-0 right-0 z-10 h-[165px] w-[180px]"
        aria-hidden="true"
      >
        {/* Back mentor */}
        <g transform="translate(65, 16)">
          <path d="M22 154c2-36 16-54 38-54s36 18 38 54" fill="#18191D" />
          <path d="M51 98h18l-2 12H53l-2-12Z" fill="#C98A68" />
          <ellipse cx="60" cy="64" rx="22" ry="26" fill="#D59775" />
          <path
            d="M38 58c0-15 10-25 22-25 13 0 22 10 22 25-4-7-10-10-22-10s-18 3-22 10Z"
            fill="#1E1E24"
          />
          <path d="M40 71c3 11 10 17 20 17s17-6 20-17" fill="#1E1E24" fillOpacity="0.22" />
          <circle cx="52" cy="63" r="2" fill="#1B1C20" />
          <circle cx="68" cy="63" r="2" fill="#1B1C20" />
          <path d="M54 74c3 3 9 3 12 0" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <text
            x="51"
            y="130"
            fill="#FFFFFF"
            fillOpacity="0.7"
            fontSize="5.5"
            fontWeight="700"
            fontFamily="Outfit, sans-serif"
          >
            PHYLUM
          </text>
        </g>

        {/* Front mentor */}
        <g transform="translate(0, 6)">
          <path d="M16 164c3-40 19-60 44-60s41 20 44 60" fill="#131418" />
          <path d="M49 102h22l-3 14H52l-3-14Z" fill="#CF916F" />
          <ellipse cx="60" cy="66" rx="23" ry="27" fill="#DBA07E" />
          <path
            d="M37 59c0-17 10-28 24-28 13 0 22 10 22 26-5-7-12-10-23-10s-17 4-23 12Z"
            fill="#1B1C22"
          />
          <path d="M38 71c2 14 10 21 22 21s20-7 22-21c-4 6-11 9-22 9s-18-3-22-9Z" fill="#1B1C22" />
          <circle cx="52" cy="65" r="2.2" fill="#1B1C20" />
          <circle cx="68" cy="65" r="2.2" fill="#1B1C20" />
          <path d="M52 76c4 4 12 4 16 0" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
          {/* Raised fists */}
          <rect x="20" y="122" width="17" height="19" rx="6" fill="#DBA07E" />
          <rect x="82" y="124" width="17" height="19" rx="6" fill="#DBA07E" />
          <text
            x="48"
            y="133"
            fill="#FFFFFF"
            fillOpacity="0.82"
            fontSize="6.5"
            fontWeight="800"
            fontFamily="Outfit, sans-serif"
          >
            PHYLUM
          </text>
        </g>
      </svg>
    </div>
  );
}
