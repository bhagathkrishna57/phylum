import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Zap } from "lucide-react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { useBatchState } from "@/lib/batch-state";

export const Route = createFileRoute("/power-batch")({
  head: () => meta("Power Batch", "Intensive Plus Two Power Batch & Dashboard."),
  component: PowerBatchPage,
});

function PowerBatchPage() {
  const { activeBatch } = useBatchState();
  return (
    <AppShell>
      <TopBar
        title="Power Batch"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl bg-[#262629] p-5 text-white shadow-[0_2px_12px_rgba(15,23,42,0.1)]">
          <span className="inline-flex items-center gap-1 rounded bg-lime-badge px-2 py-0.5 text-[11px] font-bold text-[#1E1E22]">
            <Zap className="size-3.5" /> New
          </span>
          <h2 className="mt-3 font-display text-xl font-bold">Power Batch — Plus Two State</h2>
          <p className="mt-1.5 text-sm text-white/75">
            Personal mentor guidance, daily rank booster practice, and Infinity Learning tools.
          </p>
          <Link
            to="/batch/$id"
            params={{ id: activeBatch.id }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#007F89] px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Crown className="size-4 text-[#DFBE62]" /> Explore Classes
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
