import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import type { StudyPdf } from "@/lib/study";

type PdfJsModule = typeof import("pdfjs-dist");

export type CachedPageEntry = {
  blobUrl: string;
  width: number;
  height: number;
};

type CachedDocEntry = {
  promise: Promise<PDFDocumentProxy>;
  destroy: () => void;
};

const MAX_CACHED_DOCS = 6;
const MAX_CACHED_PAGES = 60;
const RANGE_CHUNK_SIZE = 1024 * 1024;
export const DEFAULT_MOBILE_PDF_WIDTH = 416;

let pdfJsPromise: Promise<PdfJsModule> | null = null;
let idleWarmupScheduled = false;
const pdfDocCache = new Map<string, CachedDocEntry>();
const renderedPageCache = new Map<string, CachedPageEntry>();
const pendingPrefetches = new Set<string>();

/** Returns true when the browser reliably renders inline PDFs inside a scrollable iframe. */
export function prefersNativePdfEmbed(): boolean {
  if (typeof navigator === "undefined") return false;
  const isTouchMobile =
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return navigator.pdfViewerEnabled === true && !isTouchMobile;
}

export function getPdfWidthBucket(width: number): number {
  return Math.max(288, Math.round(width / 16) * 16);
}

export function getPdfPageCacheKey(url: string, pageNum: number, widthBucket: number): string {
  return `${url}::${pageNum}::${widthBucket}`;
}

export function getCachedPdfPage(key: string): CachedPageEntry | undefined {
  return renderedPageCache.get(key);
}

function setCachedPage(key: string, entry: CachedPageEntry): void {
  if (renderedPageCache.has(key)) {
    const prev = renderedPageCache.get(key);
    renderedPageCache.delete(key);
    if (prev && prev.blobUrl !== entry.blobUrl) {
      URL.revokeObjectURL(prev.blobUrl);
    }
  }
  renderedPageCache.set(key, entry);

  while (renderedPageCache.size > MAX_CACHED_PAGES) {
    const oldestKey = renderedPageCache.keys().next().value;
    if (!oldestKey) break;
    const evicted = renderedPageCache.get(oldestKey);
    renderedPageCache.delete(oldestKey);
    if (evicted) URL.revokeObjectURL(evicted.blobUrl);
  }
}

function ensurePdfJsRuntime(): Promise<PdfJsModule> {
  if (!pdfJsPromise) {
    pdfJsPromise = Promise.all([
      import("pdfjs-dist"),
      import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    ])
      .then(([pdfjs, workerMod]) => {
        pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;
        return pdfjs;
      })
      .catch((err) => {
        pdfJsPromise = null;
        throw err;
      });
  }
  return pdfJsPromise;
}

/** Lazily loads and configures pdf.js + worker once per session when using the canvas reader. */
export function warmupPdfRuntime(): Promise<PdfJsModule> | null {
  if (typeof window === "undefined" || prefersNativePdfEmbed()) return null;
  return ensurePdfJsRuntime();
}

/** Schedules a one-time idle warmup of the pdf.js runtime on mobile/canvas browsers. */
export function scheduleIdlePdfWarmup(): void {
  if (typeof window === "undefined" || idleWarmupScheduled || prefersNativePdfEmbed()) return;
  idleWarmupScheduled = true;
  const run = () => {
    void warmupPdfRuntime();
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 1200 });
  } else {
    window.setTimeout(run, 400);
  }
}

export async function getCachedPdfDocument(url: string): Promise<PDFDocumentProxy> {
  const cached = pdfDocCache.get(url);
  if (cached) {
    pdfDocCache.delete(url);
    pdfDocCache.set(url, cached);
    return cached.promise;
  }

  let destroyFn: (() => void) | undefined;
  let aborted = false;
  const entry: CachedDocEntry = {
    destroy: () => {
      aborted = true;
      destroyFn?.();
    },
    promise: (async () => {
      const pdfjs = await ensurePdfJsRuntime();
      const loadingTask = pdfjs.getDocument({
        url,
        rangeChunkSize: RANGE_CHUNK_SIZE,
        disableAutoFetch: false,
        disableStream: false,
      });
      destroyFn = () => {
        void loadingTask.destroy();
      };
      if (aborted) {
        destroyFn();
      }
      return await loadingTask.promise;
    })(),
  };

  pdfDocCache.set(url, entry);

  while (pdfDocCache.size > MAX_CACHED_DOCS) {
    const oldestUrl = pdfDocCache.keys().next().value;
    if (!oldestUrl || oldestUrl === url) break;
    const evicted = pdfDocCache.get(oldestUrl);
    pdfDocCache.delete(oldestUrl);
    evicted?.destroy();
  }

  try {
    return await entry.promise;
  } catch (err) {
    pdfDocCache.delete(url);
    throw err;
  }
}

export async function rasterizePageToCanvas(
  pdf: PDFDocumentProxy,
  pageNum: number,
  targetWidth: number,
  onTask?: (task: RenderTask | null) => void,
): Promise<HTMLCanvasElement> {
  const page = await pdf.getPage(pageNum);
  const baseViewport = page.getViewport({ scale: 1 });
  const cssScale = targetWidth / baseViewport.width;
  // Cap render density at 1.35x so mobile PDFs stay crisp without 4x pixel decode overhead.
  const density = Math.min(window.devicePixelRatio || 1, 1.35);
  const viewport = page.getViewport({ scale: cssScale * density });

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  canvas.className = "block h-auto w-full";

  const ctx = canvas.getContext("2d", { alpha: false });
  if (ctx) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const task = page.render({ canvasContext: ctx, canvas, viewport });
    onTask?.(task);
    try {
      await task.promise;
    } finally {
      onTask?.(null);
    }
  }
  return canvas;
}

export function cacheCanvasInBackground(
  cacheKey: string,
  canvas: HTMLCanvasElement,
  displayWidth: number,
): void {
  if (renderedPageCache.has(cacheKey) || typeof canvas.toBlob !== "function") return;
  const ratio = canvas.width > 0 ? canvas.height / canvas.width : 1.4;
  const height = Math.max(1, Math.round(displayWidth * ratio));
  canvas.toBlob(
    (blob) => {
      if (!blob) return;
      const blobUrl = URL.createObjectURL(blob);
      setCachedPage(cacheKey, { blobUrl, width: displayWidth, height });
    },
    "image/webp",
    0.9,
  );
}

/** Starts loading & caching page 1 early on pointer press when using the canvas reader. */
export function prefetchPdfPreview(doc: StudyPdf): void {
  if (typeof window === "undefined" || prefersNativePdfEmbed()) return;
  const widthBucket = getPdfWidthBucket(
    Math.min(window.innerWidth || DEFAULT_MOBILE_PDF_WIDTH, 448) - 28,
  );
  const cacheKey = getPdfPageCacheKey(doc.url, 1, widthBucket);
  if (renderedPageCache.has(cacheKey) || pendingPrefetches.has(cacheKey)) return;

  pendingPrefetches.add(cacheKey);
  void getCachedPdfDocument(doc.url)
    .then(async (pdf) => {
      if (renderedPageCache.has(cacheKey)) return;
      const canvas = await rasterizePageToCanvas(pdf, 1, widthBucket);
      cacheCanvasInBackground(cacheKey, canvas, widthBucket);
    })
    .catch(() => undefined)
    .finally(() => {
      pendingPrefetches.delete(cacheKey);
    });
}

export function createCachedPageImage(entry: CachedPageEntry): HTMLImageElement {
  const img = document.createElement("img");
  img.src = entry.blobUrl;
  img.width = entry.width;
  img.height = entry.height;
  img.alt = "PDF page";
  img.decoding = "sync";
  img.className = "block h-auto w-full";
  return img;
}
