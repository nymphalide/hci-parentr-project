import { Outlet, useNavigate, useLocation } from "react-router";
import { Battery, Wifi, Settings } from "lucide-react";

const ROOM_BG = `
  radial-gradient(ellipse at 18% 38%, rgba(255, 238, 170, 0.55) 0%, transparent 42%),
  radial-gradient(ellipse at 82% 12%, rgba(200, 188, 165, 0.3) 0%, transparent 38%),
  radial-gradient(ellipse at 90% 90%, rgba(60, 40, 20, 0.35) 0%, transparent 40%),
  linear-gradient(
    180deg,
    #B8A890 0%,
    #C4B49A 18%,
    #CEC0A6 38%,
    #BBA882 42%,
    #9E8860 58%,
    #876E48 74%,
    #70572E 100%
  )
`;

export function Root() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: "/", label: "1. Home" },
    { path: "/listening", label: "2. Voice Log" },
    { path: "/confirmation", label: "3. Confirm" },
    { path: "/active-play", label: "4. Active Play" },
  ];

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "#0d0d1a", fontFamily: "'Inter', sans-serif" }}
    >
      {/* Headset label */}
      <p className="text-white/25 text-xs tracking-widest uppercase mb-4 font-medium">
        MR Headset · PARENTR AR Interface
      </p>

      {/* AR Viewport Frame */}
      <div
        className="relative overflow-hidden"
        style={{
          width: "960px",
          height: "540px",
          borderRadius: "18px",
          border: "6px solid #1c1c30",
          boxShadow:
            "0 0 0 2px #2e2e50, 0 32px 100px rgba(0,0,0,0.85), inset 0 0 80px rgba(0,0,0,0.25)",
        }}
      >
        {/* Simulated camera feed background */}
        <div
          className="absolute inset-0"
          style={{ background: ROOM_BG }}
        />

        {/* Subtle window rectangle – left wall */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: "6%",
            top: "10%",
            width: "9%",
            height: "52%",
            background:
              "linear-gradient(180deg, rgba(255,248,220,0.85) 0%, rgba(255,240,180,0.6) 100%)",
            borderRadius: "4px",
            boxShadow: "0 0 60px 30px rgba(255,240,150,0.22)",
            border: "1px solid rgba(255,255,255,0.4)",
          }}
        />

        {/* Floor horizon line (very subtle) */}
        <div
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            top: "56%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(0,0,0,0.18) 20%, rgba(0,0,0,0.18) 80%, transparent)",
          }}
        />

        {/* Edge vignette (lens simulation) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />

        {/* Horizontal scan-line overlay (very subtle AR aesthetic) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 3px)",
          }}
        />

        {/* ── Persistent HUD top bar ── */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-3 z-30"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 100%)",
          }}
        >
          {/* Left: time + brand */}
          <div className="flex items-center gap-3">
            <span
              className="text-white font-bold text-lg tracking-tight"
              style={{ textShadow: "0 1px 4px rgba(0,0,0,0.6)" }}
            >
              10:42
            </span>
            <span
              className="text-white/60 text-xs font-semibold tracking-[0.18em] uppercase"
            >
              PARENTR
            </span>
          </div>

          {/* Right: signal + battery */}
          <div className="flex items-center gap-3">
            <Wifi size={14} className="text-white/60" />
            {/* Signal bars */}
            <div className="flex items-end gap-0.5">
              {[6, 9, 12, 15].map((h, i) => (
                <div
                  key={i}
                  className="w-1 rounded-sm"
                  style={{
                    height: `${h}px`,
                    background: i < 3 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.25)",
                  }}
                />
              ))}
            </div>
            <Battery size={15} className="text-white/70" />
            <Settings size={13} className="text-white/45" />
          </div>
        </div>

        {/* Corner AR tracking markers */}
        {[
          { pos: "top-3 left-3", rx: "0", ry: "0" },
          { pos: "top-3 right-3", rx: "0", ry: "0", flipX: true },
          { pos: "bottom-3 left-3", rx: "0", ry: "0", flipY: true },
          { pos: "bottom-3 right-3", rx: "0", ry: "0", flipX: true, flipY: true },
        ].map(({ pos, flipX, flipY }, idx) => (
          <div
            key={idx}
            className={`absolute ${pos} w-7 h-7 pointer-events-none`}
            style={{ opacity: 0.45 }}
          >
            <div
              className="absolute w-3 h-0.5 bg-[#5B8C85] rounded-full"
              style={{ top: 0, ...(flipX ? { right: 0 } : { left: 0 }) }}
            />
            <div
              className="absolute w-0.5 h-3 bg-[#5B8C85] rounded-full"
              style={{ ...(flipY ? { bottom: 0 } : { top: 0 }), ...(flipX ? { right: 0 } : { left: 0 }) }}
            />
          </div>
        ))}

        {/* Screen content (routed) */}
        <div className="w-full h-full relative z-10">
          <Outlet />
        </div>
      </div>

      {/* Prototype navigation */}
      <div className="mt-6 flex gap-3">
        {navItems.map(({ path, label }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              padding: "8px 20px",
              borderRadius: "999px",
              border: location.pathname === path ? "none" : "1px solid rgba(255,255,255,0.25)",
              background: location.pathname === path ? "#ffffff" : "transparent",
              color: location.pathname === path ? "#0d0d1a" : "rgba(255,255,255,0.6)",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
