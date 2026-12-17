import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Bell,
  CalendarDays,
  ChevronDown,
  MoreVertical,
  Play,
  Search,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  GiftBoxIcon,
  QuickActionIcon,
  SproutBadge,
  StaggeredMenuIcon,
  StudyZoneIcon,
  UpcomingClockIllustration,
} from "@/components/AppIcons";
import { AppShell, XpBadge, meta } from "@/components/AppShell";
import { BatchBanner } from "@/components/BatchBanner";
import { ExamLeagueBanner } from "@/components/ExamLeagueBanner";
import { useBatchState } from "@/lib/batch-state";
import { batches } from "@/lib/study";

export const Route = createFileRoute("/")({
  head: () => meta("Study", "Your batch, classes, tests and upcoming events."),
  component: Study,
});

const quickLinks = [
  {
    label: "All Classes",
    icon: "classes" as const,
    to: "/batch/$id" as const,
    useActiveBatch: true,
  },
  { label: "All tests", icon: "tests" as const, to: "/tests" as const, useActiveBatch: false },
  {
    label: "Community",
    icon: "community" as const,
    to: "/community" as const,
    useActiveBatch: false,
  },
  { label: "Pearl", icon: "pearl" as const, to: "/pearl" as const, useActiveBatch: false },
  { label: "Library", icon: "library" as const, to: "/library" as const, useActiveBatch: false },
];

const studyZoneCards = [
  { label: "My Batches", icon: "batches" as const, to: "/batches" as const },
  { label: "My History", icon: "history" as const, to: "/library" as const },
  { label: "My Doubts", icon: "doubts" as const, to: "/tests" as const },
  { label: "My Dashboard", icon: "dashboard" as const, to: "/power-batch" as const },
];

function Study() {
  const {
    activeBatch,
    activeBatchId,
    setActiveBatchId,
    starredIds,
    toggleStar,
    expiredDismissed,
    dismissExpired,
  } = useBatchState();

  const [scrolled, setScrolled] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [pendingBatchId, setPendingBatchId] = useState(activeBatchId);
  const [batchSearch, setBatchSearch] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 155);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2200);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  const openSwitcher = () => {
    setPendingBatchId(activeBatchId);
    setBatchSearch("");
    setSwitcherOpen(true);
  };

  const handleToggleStar = (id: string) => {
    const starred = toggleStar(id);
    setToastMsg(starred ? "Batch starred" : "Batch unstarred");
  };

  const switcherBatches = batches.filter(
    (b) => b.paid && !b.expired && b.name.toLowerCase().includes(batchSearch.trim().toLowerCase()),
  );
  const starredBatches = switcherBatches.filter((b) => starredIds.includes(b.id));
  const unstarredPaidBatches = switcherBatches.filter((b) => !starredIds.includes(b.id));

  return (
    <AppShell avatarOffset="home">
      {/* Sticky light header shown after scrolling past hero (Screenshot 3) */}
      {scrolled && (
        <header className="fixed inset-x-0 top-0 z-30 mx-auto flex max-w-md items-center justify-between border-b border-black/8 bg-white/95 px-4 py-3 backdrop-blur">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
            className="-ml-1 p-1 text-[#1E1E22]"
          >
            <StaggeredMenuIcon className="size-6" />
          </button>
          <div className="flex items-center gap-4">
            <Link to="/store" aria-label="Rewards">
              <GiftBoxIcon className="size-6" />
            </Link>
            <XpBadge variant="plain" value={2} />
            <Link
              to="/batch/$id"
              params={{ id: activeBatch.id }}
              aria-label="Notifications"
              className="text-[#1E1E22]"
            >
              <Bell className="size-[22px]" strokeWidth={1.9} />
            </Link>
          </div>
        </header>
      )}

      {/* Dark hero header (Screenshot 2) */}
      <section className="relative overflow-hidden bg-[#262629] px-4 pb-5 pt-4 text-white">
        {/* Topographic curved background wave lines */}
        <svg
          viewBox="0 0 400 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <path
            d="M-20 175 C90 120 175 215 310 130 C360 98 395 112 420 128"
            stroke="#FFFFFF"
            strokeOpacity="0.045"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M-20 145 C105 90 185 185 320 98 C370 65 400 82 420 95"
            stroke="#FFFFFF"
            strokeOpacity="0.04"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M-20 115 C115 62 195 155 335 68 C380 40 405 55 420 65"
            stroke="#FFFFFF"
            strokeOpacity="0.035"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M40 220 C150 155 245 220 410 165"
            stroke="#FFFFFF"
            strokeOpacity="0.04"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="-ml-1 p-1 text-white"
          >
            <StaggeredMenuIcon className="size-6" />
          </button>
          <div className="flex items-center gap-4">
            <Link to="/store" aria-label="Rewards">
              <GiftBoxIcon className="size-6" />
            </Link>
            <XpBadge variant="dark" value={2} />
            <Link
              to="/batch/$id"
              params={{ id: activeBatch.id }}
              aria-label="Notifications"
              className="text-white"
            >
              <Bell className="size-[22px]" strokeWidth={1.9} />
            </Link>
          </div>
        </div>

        {/* Expired batch warning alert (Screenshots 1 & 2) */}
        {!expiredDismissed && (
          <div className="relative z-10 mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2.5 rounded-xl bg-[#FAF8F2] px-3 py-2.5 text-[#1E1E22] shadow-sm">
            <span className="grid size-6 shrink-0 place-items-center text-[#A92A2A]">
              <AlertTriangle className="size-5 fill-[#A92A2A] text-[#FAF8F2]" />
            </span>
            <p className="text-[13px] font-medium leading-[1.25] text-[#1E1E22]">
              Your current batch
              <br />
              has expired!
            </p>
            <Link
              to="/batches"
              search={{ filter: "expired" }}
              className="rounded-xl border border-[#C69C98] bg-white px-3 py-1.5 text-[12.5px] font-semibold text-[#1E1E22] shadow-[0_0_0_2px_rgba(169,42,42,0.08)]"
            >
              See details
            </Link>
            <button
              type="button"
              onClick={dismissExpired}
              aria-label="Dismiss expired batch notice"
              className="p-0.5 text-[#374151]"
            >
              <X className="size-4" strokeWidth={2.2} />
            </button>
          </div>
        )}

        <p className="relative z-10 mt-4 text-[11px] font-medium uppercase tracking-wider text-white/60">
          YOUR BATCH
        </p>

        <div className="relative z-10 mt-1 grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2">
          <button
            type="button"
            onClick={openSwitcher}
            className="flex min-w-0 items-center gap-1.5 text-left font-display text-[19px] font-bold tracking-tight text-white"
          >
            <span className="truncate">{activeBatch.name}</span>
            <ChevronDown className="size-5 shrink-0 text-white" />
          </button>

          <Link
            to="/store"
            className="rounded-full border-[1.5px] border-[#C9A84C] bg-[#3E3929] px-3.5 py-1 text-center text-[10px] font-bold leading-[1.12] tracking-wide text-[#DFBE62]"
          >
            UPGRADE
            <br />
            PLAN
          </Link>

          <button
            type="button"
            onClick={openSwitcher}
            aria-label="Batch options"
            className="-mr-1 p-1 text-white/85"
          >
            <MoreVertical className="size-5" />
          </button>
        </div>
      </section>

      {/* Quick actions grid (Screenshot 2: 5 items in 4 columns) */}
      <section className="grid grid-cols-4 gap-x-2 gap-y-5 px-3 pb-4 pt-6">
        {quickLinks.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            params={(item.useActiveBatch ? { id: activeBatch.id } : undefined) as never}
            className="flex flex-col items-center gap-1.5 text-center text-[13.5px] font-medium leading-tight text-[#1E1E22]"
          >
            <QuickActionIcon name={item.icon} className="size-11" />
            <span className="max-w-[78px] break-words">{item.label}</span>
          </Link>
        ))}
      </section>

      {/* Upcoming Events section (Screenshots 2 & 3) */}
      <section className="px-4 pt-3">
        <h2 className="font-display text-[19px] font-bold text-[#1E1E22]">Upcoming Events (0)</h2>
        <div className="flex flex-col items-center pt-5 text-center">
          <UpcomingClockIllustration className="h-[118px] w-[136px]" />
          <p className="mt-3 text-[15px] leading-snug text-[#4B5563]">
            No upcoming events,
            <br />
            Perfect time to catch up on
            <br />
            pending work!
          </p>
        </div>
        <button
          type="button"
          onClick={() => setScheduleOpen(true)}
          className="mt-5 w-full rounded-xl border border-[#2B2B2D]/45 bg-white py-3 text-[15px] font-medium text-[#1E1E22]"
        >
          View Weekly Schedule
        </button>
      </section>

      {/* Promotional Exam League banner (Screenshot 3) */}
      <section className="px-4 pt-5">
        <ExamLeagueBanner />
      </section>

      {/* My Study Zone (Screenshot 3) */}
      <section className="px-4 pt-6">
        <h2 className="font-display text-[19px] font-bold text-[#1E1E22]">My Study Zone</h2>
        <div className="mt-3.5 grid grid-cols-3 gap-3">
          {studyZoneCards.map((card) => (
            <Link
              key={card.label}
              to={card.to}
              className="flex flex-col items-center gap-2 rounded-2xl bg-white px-2.5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
            >
              <StudyZoneIcon name={card.icon} className="size-11" />
              <span className="w-full truncate text-center text-[14px] font-medium text-[#1E1E22]">
                {card.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Batches for You (visible below My Study Zone in Screenshot 3) */}
      <section className="px-4 pb-16 pt-6">
        <h2 className="mb-3 font-display text-[19px] font-bold text-[#1E1E22]">Batches for You</h2>
        <Link
          to="/batches"
          className="block rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
        >
          <BatchBanner b={batches[0]!} />
        </Link>
      </section>

      {/* Floating Super 60 Resume bar (Screenshots 2 & 3) */}
      <div className="fixed inset-x-0 bottom-[66px] z-20 mx-auto max-w-md px-3">
        <Link
          to="/subject/$id"
          params={{ id: "physics" }}
          className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-[#DFD8BA]/85 bg-[#F4F0DE]/92 px-3 py-2 shadow-sm backdrop-blur-md"
        >
          <span className="grid size-10 place-items-center rounded-full border-[1.5px] border-[#C9B37C] bg-white/80 text-[#1E1E22]">
            <Play className="ml-0.5 size-4" strokeWidth={2} />
          </span>
          <span className="truncate text-[16px] font-medium text-[#1E1E22]">Super 60</span>
          <span className="mr-10 rounded-xl bg-[#1E1E22] px-5 py-2.5 text-[14px] font-semibold text-white">
            Resume
          </span>
        </Link>
      </div>

      {/* Batch Switcher Bottom Sheet (Screenshot 1) */}
      {switcherOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/50"
          onClick={() => setSwitcherOpen(false)}
        >
          <div
            className="relative max-h-[82vh] w-full overflow-y-auto rounded-t-3xl bg-[#FAFAFB] px-4 pb-6 pt-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#B9BEC7]" />

            <div className="flex items-center gap-2.5 rounded-xl border border-[#C6CBD4] bg-white px-3.5 py-2.5">
              <Search className="size-4.5 text-[#525866]" />
              <input
                type="text"
                value={batchSearch}
                onChange={(e) => setBatchSearch(e.target.value)}
                placeholder="Search for your batches"
                className="w-full bg-transparent text-[15px] text-[#1E1E22] placeholder:text-[#6B7280] focus:outline-none"
              />
            </div>

            {starredBatches.length > 0 && (
              <div className="mt-5">
                <h3 className="text-[12px] font-bold uppercase tracking-wide text-[#1E1E22]">
                  STARRED BATCHES ({starredBatches.length})
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {starredBatches.map((b) => {
                    const selected = pendingBatchId === b.id;
                    return (
                      <div
                        key={b.id}
                        className="flex items-center justify-between gap-2.5 rounded-xl bg-white px-3.5 py-3.5 shadow-[0_1px_6px_rgba(15,23,42,0.06)]"
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleStar(b.id)}
                          aria-label={`Unstar ${b.name}`}
                          className="shrink-0"
                        >
                          <Star className="size-5 fill-[#E5AF28] text-[#E5AF28]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingBatchId(b.id)}
                          className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                        >
                          <span className="truncate text-[15px] font-medium text-[#1E1E22]">
                            {b.name}
                          </span>
                          <span
                            className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${
                              selected ? "border-[#007F89]" : "border-[#C4C9D2]"
                            }`}
                          >
                            {selected && <span className="size-2.5 rounded-full bg-[#007F89]" />}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-5">
              <h3 className="text-[12px] font-bold uppercase tracking-wide text-[#1E1E22]">
                PAID BATCHES ({unstarredPaidBatches.length})
              </h3>
              <div className="mt-2.5 space-y-2.5">
                {unstarredPaidBatches.map((b) => {
                  const selected = pendingBatchId === b.id;
                  return (
                    <div
                      key={b.id}
                      className="flex items-center justify-between gap-2.5 rounded-xl bg-white px-3.5 py-3.5 shadow-[0_1px_6px_rgba(15,23,42,0.06)]"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleStar(b.id)}
                        aria-label={`Star ${b.name}`}
                        className="shrink-0 text-[#8B929E]"
                      >
                        <Star className="size-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingBatchId(b.id)}
                        className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                      >
                        <span className="truncate text-[15px] font-medium text-[#4B5563]">
                          {b.name}
                        </span>
                        <span
                          className={`grid size-5 shrink-0 place-items-center rounded-full border-2 ${
                            selected ? "border-[#007F89]" : "border-[#C4C9D2]"
                          }`}
                        >
                          {selected && <span className="size-2.5 rounded-full bg-[#007F89]" />}
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {toastMsg && (
              <div className="pointer-events-none mx-auto mt-3 flex w-fit items-center gap-2 rounded-xl bg-[#1E1E22] px-4 py-2.5 text-[14px] font-medium text-white shadow-lg">
                <SproutBadge className="size-5" />
                <span>{toastMsg}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setActiveBatchId(pendingBatchId);
                setSwitcherOpen(false);
              }}
              className="mt-4 w-full rounded-xl bg-[#1E1E22] py-3.5 text-[16px] font-semibold text-white"
            >
              Confirm
            </button>
          </div>
        </div>
      )}

      {/* Weekly Schedule Sheet */}
      {scheduleOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/45"
          onClick={() => setScheduleOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-5 text-[#007F89]" />
                <h2 className="font-display text-lg font-bold text-[#1E1E22]">Weekly Schedule</h2>
              </div>
              <button
                type="button"
                onClick={() => setScheduleOpen(false)}
                aria-label="Close"
                className="p-1"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="text-sm text-[#6B7280]">
              No live classes scheduled for this week in <b>{activeBatch.name}</b>. Catch up with
              recorded chapters anytime.
            </p>
            <Link
              to="/batch/$id"
              params={{ id: activeBatch.id }}
              onClick={() => setScheduleOpen(false)}
              className="mt-4 block w-full rounded-xl bg-[#007F89] py-3 text-center text-sm font-semibold text-white"
            >
              Go to All Classes
            </Link>
          </div>
        </div>
      )}

      {/* Left Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md bg-black/45"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="h-full w-72 bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b pb-4">
              <div>
                <div className="font-display text-lg font-bold text-[#1E1E22]">PHYLUM</div>
                <div className="text-xs text-[#6B7280]">{activeBatch.name}</div>
              </div>
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 space-y-1.5 text-[15px] font-medium text-[#1E1E22]">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                Study
              </Link>
              <Link
                to="/batches"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                My Batches
              </Link>
              <Link
                to="/batch/$id"
                params={{ id: activeBatch.id }}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                All Classes
              </Link>
              <Link
                to="/tests"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                Test Series
              </Link>
              <Link
                to="/library"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                Library
              </Link>
              <Link
                to="/store"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3 py-2.5 hover:bg-muted"
              >
                Upgrade Plan
              </Link>
            </div>
          </aside>
        </div>
      )}
    </AppShell>
  );
}
