import { useState } from "react";
import { motion } from "framer-motion";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface MoodEntry { date: string; mood: string; emoji: string; note: string; }

const MOOD_OPTIONS = [
  { label: "Great", emoji: "🌟", color: "bg-emerald-100/80 border-emerald-200/60 dark:bg-emerald-900/30" },
  { label: "Good", emoji: "😊", color: "bg-lime-100/80 border-lime-200/60 dark:bg-lime-900/30" },
  { label: "Okay", emoji: "😐", color: "bg-amber-100/80 border-amber-200/60 dark:bg-amber-900/30" },
  { label: "Meh", emoji: "😕", color: "bg-orange-100/80 border-orange-200/60 dark:bg-orange-900/30" },
  { label: "Bad", emoji: "😢", color: "bg-blue-100/80 border-blue-200/60 dark:bg-blue-900/30" },
  { label: "Awful", emoji: "😭", color: "bg-red-100/80 border-red-200/60 dark:bg-red-900/30" },
];

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Tracker() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>("zs-mood-entries", []);
  const [selectedMood, setSelectedMood] = useState<typeof MOOD_OPTIONS[0] | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().split("T")[0];
  const todayEntry = entries.find(e => e.date === today);

  function logMood() {
    if (!selectedMood) return;
    const entry: MoodEntry = { date: today, mood: selectedMood.label, emoji: selectedMood.emoji, note };
    setEntries(prev => [entry, ...prev.filter(e => e.date !== today)]);
    setSaved(true);
    setNote("");
    setTimeout(() => setSaved(false), 2500);
  }

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split("T")[0];
    const entry = entries.find(e => e.date === dateStr);
    return { dateStr, day: DAY_LABELS[d.getDay()], entry };
  });

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground">Mood Tracker</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Track your emotional patterns over time. 📊</p>
        </motion.div>

        {/* Log today */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 border border-border/40 mb-5">
          <p className="text-sm font-semibold font-sans text-foreground mb-1">How are you feeling today?</p>
          {todayEntry && !saved && (
            <p className="text-xs text-primary font-sans mb-3">Already logged: {todayEntry.emoji} {todayEntry.mood}. You can update it below.</p>
          )}
          {saved && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-emerald-600 font-sans mb-3">✓ Mood saved! 💚</motion.p>
          )}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
            {MOOD_OPTIONS.map(m => (
              <motion.button key={m.label} whileTap={{ scale: 0.92 }} onClick={() => setSelectedMood(m)}
                className={`rounded-xl p-2.5 border text-center transition-all ${m.color} ${selectedMood?.label === m.label ? "ring-2 ring-primary ring-offset-1" : ""}`}>
                <div className="text-xl mb-0.5">{m.emoji}</div>
                <p className="text-[10px] font-sans text-foreground/70 font-medium">{m.label}</p>
              </motion.button>
            ))}
          </div>
          {selectedMood && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-3">
              <textarea value={note} onChange={e => setNote(e.target.value)} rows={2} placeholder="Optional: what's going on? (just for you)"
                className="w-full text-sm font-sans p-3 rounded-xl border border-border/50 bg-muted/30 text-foreground placeholder:text-muted-foreground/50 outline-none resize-none" />
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={logMood}
                className="w-full py-2.5 bg-primary text-white rounded-xl text-sm font-semibold font-sans">
                Save {selectedMood.emoji} {selectedMood.label}
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* 7-day grid */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 border border-border/40 mb-5">
          <p className="text-sm font-semibold font-sans text-foreground mb-4">This week</p>
          <div className="grid grid-cols-7 gap-1.5">
            {last7.map(({ dateStr, day, entry }) => (
              <div key={dateStr} className="text-center">
                <p className="text-[10px] text-muted-foreground font-sans mb-1.5">{day}</p>
                <div className={`rounded-xl aspect-square flex items-center justify-center border text-lg ${
                  dateStr === today ? "border-primary/40 bg-primary/10" :
                  entry ? "border-border/50 bg-muted/40" :
                  "border-dashed border-border/30 bg-transparent"
                }`}>
                  {entry ? entry.emoji : <span className="text-muted-foreground/20 text-xs">·</span>}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent history */}
        {entries.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="glass rounded-2xl p-5 border border-border/40">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold font-sans text-foreground">History</p>
              <button onClick={() => setEntries([])} className="text-xs text-muted-foreground hover:text-destructive font-sans transition-colors">Clear all</button>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {entries.slice(0, 20).map(e => (
                <div key={e.date} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
                  <span className="text-xl flex-shrink-0">{e.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold font-sans text-foreground">{e.mood}</p>
                      <p className="text-xs text-muted-foreground font-sans flex-shrink-0">{e.date}</p>
                    </div>
                    {e.note && <p className="text-xs text-muted-foreground font-sans truncate mt-0.5">{e.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
