import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Lock } from "lucide-react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { SubjectIcon } from "@/components/SubjectIcon";
import { subjects, type SubjectIconId } from "@/lib/study";

type PearlVaultItem = {
  id: string;
  label: string;
  icon: SubjectIconId;
  subjectId: string;
};

const PEARL_SUBJECTS: PearlVaultItem[] = [
  { id: "physics", label: "Physics – 2026–27", icon: "physics", subjectId: "physics" },
  { id: "chemistry", label: "Chemistry – 2026–27", icon: "chemistry", subjectId: "chemistry" },
  { id: "botany", label: "Botany – 2026–27", icon: "botany", subjectId: "botany" },
  { id: "zoology", label: "Zoology – 2026–27", icon: "zoology", subjectId: "zoology" },
  {
    id: "mathematics",
    label: "Mathematics – 2026–27",
    icon: "mathematics",
    subjectId: "mathematics",
  },
  { id: "english", label: "English", icon: "english", subjectId: "english" },
];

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
      <div className="space-y-4 p-4 pb-16">
        <div className="rounded-2xl bg-white p-5 text-center shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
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

        <section className="space-y-3">
          {PEARL_SUBJECTS.map((item) => {
            const subject = subjects.find((s) => s.id === item.subjectId);
            const chapterCount = subject?.chapters.length ?? 0;

            return (
              <Link
                key={item.id}
                to="/subject/$id"
                params={{ id: item.subjectId }}
                className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-3 overflow-hidden rounded-2xl bg-white pr-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-transform active:scale-[0.99]"
              >
                <span className="grid h-[76px] w-[76px] place-items-center bg-[#ECEFF3]">
                  <SubjectIcon name={item.icon} />
                </span>
                <span className="min-w-0 py-3">
                  <span className="block truncate font-display text-[16px] font-bold text-[#1E1E22]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[#5B6370]">
                    {chapterCount} Chapters
                  </span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-[#1E1E22]" strokeWidth={2.1} />
              </Link>
            );
          })}
        </section>
      </div>
    </AppShell>
  );
}
