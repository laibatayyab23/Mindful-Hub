import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, X, Bell, Clock } from "lucide-react";
import { audioService } from "@/lib/audio";

const goodNightQuotes = [
  "The stars are watching over you tonight. Rest, dream, and let tomorrow come gently.",
  "Sleep is the best meditation. Let your mind drift like clouds through a quiet sky.",
  "Tonight, release everything that happened today. Tomorrow is a fresh beginning.",
  "As the moon rises, let peace wash over you like a slow, warm tide.",
  "You did enough today. You are enough. Now rest.",
  "In the quiet of the night, the world holds its breath and so can you.",
  "Every evening is a gentle reminder that peace is always just one breath away.",
  "Let the darkness cradle you. The stars keep watch while you dream.",
];

const TIMER_OPTIONS = [
  { label: "5 min", seconds: 300 },
  { label: "10 min", seconds: 600 },
  { label: "15 min", seconds: 900 },
  { label: "30 min", seconds: 1800 },
  { label: "60 min", seconds: 3600 },
];

export default function Sleep() {
  const [timerSelected, setTimerSelected] = useState<number | null>(null);
  const [timerRemaining, setTimerRemaining] = useState<number | null>(null);
  const [timerActive, setTimerActive] = useState(false);
  const [sleepMode, setSleepMode] = useState(false);
  const [bedtime, setBedtime] = useState("22:00");
  const [reminderSet, setReminderSet] = useState(false);
  const [quoteIdx] = useState(() => Math.floor(Math.random() * goodNightQuotes.length));
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [stars] = useState(() =>
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      delay: Math.random() * 5,
      duration: 2 + Math.random() * 3,
    }))
  );

  useEffect(() => {
    if (!timerActive || timerRemaining === null) return;
    if (timerRemaining <= 0) {
      setTimerActive(false);
      audioService.stop("meditation");
      return;
    }
    intervalRef.current = setInterval(() => {
      setTimerRemaining(r => {
        if (r === null || r <= 1) {
          clearInterval(intervalRef.current!);
          setTimerActive(false);
          audioService.stop("meditation");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [timerActive]);

  function startTimer() {
    if (timerSelected === null) return;
    setTimerRemaining(timerSelected);
    setTimerActive(true);
    audioService.play("meditation", 0.35);
  }

  function stopTimer() {
    setTimerActive(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    audioService.stop("meditation");
    setTimerRemaining(null);
  }

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8 relative">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground">Sleep & Relax</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Prepare your mind and body for restful, healing sleep.</p>
        </motion.div>

        {/* Sleep mode button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 border border-indigo-300/30 bg-gradient-to-br from-indigo-100/30 to-violet-100/30 dark:from-indigo-900/20 dark:to-violet-900/20 mb-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon size={22} className="text-indigo-500" />
              <div>
                <p className="text-sm font-semibold text-foreground font-sans">Sleep Mode</p>
                <p className="text-xs text-muted-foreground font-sans">Dark, distraction-free screen</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSleepMode(true)}
              data-testid="sleep-mode-button"
              className="px-4 py-2 rounded-full bg-indigo-500 text-white text-sm font-semibold font-sans shadow-sm hover:bg-indigo-600 transition-colors"
            >
              Enter
            </motion.button>
          </div>
        </motion.div>

        {/* Sleep timer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 border border-border/50 mb-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock size={16} className="text-primary" />
            <p className="text-sm font-semibold text-foreground font-sans">Sleep Timer</p>
          </div>

          {timerActive && timerRemaining !== null ? (
            <div className="flex flex-col items-center py-4">
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="text-5xl font-serif font-light text-primary mb-2"
              >
                {formatTime(timerRemaining)}
              </motion.div>
              <p className="text-xs text-muted-foreground font-sans mb-6">Meditation music playing...</p>
              <button
                onClick={stopTimer}
                data-testid="sleep-timer-stop"
                className="px-6 py-2 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors font-sans"
              >
                Stop timer
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-4">
                {TIMER_OPTIONS.map(opt => (
                  <button
                    key={opt.label}
                    onClick={() => setTimerSelected(opt.seconds)}
                    data-testid={`sleep-timer-${opt.label.replace(" ", "")}`}
                    className={`px-4 py-2 rounded-full text-sm font-medium font-sans border transition-all ${
                      timerSelected === opt.seconds
                        ? "bg-primary/15 border-primary/40 text-primary"
                        : "border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={startTimer}
                disabled={timerSelected === null}
                data-testid="sleep-timer-start"
                className="w-full py-2.5 rounded-xl bg-primary text-white text-sm font-semibold font-sans shadow-sm hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Start Timer
              </motion.button>
            </>
          )}
        </motion.div>

        {/* Bedtime reminder */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-5 border border-border/50 mb-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} className="text-amber-500" />
            <p className="text-sm font-semibold text-foreground font-sans">Bedtime Reminder</p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="time"
              value={bedtime}
              onChange={e => setBedtime(e.target.value)}
              data-testid="sleep-bedtime-input"
              className="flex-1 px-3 py-2 rounded-xl border border-border bg-muted/30 text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setReminderSet(r => !r)}
              data-testid="sleep-reminder-toggle"
              className={`px-4 py-2 rounded-xl text-sm font-semibold font-sans transition-all ${
                reminderSet
                  ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-300/40"
                  : "bg-muted text-muted-foreground border border-border hover:text-foreground"
              }`}
            >
              {reminderSet ? "Set" : "Set Reminder"}
            </motion.button>
          </div>
          {reminderSet && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-amber-600 dark:text-amber-400 mt-2 font-sans"
            >
              Reminder set for {bedtime}. Sweet dreams ahead.
            </motion.p>
          )}
        </motion.div>

        {/* Good night quote */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-5 border border-indigo-300/20 bg-gradient-to-br from-indigo-50/40 to-violet-50/40 dark:from-indigo-900/15 dark:to-violet-900/15"
        >
          <Moon size={16} className="text-indigo-400 mb-3" />
          <blockquote className="text-sm font-serif italic text-foreground/75 leading-relaxed">
            "{goodNightQuotes[quoteIdx]}"
          </blockquote>
        </motion.div>
      </div>

      {/* Sleep Mode Overlay */}
      <AnimatePresence>
        {sleepMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden"
            style={{ background: "linear-gradient(160deg, hsl(230,35%,5%) 0%, hsl(250,30%,8%) 50%, hsl(220,25%,6%) 100%)" }}
          >
            {/* Stars */}
            {stars.map(star => (
              <div
                key={star.id}
                className="absolute rounded-full bg-white"
                style={{
                  left: star.x + "%",
                  top: star.y + "%",
                  width: star.size + "px",
                  height: star.size + "px",
                  animation: `twinkle ${star.duration}s ${star.delay}s ease-in-out infinite`,
                }}
              />
            ))}

            {/* Moon */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="text-8xl mb-8 select-none"
            >
              🌙
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-white/70 text-center max-w-xs text-lg font-serif italic leading-relaxed px-6 mb-8"
            >
              "{goodNightQuotes[(quoteIdx + 1) % goodNightQuotes.length]}"
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-white/30 text-xs font-sans tracking-widest uppercase"
            >
              Sweet dreams
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSleepMode(false)}
              data-testid="sleep-mode-close"
              className="absolute top-6 right-6 p-2 rounded-full text-white/30 hover:text-white/70 hover:bg-white/10 transition-all"
            >
              <X size={20} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
