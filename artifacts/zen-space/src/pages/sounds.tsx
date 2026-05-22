import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, Heart } from "lucide-react";
import { audioService, SoundType } from "@/lib/audio";
import { useLocalStorage } from "@/hooks/use-local-storage";

const sounds = [
  { id: "rain" as SoundType, label: "Rain", desc: "Soft rainfall on leaves", icon: "🌧️", color: "text-slate-600 dark:text-slate-300", bg: "from-slate-100/60 to-blue-100/60 dark:from-slate-900/30 dark:to-blue-900/30", border: "border-slate-200/60" },
  { id: "ocean" as SoundType, label: "Ocean Waves", desc: "Gentle waves on shore", icon: "🌊", color: "text-sky-600 dark:text-sky-300", bg: "from-sky-100/60 to-cyan-100/60 dark:from-sky-900/30 dark:to-cyan-900/30", border: "border-sky-200/60" },
  { id: "birds" as SoundType, label: "Forest Birds", desc: "Morning birdsong", icon: "🐦", color: "text-green-600 dark:text-green-300", bg: "from-green-100/60 to-emerald-100/60 dark:from-green-900/30 dark:to-emerald-900/30", border: "border-green-200/60" },
  { id: "waterfall" as SoundType, label: "Waterfall", desc: "Cascading water", icon: "💧", color: "text-cyan-600 dark:text-cyan-300", bg: "from-cyan-100/60 to-teal-100/60 dark:from-cyan-900/30 dark:to-teal-900/30", border: "border-cyan-200/60" },
  { id: "campfire" as SoundType, label: "Campfire", desc: "Crackling warm fire", icon: "🔥", color: "text-orange-600 dark:text-orange-300", bg: "from-orange-100/60 to-amber-100/60 dark:from-orange-900/30 dark:to-amber-900/30", border: "border-orange-200/60" },
  { id: "thunderstorm" as SoundType, label: "Thunderstorm", desc: "Rain + distant thunder", icon: "⛈️", color: "text-indigo-600 dark:text-indigo-300", bg: "from-indigo-100/60 to-slate-100/60 dark:from-indigo-900/30 dark:to-slate-900/30", border: "border-indigo-200/60" },
  { id: "wind" as SoundType, label: "Wind", desc: "Breeze through trees", icon: "🍃", color: "text-teal-600 dark:text-teal-300", bg: "from-teal-100/60 to-green-100/60 dark:from-teal-900/30 dark:to-green-900/30", border: "border-teal-200/60" },
  { id: "night" as SoundType, label: "Night Ambience", desc: "Crickets and night sounds", icon: "🌙", color: "text-violet-600 dark:text-violet-300", bg: "from-indigo-100/60 to-violet-100/60 dark:from-indigo-900/30 dark:to-violet-900/30", border: "border-violet-200/60" },
  { id: "lofi" as SoundType, label: "Lo-fi Chill", desc: "Chill lo-fi beats", icon: "🎧", color: "text-pink-600 dark:text-pink-300", bg: "from-pink-100/60 to-fuchsia-100/60 dark:from-pink-900/30 dark:to-fuchsia-900/30", border: "border-pink-200/60" },
  { id: "meditation" as SoundType, label: "Meditation Music", desc: "Healing solfeggio tones", icon: "🔔", color: "text-amber-600 dark:text-amber-300", bg: "from-amber-100/60 to-yellow-100/60 dark:from-amber-900/30 dark:to-yellow-900/30", border: "border-amber-200/60" },
];

export default function Sounds() {
  const [playing, setPlaying] = useState<Record<string, boolean>>({});
  const [volumes, setVolumes] = useState<Record<string, number>>({});
  const [expanded, setExpanded] = useState<string | null>(null);
  const [favorites, setFavorites] = useLocalStorage<string[]>("zs-sound-favs", []);

  function toggleSound(id: SoundType) {
    if (playing[id]) { audioService.stop(id); setPlaying(p => ({ ...p, [id]: false })); }
    else { audioService.play(id, volumes[id] ?? 0.5); setPlaying(p => ({ ...p, [id]: true })); }
  }

  function handleVolume(id: SoundType, vol: number) {
    setVolumes(v => ({ ...v, [id]: vol }));
    audioService.setVolume(id, vol);
  }

  const activeCount = Object.values(playing).filter(Boolean).length;

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground">Nature Sounds</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Layer sounds to build your perfect soundscape. 🎵</p>
        </motion.div>

        <AnimatePresence>
          {activeCount > 0 && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="glass rounded-2xl p-4 border border-primary/25 mb-6 bg-gradient-to-r from-primary/10 to-accent/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-0.5 items-end h-5">
                    {[1,2,3,4,5].map(i => (
                      <motion.div key={i} className="w-1 bg-primary rounded-full"
                        animate={{ scaleY: [0.3, 1, 0.4, 0.9, 0.2][i-1] }}
                        transition={{ repeat: Infinity, duration: 0.5 + i * 0.12, ease: "easeInOut", repeatType: "reverse" }}
                        style={{ height: "100%", transformOrigin: "bottom", originY: 1 }} />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-primary font-sans">{activeCount} sound{activeCount > 1 ? "s" : ""} playing</span>
                </div>
                <button onClick={() => { audioService.stopAll(); setPlaying({}); }}
                  className="text-xs text-muted-foreground hover:text-foreground font-sans transition-colors">Stop all</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sounds.map((s, i) => {
            const isPlaying = playing[s.id] || false;
            const vol = volumes[s.id] ?? 0.5;
            const isFav = favorites.includes(s.id);
            const isExpanded = expanded === s.id;
            return (
              <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className={`glass rounded-2xl border ${s.border} bg-gradient-to-br ${s.bg} overflow-hidden ${isPlaying ? "ring-1 ring-primary/30" : ""}`}>
                <div className="p-4 cursor-pointer" onClick={() => setExpanded(isExpanded ? null : s.id)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl relative">
                        {s.icon}
                        {isPlaying && <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />}
                      </span>
                      <div>
                        <p className={`text-sm font-semibold font-sans ${s.color}`}>{s.label}</p>
                        <p className="text-xs text-muted-foreground font-sans">{s.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button onClick={e => { e.stopPropagation(); setFavorites(prev => prev.includes(s.id) ? prev.filter(f => f !== s.id) : [...prev, s.id]); }}
                        className={`p-1.5 rounded-full transition-colors ${isFav ? "text-rose-500" : "text-muted-foreground/30 hover:text-rose-400"}`}>
                        <Heart size={12} fill={isFav ? "currentColor" : "none"} />
                      </button>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        onClick={e => { e.stopPropagation(); toggleSound(s.id); }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${isPlaying ? "bg-primary text-white shadow-md" : "bg-muted/60 text-muted-foreground hover:bg-muted"}`}>
                        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                      </motion.button>
                    </div>
                  </div>
                </div>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border/30">
                      <div className="px-4 py-3 flex items-center gap-3">
                        <Volume2 size={13} className="text-muted-foreground flex-shrink-0" />
                        <input type="range" min={0} max={1} step={0.05} value={vol}
                          onChange={e => handleVolume(s.id, parseFloat(e.target.value))}
                          className="flex-1 h-1.5 rounded-full appearance-none bg-muted cursor-pointer accent-primary" />
                        <span className="text-xs text-muted-foreground font-sans w-7">{Math.round(vol * 100)}%</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6 font-sans">Tap any card to adjust volume. All sounds are generated locally — no downloads. 🎧</p>
      </div>
    </div>
  );
}
