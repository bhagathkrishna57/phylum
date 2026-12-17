import { createFileRoute } from "@tanstack/react-router";
import { Users } from "lucide-react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";

export const Route = createFileRoute("/community")({
  head: () => meta("Community", "Peer discussions and study groups."),
  component: CommunityPage,
});

function CommunityPage() {
  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="Community"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="p-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#EFE7FA] text-[#8C59B8]">
            <Users className="size-6" />
          </span>
          <h2 className="mt-3 font-display text-lg font-bold text-[#1E1E22]">
            AGNI Plus Two Community
          </h2>
          <p className="mt-1.5 text-sm text-[#5B6370]">
            Connect with batchmates, share revision notes, and solve doubts together.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
