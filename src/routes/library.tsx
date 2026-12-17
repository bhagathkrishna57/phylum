import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { PdfPreviewModal, PdfResourceRow } from "@/components/PdfViewer";
import { studyDocuments, type StudyPdf } from "@/lib/study";

export const Route = createFileRoute("/library")({
  head: () => meta("Library", "Saved notes and study material."),
  component: Page,
});

function Page() {
  const [previewDoc, setPreviewDoc] = useState<StudyPdf | null>(null);

  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="Library"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4">
        <div className="rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
          <h2 className="mb-3 font-display text-[17px] font-bold text-[#1E1E22]">
            Notes &amp; Question Papers
          </h2>
          <div className="space-y-3">
            {studyDocuments.map((doc) => (
              <PdfResourceRow key={doc.id} doc={doc} onOpen={setPreviewDoc} />
            ))}
          </div>
        </div>
      </div>

      <PdfPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </AppShell>
  );
}
