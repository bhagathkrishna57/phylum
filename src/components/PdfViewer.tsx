import { Download, ExternalLink, FileText, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { StudyPdf } from "@/lib/study";

/** Card row displaying a PDF document with direct Open and Download actions. */
export function PdfResourceRow({
  doc,
  onOpen,
}: {
  doc: StudyPdf;
  onOpen: (doc: StudyPdf) => void;
}) {
  return (
    <div className="rounded-2xl bg-[#F4F6F9] p-3.5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#E3F3F5] text-[#007F89]">
          <FileText className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="font-display text-[15px] font-bold leading-snug text-[#1E1E22]">
            {doc.title}
          </h4>
          <p className="mt-0.5 text-xs text-[#5B6370]">
            {doc.subtitle} • {doc.pages} Pages • {doc.sizeLabel}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOpen(doc)}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#007F89] px-3 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.99]"
        >
          <ExternalLink className="size-4" />
          <span>Open</span>
        </button>
        <a
          href={doc.url}
          download={doc.downloadName}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1E1E22] px-3 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.99]"
        >
          <Download className="size-4" />
          <span>Download</span>
        </a>
      </div>
    </div>
  );
}

/** Full-screen mobile-width modal to view all PDF pages, open in a new tab, or download. */
export function PdfPreviewModal({ doc, onClose }: { doc: StudyPdf | null; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [pageCount, setPageCount] = useState(doc?.pages ?? 0);

  useEffect(() => {
    if (!doc) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let destroyTask: (() => void) | undefined;
    let observer: IntersectionObserver | undefined;
    container.innerHTML = "";
    setStatus("loading");
    setPageCount(doc.pages);

    async function setupViewer() {
      try {
        const [pdfjs, workerMod] = await Promise.all([
          import("pdfjs-dist"),
          import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
        ]);
        if (cancelled) return;

        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;
        const loadingTask = pdfjs.getDocument({ url: doc!.url });
        destroyTask = () => {
          void loadingTask.destroy();
        };
        const pdf = await loadingTask.promise;
        if (cancelled) {
          destroyTask();
          return;
        }

        setPageCount(pdf.numPages);
        const targetWidth = Math.max(300, (container?.clientWidth ?? 416) - 4);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        // Estimate default page height from page 1 so scroll placeholders stay accurate before lazy render.
        const firstPage = await pdf.getPage(1);
        if (cancelled) return;
        const firstVp = firstPage.getViewport({ scale: 1 });
        const fallbackHeight = Math.floor(targetWidth * (firstVp.height / firstVp.width));

        const slots = new Map<
          number,
          { wrapper: HTMLDivElement; stage: HTMLDivElement; placeholder: HTMLDivElement }
        >();

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const wrapper = document.createElement("div");
          wrapper.dataset["pageNum"] = String(pageNum);
          wrapper.className =
            "overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.1)]";

          const stage = document.createElement("div");
          stage.className = "relative flex w-full items-center justify-center bg-[#F8FAFC]";
          stage.style.minHeight = `${fallbackHeight}px`;

          const placeholder = document.createElement("div");
          placeholder.className =
            "grid h-full min-h-[200px] place-items-center text-xs font-medium text-[#94A3B8]";
          placeholder.textContent = `Rendering page ${pageNum}...`;
          stage.appendChild(placeholder);

          const caption = document.createElement("div");
          caption.className =
            "border-t border-black/5 bg-[#FAFAFB] px-3 py-1.5 text-center text-[11px] font-medium text-[#6B7280]";
          caption.textContent = `Page ${pageNum} of ${pdf.numPages}`;

          wrapper.appendChild(stage);
          wrapper.appendChild(caption);
          container?.appendChild(wrapper);
          slots.set(pageNum, { wrapper, stage, placeholder });
        }

        const rendered = new Set<number>();
        const queued = new Set<number>();
        const queue: number[] = [];
        let working = false;

        const renderPageNum = async (pageNum: number) => {
          if (cancelled || rendered.has(pageNum)) return;
          const slot = slots.get(pageNum);
          if (!slot) return;

          const page = pageNum === 1 ? firstPage : await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const cssScale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: cssScale * dpr });

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.className = "block h-auto w-full";

          const ctx = canvas.getContext("2d");
          if (ctx) {
            await page.render({ canvasContext: ctx, canvas, viewport }).promise;
          }
          if (cancelled) return;

          slot.stage.style.minHeight = "0px";
          slot.stage.replaceChildren(canvas);
          rendered.add(pageNum);
          observer?.unobserve(slot.wrapper);

          if (pageNum === 1 && !cancelled) {
            setStatus("ready");
          }
        };

        const drainQueue = async () => {
          if (working || cancelled) return;
          working = true;
          try {
            while (queue.length > 0 && !cancelled) {
              const next = queue.shift()!;
              queued.delete(next);
              await renderPageNum(next);
            }
          } catch (err) {
            console.error("Failed to render PDF page:", err);
            if (!cancelled) setStatus("error");
          } finally {
            working = false;
          }
        };

        const enqueue = (pageNum: number) => {
          if (cancelled || rendered.has(pageNum) || queued.has(pageNum)) return;
          queued.add(pageNum);
          queue.push(pageNum);
          void drainQueue();
        };

        // Pre-render the opening pages immediately so first paint requires zero scroll wait.
        const initialBatch = Math.min(2, pdf.numPages);
        for (let p = 1; p <= initialBatch; p++) {
          enqueue(p);
        }

        if (typeof IntersectionObserver !== "undefined" && scrollRef.current) {
          observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const num = Number((entry.target as HTMLElement).dataset["pageNum"]);
                if (Number.isFinite(num)) enqueue(num);
              }
            },
            { root: scrollRef.current, rootMargin: "600px 0px" },
          );
          for (const { wrapper } of slots.values()) {
            observer.observe(wrapper);
          }
        } else {
          for (let p = 1; p <= pdf.numPages; p++) {
            enqueue(p);
          }
        }
      } catch (err) {
        console.error("Failed to render PDF preview:", err);
        if (!cancelled) setStatus("error");
      }
    }

    void setupViewer();

    return () => {
      cancelled = true;
      observer?.disconnect();
      destroyTask?.();
    };
  }, [doc]);

  if (!doc) return null;

  return (
    <div
      className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col overflow-hidden bg-[#ECEFF3] shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <header className="flex items-center justify-between gap-2 border-b border-black/10 bg-[#262629] px-3.5 py-3 text-white">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-[15px] font-bold">{doc.title}</h3>
          <p className="truncate text-[11px] text-white/70">
            {pageCount} Pages • {doc.sizeLabel} • PDF
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open PDF in new tab"
            className="inline-flex items-center gap-1 rounded-lg bg-white/12 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
          >
            <ExternalLink className="size-3.5" />
            <span>Tab</span>
          </a>
          <a
            href={doc.url}
            download={doc.downloadName}
            aria-label={`Download ${doc.title}`}
            className="inline-flex items-center gap-1 rounded-lg bg-[#007F89] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#006B74]"
          >
            <Download className="size-3.5" />
            <span>Download</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF viewer"
            className="rounded-lg p-1.5 text-white/85 hover:bg-white/15"
          >
            <X className="size-5" />
          </button>
        </div>
      </header>

      <div ref={scrollRef} className="relative flex-1 overflow-y-auto p-3">
        {status === "loading" && (
          <div className="flex items-center justify-center gap-2 py-8 text-sm font-medium text-[#4B5563]">
            <Loader2 className="size-4 animate-spin text-[#007F89]" />
            <span>Loading PDF pages...</span>
          </div>
        )}

        {status === "error" && (
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-sm text-[#4B5563]">Could not render preview inline.</p>
            <div className="mt-4 flex justify-center gap-2.5">
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#007F89] px-4 py-2 text-sm font-semibold text-white"
              >
                Open PDF
              </a>
              <a
                href={doc.url}
                download={doc.downloadName}
                className="rounded-xl bg-[#1E1E22] px-4 py-2 text-sm font-semibold text-white"
              >
                Download
              </a>
            </div>
          </div>
        )}

        <div ref={containerRef} className="space-y-3" />
      </div>
    </div>
  );
}
