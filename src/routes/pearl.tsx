import { createFileRoute } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";

export const Route = createFileRoute("/pearl")({
  head: () => meta("Pearl", "Pearl learning modules and curated vaults."),
  component: PearlPage,
});

function PearlPage() {
  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="Pearl"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="p-4">
        <div className="rounded-2xl bg-white p-6 text-center shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#E1F4E8] text-[#3B8E5C]">
            <Lock className="size-6" />
          </span>
          <h2 className="mt-3 font-display text-lg font-bold text-[#1E1E22]">
            Pearl Learning Vault
          </h2>
          <p className="mt-1.5 text-sm text-[#5B6370]">
            Quick formula sheets, concept pearls, and high-yield Plus Two flashcards.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
