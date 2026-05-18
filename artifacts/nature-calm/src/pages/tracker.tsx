import { useState } from "react";
import { motion } from "framer-motion";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface MoodEntry {
  date: string;
  mood: string;
  emoji: string;
  note: string;
  color: string;
}

const MOODS = [
  { label: "Amazing", emoji: "🌟", color: "bg-amber-200/80 dark:bg-amber-800/50 border-amber-300/60" },
  { label: "Good", emoji: "😊", color: "bg-emerald-200/80 dark:bg-emerald-800/50 border-emerald-300/60" },
  { label: "Okay", emoji: "😐", color: "bg-sky-200/80 dark:bg-sky-800/50 border-sky-300/60" },
  { label: "Low", emoji: "😔", color: "bg-blue-200/80 dark:bg-blue-800/50 border-blue-300/60" },
  { label: "Anxious", emoji: "😰", color: "bg-violet-200/80 dark:bg-violet-800/50 border-violet-300/60" },
  { label: "Stressed", emoji: "😤", color: "bg-orange-200/80 dark:bg-orange-800/50 border-orange-300/60" },
  { label: "Angry", emoji: "😠", color: "bg-rose-200/80 dark:bg-rose-800/50 border-rose-300/60" },
  { label: "Calm", emoji: "😌", color: "bg-teal-200/80 dark:bg-teal-800/50 border-teal-300/60" },
];

function getDateKey(d: Date) {
  return d.toISOString().split("T")[0];
}

function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
}

export default function Tracker() {
  const [entries, setEntries] = useLocalStorage<MoodEntry[]>("nc-mood-entries", []);
  const [selected, setSelected] = useState<typeof MOODS[0] | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const todayKey = getDateKey(new Date());
  const todayEntry = entries.find(e => e.date === todayKey);
  const last7 = getLast7Days();

  function saveEntry() {
    if (!selected) return;
    const entry: MoodEntry = {
      date: todayKey,
      mood: selected.label,
      emoji: selected.emoji,
      note: note.trim(),
      color: selected.color,
    };
    setEntries(prev => {
      const filtered = prev.filter(e => e.date !== todayKey);
      return [entry, ...filtered].slice(0, 90);
    });
    setSaved(true);
    setNote("");
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground">Mood Tracker</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Log how you feel each day and observe your emotional patterns.</p>
        </motion.div>

        {/* Today's log */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 border border-border/50 mb-6"
        >
          <p className="text-sm font-semibold text-foreground mb-4 font-sans">
            {todayEntry ? `Today's mood: ${todayEntry.emoji} ${todayEntry.mood}` : "How are you feeling today?"}
          </p>

          <div className="grid grid-cols-4 gap-2 mb-4">
            {MOODS.map(mood => (
              <motion.button
                key={mood.label}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => setSelected(mood)}
                data-testid={`tracker-mood-${mood.label.toLowerCase()}`}
                className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all ${
                  selected?.label === mood.label
                    ? `${mood.color} ring-2 ring-primary/40`
                    : "border-border/40 bg-muted/30 hover:bg-muted/60"
                }`}
              >
                <span className="text-xl">{mood.emoji}</span>
                <span className="text-[10px] font-sans font-medium text-muted-foreground leading-tight">{mood.label}</span>
              </motion.button>
            ))}
          </div>

          {selected && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-3"
            >
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Add a note about your day (optional)..."
                data-testid="tracker-note"
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-muted/20 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={saveEntry}
                data-testid="tracker-save"
                className="w-full py-2.5 rounded-xl bg-primary text-white text-sm font-semibold font-sans shadow-sm hover:bg-primary/90 transition-colors"
              >
                {saved ? "Saved!" : `Log ${selected.emoji} ${selected.label}`}
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* 7-day grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 border border-border/50 mb-6"
        >
          <p className="text-sm font-semibold text-foreground mb-4 font-sans">This week</p>
          <div className="grid grid-cols-7 gap-2">
            {last7.map((day, i) => {
              const key = getDateKey(day);
              const entry = entries.find(e => e.date === key);
              const isToday = key === todayKey;
              const dayName = day.toLocaleDateString("en-US", { weekday: "short" });
              const dayNum = day.getDate();
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex flex-col items-center gap-1"
                >
                  <span className={`text-[10px] font-sans font-medium ${isToday ? "text-primary" : "text-muted-foreground"}`}>
                    {dayName}
                  </span>
                  <div className={`w-full aspect-square rounded-xl border flex items-center justify-center transition-all ${
                    entry
                      ? `${entry.color} text-lg`
                      : isToday
                      ? "border-primary/40 bg-primary/5"
                      : "border-border/30 bg-muted/20"
                  }`}>
                    {entry ? (
                      <span title={`${entry.mood}${entry.note ? ": " + entry.note : ""}`}>{entry.emoji}</span>
                    ) : (
                      <span className="text-muted-foreground/30 text-xs">{dayNum}</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent entries */}
        {entries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-5 border border-border/50"
          >
            <p className="text-sm font-semibold text-foreground mb-4 font-sans">Recent entries</p>
            <div className="space-y-2">
              {entries.slice(0, 8).map((entry, i) => (
                <motion.div
                  key={entry.date}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.05 }}
                  className={`flex items-start gap-3 p-3 rounded-xl border ${entry.color}`}
                >
                  <span className="text-xl flex-shrink-0">{entry.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-foreground font-sans">{entry.mood}</span>
                      <span className="text-xs text-muted-foreground font-sans flex-shrink-0">
                        {new Date(entry.date + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    </div>
                    {entry.note && (
                      <p className="text-xs text-muted-foreground font-sans mt-0.5 truncate">{entry.note}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
