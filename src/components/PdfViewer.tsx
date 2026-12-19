import { Download, ExternalLink, FileText, Loader2, X } from "lucide-react";
import type { RenderTask } from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_MOBILE_PDF_WIDTH,
  cacheCanvasInBackground,
  createCachedPageImage,
  getCachedPdfDocument,
  getCachedPdfPage,
  getPdfPageCacheKey,
  getPdfWidthBucket,
  prefersNativePdfEmbed,
  prefetchPdfPreview,
  rasterizePageToCanvas,
  scheduleIdlePdfWarmup,
  warmupPdfRuntime,
} from "@/lib/pdf-runtime";
import type { StudyPdf } from "@/lib/study";

/** Card row displaying a PDF document with direct Open and Download actions. */
export function PdfResourceRow({
  doc,
  onOpen,
}: {
  doc: StudyPdf;
  onOpen: (doc: StudyPdf) => void;
}) {
  useEffect(() => {
    scheduleIdlePdfWarmup();
  }, []);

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
          onMouseEnter={() => {
            void warmupPdfRuntime();
          }}
          onFocus={() => {
            void warmupPdfRuntime();
          }}
          onPointerDown={() => prefetchPdfPreview(doc)}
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

/** Full-screen mobile-width modal using native browser PDF when available or cached pdf.js pages. */
export function PdfPreviewModal({ doc, onClose }: { doc: StudyPdf | null; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [engine, setEngine] = useState<"native" | "canvas">(() =>
    prefersNativePdfEmbed() ? "native" : "canvas",
  );
  const [nativeLoaded, setNativeLoaded] = useState(false);
  const [showSlowNativeHint, setShowSlowNativeHint] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [pageCount, setPageCount] = useState(doc?.pages ?? 0);

  useEffect(() => {
    if (!doc) return;
    setEngine(prefersNativePdfEmbed() ? "native" : "canvas");
    setNativeLoaded(false);
    setShowSlowNativeHint(false);
    setPageCount(doc.pages);
  }, [doc]);

  useEffect(() => {
    if (!doc || engine !== "native" || nativeLoaded) return;
    const timer = window.setTimeout(() => setShowSlowNativeHint(true), 2200);
    return () => window.clearTimeout(timer);
  }, [doc, engine, nativeLoaded]);

  useEffect(() => {
    if (!doc || engine !== "canvas") return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let activeRenderTask: RenderTask | null = null;
    container.innerHTML = "";
    setPageCount(doc.pages);

    async function setupCanvasViewer() {
      const activeDoc = doc;
      if (!activeDoc || !container) return;

      const targetWidth = Math.max(288, (container.clientWidth || DEFAULT_MOBILE_PDF_WIDTH) - 4);
      const widthBucket = getPdfWidthBucket(targetWidth);
      const page1Key = getPdfPageCacheKey(activeDoc.url, 1, widthBucket);
      const cachedPage1 = getCachedPdfPage(page1Key);

      setStatus(cachedPage1 ? "ready" : "loading");

      try {
        const pdf = await getCachedPdfDocument(activeDoc.url);
        if (cancelled) return;

        setPageCount(pdf.numPages);
        const firstPage = await pdf.getPage(1);
        if (cancelled) return;

        const firstVp = firstPage.getViewport({ scale: 1 });
        const fallbackHeight = Math.floor(targetWidth * (firstVp.height / firstVp.width));

        const slots = new Map<number, { wrapper: HTMLDivElement; stage: HTMLDivElement }>();
        const fragment = document.createDocumentFragment();

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const wrapper = document.createElement("div");
          wrapper.dataset["pageNum"] = String(pageNum);
          wrapper.className =
            "overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(15,23,42,0.1)]";

          const stage = document.createElement("div");
          stage.className = "relative flex w-full items-center justify-center bg-[#F8FAFC]";

          const pageKey = getPdfPageCacheKey(activeDoc.url, pageNum, widthBucket);
          const cachedPage = getCachedPdfPage(pageKey);
          if (cachedPage) {
            stage.appendChild(createCachedPageImage(cachedPage));
          } else {
            stage.style.minHeight = `${fallbackHeight}px`;
            const skeleton = document.createElement("div");
            skeleton.className = "h-full min-h-[200px] w-full animate-pulse bg-[#EEF2F6]";
            stage.appendChild(skeleton);
          }

          const caption = document.createElement("div");
          caption.className =
            "border-t border-black/5 bg-[#FAFAFB] px-3 py-1.5 text-center text-[11px] font-medium text-[#6B7280]";
          caption.textContent = `Page ${pageNum} of ${pdf.numPages}`;

          wrapper.appendChild(stage);
          wrapper.appendChild(caption);
          fragment.appendChild(wrapper);
          slots.set(pageNum, { wrapper, stage });
        }

        container.replaceChildren(fragment);

        const rendered = new Set<number>();
        const queued = new Set<number>();
        const visiblePages = new Set<number>();
        const queue: number[] = [];
        let working = false;

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          if (getCachedPdfPage(getPdfPageCacheKey(activeDoc.url, pageNum, widthBucket))) {
            rendered.add(pageNum);
          }
        }

        const renderPageNum = async (pageNum: number) => {
          if (cancelled || rendered.has(pageNum)) return;
          const slot = slots.get(pageNum);
          if (!slot) return;

          const pageKey = getPdfPageCacheKey(activeDoc.url, pageNum, widthBucket);
          const existing = getCachedPdfPage(pageKey);
          if (existing) {
            slot.stage.style.minHeight = "0px";
            slot.stage.replaceChildren(createCachedPageImage(existing));
            rendered.add(pageNum);
            observer?.unobserve(slot.wrapper);
            return;
          }

          const canvas = await rasterizePageToCanvas(pdf, pageNum, targetWidth, (task) => {
            activeRenderTask = task;
          });
          if (cancelled) return;

          slot.stage.style.minHeight = "0px";
          slot.stage.replaceChildren(canvas);
          rendered.add(pageNum);
          observer?.unobserve(slot.wrapper);
          cacheCanvasInBackground(pageKey, canvas, widthBucket);
        };

        // Render page 1 alone first before observing other pages so nothing blocks first paint.
        if (!rendered.has(1)) {
          await renderPageNum(1);
          if (cancelled) return;
        }
        setStatus("ready");

        const pickNextPage = (): number | undefined => {
          if (queue.length === 0) return undefined;
          let bestIndex = 0;
          let bestScore = Number.MAX_SAFE_INTEGER;
          for (let i = 0; i < queue.length; i++) {
            const p = queue[i]!;
            const isVisible = visiblePages.has(p);
            const score = (isVisible ? 0 : 10000) + p;
            if (score < bestScore) {
              bestScore = score;
              bestIndex = i;
            }
          }
          return queue.splice(bestIndex, 1)[0];
        };

        const drainQueue = async () => {
          if (working || cancelled) return;
          working = true;
          try {
            while (queue.length > 0 && !cancelled) {
              const next = pickNextPage();
              if (next === undefined) break;
              queued.delete(next);
              await renderPageNum(next);
            }
          } catch (err) {
            if (cancelled) return;
            console.error("Failed to render PDF page:", err);
            setStatus("error");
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

        if (pdf.numPages >= 2) enqueue(2);

        if (typeof IntersectionObserver !== "undefined" && scrollRef.current) {
          observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const num = Number((entry.target as HTMLElement).dataset["pageNum"]);
                if (!Number.isFinite(num)) continue;
                if (entry.isIntersecting) {
                  visiblePages.add(num);
                  enqueue(num);
                } else {
                  visiblePages.delete(num);
                }
              }
            },
            { root: scrollRef.current, rootMargin: "320px 0px" },
          );
          for (const [pageNum, { wrapper }] of slots.entries()) {
            if (!rendered.has(pageNum)) observer.observe(wrapper);
          }
        } else {
          for (let p = 2; p <= pdf.numPages; p++) {
            enqueue(p);
          }
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Failed to render PDF preview:", err);
        setStatus("error");
      }
    }

    void setupCanvasViewer();

    return () => {
      cancelled = true;
      observer?.disconnect();
      try {
        activeRenderTask?.cancel();
      } catch {
        // Ignore cancellation errors on unmount.
      }
    };
  }, [doc, engine]);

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

      {engine === "native" ? (
        <div className="relative flex flex-1 flex-col bg-[#E5E7EB]">
          {!nativeLoaded && (
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 bg-white/95 px-3 py-1.5 text-xs text-[#4B5563] shadow-sm">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Loader2 className="size-3.5 animate-spin text-[#007F89]" />
                <span>Opening PDF...</span>
              </span>
              {showSlowNativeHint && (
                <button
                  type="button"
                  onClick={() => setEngine("canvas")}
                  className="pointer-events-auto rounded-md bg-[#E3F3F5] px-2 py-0.5 font-semibold text-[#007F89]"
                >
                  Page View
                </button>
              )}
            </div>
          )}
          <iframe
            key={doc.url}
            src={`${doc.url}#toolbar=0&navpanes=0&view=FitH`}
            title={doc.title}
            onLoad={() => setNativeLoaded(true)}
            onError={() => setEngine("canvas")}
            className="h-full w-full flex-1 border-0 bg-white"
          />
        </div>
      ) : (
        <div ref={scrollRef} className="relative flex-1 overflow-y-auto p-3">
          {status === "loading" && (
            <div className="mb-3 rounded-xl bg-white p-3 shadow-[0_2px_10px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-[#4B5563]">
                <Loader2 className="size-3.5 animate-spin text-[#007F89]" />
                <span>Opening PDF...</span>
              </div>
              <div className="mt-2 h-[58vh] w-full animate-pulse rounded-lg bg-[#EEF2F6]" />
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
      )}
    </div>
  );
}
