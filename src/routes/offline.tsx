import { createFileRoute } from "@tanstack/react-router";
import { Building2, MapPin } from "lucide-react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";

export const Route = createFileRoute("/offline")({
  head: () => meta("Offline", "Explore Phylum offline learning centres."),
  component: OfflinePage,
});

function OfflinePage() {
  return (
    <AppShell>
      <TopBar
        title="Offline"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-[#E3F3F5] text-[#007F89]">
              <Building2 className="size-6" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1E1E22]">
                Phylum Offline Centres
              </h2>
              <p className="text-sm text-[#5B6370]">
                Classroom coaching for Plus Two, NEET &amp; JEE
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-[#4B5563]">
            <MapPin className="size-4 text-[#007F89]" />
            <span>Kozhikode • Kochi • Thiruvananthapuram • Thrissur</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
