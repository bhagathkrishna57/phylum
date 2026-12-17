import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

/** Promotional Test Pass / Exam League banner matching Screenshot 3. */
export function ExamLeagueBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#EAE095] p-4 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
      {/* Decorative right dark navy arc */}
      <div className="pointer-events-none absolute -right-12 -top-8 size-[250px] rounded-full border-[5px] border-[#26A645] bg-[#0B2B4B]" />

      {/* Sparkles */}
      <span className="pointer-events-none absolute left-[48%] top-4 text-xs text-[#9C8D3E]">
        ✦
      </span>
      <span className="pointer-events-none absolute right-5 top-14 text-xs text-[#E7D87B]">✦</span>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="w-[57%] space-y-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0A2647] px-2.5 py-0.5 text-[7.5px] font-bold uppercase tracking-wider text-white">
            <span className="size-1.5 rounded-full bg-[#38BDF8]" />
            PHYLUM TEST PASS • ONLINE TEST SERIES
          </span>

          <div className="leading-[1.08]">
            <div className="font-display text-[17px] font-extrabold text-[#0A2647]">
              Score Higher in
            </div>
            <div className="font-display text-[17px] font-extrabold text-[#168A3E]">
              CBSE Class 12
            </div>
          </div>

          <p className="text-[9.5px] leading-tight text-[#1E3A5F]">
            Exam-pattern tests that show exactly where to improve.
          </p>

          <div className="space-y-1">
            {[
              "Chapter-wise practice tests",
              "Full-length mock exams",
              "Detailed performance analysis",
            ].map((item) => (
              <div
                key={item}
                className="flex w-fit items-center gap-1.5 rounded-full bg-[#F7F3D0]/85 px-2 py-0.5 text-[9.5px] font-semibold text-[#132944]"
              >
                <span className="grid size-3.5 shrink-0 place-items-center rounded-full bg-[#229A45] text-white">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-1">
            <Link
              to="/tests"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0A2647] px-3 py-1.5 text-[10px] font-bold text-white"
            >
              BUY NOW
              <span className="grid size-4 place-items-center rounded-full bg-[#22A84B]">
                <ArrowRight className="size-2.5" strokeWidth={3} />
              </span>
            </Link>
            <div className="text-[7.5px] leading-tight text-[#1E3A5F]">
              <div className="font-semibold">Enrol online today</div>
              <div>Start practising instantly</div>
            </div>
          </div>
        </div>

        {/* Right circular Exam League emblem */}
        <div className="relative flex w-[41%] flex-col items-center justify-center py-2">
          <span className="mb-1 self-start rounded-full bg-white px-2 py-0.5 text-[7.5px] font-bold text-[#0A2647] shadow-sm">
            CBSE Class 12
          </span>
          <span className="mb-1 self-end rounded-full bg-white px-2 py-0.5 text-[7.5px] font-bold text-[#0A2647] shadow-sm">
            ★ Phylum Test Pass
          </span>

          <div className="grid size-[104px] place-items-center rounded-full border-4 border-[#B9C6D4] bg-[#F5F7EA] p-2 text-center shadow-md">
            <svg viewBox="0 0 64 42" className="h-9 w-12" aria-hidden="true">
              <path d="M32 6L14 14l18 7 18-7-18-8Z" fill="#0B2A4A" />
              <path d="M22 17v6c0 3 4.5 5 10 5s10-2 10-5v-6" fill="#113A66" />
              <path d="M12 24l20 6v10l-20-5V24Z" fill="#1B9A4B" />
              <path d="M52 24l-20 6v10l20-5V24Z" fill="#147D3B" />
            </svg>
            <div className="font-display text-[11px] font-black leading-none tracking-tight text-[#0A2647]">
              EXAM LEAGUE
            </div>
            <div className="text-[8px] font-bold tracking-wide text-[#0A2647]">TEST SERIES</div>
            <span className="rounded-full bg-[#1B9A4B] px-2 py-0.2 text-[6.5px] font-bold text-white">
              ONLINE
            </span>
          </div>

          <span className="mt-1.5 self-end rounded-full bg-white px-2 py-0.5 text-[7.5px] font-bold text-[#0A2647] shadow-sm">
            100% Online
          </span>
        </div>
      </div>
    </div>
  );
}
