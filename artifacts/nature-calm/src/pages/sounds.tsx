import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, Heart } from "lucide-react";
import { audioService, SoundType } from "@/lib/audio";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface SoundCard {
  id: SoundType;
  label: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
  border: string;
}

const sounds: SoundCard[] = [
  { id: "rain", label: "Rain", description: "Soft rainfall on leaves", icon: "🌧️", color: "text-slate-600 dark:text-slate-300", bg: "from-slate-100/50 to-blue-100/50 dark:from-slate-900/30 dark:to-blue-900/30", border: "border-slate-300/40" },
  { id: "ocean", label: "Ocean Waves", description: "Gentle waves on shore", icon: "🌊", color: "text-sky-600 dark:text-sky-300", bg: "from-sky-100/50 to-cyan-100/50 dark:from-sky-900/30 dark:to-cyan-900/30", border: "border-sky-300/40" },
  { id: "birds", label: "Forest Birds", description: "Morning birdsong", icon: "🐦", color: "text-green-600 dark:text-green-300", bg: "from-green-100/50 to-emerald-100/50 dark:from-green-900/30 dark:to-emerald-900/30", border: "border-green-300/40" },
  { id: "waterfall", label: "Waterfall", description: "Cascading water flow", icon: "💧", color: "text-cyan-600 dark:text-cyan-300", bg: "from-cyan-100/50 to-teal-100/50 dark:from-cyan-900/30 dark:to-teal-900/30", border: "border-cyan-300/40" },
  { id: "campfire", label: "Campfire", description: "Crackling warm fire", icon: "🔥", color: "text-orange-600 dark:text-orange-300", bg: "from-orange-100/50 to-amber-100/50 dark:from-orange-900/30 dark:to-amber-900/30", border: "border-orange-300/40" },
  { id: "thunderstorm", label: "Thunderstorm", description: "Rain with distant thunder", icon: "⛈️", color: "text-indigo-600 dark:text-indigo-300", bg: "from-indigo-100/50 to-slate-100/50 dark:from-indigo-900/30 dark:to-slate-900/30", border: "border-indigo-300/40" },
  { id: "wind", label: "Wind", description: "Soft breeze through trees", icon: "🍃", color: "text-teal-600 dark:text-teal-300", bg: "from-teal-100/50 to-green-100/50 dark:from-teal-900/30 dark:to-green-900/30", border: "border-teal-300/40" },
  { id: "night", label: "Night Ambience", description: "Crickets and night sounds", icon: "🌙", color: "text-violet-600 dark:text-violet-300", bg: "from-indigo-100/50 to-violet-100/50 dark:from-indigo-900/30 dark:to-violet-900/30", border: "border-indigo-300/40" },
  { id: "piano", label: "Soft Piano", description: "Gentle piano melodies", icon: "🎹", color: "text-violet-600 dark:text-violet-300", bg: "from-violet-100/50 to-purple-100/50 dark:from-violet-900/30 dark:to-purple-900/30", border: "border-violet-300/40" },
  { id: "meditation", label: "Meditation", description: "Healing solfeggio tones", icon: "🔔", color: "text-amber-600 dark:text-amber-300", bg: "from-amber-100/50 to-orange-100/50 dark:from-amber-900/30 dark:to-orange-900/30", border: "border-amber-300/40" },
];

export default function Sounds() {
  const [playing, setPlaying] = useState<Record<string, boolean>>({});
  const [volumes, setVolumes] = useState<Record<string, number>>({});
  const [expanded, setExpanded] = useState<string | null>(null);
  const [favorites, setFavorites] = useLocalStorage<string[]>("nc-sound-favs", []);

  function toggleSound(id: SoundType) {
    if (playing[id]) {
      audioService.stop(id);
      setPlaying(p => ({ ...p, [id]: false }));
    } else {
      const vol = volumes[id] ?? 0.5;
      audioService.play(id, vol);
      setPlaying(p => ({ ...p, [id]: true }));
    }
  }

  function handleVolume(id: SoundType, vol: number) {
    setVolumes(v => ({ ...v, [id]: vol }));
    audioService.setVolume(id, vol);
  }

  function toggleFav(id: string) {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }

  const activeCount = Object.values(playing).filter(Boolean).length;

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-serif font-semibold text-foreground">Nature Sounds</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Mix and layer sounds to create your perfect soundscape. 🎵</p>
        </motion.div>

        {/* Now playing bar with visualizer */}
        <AnimatePresence>
          {activeCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass rounded-2xl p-4 border border-primary/25 mb-6 bg-gradient-to-r from-primary/10 to-accent/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Audio visualizer bars */}
                  <div className="flex gap-0.5 items-end h-5">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <motion.div
                        key={i}
                        className="w-1 bg-primary rounded-full"
                        animate={{ scaleY: [0.3, 1, 0.5, 0.8, 0.2, 1, 0.6][i % 7] }}
                        transition={{ repeat: Infinity, duration: 0.6 + i * 0.12, ease: "easeInOut", repeatType: "reverse" }}
                        style={{ height: "100%", transformOrigin: "bottom", originY: 1 }}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-primary font-sans">
                    {activeCount} sound{activeCount > 1 ? "s" : ""} playing
                  </span>
                </div>
                <button
                  onClick={() => { audioService.stopAll(); setPlaying({}); }}
                  data-testid="sounds-stop-all"
                  className="text-xs text-muted-foreground hover:text-foreground font-sans transition-colors"
                >
                  Stop all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sound cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {sounds.map((sound, i) => {
            const isPlaying = playing[sound.id] || false;
            const vol = volumes[sound.id] ?? 0.5;
            const isExpanded = expanded === sound.id;
            const isFav = favorites.includes(sound.id);

            return (
              <motion.div
                key={sound.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className={`glass rounded-2xl border ${sound.border} bg-gradient-to-br ${sound.bg} overflow-hidden transition-all duration-200 ${isPlaying ? "ring-1 ring-primary/30" : ""}`}
              >
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => setExpanded(isExpanded ? null : sound.id)}
                  data-testid={`sound-card-${sound.id}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl relative">
                        {sound.icon}
                        {isPlaying && (
                          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />
                        )}
                      </div>
                      <div>
                        <p className={`text-sm font-semibold font-sans ${sound.color}`}>{sound.label}</p>
                        <p className="text-xs text-muted-foreground font-sans">{sound.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleFav(sound.id); }}
                        data-testid={`sound-fav-${sound.id}`}
                        className={`p-1.5 rounded-full transition-colors ${isFav ? "text-rose-500" : "text-muted-foreground/40 hover:text-rose-400"}`}
                      >
                        <Heart size={13} fill={isFav ? "currentColor" : "none"} />
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => { e.stopPropagation(); toggleSound(sound.id); }}
                        data-testid={`sound-toggle-${sound.id}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isPlaying
                            ? "bg-primary text-white shadow-md"
                            : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                      </motion.button>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border/30"
                    >
                      <div className="px-4 py-3 flex items-center gap-3">
                        <Volume2 size={14} className="text-muted-foreground flex-shrink-0" />
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={vol}
                          onChange={e => handleVolume(sound.id, parseFloat(e.target.value))}
                          data-testid={`sound-volume-${sound.id}`}
                          className="flex-1 h-1.5 rounded-full appearance-none bg-muted cursor-pointer accent-primary"
                        />
                        <span className="text-xs text-muted-foreground font-sans w-7">{Math.round(vol * 100)}%</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-muted-foreground mt-8 font-sans"
        >
          Tap any card to expand the volume control. All sounds are generated locally — no downloads needed. 🎧
        </motion.p>
      </div>
    </div>
  );
}
