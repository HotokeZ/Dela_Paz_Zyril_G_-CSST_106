import { useState } from "react";
import {
  FileText,
  ExternalLink,
  Download,
  BookOpen,
  FileCheck2,
  User,
  GraduationCap,
} from "lucide-react";
import { LABS_META } from "../data/labsMeta";

const PDF_URL = "/CSST_106_Report.pdf";

export default function ReportTabView() {
  const [viewMode, setViewMode] = useState("pdf"); // "pdf" | "summary"

  return (
    <div className="space-y-5">
      {/* Report Submission Header */}
      <div className="relative overflow-hidden rounded-2xl border border-[#1E2B4D] bg-gradient-to-br from-[#0B1224] via-[#0F1B38] to-[#060A17] p-5 sm:p-6 shadow-2xl">
        <div className="rb-stripe absolute top-0 left-0 right-0 h-1.5" />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD700]/40 bg-[#FFD700]/10 px-3 py-1 text-[11px] font-mono-tech text-[#FFD700]">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>OFFICIAL DIGITAL REPORT SUBMISSION // CSST106</span>
            </div>

            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white font-display">
              Laboratory Compilation <span className="text-[#FFD700]">Report</span>
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-[#FFD700]" />
                <span className="text-slate-400">Submitted by:</span>{" "}
                <strong className="text-white">Zyril G. Dela Paz</strong>
                <span className="rounded bg-[#121C36] border border-[#1E2B4D] px-1.5 py-0.5 text-[10px] font-mono-tech text-[#FFD700]">
                  BSCS 4B
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#FFD700]" />
                <span className="text-slate-400">Instructor:</span>{" "}
                <strong className="text-white">Sir. Reyes</strong>
              </span>
              <span className="text-[11px] font-mono-tech text-slate-400">
                LSPU SCC • 1st Semester AY 2026–2027 • 14 Pages
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#1E2B4D] bg-[#060A17] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-[#1E41FF] hover:text-white transition"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#FFD700]" />
              Open in New Tab
            </a>

            <a
              href={PDF_URL}
              download="CSST_106_Report.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC0000] px-4 py-2 text-xs font-bold text-white hover:bg-[#b80000] transition shadow-lg shadow-[#DC0000]/25"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="mt-5 pt-4 border-t border-[#1E2B4D]/80 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-[#1E2B4D] bg-[#060A17] p-1">
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === "pdf"
                  ? "bg-[#0038A8] text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-[#FFD700]" />
              Embedded PDF Viewer
            </button>
            <button
              type="button"
              onClick={() => setViewMode("summary")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === "summary"
                  ? "bg-[#0038A8] text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-[#FFD700]" />
              Written Summary (Labs 01–07)
            </button>
          </div>

          <span className="text-[11px] font-mono-tech text-slate-400">
            {viewMode === "pdf"
              ? "Viewing CSST_106_Report.pdf (complete report with captured outputs)"
              : "Mobile-friendly text view of Objectives, Procedures & Conclusions"}
          </span>
        </div>
      </div>

      {viewMode === "pdf" ? (
        <div className="overflow-hidden rounded-2xl border border-[#1E2B4D] bg-[#0B1224] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#1E2B4D] bg-[#080E1E] px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2 font-mono-tech text-slate-300">
              <FileText className="h-4 w-4 text-[#FFD700]" />
              <span>CSST_106_Report.pdf</span>
            </div>
            <span className="text-[11px] text-slate-400 hidden sm:inline">
              Use browser PDF controls to zoom, scroll pages, or print
            </span>
          </div>

          <iframe
            src={`${PDF_URL}#view=FitH`}
            title="CSST106 Laboratory Compilation Report PDF"
            className="w-full h-[78vh] min-h-[620px] bg-white"
          />

          <div className="border-t border-[#1E2B4D] bg-[#080E1E] px-4 py-2.5 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <span>
              Not displaying inline on your device? Use{" "}
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFD700] underline hover:text-white"
              >
                Open in New Tab
              </a>{" "}
              or{" "}
              <a
                href={PDF_URL}
                download="CSST_106_Report.pdf"
                className="text-[#FFD700] underline hover:text-white"
              >
                Download PDF
              </a>
              .
            </span>
            <button
              type="button"
              onClick={() => setViewMode("summary")}
              className="text-[#FFD700] hover:underline font-semibold cursor-pointer"
            >
              Switch to Written Summary →
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {LABS_META.map((lab) => (
            <section
              key={lab.id}
              className="rounded-2xl border border-[#1E2B4D] bg-[#0B1224] p-5 sm:p-6 shadow-xl space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2B4D] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="rounded bg-[#DC0000] px-2 py-0.5 text-[11px] font-mono-tech font-bold text-white">
                    LAB {lab.number}
                  </span>
                  <h2 className="text-lg font-bold text-white font-display">
                    Lab Activity {lab.number}: {lab.shortTitle}
                  </h2>
                </div>
                <span className="text-xs font-mono-tech text-[#FFD700]">
                  CSST106 • {lab.week}
                </span>
              </div>

              <div>
                <h3 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#FFD700] mb-1">
                  Objective
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">{lab.objective}</p>
              </div>

              <div>
                <h3 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#FFD700] mb-2">
                  Algorithms &amp; Techniques
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {lab.algorithms.map((alg) => (
                    <span
                      key={alg}
                      className="rounded-md border border-[#1E2B4D] bg-[#060A17] px-2.5 py-1 text-[11px] font-mono-tech text-slate-300"
                    >
                      {alg}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#FFD700] mb-1.5">
                  Procedure
                </h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-slate-300 leading-relaxed">
                  {lab.procedure.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-[11px] font-mono-tech font-bold uppercase tracking-wider text-[#FFD700] mb-1.5">
                  Conclusion
                </h3>
                <div className="space-y-2.5 text-sm text-slate-300 leading-relaxed">
                  {lab.conclusion.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
