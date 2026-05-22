import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2, RefreshCw, Droplets } from "lucide-react";

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  popped: boolean;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const BUBBLE_COLORS = [
  "bg-violet-300/70 border-violet-400/50",
  "bg-sky-300/70 border-sky-400/50",
  "bg-emerald-300/70 border-emerald-400/50",
  "bg-rose-300/70 border-rose-400/50",
  "bg-amber-300/70 border-amber-400/50",
  "bg-teal-300/70 border-teal-400/50",
  "bg-pink-300/70 border-pink-400/50",
];

function makeBubbles(count = 24): Bubble[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 4 + Math.random() * 88,
    y: 4 + Math.random() * 88,
    size: 36 + Math.random() * 40,
    color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)],
    popped: false,
  }));
}

function BubbleGame() {
  const [bubbles, setBubbles] = useState<Bubble[]>(makeBubbles);
  const [score, setScore] = useState(0);

  function popBubble(id: number) {
    setBubbles(prev => prev.map(b => b.id === id ? { ...b, popped: true } : b));
    setScore(s => s + 1);
  }

  const remaining = bubbles.filter(b => !b.popped).length;
  const allPopped = remaining === 0;

  function reset() {
    setBubbles(makeBubbles());
    setScore(0);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground font-sans">🫧 Bubble Pop</p>
          <p className="text-xs text-muted-foreground font-sans">Pop all the bubbles — it's weirdly satisfying.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs text-muted-foreground font-sans">Score</p>
            <p className="text-lg font-bold text-primary font-serif">{score}</p>
          </div>
          <button
            onClick={reset}
            className="p-2 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {allPopped && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="glass rounded-2xl p-4 border border-primary/30 bg-primary/10 text-center"
          >
            <p className="text-2xl mb-1">🎉</p>
            <p className="text-sm font-semibold text-foreground font-sans">You popped them all! So satisfying.</p>
            <button
              onClick={reset}
              className="mt-3 px-4 py-1.5 bg-primary text-white rounded-full text-xs font-semibold font-sans"
            >
              Play again
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="relative w-full rounded-3xl overflow-hidden border border-border/40 bg-gradient-to-br from-sky-50/60 to-violet-50/60 dark:from-sky-950/30 dark:to-violet-950/30"
        style={{ height: 380 }}
      >
        {bubbles.map(bubble => (
          !bubble.popped ? (
            <motion.button
              key={bubble.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{
                scale: { type: "spring", stiffness: 300 },
                y: { repeat: Infinity, duration: 2 + Math.random() * 2, ease: "easeInOut", delay: Math.random() * 2 },
              }}
              whileTap={{ scale: 1.4, opacity: 0 }}
              onClick={() => popBubble(bubble.id)}
              className={`absolute rounded-full border-2 backdrop-blur-sm cursor-pointer select-none flex items-center justify-center ${bubble.color}`}
              style={{
                left: `${bubble.x}%`,
                top: `${bubble.y}%`,
                width: bubble.size,
                height: bubble.size,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span
                className="block rounded-full bg-white/40"
                style={{ width: bubble.size * 0.25, height: bubble.size * 0.25 }}
              />
            </motion.button>
          ) : (
            <motion.div
              key={`pop-${bubble.id}`}
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute pointer-events-none text-base"
              style={{
                left: `${bubble.x}%`,
                top: `${bubble.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              ✨
            </motion.div>
          )
        ))}
      </div>
      <p className="text-xs text-center text-muted-foreground font-sans">{remaining} bubbles left</p>
    </div>
  );
}

function WaterRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = nextId.current++;
    setRipples(r => [...r, { id, x, y }]);
    setTimeout(() => setRipples(r => r.filter(rp => rp.id !== id)), 2000);
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-foreground font-sans">💧 Water Ripple</p>
        <p className="text-xs text-muted-foreground font-sans">Tap anywhere on the water and watch it ripple.</p>
      </div>
      <div
        onClick={handleClick}
        className="relative w-full rounded-3xl overflow-hidden border border-sky-300/40 cursor-pointer select-none"
        style={{
          height: 300,
          background: "linear-gradient(180deg, #bae6fd 0%, #7dd3fc 40%, #38bdf8 100%)",
        }}
      >
        {/* Water shimmer lines */}
        {[20, 40, 60, 80].map(y => (
          <motion.div
            key={y}
            className="absolute w-full"
            style={{ top: `${y}%`, height: 1, background: "rgba(255,255,255,0.25)" }}
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ repeat: Infinity, duration: 3 + y * 0.05, ease: "easeInOut" }}
          />
        ))}

        <p className="absolute inset-0 flex items-center justify-center text-sky-100/60 text-sm font-sans pointer-events-none select-none">
          Tap the water 💧
        </p>

        {ripples.map(r => (
          <motion.div
            key={r.id}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute rounded-full border-2 border-white/60 pointer-events-none"
            style={{
              left: `${r.x}%`,
              top: `${r.y}%`,
              width: 30,
              height: 30,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Games() {
  const [activeGame, setActiveGame] = useState<"bubbles" | "ripple">("bubbles");

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground">Mini Relaxation Games</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">
            Sometimes the best therapy is popping bubble wrap at 2am. 🫧
          </p>
        </motion.div>

        {/* Game selector */}
        <div className="flex gap-2 mb-6">
          {[
            { id: "bubbles" as const, label: "🫧 Bubble Pop", icon: Gamepad2 },
            { id: "ripple" as const, label: "💧 Water Ripple", icon: Droplets },
          ].map(game => (
            <button
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold font-sans border transition-all ${
                activeGame === game.id
                  ? "bg-primary/15 border-primary/40 text-primary"
                  : "border-border/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {game.label}
            </button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass rounded-3xl p-6 border border-border/50"
        >
          <AnimatePresence mode="wait">
            {activeGame === "bubbles" ? (
              <motion.div key="bubbles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <BubbleGame />
              </motion.div>
            ) : (
              <motion.div key="ripple" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <WaterRipple />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 glass rounded-2xl p-4 border border-amber-300/30 bg-amber-50/30 dark:bg-amber-950/20"
        >
          <p className="text-xs text-amber-700 dark:text-amber-300 font-sans font-medium">
            💡 These mini-games are designed to give your brain a gentle reset. Even 2 minutes of play can reduce anxiety.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
