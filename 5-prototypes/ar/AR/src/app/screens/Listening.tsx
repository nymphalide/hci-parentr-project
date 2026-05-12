import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Mic } from "lucide-react";

const PANEL_STYLE: React.CSSProperties = {
  background: "rgba(15, 15, 30, 0.60)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
};

export function Listening() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/confirmation"), 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="w-full h-full flex items-center justify-center pt-14 pb-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-[340px] rounded-2xl px-7 py-6 flex flex-col items-center text-center"
        style={PANEL_STYLE}
      >
        {/* Listening indicator */}
        <div className="flex items-center gap-2 mb-6">
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ background: "#78A083" }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span className="text-white text-sm font-semibold tracking-wide">
            Listening...
          </span>
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ background: "#78A083" }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: 0.6 }}
          />
        </div>

        {/* Mic icon with glow */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-5 relative"
          style={{
            background: "rgba(91,140,133,0.2)",
            border: "1.5px solid rgba(91,140,133,0.45)",
          }}
        >
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ border: "2px solid rgba(91,140,133,0.3)" }}
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <Mic size={26} style={{ color: "#5B8C85" }} />
        </div>

        {/* Waveform */}
        <div className="flex items-center gap-1.5 h-12 mb-5">
          {[0.7, 1.0, 1.4, 1.8, 1.4, 1.1, 0.8].map((scale, i) => (
            <motion.div
              key={i}
              className="w-1.5 rounded-full"
              style={{ background: "#5B8C85" }}
              animate={{
                height: [`${8 * scale}px`, `${32 * scale}px`, `${8 * scale}px`],
              }}
              transition={{
                duration: 0.75,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.09,
              }}
            />
          ))}
        </div>

        {/* Live transcription */}
        <p className="text-white/80 text-sm leading-relaxed mb-2">
          "Luca, dinner, refused vegetables"
        </p>

        <p className="text-white/35 text-[11px] tracking-wide">
          Processing via voice AI...
        </p>
      </motion.div>
    </div>
  );
}
