import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Exercise {
  id: string;
  label: string;
  description: string;
  phases: { name: string; duration: number; color: string }[];
  color: string;
  bg: string;
  border: string;
}

const exercises: Exercise[] = [
  {
    id: "box",
    label: "4-4-4 Box Breathing",
    description: "Equal counts for inhale, hold, and exhale. Excellent for anxiety and focus.",
    phases: [
      { name: "Breathe In", duration: 4, color: "rgba(80,180,120,0.7)" },
      { name: "Hold", duration: 4, color: "rgba(180,140,220,0.7)" },
      { name: "Breathe Out", duration: 4, color: "rgba(100,170,220,0.7)" },
    ],
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "from-emerald-100/40 to-teal-100/40 dark:from-emerald-900/20 dark:to-teal-900/20",
    border: "border-emerald-300/40",
  },
  {
    id: "478",
    label: "4-7-8 Breathing",
    description: "Inhale 4, hold 7, exhale 8. A powerful technique for instant calm and sleep.",
    phases: [
      { name: "Breathe In", duration: 4, color: "rgba(80,180,120,0.7)" },
      { name: "Hold", duration: 7, color: "rgba(180,140,220,0.7)" },
      { name: "Breathe Out", duration: 8, color: "rgba(100,170,220,0.7)" },
    ],
    color: "text-violet-600 dark:text-violet-400",
    bg: "from-violet-100/40 to-purple-100/40 dark:from-violet-900/20 dark:to-purple-900/20",
    border: "border-violet-300/40",
  },
  {
    id: "anxiety",
    label: "Anxiety Relief",
    description: "Extended exhale breathing that activates your parasympathetic nervous system.",
    phases: [
      { name: "Breathe In", duration: 4, color: "rgba(80,180,120,0.7)" },
      { name: "Hold", duration: 2, color: "rgba(180,140,220,0.7)" },
      { name: "Breathe Out", duration: 6, color: "rgba(100,170,220,0.7)" },
    ],
    color: "text-sky-600 dark:text-sky-400",
    bg: "from-sky-100/40 to-blue-100/40 dark:from-sky-900/20 dark:to-blue-900/20",
    border: "border-sky-300/40",
  },
  {
    id: "sleep",
    label: "Sleep Breathing",
    description: "Slow, gentle breathing to quiet the mind and prepare your body for rest.",
    phases: [
      { name: "Breathe In", duration: 5, color: "rgba(120,100,200,0.6)" },
      { name: "Hold", duration: 3, color: "rgba(180,140,220,0.7)" },
      { name: "Breathe Out", duration: 7, color: "rgba(80,120,180,0.6)" },
    ],
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "from-indigo-100/40 to-blue-100/40 dark:from-indigo-900/20 dark:to-blue-900/20",
    border: "border-indigo-300/40",
  },
];

export default function Breathe() {
  const [selected, setSelected] = useState<Exercise | null>(null);
  const [active, setActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function startExercise(ex: Exercise) {
    setSelected(ex);
    setActive(false);
    setPhaseIdx(0);
    setCount(ex.phases[0].duration);
    setCycles(0);
  }

  function stopExercise() {
    setActive(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  useEffect(() => {
    if (!active || !selected) return;
    if (intervalRef.current) clearInterval(intervalRef.current);

    const phases = selected.phases;
    let pi = phaseIdx;
    let c = count;

    intervalRef.current = setInterval(() => {
      c -= 1;
      setCount(c);
      if (c <= 0) {
        const nextPi = (pi + 1) % phases.length;
        if (nextPi === 0) setCycles(prev => prev + 1);
        pi = nextPi;
        c = phases[pi].duration;
        setPhaseIdx(pi);
        setCount(c);
      }
    }, 1000);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active, selected, phaseIdx]);

  const phase = selected ? selected.phases[phaseIdx] : null;

  const circleScale = phase
    ? phase.name === "Breathe In" ? 1.45
    : phase.name === "Hold" ? 1.45
    : 1
    : 1;

  const animDuration = phase
    ? phase.name === "Hold" ? 0.4
    : phase.duration
    : 0.5;

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h2 className="text-2xl font-serif font-semibold text-foreground">Breathing Exercises</h2>
                <p className="text-muted-foreground text-sm mt-1 font-sans">Choose a technique and let your breath guide you to calm.</p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {exercises.map((ex, i) => (
                  <motion.div
                    key={ex.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => startExercise(ex)}
                    data-testid={`breathe-card-${ex.id}`}
                    className={`glass rounded-2xl p-5 border ${ex.border} bg-gradient-to-br ${ex.bg} cursor-pointer transition-all`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {ex.phases.map((p, pi) => (
                        <div
                          key={pi}
                          className="flex items-center gap-1 text-xs font-sans text-muted-foreground"
                        >
                          {pi > 0 && <span className="text-muted-foreground/50">·</span>}
                          <span className="font-semibold">{p.duration}s</span>
                        </div>
                      ))}
                    </div>
                    <h3 className={`text-base font-serif font-semibold mb-1 ${ex.color}`}>{ex.label}</h3>
                    <p className="text-xs text-muted-foreground font-sans leading-relaxed">{ex.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="exercise" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <button
                    onClick={() => { stopExercise(); setSelected(null); }}
                    data-testid="breathe-back"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors font-sans mb-1"
                  >
                    ← Back
                  </button>
                  <h2 className="text-xl font-serif font-semibold text-foreground">{selected.label}</h2>
                </div>
                {cycles > 0 && (
                  <div className="glass rounded-xl px-3 py-1.5 text-sm font-semibold text-primary font-sans">
                    {cycles} {cycles === 1 ? "cycle" : "cycles"}
                  </div>
                )}
              </div>

              {/* Breathing circle */}
              <div className="flex flex-col items-center py-10">
                <div className="relative flex items-center justify-center mb-10">
                  {/* Outer rings */}
                  <motion.div
                    animate={{ scale: circleScale * 1.18, opacity: active ? 0.12 : 0.05 }}
                    transition={{ duration: animDuration, ease: "easeInOut" }}
                    className="absolute rounded-full"
                    style={{ width: 260, height: 260, background: phase?.color || "rgba(80,180,120,0.3)" }}
                  />
                  <motion.div
                    animate={{ scale: circleScale * 1.08, opacity: active ? 0.22 : 0.08 }}
                    transition={{ duration: animDuration, ease: "easeInOut" }}
                    className="absolute rounded-full"
                    style={{ width: 240, height: 240, background: phase?.color || "rgba(80,180,120,0.3)" }}
                  />
                  {/* Main */}
                  <motion.div
                    animate={{
                      scale: active ? circleScale : 1,
                      boxShadow: active
                        ? `0 0 40px ${phase?.color || "rgba(80,180,120,0.6)"}, 0 0 80px ${phase?.color?.replace("0.7", "0.2") || "rgba(80,180,120,0.2)"}`
                        : "0 0 20px rgba(80,180,120,0.2)",
                    }}
                    transition={{ duration: animDuration, ease: "easeInOut" }}
                    className="relative flex flex-col items-center justify-center rounded-full text-white"
                    style={{
                      width: 210, height: 210,
                      background: active ? (phase?.color || "rgba(80,180,120,0.6)") : "rgba(80,180,120,0.25)",
                    }}
                  >
                    {active ? (
                      <>
                        <span className="text-4xl font-light font-serif">{count}</span>
                        <span className="text-sm tracking-wide mt-1 font-sans opacity-90">{phase?.name}</span>
                      </>
                    ) : (
                      <span className="text-base font-sans font-medium opacity-70">Ready</span>
                    )}
                  </motion.div>
                </div>

                {/* Phase indicators */}
                {active && (
                  <div className="flex gap-3 mb-8">
                    {selected.phases.map((p, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-sans transition-all ${
                          i === phaseIdx
                            ? "bg-primary/20 text-primary font-semibold"
                            : "text-muted-foreground"
                        }`}
                      >
                        <span>{p.duration}s</span>
                        <span>{p.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    if (active) {
                      stopExercise();
                    } else {
                      setPhaseIdx(0);
                      setCount(selected.phases[0].duration);
                      setActive(true);
                    }
                  }}
                  data-testid="breathe-toggle"
                  className="px-8 py-3 rounded-full bg-primary text-white font-semibold font-sans text-sm shadow-md hover:bg-primary/90 transition-colors"
                >
                  {active ? "Pause" : "Begin"}
                </motion.button>
              </div>

              {/* Guide */}
              <div className="glass rounded-2xl p-5 border border-border/50">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3 font-sans">How it works</p>
                <div className="flex gap-3">
                  {selected.phases.map((p, i) => (
                    <div key={i} className="flex-1 text-center">
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-sm font-semibold font-sans"
                        style={{ background: p.color }}>
                        {p.duration}s
                      </div>
                      <p className="text-xs text-muted-foreground font-sans">{p.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
