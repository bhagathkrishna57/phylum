import { createFileRoute, notFound } from "@tanstack/react-router";
import { ChevronRight, FileText, PenTool, PlayCircle, X } from "lucide-react";
import { Fragment, useState } from "react";
import { AppShell, BackLink, TopBar, XpBadge, meta } from "@/components/AppShell";
import { PdfPreviewModal, PdfResourceRow } from "@/components/PdfViewer";
import {
  getDocumentsForChapter,
  getStudyDocumentById,
  pearlSubjects,
  type PearlChapter,
  type StudyPdf,
} from "@/lib/study";

export const Route = createFileRoute("/pearl/$id")({
  loader: ({ params }) => {
    const subject = pearlSubjects.find((item) => item.id === params.id);
    if (!subject) throw notFound();
    return subject;
  },
  head: ({ loaderData }) =>
    meta(loaderData?.label ?? "Pearl Subject", "Chapters with videos, exercises and notes."),
  notFoundComponent: () => <p className="p-8 text-center">Pearl subject not found.</p>,
  errorComponent: () => <p className="p-8 text-center">Couldn&apos;t load this Pearl subject.</p>,
  component: PearlSubjectPage,
});

function formatCount(value: number | null, singular: string, plural: string): string {
  if (value === null) return `— ${plural}`;
  return `${value} ${value === 1 ? singular : plural}`;
}

function formatChapterStats(chapter: PearlChapter): string[] {
  return [
    formatCount(chapter.videos, "Video", "Videos"),
    formatCount(chapter.exercises, "Exercise", "Exercises"),
    formatCount(chapter.notes, "Note", "Notes"),
  ];
}

function collectChapterDocuments(
  pearlId: string,
  fallbackSubjectId: string,
  chapterName?: string,
): StudyPdf[] {
  const docs = [
    ...getDocumentsForChapter(`pearl-${pearlId}`, chapterName),
    ...getDocumentsForChapter(fallbackSubjectId, chapterName),
  ];
  const seen = new Set<string>();
  return docs.filter((doc) => {
    if (seen.has(doc.id)) return false;
    seen.add(doc.id);
    return true;
  });
}

function PearlSubjectPage() {
  const subject = Route.useLoaderData();
  const [selectedChapter, setSelectedChapter] = useState<{
    title: string;
    chapter?: PearlChapter;
    parts: string[];
  } | null>(null);
  const [previewDoc, setPreviewDoc] = useState<StudyPdf | null>(null);

  const featuredChapter = subject.chapters.find((c) => Boolean(c.noteTopics?.length));
  const subjectNoteDocs = collectChapterDocuments(subject.id, subject.fallbackSubjectId).filter(
    (doc) => doc.subjectId === `pearl-${subject.id}`,
  );

  const selectedTopicDocIds = new Set(
    selectedChapter?.chapter?.noteTopics
      ?.map((t) => t.docId)
      .filter((id): id is string => Boolean(id)) ?? [],
  );

  const relatedDocs = selectedChapter
    ? collectChapterDocuments(
        subject.id,
        subject.fallbackSubjectId,
        selectedChapter.chapter?.name,
      ).filter((doc) => !selectedTopicDocIds.has(doc.id))
    : [];

  return (
    <AppShell nav={false} avatarOffset="plain">
      <TopBar
        title={subject.label}
        back={<BackLink to="/pearl" />}
        right={<XpBadge variant="pill" value={2} />}
      />

      <div className="space-y-4 px-4 pb-20 pt-3">
        <button
          type="button"
          onClick={() =>
            setSelectedChapter({
              title: `${subject.label} — All Content`,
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

        {subjectNoteDocs.length > 0 && (
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="truncate font-display text-[16px] font-bold text-[#1E1E22]">
                  {featuredChapter ? `${featuredChapter.name} — Notes` : "Uploaded Notes"}
                </h2>
                <p className="mt-0.5 text-xs text-[#5B6370]">
                  Open or download available chapter PDFs
                </p>
              </div>
              {featuredChapter && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedChapter({
                      title: featuredChapter.name,
                      chapter: featuredChapter,
                      parts: formatChapterStats(featuredChapter),
                    })
                  }
                  className="shrink-0 rounded-full bg-[#E3F3F5] px-3 py-1 text-[11.5px] font-bold text-[#007F89]"
                >
                  All {featuredChapter.noteTopics?.length ?? 0} Topics
                </button>
              )}
            </div>
            <div className="space-y-3">
              {subjectNoteDocs.map((doc) => (
                <PdfResourceRow key={doc.id} doc={doc} onOpen={setPreviewDoc} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-3">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="font-display text-[15px] font-bold tracking-tight text-[#1E1E22]">
              Chapters
            </h2>
            <span className="text-xs font-medium text-[#5B6370]">
              {subject.chapters.length} Total
            </span>
          </div>

          {subject.chapters.map((chapter) => {
            const parts = formatChapterStats(chapter);
            const topicPdfsCount =
              chapter.noteTopics?.filter((topic) => Boolean(topic.docId)).length ?? 0;

            return (
              <button
                key={chapter.name}
                type="button"
                onClick={() =>
                  setSelectedChapter({
                    title: chapter.name,
                    chapter,
                    parts,
                  })
                }
                className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-transform active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-display text-[16px] font-semibold tracking-tight text-[#1E1E22]">
                      {chapter.name}
                    </h3>
                  </div>
                  <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[13px] text-[#5B6370]">
                    {parts.map((part, idx) => (
                      <Fragment key={part}>
                        {idx > 0 && <span className="text-[#D1D5DB]">|</span>}
                        <span>{part}</span>
                      </Fragment>
                    ))}
                  </p>
                  {chapter.noteTopics && chapter.noteTopics.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#E3F3F5] px-2.5 py-0.5 text-[11px] font-bold text-[#007F89]">
                        {chapter.noteTopics.length} Note Topics
                        {topicPdfsCount > 0 ? ` • ${topicPdfsCount} PDFs Ready` : ""}
                      </span>
                    </div>
                  )}
                </div>
                <ChevronRight className="size-5 shrink-0 text-[#1E1E22]" strokeWidth={2.1} />
              </button>
            );
          })}
        </section>
      </div>

      {selectedChapter && (
        <div
          className="fixed inset-0 z-40 mx-auto flex max-w-md items-end bg-black/45"
          onClick={() => setSelectedChapter(null)}
        >
          <div
            className="flex max-h-[86vh] w-full flex-col rounded-t-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-black/8 px-5 pb-3 pt-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#007F89]">
                  {subject.label}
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

            <div className="overflow-y-auto px-5 pb-6 pt-3">
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                  <PlayCircle className="mx-auto size-5 text-[#007F89]" />
                  <div className="mt-1 text-xs font-semibold text-[#1E1E22]">
                    {selectedChapter.parts[0] ?? "Videos"}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                  <PenTool className="mx-auto size-5 text-[#007F89]" />
                  <div className="mt-1 text-xs font-semibold text-[#1E1E22]">
                    {selectedChapter.parts[1] ?? "Exercises"}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F4F6F9] p-3 text-center">
                  <FileText className="mx-auto size-5 text-[#007F89]" />
                  <div className="mt-1 text-xs font-semibold text-[#1E1E22]">
                    {selectedChapter.parts[2] ?? "Notes"}
                  </div>
                </div>
              </div>

              {selectedChapter.chapter?.noteTopics &&
                selectedChapter.chapter.noteTopics.length > 0 && (
                  <div className="mt-4 space-y-2.5 border-t border-black/8 pt-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#1E1E22]">
                        {selectedChapter.chapter.name} — Notes
                      </p>
                      <span className="text-[11px] font-semibold text-[#5B6370]">
                        {selectedChapter.chapter.noteTopics.length} Topics
                      </span>
                    </div>

                    {selectedChapter.chapter.noteTopics.map((topic) => {
                      const doc = topic.docId ? getStudyDocumentById(topic.docId) : undefined;
                      if (doc) {
                        return (
                          <PdfResourceRow key={topic.number} doc={doc} onOpen={setPreviewDoc} />
                        );
                      }

                      return (
                        <div
                          key={`${topic.number}-${topic.title}`}
                          className="flex items-center justify-between gap-3 rounded-xl bg-[#F4F6F9] px-3.5 py-2.5"
                        >
                          <span className="min-w-0 text-[13.5px] font-medium text-[#1E1E22]">
                            {topic.number}. {topic.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#6B7280]">
                            Upcoming
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

              {relatedDocs.length > 0 && (
                <div className="mt-4 space-y-2.5 border-t border-black/8 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#1E1E22]">
                    Notes &amp; Study Material
                  </p>
                  {relatedDocs.map((doc) => (
                    <PdfResourceRow key={doc.id} doc={doc} onOpen={setPreviewDoc} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <PdfPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </AppShell>
  );
}
