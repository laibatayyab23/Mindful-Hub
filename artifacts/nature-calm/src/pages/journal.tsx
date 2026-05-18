import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Plus, Trash2, X } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface JournalEntry {
  id: string;
  type: "Note" | "Gratitude" | "Feeling";
  text: string;
  createdAt: string;
}

const TYPE_CONFIG = {
  Note: { color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-100/60 dark:bg-sky-900/30 border-sky-300/40", label: "Note" },
  Gratitude: { color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-100/60 dark:bg-amber-900/30 border-amber-300/40", label: "Gratitude" },
  Feeling: { color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-100/60 dark:bg-violet-900/30 border-violet-300/40", label: "Feeling" },
};

export default function Journal() {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>("nc-journal-entries", []);
  const [type, setType] = useState<JournalEntry["type"]>("Note");
  const [text, setText] = useState("");
  const [filterType, setFilterType] = useState<JournalEntry["type"] | "All">("All");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function save() {
    if (!text.trim()) return;
    const entry: JournalEntry = {
      id: Date.now().toString(),
      type,
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    setEntries(prev => [entry, ...prev]);
    setText("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function remove(id: string) {
    setEntries(prev => prev.filter(e => e.id !== id));
    setDeleteId(null);
  }

  const filtered = filterType === "All" ? entries : entries.filter(e => e.type === filterType);

  function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + " · " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  }

  const PROMPTS = [
    "What are three things you're grateful for today?",
    "Describe a moment today that made you smile.",
    "What feeling is most present right now? Where do you feel it in your body?",
    "What would you tell a friend who is going through what you're experiencing?",
    "What's one small thing you can let go of today?",
    "Write about a place where you feel safe and at peace.",
  ];
  const [prompt] = useState(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground">Journal</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Your private space for thoughts, gratitude, and feelings.</p>
        </motion.div>

        {/* Writing prompt */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-2xl p-4 border border-emerald-300/25 bg-gradient-to-r from-emerald-50/40 to-teal-50/40 dark:from-emerald-900/15 dark:to-teal-900/15 mb-5"
        >
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 font-sans mb-1 uppercase tracking-wide">Today's prompt</p>
          <p className="text-sm text-foreground/75 font-serif italic">"{prompt}"</p>
        </motion.div>

        {/* New entry */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-5 border border-border/50 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Plus size={15} className="text-primary" />
            <p className="text-sm font-semibold text-foreground font-sans">New Entry</p>
          </div>

          {/* Type selector */}
          <div className="flex gap-2 mb-4">
            {(["Note", "Gratitude", "Feeling"] as const).map(t => (
              <button
                key={t}
                onClick={() => setType(t)}
                data-testid={`journal-type-${t.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold font-sans border transition-all ${
                  type === t
                    ? `${TYPE_CONFIG[t].bg} ${TYPE_CONFIG[t].color}`
                    : "border-border/40 text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder={
              type === "Gratitude"
                ? "I am grateful for..."
                : type === "Feeling"
                ? "Right now I'm feeling..."
                : "Write your thoughts here..."
            }
            data-testid="journal-textarea"
            rows={4}
            className="w-full px-3 py-2.5 rounded-xl border border-border bg-muted/20 text-sm font-sans text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none mb-3"
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={save}
            disabled={!text.trim()}
            data-testid="journal-save"
            className="w-full py-2.5 rounded-xl bg-primary text-white text-sm font-semibold font-sans shadow-sm hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {saved ? "Saved!" : "Save Entry"}
          </motion.button>
        </motion.div>

        {/* Filter */}
        {entries.length > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-sans mr-1">Filter:</span>
            {(["All", "Note", "Gratitude", "Feeling"] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                data-testid={`journal-filter-${f.toLowerCase()}`}
                className={`px-3 py-1 rounded-full text-xs font-medium font-sans border transition-all ${
                  filterType === f
                    ? "bg-primary/15 text-primary border-primary/30"
                    : "border-border/40 text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Entries list */}
        <AnimatePresence>
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-muted-foreground"
            >
              <BookOpen size={32} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm font-sans">
                {entries.length === 0 ? "Your journal is empty. Write your first entry above." : "No entries match this filter."}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filtered.map((entry, i) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.04 }}
                  className={`glass rounded-2xl p-4 border ${TYPE_CONFIG[entry.type].bg} relative group`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-semibold uppercase tracking-wide font-sans px-2 py-0.5 rounded-full border ${TYPE_CONFIG[entry.type].bg} ${TYPE_CONFIG[entry.type].color}`}>
                          {entry.type}
                        </span>
                        <span className="text-xs text-muted-foreground font-sans">{formatDate(entry.createdAt)}</span>
                      </div>
                      <p className="text-sm text-foreground/85 font-sans leading-relaxed whitespace-pre-wrap">{entry.text}</p>
                    </div>
                    <button
                      onClick={() => setDeleteId(entry.id)}
                      data-testid={`journal-delete-${entry.id}`}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all flex-shrink-0"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Delete confirm dialog */}
      <AnimatePresence>
        {deleteId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="glass-strong rounded-2xl p-6 max-w-sm w-full border border-border/50 shadow-xl"
            >
              <p className="text-sm font-semibold text-foreground font-sans mb-1">Delete this entry?</p>
              <p className="text-xs text-muted-foreground font-sans mb-5">This action cannot be undone.</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setDeleteId(null)}
                  className="flex-1 py-2 rounded-xl border border-border text-sm font-sans text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => remove(deleteId)}
                  data-testid="journal-delete-confirm"
                  className="flex-1 py-2 rounded-xl bg-destructive text-white text-sm font-semibold font-sans hover:bg-destructive/90 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
