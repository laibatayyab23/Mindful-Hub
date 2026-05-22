import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Shuffle, Sparkles } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

const ALL_QUOTES = [
  { id: "1", text: "You are allowed to be both a masterpiece and a work in progress simultaneously.", author: "Sophia Bush" },
  { id: "2", text: "Almost everything will work again if you unplug it for a few minutes. Including you.", author: "Anne Lamott" },
  { id: "3", text: "Feelings are just visitors. Let them come and go.", author: "Mooji" },
  { id: "4", text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.", author: "Oprah Winfrey" },
  { id: "5", text: "Within you there is a stillness and a sanctuary to which you can retreat at any time.", author: "Hermann Hesse" },
  { id: "6", text: "Peace is the result of retraining your mind to process life as it is, rather than as you think it should be.", author: "Wayne Dyer" },
  { id: "7", text: "You can't stop the waves, but you can learn to surf.", author: "Jon Kabat-Zinn" },
  { id: "8", text: "Nature does not hurry, yet everything is accomplished.", author: "Lao Tzu" },
  { id: "9", text: "The present moment is the only moment available to us, and it is the door to all moments.", author: "Thich Nhat Hanh" },
  { id: "10", text: "Healing is not linear. Be patient with yourself.", author: "Unknown" },
  { id: "11", text: "The quieter you become, the more you are able to hear.", author: "Rumi" },
  { id: "12", text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
  { id: "13", text: "Self-care is not selfish. You cannot serve from an empty vessel.", author: "Eleanor Brown" },
  { id: "14", text: "Sometimes the most productive thing you can do is relax.", author: "Mark Black" },
  { id: "15", text: "Growth is uncomfortable because you've never been here before.", author: "Virgil Abloh" },
  { id: "16", text: "You are not a drop in the ocean. You are the entire ocean in a drop.", author: "Rumi" },
  { id: "17", text: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
  { id: "18", text: "The soul always knows what to do to heal itself. The challenge is to silence the mind.", author: "Caroline Myss" },
  { id: "19", text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
  { id: "20", text: "You have survived every single one of your bad days so far.", author: "Unknown" },
  { id: "21", text: "Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.", author: "Max Ehrmann" },
  { id: "22", text: "One small crack does not mean that you are broken. It means that you were put to the test.", author: "Linda Poindexter" },
  { id: "23", text: "Rest is not idle, and to lie sometimes on the grass under trees on a summer's day is by no means a waste of time.", author: "John Lubbock" },
  { id: "24", text: "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, scared, or anxious.", author: "Lori Deschene" },
  { id: "25", text: "Burnout is not a badge of honor. Rest is radical self-preservation.", author: "Unknown" },
];

export default function Quotes() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("zs-fav-quotes", []);
  const [showFavs, setShowFavs] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [shuffled, setShuffled] = useState(() => [...ALL_QUOTES].sort(() => Math.random() - 0.5));

  function shuffle() { setShuffled([...ALL_QUOTES].sort(() => Math.random() - 0.5)); setActiveIdx(0); setShuffleKey(k => k + 1); }
  function toggleFav(id: string) { setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]); }

  const displayed = showFavs ? ALL_QUOTES.filter(q => favorites.includes(q.id)) : shuffled;
  const featured = displayed[activeIdx];

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-foreground">Healing Quotes</h2>
            <p className="text-muted-foreground text-sm mt-1 font-sans">Words that comfort, inspire, and ground you. ✨</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowFavs(f => !f)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-sans border transition-all ${showFavs ? "bg-rose-100/60 dark:bg-rose-900/30 border-rose-200/60 text-rose-600 dark:text-rose-400" : "border-border/50 text-muted-foreground hover:text-foreground"}`}>
              <Heart size={11} />
              {showFavs ? "All" : `♡ ${favorites.length}`}
            </button>
            {!showFavs && (
              <motion.button whileTap={{ scale: 0.9, rotate: 180 }} onClick={shuffle}
                className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-foreground transition-all">
                <Shuffle size={13} />
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Featured */}
        {featured ? (
          <AnimatePresence mode="wait">
            <motion.div key={`${shuffleKey}-${activeIdx}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
              className="glass rounded-3xl p-7 border border-violet-200/50 bg-gradient-to-br from-violet-50/60 to-fuchsia-50/60 dark:from-violet-900/20 dark:to-fuchsia-900/20 mb-5 relative glow-purple">
              <Sparkles size={17} className="text-violet-400 mb-3" />
              <blockquote className="text-xl font-serif italic text-foreground/85 leading-relaxed mb-4">"{featured.text}"</blockquote>
              <p className="text-sm text-muted-foreground font-sans">— {featured.author}</p>
              <button onClick={() => toggleFav(featured.id)}
                className={`absolute top-5 right-5 p-2 rounded-full transition-all ${favorites.includes(featured.id) ? "text-rose-500 bg-rose-100/60 dark:bg-rose-900/30" : "text-muted-foreground/30 hover:text-rose-400 hover:bg-rose-50/50"}`}>
                <Heart size={15} fill={favorites.includes(featured.id) ? "currentColor" : "none"} />
              </button>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="glass rounded-2xl p-8 border border-border/40 text-center mb-5">
            <Heart size={24} className="mx-auto mb-2 text-muted-foreground/20" />
            <p className="text-sm text-muted-foreground font-sans">No favorites yet. Heart a quote to save it here.</p>
          </div>
        )}

        {/* List */}
        <div className="space-y-2.5">
          {displayed.map((q, i) => (
            <motion.div key={q.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              onClick={() => setActiveIdx(i)}
              className={`glass rounded-2xl p-4 border cursor-pointer transition-all ${activeIdx === i ? "border-primary/30 bg-primary/5" : "border-border/30 hover:border-border/60"}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-serif italic text-foreground/80 leading-relaxed mb-1">"{q.text}"</p>
                  <p className="text-xs text-muted-foreground font-sans">— {q.author}</p>
                </div>
                <button onClick={e => { e.stopPropagation(); toggleFav(q.id); }}
                  className={`p-1 flex-shrink-0 transition-colors ${favorites.includes(q.id) ? "text-rose-500" : "text-muted-foreground/25 hover:text-rose-400"}`}>
                  <Heart size={12} fill={favorites.includes(q.id) ? "currentColor" : "none"} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
