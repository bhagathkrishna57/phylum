## Project Rules

- **Do not modify uploaded PDFs.** Never edit, crop, watermark, strip pages from, or alter metadata/content in any PDF provided or uploaded by the user. Keep uploaded PDFs exact and unmodified bit-for-bit; if any uploaded PDF is ever altered, undo those changes immediately.
- **Always provide Open and Download options for every uploaded PDF.** Whenever the user uploads or shares a PDF, save it unmodified under `public/notes/`, register it in `src/lib/study.ts`, and expose both an **Open** preview action (`PdfPreviewModal`) and a **Download** action (`<a download>`) in the target section (Library materials or Class Test question papers).
- **Do not run tests repeatedly.** Never run test suites (`vitest`) or automated browser tests after every change; only run tests when explicitly asked by the user.
