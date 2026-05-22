import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface Bubble { id: number; x: number; y: number; size: number; color: string; popped: boolean; }
interface Ripple { id: number; x: number; y: number; }

const COLORS = [
  "bg-violet-300/70 border-violet-400/50", "bg-sky-300/70 border-sky-400/50",
  "bg-emerald-300/70 border-emerald-400/50", "bg-rose-300/70 border-rose-400/50",
  "bg-amber-300/70 border-amber-400/50", "bg-teal-300/70 border-teal-400/50",
  "bg-fuchsia-300/70 border-fuchsia-400/50",
];

function makeBubbles(): Bubble[] {
  return Array.from({ length: 24 }, (_, i) => ({
    id: i, x: 4 + Math.random() * 88, y: 4 + Math.random() * 88,
    size: 36 + Math.random() * 42, color: COLORS[Math.floor(Math.random() * COLORS.length)], popped: false,
  }));
}

function BubbleGame() {
  const [bubbles, setBubbles] = useState<Bubble[]>(makeBubbles);
  const [score, setScore] = useState(0);

  const remaining = bubbles.filter(b => !b.popped).length;

  function reset() { setBubbles(makeBubbles()); setScore(0); }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold font-sans text-foreground">🫧 Bubble Pop</p>
          <p className="text-xs text-muted-foreground font-sans">Pop all the bubbles. Absolutely therapeutic.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-sans">Score</p>
            <p className="text-xl font-bold text-primary font-serif">{score}</p>
          </div>
          <button onClick={reset} className="p-2 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground transition-all">
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {remaining === 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-4 border border-primary/30 bg-primary/5 text-center">
            <p className="text-2xl mb-1">🎉</p>
            <p className="text-sm font-semibold font-sans text-foreground">All popped! So satisfying.</p>
            <button onClick={reset} className="mt-2 px-4 py-1.5 bg-primary text-white rounded-full text-xs font-semibold font-sans">Play again</button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative w-full rounded-3xl overflow-hidden border border-border/30 bg-gradient-to-br from-sky-50/80 to-violet-50/80 dark:from-sky-950/40 dark:to-violet-950/40" style={{ height: 360 }}>
        {bubbles.map(b => !b.popped ? (
          <motion.button key={b.id}
            initial={{ scale: 0 }} animate={{ scale: 1, y: [0, -8, 0] }} exit={{ scale: 0, opacity: 0 }}
            transition={{ scale: { type: "spring", stiffness: 280 }, y: { repeat: Infinity, duration: 2.2 + Math.random() * 1.5, ease: "easeInOut", delay: Math.random() * 2 } }}
            whileTap={{ scale: 1.5, opacity: 0 }}
            onClick={() => { setBubbles(prev => prev.map(p => p.id === b.id ? { ...p, popped: true } : p)); setScore(s => s + 1); }}
            className={`absolute rounded-full border-2 backdrop-blur-sm cursor-pointer select-none flex items-center justify-center ${b.color}`}
            style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.size, height: b.size, transform: "translate(-50%, -50%)" }}>
            <span className="block rounded-full bg-white/40" style={{ width: b.size * 0.25, height: b.size * 0.25 }} />
          </motion.button>
        ) : (
          <motion.div key={`pop-${b.id}`} initial={{ scale: 0.8, opacity: 1 }} animate={{ scale: 3, opacity: 0 }} transition={{ duration: 0.4 }}
            className="absolute pointer-events-none text-sm"
            style={{ left: `${b.x}%`, top: `${b.y}%`, transform: "translate(-50%, -50%)" }}>✨</motion.div>
        ))}
      </div>
      <p className="text-xs text-center text-muted-foreground font-sans">{remaining} bubbles left ·  Tap to pop!</p>
    </div>
  );
}

function WaterRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = nextId.current++;
    setRipples(r => [...r, { id, x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 }]);
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 2000);
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold font-sans text-foreground">💧 Water Ripple</p>
        <p className="text-xs text-muted-foreground font-sans">Tap the water and watch the ripples spread.</p>
      </div>
      <div onClick={handleClick} className="relative w-full rounded-3xl overflow-hidden border border-sky-200/60 cursor-pointer select-none" style={{ height: 300, background: "linear-gradient(180deg, #bae6fd 0%, #7dd3fc 45%, #38bdf8 100%)" }}>
        {[18, 38, 58, 78].map(y => (
          <motion.div key={y} className="absolute w-full" style={{ top: `${y}%`, height: 1, background: "rgba(255,255,255,0.2)" }}
            animate={{ opacity: [0.15, 0.45, 0.15] }} transition={{ repeat: Infinity, duration: 3 + y * 0.03, ease: "easeInOut" }} />
        ))}
        <p className="absolute inset-0 flex items-center justify-center text-sky-100/50 text-sm font-sans pointer-events-none">Tap the water 💧</p>
        {ripples.map(r => (
          <motion.div key={r.id} initial={{ scale: 0, opacity: 0.75 }} animate={{ scale: 9, opacity: 0 }} transition={{ duration: 1.9, ease: "easeOut" }}
            className="absolute rounded-full border-2 border-white/55 pointer-events-none"
            style={{ left: `${r.x}%`, top: `${r.y}%`, width: 28, height: 28, transform: "translate(-50%, -50%)" }} />
        ))}
      </div>
    </div>
  );
}

export default function Games() {
  const [game, setGame] = useState<"bubbles" | "ripple">("bubbles");

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground">Mini Relaxation Games</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Sometimes the best therapy is bubble wrap at 2am. 🫧</p>
        </motion.div>

        <div className="flex gap-2 mb-6">
          {([["bubbles", "🫧 Bubble Pop"], ["ripple", "💧 Water Ripple"]] as [typeof game, string][]).map(([id, label]) => (
            <button key={id} onClick={() => setGame(id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold font-sans border transition-all ${game === id ? "bg-primary/15 border-primary/40 text-primary" : "border-border/50 text-muted-foreground hover:text-foreground"}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="glass rounded-3xl p-5 border border-border/40 mb-4">
          <AnimatePresence mode="wait">
            {game === "bubbles" ? (
              <motion.div key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><BubbleGame /></motion.div>
            ) : (
              <motion.div key="r" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><WaterRipple /></motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="glass rounded-2xl p-4 border border-amber-200/50 bg-amber-50/40 dark:bg-amber-950/20">
          <p className="text-xs text-amber-700 dark:text-amber-300 font-sans">💡 Even 2 minutes of playful distraction can significantly reduce anxiety and cortisol. You're literally doing therapy right now.</p>
        </div>
      </div>
    </div>
  );
}
