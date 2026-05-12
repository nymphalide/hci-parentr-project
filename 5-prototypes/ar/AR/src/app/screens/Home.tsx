import { Clock, Mic, MapPin, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

const PANEL_STYLE: React.CSSProperties = {
  background: "rgba(15, 15, 30, 0.55)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
};

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex items-center justify-center gap-6 pt-14 pb-6 px-10">

      {/* ── Main info panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-[310px] rounded-2xl p-5"
        style={PANEL_STYLE}
      >
        {/* Child card */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center text-xl flex-shrink-0"
            style={{
              background: "rgba(91,140,133,0.25)",
              border: "1.5px solid rgba(91,140,133,0.5)",
            }}
          >
            👦
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm">Luca</p>
            <p className="text-white/55 text-xs mt-0.5">Currently: Free play</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ background: "#78A083" }}
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-white/45 text-[11px]">Live</span>
          </div>
        </div>

        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", marginBottom: "14px" }} />

        {/* Schedule entries */}
        <button
          onClick={() => navigate("/active-play")}
          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 -mx-1 group transition-all"
          style={{ background: "transparent" }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <Clock size={13} style={{ color: "#5B8C85", flexShrink: 0 }} />
          <span className="text-white/80 text-[13px] flex-1 text-left">Next: Nap at 2:00 PM</span>
          <span className="text-white/35 text-[11px]">1h 18m</span>
          <ChevronRight size={12} className="text-white/30 group-hover:text-white/55 transition-colors" />
        </button>

        <div className="flex items-center gap-2.5 px-3 py-2 mt-1">
          <Clock size={13} className="text-white/30 flex-shrink-0" />
          <span className="text-white/45 text-[12px]">Lunch at 12:30 PM</span>
          <span className="text-white/25 text-[11px] ml-auto">done</span>
        </div>

        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", margin: "10px 0" }} />

        <div className="flex items-center gap-2.5 px-3 py-1">
          <MapPin size={12} className="text-white/30 flex-shrink-0" />
          <span className="text-white/40 text-[12px]">Home · Living room</span>
        </div>
      </motion.div>

      {/* ── Voice action panel ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 }}
        className="flex flex-col items-center gap-5"
      >
        {/* Mic button */}
        <motion.button
          onClick={() => navigate("/listening")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          className="w-20 h-20 rounded-full flex items-center justify-center relative"
          style={{
            background: "rgba(91,140,133,0.8)",
            border: "2px solid rgba(91,140,133,0.9)",
            boxShadow: "0 0 32px rgba(91,140,133,0.55), 0 4px 20px rgba(0,0,0,0.4)",
          }}
        >
          {/* Pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "2px solid rgba(91,140,133,0.4)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <Mic size={30} color="#ffffff" />
        </motion.button>

        {/* Hint label */}
        <div
          className="rounded-xl px-4 py-2.5 text-center"
          style={{
            background: "rgba(0,0,0,0.35)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <p className="text-white/60 text-[12px] leading-relaxed">
            Pinch to log <span className="text-white/30 mx-1">·</span> say{" "}
            <span className="text-[#5B8C85]/90 font-medium">"Hey PARENTR"</span>
          </p>
        </div>

        {/* Gaze reticle */}
        <div className="flex items-center gap-2 opacity-30">
          <div className="w-5 h-0.5 rounded-full" style={{ background: "#5B8C85" }} />
          <div
            className="w-2 h-2 rounded-full"
            style={{ border: "1.5px solid #5B8C85" }}
          />
          <div className="w-5 h-0.5 rounded-full" style={{ background: "#5B8C85" }} />
        </div>
      </motion.div>
    </div>
  );
}
