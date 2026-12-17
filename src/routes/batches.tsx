import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { z } from "zod";
import { WhatsAppChatIcon } from "@/components/AppIcons";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { BatchBanner } from "@/components/BatchBanner";
import { useBatchState } from "@/lib/batch-state";
import { batches } from "@/lib/study";

export const Route = createFileRoute("/batches")({
  validateSearch: z.object({
    tab: z.string().optional(),
    filter: z.string().optional(),
  }),
  head: () => meta("My Batches", "Your paid and free batches."),
  component: Batches,
});

const paidDisplayOrder = [
  "class-12-webinar",
  "agni-state-2027",
  "asthra-state-2025",
  "agni-3-state-2027",
  "agni-endgame-state-2027",
];

function Batches() {
  const { tab, filter } = Route.useSearch();
  const { setActiveBatchId } = useBatchState();
  const isFree = tab === "free";
  const isExpiredFilter = filter === "expired";

  const filtered = batches
    .filter((b) => b.paid !== isFree)
    .filter((b) => (isExpiredFilter ? b.expired : true))
    .sort((a, b) => {
      if (isFree) return 0;
      return paidDisplayOrder.indexOf(a.id) - paidDisplayOrder.indexOf(b.id);
    });

  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="My Batches"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />

      {/* Paid / Free segmented switch (Screenshot 27) */}
      <div className="mx-4 mt-2 grid grid-cols-2 rounded-2xl bg-[#ECEFF6] p-1.5">
        <Link
          to="/batches"
          search={isExpiredFilter ? { filter: "expired" } : {}}
          className={`rounded-xl py-2.5 text-center text-[15px] font-semibold transition-colors ${
            !isFree ? "bg-white text-[#007F89] shadow-xs" : "text-[#1E1E22]"
          }`}
        >
          Paid
        </Link>
        <Link
          to="/batches"
          search={isExpiredFilter ? { tab: "free", filter: "expired" } : { tab: "free" }}
          className={`rounded-xl py-2.5 text-center text-[15px] font-semibold transition-colors ${
            isFree ? "bg-white text-[#007F89] shadow-xs" : "text-[#1E1E22]"
          }`}
        >
          Free
        </Link>
      </div>

      {/* All / Expired filter chips (Screenshot 27) */}
      <div className="mt-4 flex items-center gap-3 px-4">
        <Link
          to="/batches"
          search={isFree ? { tab: "free" } : {}}
          className={`rounded-full border px-5 py-1 text-[14px] font-medium ${
            !isExpiredFilter
              ? "border-[#007F89] bg-[#E3F3F5] text-[#007F89]"
              : "border-black/15 bg-white text-[#374151]"
          }`}
        >
          All
        </Link>
        <Link
          to="/batches"
          search={isFree ? { tab: "free", filter: "expired" } : { filter: "expired" }}
          className={`rounded-full border px-5 py-1 text-[14px] font-medium ${
            isExpiredFilter
              ? "border-[#007F89] bg-[#E3F3F5] text-[#007F89]"
              : "border-black/15 bg-white text-[#374151]"
          }`}
        >
          Expired
        </Link>
      </div>

      <div className="space-y-5 px-4 pb-20 pt-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#5B6370] shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            No batches match this filter.
          </div>
        ) : (
          filtered.map((b) => (
            <article
              key={b.id}
              className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.07)]"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h2 className="font-display text-[17px] font-bold leading-snug text-[#1E1E22]">
                  {b.name}
                </h2>
                <a
                  href="#support"
                  onClick={(e) => e.preventDefault()}
                  aria-label="WhatsApp batch support"
                  className="shrink-0 text-[#1E1E22]"
                >
                  <WhatsAppChatIcon className="size-6" />
                </a>
              </div>

              <BatchBanner b={b} />

              <div className="mt-3.5 flex flex-wrap items-center gap-x-1.5 text-[13.5px] text-[#5B6370]">
                <CalendarDays className="mr-0.5 size-4 text-[#6B7280]" />
                <span>Starts on</span>
                <strong className="font-semibold text-[#1E1E22]">{b.starts}</strong>
                <span>•</span>
                <span>Ends on</span>
                <strong className="font-semibold text-[#1E1E22]">{b.ends}</strong>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg bg-gradient-to-r from-[#211E17] via-[#2C271C] to-[#1D1B16] px-3.5 py-2.5 text-[13px] text-white">
                <span>New Batch Plans included</span>
                <span className="rounded border border-[#C9A84C] bg-[#362E19] px-3 py-0.5 text-[10px] font-bold tracking-[0.16em] text-[#DFBE62]">
                  INFINITY
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-black/8 pt-3.5">
                <Link
                  to="/store"
                  className="truncate rounded-xl bg-[#E1EFF1] px-3 py-3 text-center text-[15px] font-semibold text-[#007B84]"
                >
                  Similar Batches
                </Link>
                <Link
                  to="/batch/$id"
                  params={{ id: b.id }}
                  onClick={() => setActiveBatchId(b.id)}
                  className="rounded-xl bg-[#007F89] px-3 py-3 text-center text-[15px] font-semibold text-white"
                >
                  Let&apos;s Study
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </AppShell>
  );
}
