import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronRight, FileText, PenTool, PlayCircle, X } from "lucide-react";
import { Fragment, useState } from "react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { PdfPreviewModal, PdfResourceRow } from "@/components/PdfViewer";
import { useBatchState } from "@/lib/batch-state";
import { getDocumentsForChapter, subjects, type Chapter, type StudyPdf } from "@/lib/study";

export const Route = createFileRoute("/subject/$id")({
  loader: ({ params }) => {
    const s = subjects.find((x) => x.id === params.id);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) =>
    meta(loaderData?.name ?? "Subject", "Chapters with videos, exercises and notes."),
  notFoundComponent: () => <p className="p-8 text-center">Subject not found.</p>,
  errorComponent: () => <p className="p-8 text-center">Couldn&apos;t load this subject.</p>,
  component: SubjectPage,
});

function formatStats(c: Pick<Chapter, "videos" | "exercises" | "notes">): string[] {
  const parts: string[] = [];
  if (c.videos > 0) parts.push(`${c.videos} Video${c.videos === 1 ? "" : "s"}`);
  if (c.exercises > 0) parts.push(`${c.exercises} Exercise${c.exercises === 1 ? "" : "s"}`);
  if (c.notes > 0) parts.push(`${c.notes} Note${c.notes === 1 ? "" : "s"}`);
  return parts;
}

function SubjectPage() {
  const s = Route.useLoaderData();
  const { activeBatch } = useBatchState();
  const [selectedChapter, setSelectedChapter] = useState<{
    title: string;
    chapterName?: string;
    parts: string[];
  } | null>(null);
  const [previewDoc, setPreviewDoc] = useState<StudyPdf | null>(null);

  const chapterDocs = selectedChapter
    ? getDocumentsForChapter(s.id, selectedChapter.chapterName)
    : [];

  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title={s.name}
        back={<BackLink to="/batch/$id" params={{ id: activeBatch.id }} />}
        right={<XpBadge variant="pill" value={2} />}
      />

      <div className="space-y-3.5 px-4 pb-20 pt-3">
        <button
          type="button"
          onClick={() =>
            setSelectedChapter({
              title: `${s.name} — All Content`,
              parts: ["All Videos", "All Exercises", "All Notes"],
            })
          }
          className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-transform active:scale-[0.99]"
        >
          <div className="min-w-0">
            <h2 className="font-display text-[17px] font-semibold text-[#1E1E22]">All Content</h2>
            <p className="mt-1 flex items-center gap-2 text-[13.5px] text-[#5B6370]">
              <span>All Videos</span>
              <span className="text-[#D1D5DB]">|</span>
              <span>All Exercises</span>
              <span className="text-[#D1D5DB]">|</span>
              <span>All Notes</span>
            </p>
          </div>
          <ChevronRight className="size-5 shrink-0 text-[#1E1E22]" strokeWidth={2.1} />
        </button>

        {s.chapters.map((c) => {
          const parts = formatStats(c);
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => setSelectedChapter({ title: c.name, chapterName: c.name, parts })}
              className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-white px-5 py-4.5 text-left shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-transform active:scale-[0.99]"
            >
              <div className="min-w-0">
                <h2 className="truncate font-display text-[16.5px] font-semibold tracking-tight text-[#1E1E22]">
                  {c.name}
                </h2>
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 text-[13.5px] text-[#5B6370]">
                  {parts.map((part, idx) => (
                    <Fragment key={part}>
                      {idx > 0 && <span className="text-[#D1D5DB]">|</span>}
                      <span>{part}</span>
                    </Fragment>
                  ))}
                </p>
              </div>
              <ChevronRight className="size-5 shrink-0 text-[#1E1E22]" strokeWidth={2.1} />
            </button>
          );
        })}
      </div>

      {selectedChapter && (
        <div
          className="fixed inset-0 z-40 mx-auto flex max-w-md items-end bg-black/45"
          onClick={() => setSelectedChapter(null)}
        >
          <div
            className="w-full rounded-t-3xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#007F89]">
                  {s.name}
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-[#1E1E22]">
                  {selectedChapter.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedChapter(null)}
                aria-label="Close"
                className="rounded-full p-1 text-[#6B7280]"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                <PlayCircle className="mx-auto size-5 text-[#007F89]" />
                <div className="mt-1.5 text-xs font-semibold text-[#1E1E22]">Videos</div>
              </div>
              <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                <PenTool className="mx-auto size-5 text-[#007F89]" />
                <div className="mt-1.5 text-xs font-semibold text-[#1E1E22]">Exercises</div>
              </div>
              <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                <FileText className="mx-auto size-5 text-[#007F89]" />
                <div className="mt-1.5 text-xs font-semibold text-[#1E1E22]">Notes</div>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#6B7280]">{selectedChapter.parts.join("  |  ")}</p>

            {chapterDocs.length > 0 && (
              <div className="mt-4 space-y-2.5 border-t border-black/8 pt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[#1E1E22]">
                  Notes &amp; Question Papers
                </p>
                {chapterDocs.map((doc) => (
                  <PdfResourceRow key={doc.id} doc={doc} onOpen={setPreviewDoc} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <PdfPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </AppShell>
  );
}
