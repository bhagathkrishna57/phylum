import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Bell, Crown } from "lucide-react";
import { z } from "zod";
import { WhatsAppChatIcon } from "@/components/AppIcons";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { SubjectIcon } from "@/components/SubjectIcon";
import { batches, subjects } from "@/lib/study";

export const Route = createFileRoute("/batch/$id")({
  validateSearch: z.object({ tab: z.string().optional() }),
  loader: ({ params }) => {
    const b = batches.find((x) => x.id === params.id);
    if (!b) throw notFound();
    return b;
  },
  head: ({ loaderData }) => meta(loaderData?.name ?? "Batch", "All classes in this batch."),
  notFoundComponent: () => <p className="p-8 text-center">Batch not found.</p>,
  errorComponent: () => <p className="p-8 text-center">Couldn&apos;t load this batch.</p>,
  component: BatchPage,
});

function BatchPage() {
  const b = Route.useLoaderData();
  const { tab } = Route.useSearch();
  const activeTab =
    tab === "description" ? "description" : tab === "infinity" ? "infinity" : "classes";

  return (
    <AppShell nav={false} avatarOffset="upgrade">
      <TopBar
        title={b.name}
        back={<BackLink to="/" />}
        right={
          <>
            <XpBadge variant="pill" value={2} />
            <a
              href="#support"
              onClick={(e) => e.preventDefault()}
              aria-label="WhatsApp support"
              className="text-[#1E1E22]"
            >
              <WhatsAppChatIcon className="size-6" />
            </a>
            <a
              href="#notifications"
              onClick={(e) => e.preventDefault()}
              aria-label="Notifications"
              className="text-[#1E1E22]"
            >
              <Bell className="size-6" strokeWidth={1.85} />
            </a>
          </>
        }
      />

      {/* Sub-navigation tabs matching Screenshots 4 & 5 */}
      <div className="flex items-center gap-7 overflow-x-auto border-b border-black/10 px-4">
        <Link
          to="/batch/$id"
          params={{ id: b.id }}
          search={{ tab: "description" }}
          className={`shrink-0 border-b-[3.5px] py-3 text-[15px] font-semibold ${
            activeTab === "description"
              ? "border-[#007F89] text-[#007F89]"
              : "border-transparent text-[#374151]"
          }`}
        >
          Description
        </Link>
        <Link
          to="/batch/$id"
          params={{ id: b.id }}
          search={{}}
          className={`shrink-0 border-b-[3.5px] py-3 text-[15px] font-semibold ${
            activeTab === "classes"
              ? "border-[#007F89] text-[#007F89]"
              : "border-transparent text-[#374151]"
          }`}
        >
          All classes
        </Link>
        <Link
          to="/batch/$id"
          params={{ id: b.id }}
          search={{ tab: "infinity" }}
          className={`flex shrink-0 items-center gap-1.5 border-b-[3.5px] py-3 text-[15px] font-semibold ${
            activeTab === "infinity"
              ? "border-[#007F89] text-[#007F89]"
              : "border-transparent text-[#374151]"
          }`}
        >
          <span className="grid size-5 place-items-center rounded-full bg-[#E6B83E] text-white">
            <Crown className="size-3 fill-white" />
          </span>
          Infinity Learning
        </Link>
      </div>

      {activeTab === "description" ? (
        <div className="space-y-4 p-4 pb-24">
          <div className="rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            <h2 className="font-display text-lg font-bold text-[#1E1E22]">{b.name}</h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              {b.title} {b.subtitle} batch taught in {b.language}.
            </p>
            <p className="mt-2 text-sm text-[#4B5563]">
              Valid from <b className="text-[#1E1E22]">{b.starts}</b> to{" "}
              <b className="text-[#1E1E22]">{b.ends}</b> with recorded video lectures, chapter
              exercises, and downloadable notes across 12 subjects.
            </p>
          </div>
        </div>
      ) : activeTab === "infinity" ? (
        <div className="space-y-4 p-4 pb-24">
          <div className="rounded-2xl bg-[#1E1E22] p-5 text-white shadow-[0_2px_12px_rgba(15,23,42,0.1)]">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFBE62] px-3 py-0.5 text-xs font-bold tracking-widest text-[#DFBE62]">
              <Crown className="size-3.5" /> INFINITY LEARNING
            </div>
            <h2 className="mt-3 font-display text-xl font-bold">Unlock Full Infinity Benefits</h2>
            <p className="mt-2 text-sm text-white/75">
              Access mentor doubt rooms, topper test series, and all previous year question banks.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5 px-4 pb-24 pt-4">
          {subjects.map((s) => (
            <Link
              key={s.id}
              to="/subject/$id"
              params={{ id: s.id }}
              className="grid grid-cols-[90px_minmax(0,1fr)] items-center overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-transform active:scale-[0.99]"
            >
              <span className="grid h-[86px] w-[90px] place-items-center bg-[#ECEFF3]">
                <SubjectIcon name={s.icon} />
              </span>
              <span className="min-w-0 px-4 py-3">
                <span className="block truncate font-display text-[17px] font-bold text-[#1E1E22]">
                  {s.name}
                </span>
                <span className="mt-0.5 block text-[14px] text-[#5B6370]">
                  {s.chapters.length} Chapters
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Bottom sticky View Plan + Upgrade bar matching Screenshots 4 & 5 */}
      <div className="fixed inset-x-0 bottom-0 z-20 mx-auto flex max-w-md items-center justify-between border-t border-black/8 bg-white px-5 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]">
        <Link to="/store" className="text-[16px] font-semibold text-[#007F89]">
          View Plan
        </Link>
        <Link
          to="/store"
          className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0C464D] to-[#007E87] px-7 py-2.5 text-[16px] font-semibold text-white shadow-sm"
        >
          <ArrowUpRight className="size-5" />
          <span>Upgrade</span>
        </Link>
      </div>
    </AppShell>
  );
}
