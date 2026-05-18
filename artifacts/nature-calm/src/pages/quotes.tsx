import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, Shuffle } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

const ALL_QUOTES = [
  { id: "1", text: "You are allowed to be both a masterpiece and a work in progress simultaneously.", author: "Sophia Bush" },
  { id: "2", text: "Almost everything will work again if you unplug it for a few minutes. Including you.", author: "Anne Lamott" },
  { id: "3", text: "Feelings are just visitors. Let them come and go.", author: "Mooji" },
  { id: "4", text: "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, annoyed, frustrated, scared, or anxious.", author: "Lori Deschene" },
  { id: "5", text: "Rest is not idleness, and to lie sometimes on the grass under trees on a summer's day is by no means a waste of time.", author: "John Lubbock" },
  { id: "6", text: "Within you there is a stillness and a sanctuary to which you can retreat at any time and be yourself.", author: "Hermann Hesse" },
  { id: "7", text: "Peace is the result of retraining your mind to process life as it is, rather than as you think it should be.", author: "Wayne Dyer" },
  { id: "8", text: "You can't stop the waves, but you can learn to surf.", author: "Jon Kabat-Zinn" },
  { id: "9", text: "Nature does not hurry, yet everything is accomplished.", author: "Lao Tzu" },
  { id: "10", text: "The present moment is the only moment available to us, and it is the door to all moments.", author: "Thich Nhat Hanh" },
  { id: "11", text: "Wherever you are, be all there.", author: "Jim Elliot" },
  { id: "12", text: "Healing is not linear. Be patient with yourself.", author: "Unknown" },
  { id: "13", text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.", author: "Oprah Winfrey" },
  { id: "14", text: "You are enough just as you are.", author: "Megan Markle" },
  { id: "15", text: "The quieter you become, the more you are able to hear.", author: "Rumi" },
  { id: "16", text: "Your calm mind is the ultimate weapon against your challenges.", author: "Bryant McGill" },
  { id: "17", text: "Self-care is not selfish. You cannot serve from an empty vessel.", author: "Eleanor Brown" },
  { id: "18", text: "Sometimes the most productive thing you can do is relax.", author: "Mark Black" },
  { id: "19", text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
  { id: "20", text: "Life is not about waiting for the storms to pass, but learning to dance in the rain.", author: "Vivian Greene" },
  { id: "21", text: "In the middle of difficulty lies opportunity. And in the middle of chaos, breathe.", author: "Albert Einstein" },
  { id: "22", text: "You are not a drop in the ocean. You are the entire ocean in a drop.", author: "Rumi" },
  { id: "23", text: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
  { id: "24", text: "The soul always knows what to do to heal itself. The challenge is to silence the mind.", author: "Caroline Myss" },
  { id: "25", text: "Growth is uncomfortable because you have never been here before.", author: "Virgil Abloh" },
];

export default function Quotes() {
  const [favorites, setFavorites] = useLocalStorage<string[]>("nc-favorite-quotes", []);
  const [showFavs, setShowFavs] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [shuffleKey, setShuffleKey] = useState(0);

  const [shuffled, setShuffled] = useState(() => [...ALL_QUOTES].sort(() => Math.random() - 0.5));

  function shuffle() {
    setShuffled([...ALL_QUOTES].sort(() => Math.random() - 0.5));
    setActiveIdx(0);
    setShuffleKey(k => k + 1);
  }

  function toggleFav(id: string) {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }

  const displayed = showFavs ? ALL_QUOTES.filter(q => favorites.includes(q.id)) : shuffled;
  const featured = displayed[activeIdx];

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-serif font-semibold text-foreground">Quotes</h2>
              <p className="text-muted-foreground text-sm mt-1 font-sans">Words that heal, calm, and inspire.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFavs(f => !f)}
                data-testid="quotes-filter-favs"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-sans border transition-all ${
                  showFavs
                    ? "bg-rose-100/60 dark:bg-rose-900/30 border-rose-300/40 text-rose-600 dark:text-rose-400"
                    : "border-border/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart size={12} />
                {showFavs ? "All" : `Favorites (${favorites.length})`}
              </button>
              {!showFavs && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95, rotate: 180 }}
                  onClick={shuffle}
                  data-testid="quotes-shuffle"
                  className="p-2 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-border transition-all"
                >
                  <Shuffle size={14} />
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Featured quote */}
        {featured ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${shuffleKey}-${activeIdx}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="glass rounded-3xl p-7 border border-violet-300/25 bg-gradient-to-br from-violet-50/50 to-fuchsia-50/50 dark:from-violet-900/20 dark:to-fuchsia-900/20 mb-6 relative glow-lavender"
            >
              <Sparkles size={18} className="text-violet-400 mb-4" />
              <blockquote className="text-xl font-serif italic text-foreground/85 leading-relaxed mb-4">
                "{featured.text}"
              </blockquote>
              <p className="text-sm text-muted-foreground font-sans">— {featured.author}</p>
              <button
                onClick={() => toggleFav(featured.id)}
                data-testid={`quote-fav-featured`}
                className={`absolute top-5 right-5 p-2 rounded-full transition-all ${
                  favorites.includes(featured.id)
                    ? "text-rose-500 bg-rose-100/60 dark:bg-rose-900/30"
                    : "text-muted-foreground hover:text-rose-400 hover:bg-rose-50/50 dark:hover:bg-rose-900/20"
                }`}
              >
                <Heart size={16} fill={favorites.includes(featured.id) ? "currentColor" : "none"} />
              </button>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="glass rounded-2xl p-8 border border-border/50 text-center mb-6">
            <Heart size={28} className="mx-auto mb-3 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground font-sans">No favorites yet. Heart any quote to save it here.</p>
          </div>
        )}

        {/* All quotes list */}
        <div className="space-y-3">
          {displayed.map((quote, i) => (
            <motion.div
              key={quote.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`glass rounded-2xl p-4 border transition-all cursor-pointer ${
                activeIdx === i
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/40 hover:border-border"
              }`}
              onClick={() => setActiveIdx(i)}
              data-testid={`quote-item-${quote.id}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-serif italic text-foreground/80 leading-relaxed mb-1">
                    "{quote.text}"
                  </p>
                  <p className="text-xs text-muted-foreground font-sans">— {quote.author}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFav(quote.id); }}
                  data-testid={`quote-fav-${quote.id}`}
                  className={`p-1.5 rounded-full flex-shrink-0 transition-all ${
                    favorites.includes(quote.id)
                      ? "text-rose-500"
                      : "text-muted-foreground/40 hover:text-rose-400"
                  }`}
                >
                  <Heart size={13} fill={favorites.includes(quote.id) ? "currentColor" : "none"} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
