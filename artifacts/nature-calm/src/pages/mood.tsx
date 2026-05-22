import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, Music, Sparkles, ArrowLeft, Heart } from "lucide-react";
import { Link } from "wouter";

interface MoodData {
  label: string;
  emoji: string;
  color: string;
  border: string;
  bg: string;
  glow: string;
  funnyMessage: string;
  activities: string[];
  breathing: string;
  sound: string;
  quote: string;
}

const moods: MoodData[] = [
  {
    label: "Anxiety",
    emoji: "😰",
    color: "text-violet-600 dark:text-violet-400",
    border: "border-violet-300/40",
    bg: "from-violet-100/50 to-purple-100/50 dark:from-violet-900/20 dark:to-purple-900/20",
    glow: "glow-lavender",
    funnyMessage: "Breathe bestie, the math exam is over. 📝✌️",
    activities: ["Try box breathing for 5 minutes", "Go for a gentle 10-minute walk", "Ground yourself: name 5 things you can see", "Listen to soft rain sounds", "Write down what's worrying you"],
    breathing: "4-7-8 Breathing",
    sound: "Rain",
    quote: "Anxiety is the dizziness of freedom. You are not your thoughts — you are the one watching them.",
  },
  {
    label: "Stress",
    emoji: "😭",
    color: "text-orange-600 dark:text-orange-400",
    border: "border-orange-300/40",
    bg: "from-orange-100/50 to-amber-100/50 dark:from-orange-900/20 dark:to-amber-900/20",
    glow: "",
    funnyMessage: "Your WiFi survived. You will too. 📶💪",
    activities: ["Take a 10-minute nature walk", "Progressive muscle relaxation", "Journal your stress triggers", "Listen to forest sounds", "Do gentle stretching"],
    breathing: "4-4-4 Box Breathing",
    sound: "Forest Birds",
    quote: "Almost everything will work again if you unplug it for a few minutes — including you.",
  },
  {
    label: "Sad",
    emoji: "😢",
    color: "text-blue-600 dark:text-blue-400",
    border: "border-blue-300/40",
    bg: "from-blue-100/50 to-sky-100/50 dark:from-blue-900/20 dark:to-sky-900/20",
    glow: "glow-blue",
    funnyMessage: "Even rain doesn't apologize for falling. Neither should you. 🌧️",
    activities: ["Write three things you're grateful for", "Call or text someone you love", "Watch a comforting show", "Make a warm drink and sit quietly", "Remind yourself: feelings are visitors, not residents"],
    breathing: "Anxiety Relief Breathing",
    sound: "Soft Piano",
    quote: "Tears are the silent language of grief. It's okay to feel. Feelings are meant to be felt, then released.",
  },
  {
    label: "Overthinking",
    emoji: "🧠",
    color: "text-indigo-600 dark:text-indigo-400",
    border: "border-indigo-300/40",
    bg: "from-indigo-100/50 to-blue-100/50 dark:from-indigo-900/20 dark:to-blue-900/20",
    glow: "",
    funnyMessage: "One deep breath away from barking at people. Let's not. 🐶",
    activities: ["Write out every thought — empty your mind onto paper", "Practice 4-7-8 breathing to slow the mind", "Set a 5-minute worry timer, then stop", "Meditate with ambient sounds", "Take a cold shower to reset"],
    breathing: "4-7-8 Breathing",
    sound: "Meditation Music",
    quote: "You can't think your way out of a feeling. You have to feel your way through it. Let go of the spiral.",
  },
  {
    label: "Angry",
    emoji: "😤",
    color: "text-rose-600 dark:text-rose-400",
    border: "border-rose-300/40",
    bg: "from-rose-100/50 to-red-100/50 dark:from-rose-900/20 dark:to-red-900/20",
    glow: "",
    funnyMessage: "Drink water before fighting people. Hydration is key. 💧",
    activities: ["Do vigorous exercise for 10 minutes", "Try deep belly breathing", "Write an unsent letter expressing your feelings", "Listen to waterfall sounds", "Name the emotion out loud: 'I feel angry because...'"],
    breathing: "4-4-4 Box Breathing",
    sound: "Waterfall",
    quote: "Speak when you are angry and you will make the best speech you'll ever regret. Pause. Breathe. Choose wisely.",
  },
  {
    label: "Sleepy",
    emoji: "😴",
    color: "text-sky-600 dark:text-sky-400",
    border: "border-sky-300/40",
    bg: "from-sky-100/50 to-indigo-100/50 dark:from-sky-900/20 dark:to-indigo-900/20",
    glow: "glow-blue",
    funnyMessage: "Go to sleep bestie. The emails will still be there to haunt you tomorrow. 💤",
    activities: ["Try the sleep breathing exercise", "Put on night ambience sounds", "Do a 5-minute body scan", "Darken your room and silence notifications", "Let yourself drift — you've earned it"],
    breathing: "Sleep Breathing",
    sound: "Night Ambience",
    quote: "Rest is not idleness. To lie sometimes in the grass under trees on a summer's day is by no means a waste of time.",
  },
  {
    label: "Emotionally Crispy",
    emoji: "🍞",
    color: "text-amber-600 dark:text-amber-400",
    border: "border-amber-300/40",
    bg: "from-amber-100/50 to-yellow-100/50 dark:from-amber-900/20 dark:to-yellow-900/20",
    glow: "",
    funnyMessage: "Fully toasted. Completely done. That's okay — even toast gets a second chance with butter. 🧈",
    activities: ["Do absolutely nothing for 10 minutes — intentionally", "Sit by a window and watch the world", "One thing: drink a glass of water", "Give yourself full permission to feel burnt out", "Text someone: 'I'm low today' — you deserve support"],
    breathing: "4-7-8 Breathing",
    sound: "Rain",
    quote: "Burnout is not a badge of honor. Rest is radical self-preservation. You are allowed to stop.",
  },
  {
    label: "Calm",
    emoji: "🌸",
    color: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-300/40",
    bg: "from-emerald-100/50 to-teal-100/50 dark:from-emerald-900/20 dark:to-teal-900/20",
    glow: "glow-green",
    funnyMessage: "Look at you being all peaceful and unbothered. Slay. 🌿✨",
    activities: ["Deepen your peace with a short meditation", "Write in your gratitude journal", "Listen to birds and watch the clouds", "Do a slow mindful stretch", "Share your calmness with someone who needs it"],
    breathing: "Sleep Breathing",
    sound: "Ocean Waves",
    quote: "You are at peace. This stillness is your natural state. Return here often.",
  },
];

export default function Mood() {
  const [selected, setSelected] = useState<MoodData | null>(null);

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {selected && (
            <button
              onClick={() => setSelected(null)}
              data-testid="mood-back"
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 font-sans"
            >
              <ArrowLeft size={15} /> Back to moods
            </button>
          )}
          <h2 className="text-2xl font-serif font-semibold text-foreground">How are you feeling?</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">
            {selected ? "Here's what might help right now 💚" : "Select your current vibe and we'll handle the rest."}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4"
            >
              {moods.map((mood, i) => (
                <motion.div
                  key={mood.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ scale: 1.04, y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelected(mood)}
                  data-testid={`mood-card-${mood.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`glass rounded-2xl p-5 border ${mood.border} bg-gradient-to-br ${mood.bg} cursor-pointer ${mood.glow} transition-all duration-200`}
                >
                  <div className="text-3xl mb-3">{mood.emoji}</div>
                  <p className={`text-sm font-semibold font-sans ${mood.color} leading-tight`}>{mood.label}</p>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Mood header + funny message */}
              <div className={`glass rounded-2xl p-5 border ${selected.border} bg-gradient-to-br ${selected.bg}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-4xl">{selected.emoji}</span>
                  <div>
                    <h3 className={`text-lg font-serif font-semibold ${selected.color}`}>{selected.label}</h3>
                  </div>
                </div>
                {/* Funny message */}
                <div className="bg-white/40 dark:bg-white/10 rounded-xl px-4 py-3 mb-3 border border-white/30">
                  <p className="text-sm font-sans text-foreground/85 font-medium">{selected.funnyMessage}</p>
                </div>
                <blockquote className="text-sm italic font-serif text-foreground/70 border-l-2 border-primary/40 pl-3 leading-relaxed">
                  "{selected.quote}"
                </blockquote>
              </div>

              {/* Activities */}
              <div className="glass rounded-2xl p-5 border border-border/50">
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={16} className="text-primary" />
                  <p className="text-sm font-semibold font-sans text-foreground">Calming Activities</p>
                </div>
                <ul className="space-y-2">
                  {selected.activities.map((act, i) => (
                    <motion.li
                      key={act}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-2 text-sm text-foreground/80 font-sans"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                      {act}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Recommended breathing & sound */}
              <div className="grid grid-cols-2 gap-3">
                <Link href="/breathe">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    data-testid="mood-go-breathe"
                    className="glass rounded-2xl p-4 border border-emerald-300/30 bg-gradient-to-br from-emerald-100/40 to-teal-100/40 dark:from-emerald-900/20 dark:to-teal-900/20 cursor-pointer glow-green"
                  >
                    <Wind size={18} className="text-emerald-600 dark:text-emerald-400 mb-2" />
                    <p className="text-xs text-muted-foreground font-sans mb-0.5">Try this exercise</p>
                    <p className="text-sm font-semibold text-foreground font-sans">{selected.breathing}</p>
                  </motion.div>
                </Link>
                <Link href="/sounds">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    data-testid="mood-go-sounds"
                    className="glass rounded-2xl p-4 border border-sky-300/30 bg-gradient-to-br from-sky-100/40 to-blue-100/40 dark:from-sky-900/20 dark:to-blue-900/20 cursor-pointer glow-blue"
                  >
                    <Music size={18} className="text-sky-600 dark:text-sky-400 mb-2" />
                    <p className="text-xs text-muted-foreground font-sans mb-0.5">Recommended sound</p>
                    <p className="text-sm font-semibold text-foreground font-sans">{selected.sound}</p>
                  </motion.div>
                </Link>
              </div>

              {/* Gentle reminder */}
              <div className="glass rounded-2xl p-5 border border-violet-300/30 bg-gradient-to-br from-violet-100/30 to-fuchsia-100/30 dark:from-violet-900/15 dark:to-fuchsia-900/15">
                <Sparkles size={16} className="text-violet-500 mb-2" />
                <p className="text-sm font-sans text-foreground/70 leading-relaxed">
                  Whatever you're feeling is valid. These exercises are gentle tools — not cures. Be patient and kind with yourself. 💚
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
