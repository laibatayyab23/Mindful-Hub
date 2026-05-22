import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { audioService } from "@/lib/audio";

const MESSAGES = [
  "Nobody remembers your embarrassing moment except you. 🫂",
  "Drink water before fighting people. 💧",
  "Your assignments can wait 10 seconds. Breathe first.",
  "Breathe bestie, the math exam is OVER. 📝✌️",
  "Your WiFi survived. You will too. 📶",
  "One deep breath away from barking at people. Let's not. 🐶",
  "You have survived every hard moment so far. This one too. 💚",
  "The drama is temporary. You are permanent. 🌿",
  "Even plants need storms to grow. You're growing. 🌱",
  "Ten seconds. Just breathe for ten seconds.",
  "Your feelings are valid. And they will pass. 💜",
  "You are safe right now. Just breathe.",
];

type Phase = "in" | "hold" | "out";

export default function CalmButton() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<Phase>("in");
  const [count, setCount] = useState(4);
  const [msgIdx, setMsgIdx] = useState(() => Math.floor(Math.random() * MESSAGES.length));
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!open) return;
    audioService.play("rain", 0.25);
    runCycle("in", 4);
    msgRef.current = setInterval(() => setMsgIdx(m => (m + 1) % MESSAGES.length), 6000);
    return () => {
      audioService.stop("rain");
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (msgRef.current) clearInterval(msgRef.current);
    };
  }, [open]);

  function runCycle(p: Phase, d: number) {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setPhase(p); setCount(d);
    let c = d;
    intervalRef.current = setInterval(() => {
      c--; setCount(c);
      if (c <= 0) {
        clearInterval(intervalRef.current!);
        const next: Phase = p === "in" ? "hold" : p === "hold" ? "out" : "in";
        const dur = next === "in" ? 4 : next === "hold" ? 4 : 6;
        timeoutRef.current = setTimeout(() => runCycle(next, dur), 250);
      }
    }, 1000);
  }

  function close() {
    setOpen(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (msgRef.current) clearInterval(msgRef.current);
  }

  const color = phase === "in" ? "rgba(80,180,120,0.65)" : phase === "hold" ? "rgba(170,130,220,0.65)" : "rgba(100,170,220,0.55)";
  const scale = phase === "in" || phase === "hold" ? 1.45 : 1;
  const dur = phase === "in" ? 4 : phase === "hold" ? 4 : 6;

  return (
    <>
      {!open && (
        <motion.button initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.5, type: "spring" }}
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-4 lg:bottom-8 lg:right-8 z-50 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center calm-pulse shadow-lg"
          title="✨ Panic Button But Cute">
          <Sparkles size={22} />
        </motion.button>
      )}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsl(235,40%,6%) 0%, hsl(250,35%,9%) 50%, hsl(155,25%,7%) 100%)" }}>
            <button onClick={close} className="absolute top-6 right-6 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <X size={22} />
            </button>
            {/* Stars */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 55 }).map((_, i) => (
                <div key={i} className="absolute bg-white rounded-full"
                  style={{ width: Math.random() * 2.5 + 0.5 + "px", height: Math.random() * 2.5 + 0.5 + "px", left: Math.random() * 100 + "%", top: Math.random() * 100 + "%", animation: `twinkle ${2 + Math.random() * 3}s ${Math.random() * 3}s ease-in-out infinite` }} />
              ))}
            </div>
            <p className="text-white/35 text-xs uppercase tracking-widest mb-8 font-sans">✨ Panic Button But Cute ✨</p>
            <div className="relative flex items-center justify-center mb-10">
              {[{ s: 1.2, o: 0.1, w: 230 }, { s: 1.08, o: 0.2, w: 210 }].map((r, i) => (
                <motion.div key={i} animate={{ scale: scale * r.s, opacity: r.o }}
                  transition={{ duration: dur, ease: "easeInOut" }}
                  className="absolute rounded-full" style={{ width: r.w, height: r.w, background: color }} />
              ))}
              <motion.div animate={{ scale, boxShadow: `0 0 50px ${color}, 0 0 100px ${color.replace("0.65", "0.12")}` }}
                transition={{ duration: dur, ease: "easeInOut" }}
                className="relative flex flex-col items-center justify-center rounded-full text-white"
                style={{ width: 180, height: 180, background: color }}>
                <span className="text-3xl font-serif font-light">{count}</span>
                <span className="text-xs mt-1 font-sans opacity-90">
                  {phase === "in" ? "Breathe In 🌿" : phase === "hold" ? "Hold 💜" : "Breathe Out 💨"}
                </span>
              </motion.div>
            </div>
            <AnimatePresence mode="wait">
              <motion.p key={msgIdx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4 }}
                className="text-white/85 text-center max-w-xs text-base font-sans leading-relaxed px-8">
                {MESSAGES[msgIdx]}
              </motion.p>
            </AnimatePresence>
            <p className="text-white/25 text-xs mt-8 font-sans">Rain is playing softly. You're okay. 🌧️</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
