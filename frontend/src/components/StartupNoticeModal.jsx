import { useEffect, useState } from "react";
import { AlertTriangle, Loader2, CheckCircle2 } from "lucide-react";

export default function StartupNoticeModal({ backendStatus, wakeSeconds, onClose }) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#FFD700]/50 bg-[#0B1224] shadow-2xl shadow-black/70">
        <div className="rb-stripe h-1.5 w-full" />

        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFD700]/40 bg-[#FFD700]/15 text-[#FFD700]">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-tech uppercase tracking-widest text-[#FFD700]">
                System Notice // Free-Tier Hosting
              </div>
              <h3 className="text-lg font-bold text-white font-display mt-0.5">
                Initial Server Startup May Take a Moment
              </h3>
            </div>
          </div>

          <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              This Computer Vision Web Application runs on a <strong className="text-white">limited free-tier hosting service</strong> that automatically spins down when idle.
            </p>
            <p>
              When first loading the site—or running heavy AI modules (<strong className="text-[#FFD700]">Lab 05 PCA, Lab 06 YOLOv11, Lab 07 DeepLabV3</strong>) for the first time—please allow <strong className="text-white">30–60 seconds</strong> for the backend and models to initialize.
            </p>
          </div>

          {/* Live Background Status */}
          <div className="flex items-center justify-between rounded-xl border border-[#1E2B4D] bg-[#060A17] px-3.5 py-2.5 text-xs font-mono-tech">
            <span className="text-slate-400">Background Status:</span>
            {backendStatus === "online" ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Server Ready
              </span>
            ) : backendStatus === "waking" ? (
              <span className="inline-flex items-center gap-1.5 text-[#FFD700]">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Waking Server ({wakeSeconds}s)...
              </span>
            ) : (
              <span className="text-[#DC0000] font-semibold">Connection Delayed</span>
            )}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={countdown > 0}
              onClick={onClose}
              className="rounded-lg bg-[#DC0000] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#DC0000]/30 hover:bg-[#b80000] disabled:bg-[#1E2B4D] disabled:text-slate-400 disabled:shadow-none transition cursor-pointer disabled:cursor-not-allowed"
            >
              {countdown > 0 ? `Please wait (${countdown}s)` : "Okay, Continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
