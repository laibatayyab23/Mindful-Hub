import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wind } from "lucide-react";
import { audioService } from "@/lib/audio";

const REASSURANCES = [
  "You are safe. You are breathing. This moment will pass.",
  "Your body knows how to calm itself. Trust the breath.",
  "This feeling is temporary. You are stronger than you know.",
  "Right here, right now — you are okay.",
  "Breathe with me. In through the nose... out through the mouth.",
  "You have survived every difficult moment so far. You will survive this too.",
  "Let the breath anchor you. You are present. You are safe.",
];

type Phase = "in" | "hold" | "out";

export default function CalmButton() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("in");
  const [count, setCount] = useState(4);
  const [message] = useState(() => REASSURANCES[Math.floor(Math.random() * REASSURANCES.length)]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    audioService.play("breathe", 0.3);
    runCycle("in", 4);
    return () => {
      audioService.stop("breathe");
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [open]);

  function runCycle(startPhase: Phase, startCount: number) {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase(startPhase);
    setCount(startCount);
    let c = startCount;
    intervalRef.current = setInterval(() => {
      c -= 1;
      setCount(c);
      if (c <= 0) {
        clearInterval(intervalRef.current!);
        if (startPhase === "in") {
          timeoutRef.current = setTimeout(() => runCycle("hold", 4), 200);
        } else if (startPhase === "hold") {
          timeoutRef.current = setTimeout(() => runCycle("out", 4), 200);
        } else {
          timeoutRef.current = setTimeout(() => runCycle("in", 4), 200);
        }
      }
    }, 1000);
  }

  const phaseLabel = phase === "in" ? "Breathe In" : phase === "hold" ? "Hold" : "Breathe Out";
  const phaseColor = phase === "in"
    ? "rgba(80,180,120,0.6)"
    : phase === "hold"
    ? "rgba(180,140,220,0.6)"
    : "rgba(100,170,220,0.5)";

  const circleScale = phase === "in" ? 1.45 : phase === "hold" ? 1.45 : 1;

  function handleClose() {
    setOpen(false);
    setPhase("in");
    setCount(4);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }

  return (
    <>
      {/* Floating button */}
      {!open && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          data-testid="calm-me-button"
          className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-50 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center font-semibold text-xs tracking-wide calm-pulse shadow-lg"
          title="Emergency Calm"
        >
          <Wind size={22} />
        </motion.button>
      )}

      {/* Fullscreen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsl(225,28%,8%) 0%, hsl(240,25%,12%) 50%, hsl(155,20%,9%) 100%)" }}
          >
            {/* Close */}
            <button
              onClick={handleClose}
              data-testid="calm-close"
              className="absolute top-6 right-6 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Stars */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{
                    width: Math.random() * 3 + 1 + "px",
                    height: Math.random() * 3 + 1 + "px",
                    left: Math.random() * 100 + "%",
                    top: Math.random() * 100 + "%",
                    animation: `twinkle ${2 + Math.random() * 3}s ${Math.random() * 3}s ease-in-out infinite`,
                  }}
                />
              ))}
            </div>

            <p className="text-white/50 text-sm mb-12 tracking-widest uppercase font-sans">
              Emergency Calm
            </p>

            {/* Breathing circle */}
            <div className="relative flex items-center justify-center mb-12">
              {/* Outer glow rings */}
              <motion.div
                animate={{ scale: circleScale * 1.15, opacity: 0.15 }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 4, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{ width: 220, height: 220, background: phaseColor }}
              />
              <motion.div
                animate={{ scale: circleScale * 1.05, opacity: 0.25 }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 4, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{ width: 200, height: 200, background: phaseColor }}
              />
              {/* Main circle */}
              <motion.div
                animate={{
                  scale: circleScale,
                  boxShadow: `0 0 40px ${phaseColor}, 0 0 80px ${phaseColor.replace("0.6", "0.2")}`,
                }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 4, ease: "easeInOut" }}
                className="relative flex flex-col items-center justify-center rounded-full text-white"
                style={{ width: 180, height: 180, background: phaseColor }}
              >
                <span className="text-2xl font-light font-serif">{count}</span>
                <span className="text-xs tracking-wider mt-1 font-sans opacity-80">{phaseLabel}</span>
              </motion.div>
            </div>

            {/* Reassurance */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white/80 text-center max-w-xs text-lg font-serif italic leading-relaxed px-6"
            >
              "{message}"
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
