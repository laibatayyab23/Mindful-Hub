import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Star, X } from "lucide-react";
import { audioService } from "@/lib/audio";

const SLEEP_TIPS = [
  "Keep your room cool — 65–68°F is optimal for sleep.",
  "No screens 30 minutes before bed. Your eyes (and brain) will thank you.",
  "The same bedtime every day trains your circadian rhythm.",
  "A warm shower before bed drops your core temp — triggering sleepiness.",
  "Write tomorrow's to-do list now. Frees your brain to rest.",
];

export default function Sleep() {
  const [sleepMode, setSleepMode] = useState(false);
  const [timer, setTimer] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [customMin, setCustomMin] = useState(30);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tip = SLEEP_TIPS[Math.floor(Math.random() * SLEEP_TIPS.length)];

  function startTimer(minutes: number) {
    const secs = minutes * 60;
    setRemaining(secs);
    setTimer(minutes);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(intervalRef.current!);
          audioService.stop("night");
          setTimer(null);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    audioService.play("night", 0.4);
  }

  function stopTimer() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    audioService.stop("night");
    setTimer(null);
    setRemaining(0);
  }

  function enterSleepMode() {
    setSleepMode(true);
    audioService.play("night", 0.35);
  }

  function exitSleepMode() {
    setSleepMode(false);
    audioService.stop("night");
  }

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); audioService.stop("night"); }, []);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <>
      <AnimatePresence>
        {sleepMode && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
            style={{ background: "linear-gradient(180deg, hsl(235,40%,5%) 0%, hsl(250,35%,8%) 50%, hsl(235,30%,6%) 100%)" }}>
            <button onClick={exitSleepMode} className="absolute top-5 right-5 p-2 rounded-full text-white/40 hover:text-white/80 hover:bg-white/10 transition-all">
              <X size={20} />
            </button>
            {/* Stars */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 80 }).map((_, i) => (
                <div key={i} className="absolute bg-white rounded-full"
                  style={{
                    width: Math.random() * 2.5 + 0.5 + "px", height: Math.random() * 2.5 + 0.5 + "px",
                    left: Math.random() * 100 + "%", top: Math.random() * 100 + "%",
                    animation: `twinkle ${2 + Math.random() * 4}s ${Math.random() * 4}s ease-in-out infinite`,
                  }} />
              ))}
            </div>
            {/* Moon */}
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}>
              <Moon size={80} className="text-amber-200/80 mb-8" strokeWidth={1} />
            </motion.div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-3 font-sans">Sleep Mode</p>
            <p className="text-white/85 text-xl font-serif font-light mb-2">Go to sleep bestie. 💤</p>
            <p className="text-white/40 text-xs font-sans">Night ambience is playing softly.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
        <div className="max-w-xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h2 className="text-2xl font-serif font-bold text-foreground">Sleep & Night Mode</h2>
            <p className="text-muted-foreground text-sm mt-1 font-sans">Wind down, rest, and drift off. 🌙</p>
          </motion.div>

          {/* Sleep Mode Button */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="glass rounded-3xl p-8 border border-indigo-200/50 bg-gradient-to-br from-indigo-100/50 to-violet-100/50 dark:from-indigo-900/25 dark:to-violet-900/25 text-center mb-5">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
              <Moon size={52} className="mx-auto text-indigo-400 mb-4" strokeWidth={1.5} />
            </motion.div>
            <h3 className="text-lg font-serif font-semibold text-foreground mb-2">Go To Sleep Bestie 💤</h3>
            <p className="text-sm text-muted-foreground font-sans mb-6">Full dark screen + night ambience. Perfect for drifting off.</p>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} onClick={enterSleepMode}
              className="px-7 py-3 bg-indigo-500 text-white rounded-full text-sm font-semibold font-sans shadow-lg">
              Enter Sleep Mode 🌙
            </motion.button>
          </motion.div>

          {/* Sleep timer */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-5 border border-border/40 mb-5">
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} className="text-amber-400" />
              <p className="text-sm font-semibold font-sans text-foreground">Sleep Timer</p>
            </div>
            {timer !== null ? (
              <div className="text-center">
                <p className="text-4xl font-serif font-light text-foreground mb-2">{mm}:{ss}</p>
                <p className="text-xs text-muted-foreground font-sans mb-4">Night ambience will stop automatically.</p>
                <button onClick={stopTimer} className="px-4 py-2 rounded-full border border-border/50 text-sm text-muted-foreground hover:text-foreground font-sans transition-all">
                  Cancel timer
                </button>
              </div>
            ) : (
              <div>
                <p className="text-xs text-muted-foreground font-sans mb-3">Starts night ambience — stops automatically.</p>
                <div className="flex gap-2 flex-wrap mb-4">
                  {[15, 30, 45, 60].map(m => (
                    <motion.button key={m} whileTap={{ scale: 0.93 }} onClick={() => startTimer(m)}
                      className="px-4 py-2 rounded-full border border-border/50 text-sm font-medium font-sans hover:border-primary/50 hover:text-primary transition-all">
                      {m}m
                    </motion.button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <input type="number" value={customMin} min={1} max={180} onChange={e => setCustomMin(Number(e.target.value))}
                    className="w-20 px-3 py-2 text-sm font-sans rounded-xl border border-border/50 bg-muted/30 text-foreground outline-none" />
                  <span className="text-xs text-muted-foreground font-sans">minutes</span>
                  <motion.button whileTap={{ scale: 0.95 }} onClick={() => startTimer(customMin)}
                    className="px-4 py-2 rounded-full bg-primary/15 text-primary text-sm font-semibold font-sans border border-primary/25">
                    Start
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Sleep tip */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-5 border border-amber-200/50 bg-amber-50/40 dark:bg-amber-950/20">
            <Moon size={15} className="text-amber-500 mb-2" />
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wide mb-1 font-sans">Sleep Tip</p>
            <p className="text-sm text-foreground/75 font-sans leading-relaxed">{tip}</p>
          </motion.div>
        </div>
      </div>
    </>
  );
}
