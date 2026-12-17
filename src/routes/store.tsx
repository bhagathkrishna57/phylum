import { createFileRoute } from "@tanstack/react-router";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { BatchBanner } from "@/components/BatchBanner";
import { batches } from "@/lib/study";

export const Route = createFileRoute("/store")({
  head: () => meta("Upgrade Plan", "Explore batches and Infinity plans."),
  component: Page,
});

function Page() {
  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="Similar Batches & Plans"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4 pb-20">
        {batches.slice(0, 3).map((b) => (
          <div
            key={b.id}
            className="rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
          >
            <h2 className="mb-3 font-display text-[17px] font-bold text-[#1E1E22]">{b.name}</h2>
            <BatchBanner b={b} />
          </div>
        ))}
      </div>
    </AppShell>
  );
}
