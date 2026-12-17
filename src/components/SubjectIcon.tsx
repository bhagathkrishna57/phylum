import type { SubjectIconId } from "@/lib/study";

/** Custom line-art subject icons matching Screenshots 4 & 5. */
export function SubjectIcon({ name }: { name: SubjectIconId | string }) {
  const cls = "size-11 text-[#2A2F36]";
  switch (name) {
    case "notices":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <path
            d="M20 10h8M22 10v6.5l-7.5 11.2A7 7 0 0 0 20.3 38h7.4a7 7 0 0 0 5.8-10.3L26 16.5V10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.2 29c2.5-1.5 5 1 7.8 0s5-1.5 7.8 0"
            stroke="#4D5F9E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="21" cy="33" r="1.3" fill="#4D5F9E" />
          <circle cx="26.5" cy="31.5" r="1" fill="#4D5F9E" />
          <path d="M10 40h28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "find-future":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <path
            d="M14 34L22.5 14L31 34M16.8 27.5h11.4"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M35 13v7M31.5 16.5h7"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "examinations":
    case "pyqs":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11 33l6-3h10c2 0 4 1.5 5 3l-8 4H14l-3-4Z"
            fill="#5A6470"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <text
            x="15"
            y="23"
            fontSize="13"
            fontWeight="700"
            fill="currentColor"
            fontFamily="Outfit, sans-serif"
          >
            ?
          </text>
          <text
            x="23"
            y="18"
            fontSize="11"
            fontWeight="700"
            fill="currentColor"
            fontFamily="Outfit, sans-serif"
          >
            ?
          </text>
          <circle cx="31" cy="24" r="2.2" fill="currentColor" />
          <circle cx="33" cy="14" r="2" fill="currentColor" />
          <path
            d="M26 24h3M29 14h2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "topper":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="16"
            y="10"
            width="18"
            height="28"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M20 17h10M20 22h10M20 27h7M20 32h10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10 21h9m0 0-3-3m3 3-3 3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "physics":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="13"
            y="10"
            width="22"
            height="28"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M13 33h22" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="24"
            cy="21"
            rx="8"
            ry="3.2"
            transform="rotate(35 24 21)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="24"
            cy="21"
            rx="8"
            ry="3.2"
            transform="rotate(-35 24 21)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <circle cx="24" cy="21" r="1.8" fill="currentColor" />
        </svg>
      );
    case "chemistry":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="13"
            y="10"
            width="22"
            height="28"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M13 33h22" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M21 15h6M22 15v4l-4 7.5a2 2 0 0 0 1.8 3h8.4a2 2 0 0 0 1.8-3L26 19v-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M19.5 25.5h9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case "botany":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <polygon
            points="18,16 24,13 30,16 30,23 24,26 18,23"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon
            points="24,26 30,23 36,26 36,33 30,36 24,33"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M18 16l-5-3M30 16l5-3M18 23l-5 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "zoology":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="13"
            y="10"
            width="22"
            height="28"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path d="M13 33h22" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M20 14c0 4 8 4 8 8s-8 4-8 8M28 14c0 4-8 4-8 8s8 4 8 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M21 17h6M21 22h6M21 27h6" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );
    case "mathematics":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11 15h9l2 3h15v17a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V15Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M17 24h4M19 22v4M27 24h4M17 31l4-4M21 31l-4-4M27 29.5h4M27 32h4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "english":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="10"
            y="12"
            width="28"
            height="24"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M17 12v24M24 12v24M31 12v24M10 19h28" stroke="currentColor" strokeWidth="1.3" />
          <text x="12" y="17.5" fontSize="5" fontWeight="700" fill="currentColor">
            A
          </text>
          <text x="19" y="17.5" fontSize="5" fontWeight="700" fill="currentColor">
            B
          </text>
          <text x="26" y="17.5" fontSize="5" fontWeight="700" fill="currentColor">
            C
          </text>
          <text x="33" y="17.5" fontSize="5" fontWeight="700" fill="currentColor">
            D
          </text>
        </svg>
      );
    case "computer-science":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11 13l18-3v15l-18 3V13Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 32l15-2.5L38 34l-15 2.5L16 32Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M20 26.5v3.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" className={cls} aria-hidden="true">
          <rect
            x="13"
            y="10"
            width="22"
            height="28"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      );
  }
}
