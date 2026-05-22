import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { audioService } from "@/lib/audio";

const REASSURANCES = [
  "Nobody remembers your embarrassing moment except you. 🫂",
  "Drink water before fighting people. 💧",
  "Your assignments can wait 10 seconds. Breathe first.",
  "Breathe bestie, the math exam is over. 📝✌️",
  "Your WiFi survived. You will too. 📶💪",
  "One deep breath away from barking at people. Let's not. 🐶",
  "You have survived every hard moment so far. This one too.",
  "The drama is temporary. You are permanent. 🌿",
  "Whoever made you feel this bad doesn't deserve your tears. 💚",
  "Your body is safe right now. Just breathe.",
  "Even plants need storms to grow. You're growing. 🌱",
  "Ten seconds. Just breathe for ten seconds.",
];

type Phase = "in" | "hold" | "out";

export default function CalmButton() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("in");
  const [count, setCount] = useState(4);
  const [msgIdx] = useState(() => Math.floor(Math.random() * REASSURANCES.length));
  const [currentMsg, setCurrentMsg] = useState(msgIdx);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!open) return;
    audioService.play("rain", 0.25);
    runCycle("in", 4);
    msgTimerRef.current = setInterval(() => {
      setCurrentMsg(m => (m + 1) % REASSURANCES.length);
    }, 6000);
    return () => {
      audioService.stop("rain");
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (msgTimerRef.current) clearInterval(msgTimerRef.current);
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
          timeoutRef.current = setTimeout(() => runCycle("out", 6), 200);
        } else {
          timeoutRef.current = setTimeout(() => runCycle("in", 4), 200);
        }
      }
    }, 1000);
  }

  const phaseLabel = phase === "in" ? "Breathe In 🌿" : phase === "hold" ? "Hold 💜" : "Breathe Out 💨";
  const phaseColor =
    phase === "in" ? "rgba(80,180,120,0.65)" :
    phase === "hold" ? "rgba(170,130,220,0.65)" :
    "rgba(100,170,220,0.55)";
  const circleScale = phase === "in" ? 1.45 : phase === "hold" ? 1.45 : 1;

  function handleClose() {
    setOpen(false);
    setPhase("in");
    setCount(4);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (msgTimerRef.current) clearInterval(msgTimerRef.current);
  }

  return (
    <>
      {!open && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          data-testid="calm-me-button"
          className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-50 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center calm-pulse shadow-lg"
          title="PANIC BUTTON BUT CUTE ✨"
        >
          <Sparkles size={22} />
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsl(225,28%,8%) 0%, hsl(240,25%,12%) 50%, hsl(155,20%,9%) 100%)" }}
          >
            <button
              onClick={handleClose}
              data-testid="calm-close"
              className="absolute top-6 right-6 p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Stars */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 50 }).map((_, i) => (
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

            <p className="text-white/40 text-xs mb-8 tracking-widest uppercase font-sans">
              ✨ Panic Button But Cute ✨
            </p>

            {/* Breathing circle */}
            <div className="relative flex items-center justify-center mb-10">
              <motion.div
                animate={{ scale: circleScale * 1.2, opacity: 0.12 }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 6, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{ width: 230, height: 230, background: phaseColor }}
              />
              <motion.div
                animate={{ scale: circleScale * 1.08, opacity: 0.22 }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 6, ease: "easeInOut" }}
                className="absolute rounded-full"
                style={{ width: 210, height: 210, background: phaseColor }}
              />
              <motion.div
                animate={{
                  scale: circleScale,
                  boxShadow: `0 0 50px ${phaseColor}, 0 0 100px ${phaseColor.replace("0.65", "0.15")}`,
                }}
                transition={{ duration: phase === "in" ? 4 : phase === "hold" ? 0.3 : 6, ease: "easeInOut" }}
                className="relative flex flex-col items-center justify-center rounded-full text-white"
                style={{ width: 180, height: 180, background: phaseColor }}
              >
                <span className="text-3xl font-light font-serif">{count}</span>
                <span className="text-xs tracking-wider mt-1 font-sans opacity-90">{phaseLabel}</span>
              </motion.div>
            </div>

            {/* Rotating funny messages */}
            <AnimatePresence mode="wait">
              <motion.p
                key={currentMsg}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="text-white/85 text-center max-w-sm text-base font-sans leading-relaxed px-8"
              >
                {REASSURANCES[currentMsg]}
              </motion.p>
            </AnimatePresence>

            <p className="text-white/30 text-xs mt-8 font-sans">
              Rain is playing softly. You're okay. 🌧️
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
