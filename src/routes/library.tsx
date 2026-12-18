import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink, X } from "lucide-react";
import { useState } from "react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { PdfPreviewModal, PdfResourceRow } from "@/components/PdfViewer";
import { SubjectIcon } from "@/components/SubjectIcon";
import { studyDocuments, type StudyPdf, type SubjectIconId } from "@/lib/study";

type MaterialCard = {
  id: string;
  label: string;
  icon: SubjectIconId;
  docId: string;
  sourceName: string;
};

const MATERIALS_2026_2027: MaterialCard[] = [
  {
    id: "physics",
    label: "PHYSICS",
    icon: "physics",
    docId: "study-material-state-xii-physics-part-a",
    sourceName: "Study material _state _XII_ Physics _part A.pdf.pdf",
  },
  {
    id: "chemistry",
    label: "CHEMISTRY",
    icon: "chemistry",
    docId: "study-material-state-xii-chemistry-part-a",
    sourceName: "Study material_state_XII_ Chemistry_.pdf.pdf",
  },
  {
    id: "biology",
    label: "BIOLOGY",
    icon: "zoology",
    docId: "study-material-state-xii-biology",
    sourceName: "Study material_state_XII_Biology.pdf.pdf",
  },
  {
    id: "mathematics",
    label: "MATHEMATICS",
    icon: "mathematics",
    docId: "study-material-state-xii-maths-part-a",
    sourceName: "Study material _state_XII_Maths- part A.pdf.pdf",
  },
];

export const Route = createFileRoute("/library")({
  head: () => meta("Library", "Saved notes and study material."),
  component: Page,
});

function Page() {
  const [previewDoc, setPreviewDoc] = useState<StudyPdf | null>(null);
  const [missingMaterial, setMissingMaterial] = useState<MaterialCard | null>(null);

  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title="Library"
        back={<BackLink to="/" />}
        right={<XpBadge variant="pill" value={2} />}
      />
      <div className="space-y-4 p-4 pb-16">
        <section className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="font-display text-[17px] font-bold tracking-tight text-[#1E1E22]">
              MATERIALS [2026-2027]
            </h2>
            <span className="rounded-full bg-[#E3F3F5] px-2.5 py-0.5 text-[11px] font-bold text-[#007F89]">
              CLASS XII STATE
            </span>
          </div>

          <div className="space-y-3">
            {MATERIALS_2026_2027.map((item) => {
              const doc = studyDocuments.find((entry) => entry.id === item.docId);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-[76px_minmax(0,1fr)_auto] items-center gap-3 overflow-hidden rounded-2xl bg-white pr-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
                >
                  <span className="grid h-[76px] w-[76px] place-items-center bg-[#ECEFF3]">
                    <SubjectIcon name={item.icon} />
                  </span>

                  <div className="min-w-0 py-2.5">
                    <h3 className="truncate font-display text-[15.5px] font-bold tracking-tight text-[#1E1E22]">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[#5B6370]">
                      {doc ? `${doc.pages} Pages • ${doc.sizeLabel}` : "Original PDF needed"}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {doc ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#007F89] px-3 py-2 text-xs font-semibold text-white transition-transform active:scale-[0.99]"
                        >
                          <ExternalLink className="size-3.5" />
                          <span>View Now</span>
                        </button>
                        <a
                          href={doc.url}
                          download={doc.downloadName}
                          aria-label={`Download ${item.label} study material`}
                          className="grid size-8 place-items-center rounded-xl bg-[#1E1E22] text-white transition-transform active:scale-[0.99]"
                        >
                          <Download className="size-3.5" />
                        </a>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setMissingMaterial(item)}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#007F89] px-3 py-2 text-xs font-semibold text-white transition-transform active:scale-[0.99]"
                      >
                        <ExternalLink className="size-3.5" />
                        <span>View Now</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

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

      {missingMaterial && (
        <div
          className="fixed inset-0 z-50 mx-auto flex max-w-md items-end bg-black/45 p-4"
          onClick={() => setMissingMaterial(null)}
        >
          <div
            className="w-full rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-[#007F89]">
                  MATERIALS [2026-2027]
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#1E1E22]">
                  {missingMaterial.label} PDF Not Uploaded Yet
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMissingMaterial(null)}
                aria-label="Close"
                className="rounded-full p-1 text-[#6B7280]"
              >
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-[#4B5563]">
              The original PDF file{" "}
              <span className="font-mono text-xs text-[#1E1E22]">{missingMaterial.sourceName}</span>{" "}
              could not be found on disk. Share or place the untouched PDF so it can be added
              without modification.
            </p>
          </div>
        </div>
      )}

      <PdfPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </AppShell>
  );
}
