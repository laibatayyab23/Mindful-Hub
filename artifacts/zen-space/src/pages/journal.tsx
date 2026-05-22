import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, BookOpen } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

type EntryType = "note" | "gratitude" | "feeling";

interface JournalEntry {
  id: string; type: EntryType; content: string; date: string; time: string;
}

const PROMPTS = [
  "What's one small thing that made you smile today?",
  "What are you grateful for right now — even if it's tiny?",
  "What feeling are you carrying? Can you give it a name?",
  "What do you need to hear from yourself today?",
  "Describe this moment in three words.",
  "What's something you did well recently, even if no one noticed?",
  "If your feelings were weather, what would today's forecast be?",
];

const TYPE_CONFIG = {
  note: { label: "Note 📝", color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-100/60 dark:bg-sky-900/30", border: "border-sky-200/60" },
  gratitude: { label: "Gratitude 🌸", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-100/60 dark:bg-emerald-900/30", border: "border-emerald-200/60" },
  feeling: { label: "Feeling 💜", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-100/60 dark:bg-violet-900/30", border: "border-violet-200/60" },
};

export default function Journal() {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>("zs-journal", []);
  const [filter, setFilter] = useState<EntryType | "all">("all");
  const [type, setType] = useState<EntryType>("note");
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const prompt = PROMPTS[Math.floor(Math.random() * PROMPTS.length)];

  function save() {
    if (!content.trim()) return;
    const now = new Date();
    const entry: JournalEntry = {
      id: Date.now().toString(), type, content: content.trim(),
      date: now.toLocaleDateString(), time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setEntries(prev => [entry, ...prev]);
    setContent("");
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function remove(id: string) {
    setEntries(prev => prev.filter(e => e.id !== id));
    setConfirmDelete(null);
  }

  const filtered = filter === "all" ? entries : entries.filter(e => e.type === filter);

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground">Journal & Gratitude</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Your private space to feel, reflect, and grow. 📓</p>
        </motion.div>

        {/* Prompt */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-4 border border-amber-200/50 bg-amber-50/40 dark:bg-amber-950/20 mb-5">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-300 uppercase tracking-wide mb-1 font-sans">Today's prompt</p>
          <p className="text-sm text-foreground/80 font-serif italic">{prompt}</p>
        </motion.div>

        {/* Write */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-5 border border-border/40 mb-5">
          <div className="flex gap-2 mb-4">
            {(Object.entries(TYPE_CONFIG) as [EntryType, typeof TYPE_CONFIG.note][]).map(([t, cfg]) => (
              <button key={t} onClick={() => setType(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold font-sans border transition-all ${type === t ? `${cfg.bg} ${cfg.border} ${cfg.color}` : "border-border/40 text-muted-foreground hover:text-foreground"}`}>
                {cfg.label}
              </button>
            ))}
          </div>
          <textarea value={content} onChange={e => setContent(e.target.value)} rows={4}
            placeholder={type === "gratitude" ? "I'm grateful for..." : type === "feeling" ? "Right now I feel..." : "Write anything..."}
            className="w-full text-sm font-sans p-3 rounded-xl border border-border/40 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 outline-none resize-none leading-relaxed" />
          <div className="flex items-center justify-between mt-3">
            {saved ? <p className="text-xs text-emerald-600 font-sans">✓ Saved! 💚</p> : <p className="text-xs text-muted-foreground font-sans">{content.length} chars</p>}
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={save} disabled={!content.trim()}
              className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-xl text-xs font-semibold font-sans disabled:opacity-40">
              <Plus size={13} /> Save
            </motion.button>
          </div>
        </motion.div>

        {/* Filter + entries */}
        <div className="flex gap-2 mb-4">
          {([["all", "All 📚"], ["note", "Notes 📝"], ["gratitude", "Gratitude 🌸"], ["feeling", "Feelings 💜"]] as [EntryType | "all", string][]).map(([f, label]) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs font-semibold font-sans border transition-all ${filter === f ? "bg-primary/15 border-primary/40 text-primary" : "border-border/40 text-muted-foreground hover:text-foreground"}`}>
              {label}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <BookOpen size={28} className="mx-auto text-muted-foreground/25 mb-3" />
              <p className="text-sm text-muted-foreground font-sans">No entries yet. Start writing above. 🌿</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {filtered.map(entry => {
            const cfg = TYPE_CONFIG[entry.type];
            return (
              <motion.div key={entry.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
                className={`glass rounded-2xl p-4 border ${cfg.border} ${cfg.bg}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`text-xs font-semibold font-sans ${cfg.color}`}>{cfg.label}</span>
                      <span className="text-xs text-muted-foreground font-sans">· {entry.date} {entry.time}</span>
                    </div>
                    <p className="text-sm font-sans text-foreground/80 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                  </div>
                  <div>
                    {confirmDelete === entry.id ? (
                      <div className="flex gap-1">
                        <button onClick={() => remove(entry.id)} className="text-xs text-destructive hover:underline font-sans">Delete</button>
                        <span className="text-muted-foreground/40 text-xs">·</span>
                        <button onClick={() => setConfirmDelete(null)} className="text-xs text-muted-foreground hover:text-foreground font-sans">Keep</button>
                      </div>
                    ) : (
                      <button onClick={() => setConfirmDelete(entry.id)} className="p-1 text-muted-foreground/30 hover:text-destructive/60 transition-colors">
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
