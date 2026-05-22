import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Phase = "idle" | "in" | "hold" | "out" | "hold2";

interface Exercise {
  id: string; label: string; emoji: string; desc: string;
  color: string; bg: string; border: string;
  sequence: { phase: Phase; duration: number; label: string }[];
}

const exercises: Exercise[] = [
  {
    id: "box", label: "4-4-4 Box Breathing", emoji: "⬜", desc: "Calm your nervous system",
    color: "text-emerald-600 dark:text-emerald-400", bg: "from-emerald-100/60 to-teal-100/60 dark:from-emerald-900/25 dark:to-teal-900/25", border: "border-emerald-200/60",
    sequence: [
      { phase: "in", duration: 4, label: "Breathe In" },
      { phase: "hold", duration: 4, label: "Hold" },
      { phase: "out", duration: 4, label: "Breathe Out" },
      { phase: "hold2", duration: 4, label: "Hold" },
    ],
  },
  {
    id: "478", label: "4-7-8 Breathing", emoji: "🌊", desc: "Deep calm in 60 seconds",
    color: "text-sky-600 dark:text-sky-400", bg: "from-sky-100/60 to-blue-100/60 dark:from-sky-900/25 dark:to-blue-900/25", border: "border-sky-200/60",
    sequence: [
      { phase: "in", duration: 4, label: "Breathe In" },
      { phase: "hold", duration: 7, label: "Hold" },
      { phase: "out", duration: 8, label: "Breathe Out" },
    ],
  },
  {
    id: "panic", label: "Panic Calm Mode", emoji: "⚡", desc: "For when anxiety spikes fast",
    color: "text-violet-600 dark:text-violet-400", bg: "from-violet-100/60 to-purple-100/60 dark:from-violet-900/25 dark:to-purple-900/25", border: "border-violet-200/60",
    sequence: [
      { phase: "in", duration: 4, label: "Breathe In" },
      { phase: "hold", duration: 2, label: "Hold" },
      { phase: "out", duration: 6, label: "Long Out" },
    ],
  },
  {
    id: "sleep", label: "Sleep Breathing", emoji: "🌙", desc: "Drift off peacefully",
    color: "text-indigo-600 dark:text-indigo-400", bg: "from-indigo-100/60 to-violet-100/60 dark:from-indigo-900/25 dark:to-violet-900/25", border: "border-indigo-200/60",
    sequence: [
      { phase: "in", duration: 4, label: "Breathe In" },
      { phase: "hold", duration: 4, label: "Hold" },
      { phase: "out", duration: 8, label: "Breathe Out" },
    ],
  },
];

export default function Breathe() {
  const [selected, setSelected] = useState<Exercise | null>(null);
  const [active, setActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearTimers() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }

  function startPhase(exercise: Exercise, idx: number) {
    clearTimers();
    const step = exercise.sequence[idx];
    setPhaseIdx(idx);
    setCount(step.duration);
    let c = step.duration;
    intervalRef.current = setInterval(() => {
      c--;
      setCount(c);
      if (c <= 0) {
        clearInterval(intervalRef.current!);
        const next = (idx + 1) % exercise.sequence.length;
        if (next === 0) setCycles(prev => prev + 1);
        timeoutRef.current = setTimeout(() => startPhase(exercise, next), 300);
      }
    }, 1000);
  }

  function start(exercise: Exercise) {
    setSelected(exercise);
    setActive(true);
    setCycles(0);
    setPhaseIdx(0);
    startPhase(exercise, 0);
  }

  function stop() {
    clearTimers();
    setActive(false);
    setSelected(null);
    setPhaseIdx(0);
    setCount(0);
    setCycles(0);
  }

  useEffect(() => () => clearTimers(), []);

  const currentPhase = selected ? selected.sequence[phaseIdx] : null;

  const circleScale = currentPhase?.phase === "in" ? 1.5
    : currentPhase?.phase === "hold" || currentPhase?.phase === "hold2" ? 1.5
    : 1;

  const phaseColor =
    currentPhase?.phase === "in" ? "rgba(80,180,120,0.65)" :
    currentPhase?.phase === "out" ? "rgba(100,170,220,0.55)" :
    "rgba(170,130,220,0.65)";

  if (active && selected) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
        {/* Background particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 6 + i * 3, height: 6 + i * 3,
              left: `${10 + i * 7}%`, top: `${20 + (i % 5) * 15}%`,
              background: phaseColor, opacity: 0.12,
            }}
            animate={{ y: [0, -20, 0], opacity: [0.08, 0.18, 0.08] }}
            transition={{ repeat: Infinity, duration: 3 + i * 0.4, ease: "easeInOut" }}
          />
        ))}

        <div className="text-center max-w-sm w-full relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-muted-foreground text-xs uppercase tracking-widest mb-2 font-sans">
            {selected.label}
          </motion.p>

          {/* Breathing circle */}
          <div className="relative flex items-center justify-center my-10">
            <motion.div animate={{ scale: circleScale * 1.3, opacity: 0.1 }}
              transition={{ duration: currentPhase?.phase === "in" ? currentPhase.duration : currentPhase?.duration ?? 4, ease: "easeInOut" }}
              className="absolute rounded-full"
              style={{ width: 240, height: 240, background: phaseColor }} />
            <motion.div animate={{ scale: circleScale * 1.12, opacity: 0.2 }}
              transition={{ duration: currentPhase?.phase === "in" ? currentPhase.duration : currentPhase?.duration ?? 4, ease: "easeInOut" }}
              className="absolute rounded-full"
              style={{ width: 210, height: 210, background: phaseColor }} />
            <motion.div
              animate={{ scale: circleScale, boxShadow: `0 0 50px ${phaseColor}, 0 0 100px ${phaseColor.replace("0.65", "0.12")}` }}
              transition={{ duration: currentPhase?.phase === "in" ? currentPhase.duration : currentPhase?.duration ?? 4, ease: "easeInOut" }}
              className="relative flex flex-col items-center justify-center rounded-full text-white"
              style={{ width: 180, height: 180, background: phaseColor }}>
              <span className="text-4xl font-serif font-light">{count}</span>
              <span className="text-xs tracking-wide mt-1 font-sans opacity-90">{currentPhase?.label}</span>
            </motion.div>
          </div>

          <p className="text-sm text-muted-foreground font-sans mb-8">Cycle {cycles + 1}</p>

          <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={stop}
            className="px-6 py-2.5 rounded-full border border-border/60 text-sm text-muted-foreground hover:text-foreground hover:border-border font-sans transition-all">
            Stop
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground">Breathing Exercises</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Choose a technique and breathe with the circle. 🌬️</p>
        </motion.div>
        <div className="space-y-3">
          {exercises.map((ex, i) => (
            <motion.div key={ex.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className={`glass rounded-2xl p-5 border ${ex.border} bg-gradient-to-br ${ex.bg} flex items-center justify-between`}>
              <div className="flex items-center gap-4">
                <span className="text-3xl">{ex.emoji}</span>
                <div>
                  <p className={`font-semibold font-sans text-sm ${ex.color}`}>{ex.label}</p>
                  <p className="text-xs text-muted-foreground font-sans mt-0.5">{ex.desc}</p>
                  <div className="flex gap-1.5 mt-2">
                    {ex.sequence.map((s, j) => (
                      <span key={j} className="text-xs bg-white/40 dark:bg-white/10 border border-white/30 rounded-full px-2 py-0.5 font-sans text-foreground/60">
                        {s.duration}s
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }} onClick={() => start(ex)}
                className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold font-sans shadow-md flex-shrink-0">
                Start
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
