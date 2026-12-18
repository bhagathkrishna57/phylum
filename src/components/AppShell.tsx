import { Link } from "@tanstack/react-router";
import { BookOpenCheck, Building2, ClipboardList, PenLine, Zap, X, Sparkles } from "lucide-react";
import { useState, type ReactNode } from "react";
import { BackChevronIcon, MascotAvatar, XpBadge } from "./AppIcons";

export { XpBadge };

export function TopBar({
  title,
  back,
  right,
}: {
  title: string;
  back: ReactNode;
  right?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 bg-background/95 px-4 py-3.5 backdrop-blur">
      {back}
      <h1 className="truncate font-display text-[19px] font-semibold tracking-tight text-[#1E1E22]">
        {title}
      </h1>
      <div className="flex items-center gap-3.5">{right ?? <XpBadge variant="pill" />}</div>
    </header>
  );
}

export function BackLink({
  to,
  params,
}: {
  to: "/" | "/batches" | "/batch/$id" | "/pearl";
  params?: { id: string };
}) {
  return (
    <Link to={to} params={params as never} aria-label="Back" className="-ml-1 p-1 text-[#1E1E22]">
      <BackChevronIcon className="size-6" />
    </Link>
  );
}

const tabs = [
  { to: "/" as const, label: "Study", icon: PenLine, isNew: false },
  { to: "/offline" as const, label: "Offline", icon: Building2, isNew: false },
  { to: "/batches" as const, label: "Batches", icon: BookOpenCheck, isNew: false },
  { to: "/power-batch" as const, label: "Power Batch", icon: Zap, isNew: true },
  { to: "/tests" as const, label: "Test", icon: ClipboardList, isNew: true },
];

export function AppShell({
  children,
  nav = true,
  avatarOffset = "default",
}: {
  children: ReactNode;
  nav?: boolean;
  avatarOffset?: "default" | "home" | "upgrade" | "plain";
}) {
  const [helperOpen, setHelperOpen] = useState(false);

  const avatarBottomClass =
    avatarOffset === "home"
      ? "bottom-[82px]"
      : avatarOffset === "upgrade"
        ? "bottom-[66px]"
        : nav
          ? "bottom-[76px]"
          : "bottom-5";

  return (
    <div
      className={`relative mx-auto min-h-screen max-w-md bg-background ${nav ? "pb-24" : "pb-8"} shadow-sm`}
    >
      {children}

      {/* Persistent floating glasses-boy tutor avatar matching Screenshots 2-27 */}
      <div
        className={`pointer-events-none fixed inset-x-0 ${avatarBottomClass} z-30 mx-auto flex max-w-md justify-end px-3`}
      >
        <button
          type="button"
          onClick={() => setHelperOpen(true)}
          aria-label="Ask Study Assistant"
          className="pointer-events-auto rounded-full shadow-[0_6px_18px_rgba(15,23,42,0.22)] transition-transform active:scale-95"
        >
          <MascotAvatar className="size-[52px]" />
        </button>
      </div>

      {nav && (
        <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto grid max-w-md grid-cols-5 border-t border-black/10 bg-white">
          {tabs.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              activeOptions={{ exact: t.to === "/" }}
              className="relative flex flex-col items-center justify-center gap-1 border-t-[3px] border-transparent pb-2 pt-2 text-[11px] font-medium text-[#70757F]"
              activeProps={{ className: "!border-[#1E1E22] font-semibold !text-[#1E1E22]" }}
            >
              {t.isNew && (
                <span className="absolute right-1.5 top-1 rounded bg-lime-badge px-1.5 py-[1px] text-[9px] font-bold leading-none text-[#1E1E22]">
                  New
                </span>
              )}
              <t.icon className="size-5" strokeWidth={1.8} />
              <span className="truncate">{t.label}</span>
            </Link>
          ))}
        </nav>
      )}

      {helperOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/45"
          onClick={() => setHelperOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MascotAvatar className="size-11" />
                <div>
                  <h2 className="font-display text-base font-bold text-[#1E1E22]">
                    Phylum Study Buddy
                  </h2>
                  <p className="text-xs text-[#6B7280]">
                    Quick help for AGNI - PLUS TWO STATE [2027]
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHelperOpen(false)}
                aria-label="Close"
                className="rounded-full p-1.5 text-[#6B7280] hover:bg-muted"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-2 rounded-2xl bg-[#F4F6F9] p-3.5 text-sm text-[#374151]">
              <p className="flex items-center gap-1.5 font-semibold text-[#007F89]">
                <Sparkles className="size-4" /> Suggested shortcuts
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/subject/$id"
                  params={{ id: "physics" }}
                  onClick={() => setHelperOpen(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#1E1E22] shadow-xs"
                >
                  Physics Chapters (14)
                </Link>
                <Link
                  to="/subject/$id"
                  params={{ id: "pyqs-solutions" }}
                  onClick={() => setHelperOpen(false)}
                  className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#1E1E22] shadow-xs"
                >
                  PYQs &amp; Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Phylum` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Phylum` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
