import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wind, Music, Sparkles, ArrowLeft, Heart } from "lucide-react";
import { Link } from "wouter";

interface MoodData {
  label: string; emoji: string; color: string; border: string; bg: string;
  funnyMessage: string; activities: string[]; breathing: string; sound: string; quote: string;
}

const moods: MoodData[] = [
  {
    label: "Anxiety", emoji: "😰",
    color: "text-violet-600 dark:text-violet-400", border: "border-violet-200/60", bg: "from-violet-100/60 to-purple-100/60 dark:from-violet-900/25 dark:to-purple-900/25",
    funnyMessage: "Breathe bestie, the math exam is OVER. 📝✌️",
    activities: ["Box breathing for 5 minutes", "Ground yourself: name 5 things you see right now", "Put on soft rain sounds and close your eyes", "Write out every worry — then close the notebook", "Gentle 10-minute walk outside"],
    breathing: "4-7-8 Breathing", sound: "Rain",
    quote: "You are not your thoughts. You are the one watching them. Breathe."
  },
  {
    label: "Stress", emoji: "😭",
    color: "text-orange-600 dark:text-orange-400", border: "border-orange-200/60", bg: "from-orange-100/60 to-amber-100/60 dark:from-orange-900/25 dark:to-amber-900/25",
    funnyMessage: "Your WiFi survived. You will too. 📶💪",
    activities: ["Progressive muscle relaxation (tense + release each muscle)", "Journal your stress triggers", "Listen to forest birds", "Gentle neck stretches", "Do ONE thing on your list, then celebrate it"],
    breathing: "4-4-4 Box Breathing", sound: "Forest Birds",
    quote: "Almost everything will work again if you unplug for a few minutes. Including you."
  },
  {
    label: "Sad", emoji: "😢",
    color: "text-blue-600 dark:text-blue-400", border: "border-blue-200/60", bg: "from-blue-100/60 to-sky-100/60 dark:from-blue-900/25 dark:to-sky-900/25",
    funnyMessage: "Even rain doesn't apologize for falling. Neither should you. 🌧️",
    activities: ["Write 3 things you're grateful for — even tiny ones", "Text someone you love right now", "Make yourself a warm drink", "Watch something comforting", "Let yourself cry — it's literally detoxing"],
    breathing: "Calm Breathing", sound: "Soft Lo-fi",
    quote: "Feelings are visitors. Let them come, let them teach you, let them go."
  },
  {
    label: "Overthinking", emoji: "🧠",
    color: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-200/60", bg: "from-indigo-100/60 to-blue-100/60 dark:from-indigo-900/25 dark:to-blue-900/25",
    funnyMessage: "One deep breath away from barking at people. Let's not. 🐶",
    activities: ["Brain dump: write EVERY thought down, empty your head", "Set a 10-minute worry timer — then stop", "Cold water on your face to reset", "4-7-8 breathing to slow the spiral", "Put on meditation music and just exist"],
    breathing: "4-7-8 Breathing", sound: "Meditation",
    quote: "You can't think your way out of a feeling. Feel your way through it."
  },
  {
    label: "Angry", emoji: "😤",
    color: "text-rose-600 dark:text-rose-400", border: "border-rose-200/60", bg: "from-rose-100/60 to-red-100/60 dark:from-rose-900/25 dark:to-red-900/25",
    funnyMessage: "Drink water before fighting people. Hydration is key. 💧",
    activities: ["10 jumping jacks RIGHT NOW to burn it off", "Write an unsent letter — say everything", "Deep belly breathing: in through nose, out through mouth", "Listen to waterfall sounds", "Walk outside — moving body = calmer mind"],
    breathing: "4-4-4 Box Breathing", sound: "Waterfall",
    quote: "Speak when you're calm. Silence when you're angry. That's wisdom."
  },
  {
    label: "Sleepy", emoji: "😴",
    color: "text-sky-600 dark:text-sky-400", border: "border-sky-200/60", bg: "from-sky-100/60 to-indigo-100/60 dark:from-sky-900/25 dark:to-indigo-900/25",
    funnyMessage: "Go to sleep bestie. The emails will haunt you tomorrow anyway. 💤",
    activities: ["Sleep breathing exercise for 5 minutes", "Put on night ambience sounds", "Darkness + phone down = sleep unlocked", "5-minute body scan to relax all muscles", "You earned this rest. Sleep."],
    breathing: "Sleep Breathing", sound: "Night Ambience",
    quote: "Rest is not a reward for finishing. Rest is how you finish well."
  },
  {
    label: "Emotionally Crispy", emoji: "🍞",
    color: "text-amber-600 dark:text-amber-400", border: "border-amber-200/60", bg: "from-amber-100/60 to-yellow-100/60 dark:from-amber-900/25 dark:to-yellow-900/25",
    funnyMessage: "Fully toasted. Completely done. Even toast gets a second chance with butter. 🧈",
    activities: ["Do NOTHING for 10 minutes — intentionally", "One task: drink a glass of water", "Sit by a window and watch outside", "Give yourself permission to feel burnt out", "Text someone 'I'm low today' — you deserve support"],
    breathing: "4-7-8 Breathing", sound: "Rain",
    quote: "Burnout is not a badge of honor. Rest is radical self-preservation."
  },
  {
    label: "Calm", emoji: "🌸",
    color: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-200/60", bg: "from-emerald-100/60 to-teal-100/60 dark:from-emerald-900/25 dark:to-teal-900/25",
    funnyMessage: "Look at you being all peaceful and unbothered. Absolute slay. 🌿✨",
    activities: ["Deepen your peace with a short meditation", "Write in your gratitude journal", "Do a slow mindful stretch", "Listen to ocean waves", "Share your calm with someone who needs it"],
    breathing: "Sleep Breathing", sound: "Ocean Waves",
    quote: "You are at peace. This stillness is your natural state. Return here often."
  },
];

export default function Mood() {
  const [selected, setSelected] = useState<MoodData | null>(null);

  return (
    <div className="min-h-screen px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          {selected && (
            <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 font-sans transition-colors">
              <ArrowLeft size={15} /> Back to moods
            </button>
          )}
          <h2 className="text-2xl font-serif font-bold text-foreground">How are you feeling?</h2>
          <p className="text-muted-foreground text-sm mt-1 font-sans">Select your vibe and get personalized help. 💚</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!selected ? (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {moods.map((mood, i) => (
                <motion.div key={mood.label}
                  initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
                  onClick={() => setSelected(mood)}
                  className={`glass rounded-2xl p-4 border ${mood.border} bg-gradient-to-br ${mood.bg} cursor-pointer text-center transition-all`}
                >
                  <div className="text-3xl mb-2">{mood.emoji}</div>
                  <p className={`text-xs font-semibold font-sans ${mood.color} leading-tight`}>{mood.label}</p>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div key="detail" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className={`glass rounded-2xl p-5 border ${selected.border} bg-gradient-to-br ${selected.bg}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{selected.emoji}</span>
                  <div>
                    <h3 className={`text-xl font-serif font-bold ${selected.color}`}>{selected.label}</h3>
                    <p className="text-xs text-muted-foreground font-sans">Here's what might help 💚</p>
                  </div>
                </div>
                <div className="bg-white/50 dark:bg-white/10 rounded-xl px-4 py-3 mb-4 border border-white/40">
                  <p className="text-sm font-sans font-medium text-foreground/85">{selected.funnyMessage}</p>
                </div>
                <blockquote className="text-sm italic font-serif text-foreground/70 border-l-2 border-primary/40 pl-3 leading-relaxed">
                  "{selected.quote}"
                </blockquote>
              </div>

              <div className="glass rounded-2xl p-5 border border-border/40">
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={15} className="text-primary" />
                  <p className="text-sm font-semibold font-sans text-foreground">Calming Activities</p>
                </div>
                <ul className="space-y-2">
                  {selected.activities.map((act, i) => (
                    <motion.li key={act} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                      className="flex items-start gap-2 text-sm text-foreground/80 font-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />{act}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link href="/breathe">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="glass rounded-2xl p-4 border border-emerald-200/60 bg-gradient-to-br from-emerald-100/50 to-teal-100/50 dark:from-emerald-900/20 dark:to-teal-900/20 cursor-pointer glow-green">
                    <Wind size={18} className="text-emerald-600 dark:text-emerald-400 mb-2" />
                    <p className="text-xs text-muted-foreground font-sans mb-0.5">Try this</p>
                    <p className="text-sm font-semibold font-sans text-foreground">{selected.breathing}</p>
                  </motion.div>
                </Link>
                <Link href="/sounds">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    className="glass rounded-2xl p-4 border border-sky-200/60 bg-gradient-to-br from-sky-100/50 to-blue-100/50 dark:from-sky-900/20 dark:to-blue-900/20 cursor-pointer glow-blue">
                    <Music size={18} className="text-sky-600 dark:text-sky-400 mb-2" />
                    <p className="text-xs text-muted-foreground font-sans mb-0.5">Play this sound</p>
                    <p className="text-sm font-semibold font-sans text-foreground">{selected.sound}</p>
                  </motion.div>
                </Link>
              </div>

              <div className="glass rounded-2xl p-4 border border-violet-200/50 bg-gradient-to-br from-violet-100/30 to-fuchsia-100/30 dark:from-violet-900/15 dark:to-fuchsia-900/15">
                <Sparkles size={15} className="text-violet-500 mb-2" />
                <p className="text-sm font-sans text-foreground/70 leading-relaxed">
                  Whatever you're feeling is valid. These are gentle tools, not cures. Be patient and kind with yourself. 💚
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
