import type { SVGProps } from "react";

/** Staggered 3-bar menu icon from the Study top bar. */
export function StaggeredMenuIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3 6.5h12.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M3 12h18" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M3 17.5h7.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

/** Gold/red gift icon from the Study top bar. */
export function GiftBoxIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 7.5C8.5 7.5 7.5 5 9.2 3.8C11 2.6 13.4 4.8 14 7.5"
        stroke="#D9534F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17.5 7.5C19.5 7.5 20.5 5 18.8 3.8C17 2.6 14.6 4.8 14 7.5"
        stroke="#D9534F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="4" y="7.5" width="20" height="4.5" rx="1.2" fill="#E6AD2E" />
      <rect x="5.5" y="12" width="17" height="12" rx="1.5" fill="#D99B26" />
      <rect x="12.2" y="7.5" width="3.6" height="16.5" fill="#C94A4A" />
    </svg>
  );
}

/** Hexagonal XP badge icon + count matching Screenshots 1-27. */
export function XpBadge({
  variant = "pill",
  value = 2,
}: {
  variant?: "dark" | "plain" | "pill";
  value?: number;
}) {
  const hex = (
    <svg viewBox="0 0 28 30" className="size-[22px] shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="xpGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7DFE8" />
          <stop offset="55%" stopColor="#A9B5C4" />
          <stop offset="100%" stopColor="#8592A3" />
        </linearGradient>
      </defs>
      <polygon
        points="14,1.5 26,8.2 26,21.8 14,28.5 2,21.8 2,8.2"
        fill="url(#xpGrad)"
        stroke="#768396"
        strokeWidth="1.2"
      />
      <polygon
        points="14,3.8 23.8,9.3 23.8,20.7 14,26.2 4.2,20.7 4.2,9.3"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <text
        x="14"
        y="18.2"
        textAnchor="middle"
        fill="#2A313C"
        fontSize="9.5"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        XP
      </text>
    </svg>
  );

  if (variant === "dark") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-white">
        {hex}
        <span>{value}</span>
      </span>
    );
  }
  if (variant === "plain") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1F2329]">
        {hex}
        <span>{value}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F2F4F8] px-2.5 py-1 text-[14px] font-semibold text-[#1F2329]">
      {hex}
      <span>{value}</span>
    </span>
  );
}

/** WhatsApp-style speech bubble with handset icon (Screenshots 4, 5, 27). */
export function WhatsAppChatIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3a9 9 0 0 0-7.79 13.5L3.2 20.8l4.42-1.02A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.8c.2-.3.5-.3.7 0l.9 1.3c.15.2.1.5-.1.7l-.55.5a5.6 5.6 0 0 0 2.15 2.15l.5-.55c.2-.2.5-.25.7-.1l1.3.9c.3.2.3.5 0 .7l-.6.6c-.7.7-2.2.45-4.1-1.45-1.9-1.9-2.15-3.4-1.45-4.1l.55-.65Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small circular green sprout mark used in the toast and branding. */
export function SproutBadge({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#4C9D78" />
      <path d="M12 18V9.5" stroke="#1E1E22" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 12.5c-3 0-4.5-1.8-4.5-4.2 2.6 0 4.5 1.3 4.5 4.2Z" fill="#B5E3C8" />
      <path d="M12 11c2.8 0 4.5-1.6 4.5-4-2.5 0-4.5 1.3-4.5 4Z" fill="#E3F7EB" />
      <path d="M8.5 17.5h7" stroke="#E3F7EB" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Quick-action illustrations on the Study screen (Screenshot 2). */
export function QuickActionIcon({
  name,
  className = "size-11",
}: {
  name: "classes" | "tests" | "community" | "pearl" | "library";
  className?: string;
}) {
  switch (name) {
    case "classes":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="7" width="36" height="24" rx="4" fill="#F2CAC8" />
          <path d="M21 14.2L29.5 19L21 23.8V14.2Z" fill="#C94B49" />
          <path d="M24 31v6M15 37h18" stroke="#C94B49" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "tests":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 5v4M20 5h8M34 10l2.5-2.5"
            stroke="#C94B49"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="14" fill="#F2CAC8" />
          <path d="M24 24V10a14 14 0 0 1 14 14H24Z" fill="#C94B49" />
          <circle cx="24" cy="24" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case "community":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <circle cx="13" cy="18" r="4.5" fill="#C8B4DC" />
          <path d="M5.5 34c0-4.2 3.3-7 7.5-7s7.5 2.8 7.5 7" fill="#C8B4DC" />
          <circle cx="35" cy="18" r="4.5" fill="#C8B4DC" />
          <path d="M27.5 34c0-4.2 3.3-7 7.5-7s7.5 2.8 7.5 7" fill="#C8B4DC" />
          <circle cx="24" cy="15.5" r="5.5" fill="#8C59B8" />
          <path d="M14.5 35c0-5 4.2-8.5 9.5-8.5s9.5 3.5 9.5 8.5" fill="#8C59B8" />
        </svg>
      );
    case "pearl":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="8" width="34" height="29" rx="3" fill="#B2DBC1" />
          <rect x="7" y="8" width="34" height="8" rx="2" fill="#3B8E5C" />
          <path d="M24 16v21" stroke="#3B8E5C" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="2.2" fill="#3B8E5C" />
        </svg>
      );
    case "library":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="8" width="8.5" height="28" rx="1.8" fill="#5D6CC0" />
          <path d="M9 13h4.5M9 31h4.5" stroke="#DDE2F7" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="18" y="10" width="8.5" height="26" rx="1.8" fill="#929CE0" />
          <path d="M20 15h4.5M20 31h4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <rect
            x="29.5"
            y="9"
            width="8.5"
            height="27"
            rx="1.8"
            transform="rotate(-14 33.7 22.5)"
            fill="#9BA6E8"
          />
        </svg>
      );
  }
}

/** My Study Zone icons (Screenshot 3). */
export function StudyZoneIcon({
  name,
  className = "size-11",
}: {
  name: "batches" | "history" | "doubts" | "dashboard";
  className?: string;
}) {
  switch (name) {
    case "batches":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 12l18 4v20L6 32V12Z"
            fill="#CBEBD6"
            stroke="#1E1E22"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M42 12l-18 4v20l18-4V12Z"
            fill="#CBEBD6"
            stroke="#1E1E22"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M11 9l13 4 13-4" stroke="#1E1E22" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M22 33v7l2-1.8 2 1.8v-7" fill="#E35D5B" stroke="#1E1E22" strokeWidth="1.4" />
        </svg>
      );
    case "history":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="10"
            y="9"
            width="22"
            height="28"
            rx="2.5"
            fill="#F2CF66"
            stroke="#1E1E22"
            strokeWidth="1.7"
          />
          <path
            d="M14 19h10M14 24h12M14 29h8"
            stroke="#1E1E22"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="32" cy="14" r="9" fill="#9BD0E6" stroke="#1E1E22" strokeWidth="1.7" />
          <path d="M32 9.5V14l3 2" stroke="#1E1E22" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "doubts":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 15l1.5-4m21 4l-1.5-4"
            stroke="#1E1E22"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text x="11" y="13" fontSize="9" fontWeight="700" fill="#1E1E22">
            ?
          </text>
          <text x="33" y="13" fontSize="9" fontWeight="700" fill="#1E1E22">
            ?
          </text>
          <path
            d="M15 21c0-6 4-9 9-9s9 3 9 9v6H15v-6Z"
            fill="#F2CA52"
            stroke="#1E1E22"
            strokeWidth="1.6"
          />
          <circle cx="24" cy="20" r="6" fill="#F6C8AE" stroke="#1E1E22" strokeWidth="1.6" />
          <path
            d="M14 38c1.5-5 5.5-8 10-8s8.5 3 10 8"
            fill="#E8808E"
            stroke="#1E1E22"
            strokeWidth="1.6"
          />
          <path d="M21 29l2-5" stroke="#F6C8AE" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "dashboard":
      return (
        <svg viewBox="0 0 48 44" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="7"
            width="36"
            height="28"
            rx="3"
            fill="#FFFFFF"
            stroke="#1E1E22"
            strokeWidth="1.7"
          />
          <path d="M6 13h36" stroke="#1E1E22" strokeWidth="1.6" />
          <rect
            x="10"
            y="17"
            width="13"
            height="14"
            rx="1.5"
            fill="#B5DFEC"
            stroke="#1E1E22"
            strokeWidth="1.3"
          />
          <path
            d="M12.5 27v-4m3.5 4v-7m3.5 7v-5"
            stroke="#00838F"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect
            x="26"
            y="17"
            width="12"
            height="7"
            rx="1.2"
            fill="#F29B8D"
            stroke="#1E1E22"
            strokeWidth="1.3"
          />
          <rect
            x="26"
            y="26"
            width="12"
            height="5"
            rx="1.2"
            fill="#A6D9A8"
            stroke="#1E1E22"
            strokeWidth="1.3"
          />
        </svg>
      );
  }
}

/** Clock-with-leaves empty state illustration for Upcoming Events (Screenshot 2). */
export function UpcomingClockIllustration({ className = "size-32" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 130" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 62c12-12 46-42 84-30 28 9 29 52 12 72-18 22-65 20-87 0-16-14-21-30-9-42Z"
        fill="#E9ECEF"
      />
      <path d="M52 44C34 32 14 34 11 45c8 12 24 14 41 6Z" fill="#DF8F2D" />
      <path d="M46 66C24 62 7 70 7 82c13 9 29 5 41-7Z" fill="#0094A8" />
      <path d="M56 84C38 92 27 104 33 114c15 2 28-8 31-24Z" fill="#A24CB8" />
      <circle cx="84" cy="64" r="39" fill="#BCE0EE" />
      <circle cx="84" cy="64" r="34" fill="#F8FCFE" stroke="#0090A8" strokeWidth="3.2" />
      <path
        d="M84 35v4M84 89v4M55 64h4M109 64h4M69 39l2 3.5M99 89l-2-3.5M59 49l3.5 2M109 79l-3.5-2M59 79l3.5-2M109 49l-3.5 2M69 89l2-3.5M99 39l-2 3.5"
        stroke="#0090A8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M84 64L74 47" stroke="#A63AA8" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M84 64L99 54" stroke="#E05A5A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M84 64v19" stroke="#29A3C7" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="84" cy="64" r="2.8" fill="#0090A8" />
    </svg>
  );
}

/** Floating circular tutor avatar button (Screenshots 2-27). */
export function MascotAvatar({ className = "size-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#8DC3C9" stroke="#D5EAEB" strokeWidth="2" />
      <path d="M16 57c3-10 9-14 16-14s13 4 16 14" fill="#466973" />
      <path d="M27 42h10l-1.5 6h-7L27 42Z" fill="#E3B194" />
      <path
        d="M21 27c0-7.5 4.8-13 11-13s11 5.5 11 13v5c0 6.8-4.8 11.5-11 11.5S21 38.8 21 32v-5Z"
        fill="#ECC0A4"
        stroke="#2C2B30"
        strokeWidth="1.4"
      />
      <path
        d="M20 26c0-9 5.5-15 13-15 6.8 0 11 4.5 11 11 0 2.4-.7 4.2-1.5 5-.5-4.5-3.2-7-7-7.2-3.5-.2-6.5 1.5-9.5 1.5-3 0-4.5 2-6 4.7Z"
        fill="#2A2B33"
      />
      <rect
        x="23"
        y="25"
        width="7.8"
        height="6"
        rx="2"
        fill="#FFFFFF"
        fillOpacity="0.25"
        stroke="#222329"
        strokeWidth="1.6"
      />
      <rect
        x="33.2"
        y="25"
        width="7.8"
        height="6"
        rx="2"
        fill="#FFFFFF"
        fillOpacity="0.25"
        stroke="#222329"
        strokeWidth="1.6"
      />
      <path d="M30.8 27.5h2.4" stroke="#222329" strokeWidth="1.6" />
      <circle cx="27" cy="28" r="1.2" fill="#222329" />
      <circle cx="37" cy="28" r="1.2" fill="#222329" />
      <path
        d="M29.5 36.2c1.5 1.1 3.5 1.1 5 0"
        stroke="#2C2B30"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BackChevronIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
