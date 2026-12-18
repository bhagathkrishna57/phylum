import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { ExamLeagueBanner } from "@/components/ExamLeagueBanner";
import { PdfPreviewModal, PdfResourceRow } from "@/components/PdfViewer";
import { studyDocuments, type StudyPdf } from "@/lib/study";

export const Route = createFileRoute("/tests")({
  head: () => meta("Test", "Your upcoming and past tests."),
  component: Page,
});

function Page() {
  const [previewDoc, setPreviewDoc] = useState<StudyPdf | null>(null);
  const classTests = studyDocuments.filter((doc) => doc.category === "class-test");

  return (
    <AppShell>
      <TopBar
        title="Test"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4">
        <ExamLeagueBanner />
        <section className="rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-display text-[17px] font-bold text-[#1E1E22]">Class Test</h2>
            <span className="rounded-full bg-[#E3F3F5] px-2.5 py-0.5 text-[11px] font-bold text-[#007F89]">
              Question Papers
            </span>
          </div>
          <div className="space-y-3">
            {classTests.map((doc) => (
              <PdfResourceRow key={doc.id} doc={doc} onOpen={setPreviewDoc} />
            ))}
          </div>
        </section>
      </div>

      <PdfPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </AppShell>
  );
}
