import { Check, Undo2 } from "lucide-react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";

const PANEL_STYLE: React.CSSProperties = {
  background: "rgba(15, 15, 30, 0.60)",
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
};

export function Confirmation() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex items-center justify-center pt-14 pb-6 relative">

      {/* Success glow behind panel */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "200px",
          height: "200px",
          background: "radial-gradient(circle, rgba(120,160,131,0.3) 0%, transparent 70%)",
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 0.4], scale: [0.5, 1.5, 1.2] }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-[320px] rounded-2xl px-7 py-7 flex flex-col items-center text-center relative z-10"
        style={PANEL_STYLE}
      >
        {/* Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.45, delay: 0.1 }}
          className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
          style={{
            background: "rgba(120,160,131,0.18)",
            border: "1.5px solid rgba(120,160,131,0.4)",
          }}
        >
          <Check size={38} color="#78A083" strokeWidth={3} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-white font-semibold text-base mb-1"
        >
          Logged successfully
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-white/55 text-sm"
        >
          dinner — refused vegetables
        </motion.p>

        <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", width: "100%", margin: "20px 0" }} />

        {/* Undo button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          onClick={() => navigate("/")}
          className="flex items-center gap-2 transition-colors"
          style={{ color: "rgba(255,255,255,0.4)" }}
          onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.75)")}
          onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.4)")}
        >
          <Undo2 size={15} />
          <span className="text-sm">Undo</span>
        </motion.button>
      </motion.div>

      {/* Edge pulse (haptic simulation) */}
      <motion.div
        className="absolute inset-6 rounded-2xl pointer-events-none"
        style={{ border: "2px solid rgba(120,160,131,0.4)" }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: [0, 0.7, 0], scale: [0.97, 1, 1.03] }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </div>
  );
}
