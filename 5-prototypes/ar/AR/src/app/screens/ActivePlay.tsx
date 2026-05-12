import { Puzzle, Pause, Play, Square } from "lucide-react";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const PANEL_STYLE: React.CSSProperties = {
  background: "rgba(15, 15, 30, 0.60)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
};

export function ActivePlay() {
  const navigate = useNavigate();
  const [seconds, setSeconds] = useState(900);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const formattedTime = `${mins}:${secs.toString().padStart(2, "0")}`;

  const elapsed = 900 - seconds;
  const progress = Math.min(elapsed / 900, 1);
  const circumference = 2 * Math.PI * 52;

  return (
    <div className="w-full h-full flex items-center justify-center gap-7 pt-14 pb-6 px-10">

      {/* ── Timer panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="w-[280px] rounded-2xl p-6"
        style={PANEL_STYLE}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(91,140,133,0.25)", border: "1px solid rgba(91,140,133,0.4)" }}
          >
            <Puzzle size={18} style={{ color: "#5B8C85" }} />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Active Play</p>
            <p className="text-white/45 text-[11px]">Luca · Free play session</p>
          </div>
          {isPaused && (
            <span
              className="ml-auto text-[11px] px-2 py-0.5 rounded-full"
              style={{
                color: "#D97777",
                background: "rgba(217,119,119,0.15)",
                border: "1px solid rgba(217,119,119,0.3)",
              }}
            >
              Paused
            </span>
          )}
        </div>

        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginBottom: "20px" }} />

        {/* Circular progress + timer */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative" style={{ width: "120px", height: "120px" }}>
            <svg width="120" height="120" className="absolute inset-0 -rotate-90">
              <circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
              />
              <motion.circle
                cx="60" cy="60" r="52"
                fill="none"
                stroke="#5B8C85"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
                animate={{ strokeDashoffset: circumference * (1 - progress) }}
                transition={{ duration: 0.5 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white/40 text-[10px] tracking-widest uppercase mb-0.5">
                elapsed
              </span>
              <span className="text-white font-bold text-2xl tracking-tight">
                {formattedTime}
              </span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-2.5">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-all"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "rgba(255,255,255,0.8)",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.14)")}
            onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)")}
          >
            {isPaused
              ? <Play size={16} style={{ color: "rgba(255,255,255,0.85)" }} />
              : <Pause size={16} style={{ color: "rgba(255,255,255,0.85)" }} />
            }
            <span className="text-[13px] font-medium">{isPaused ? "Resume" : "Pause"}</span>
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex-1 py-3 rounded-xl flex items-center justify-center gap-2 transition-opacity hover:opacity-85"
            style={{
              background: "rgba(217,119,119,0.65)",
              border: "1px solid rgba(217,119,119,0.5)",
              color: "#ffffff",
            }}
          >
            <Square size={16} className="fill-current" />
            <span className="text-[13px] font-medium">End</span>
          </button>
        </div>
      </motion.div>

      {/* ── Gesture hint panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut", delay: 0.1 }}
        className="flex flex-col gap-3"
      >
        {[
          { icon: "👁️", label: "Gaze at button to select" },
          { icon: "🤏", label: "Pinch to activate" },
          { icon: "🗣️", label: "Say \"pause\" or \"stop session\"" },
        ].map(({ icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-3 rounded-xl px-4 py-3"
            style={{
              background: "rgba(0,0,0,0.3)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.1)",
              minWidth: "220px",
            }}
          >
            <span className="text-lg">{icon}</span>
            <span className="text-white/55 text-[12px]">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
