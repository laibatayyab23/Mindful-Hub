import { motion } from "framer-motion";
import { Link } from "wouter";
import { Wind, Music, Moon, BarChart2, BookOpen, Sparkles, Heart, ArrowRight, Gamepad2, Bot } from "lucide-react";

const quickLinks = [
  { path: "/mood", icon: Heart, label: "Mood", emoji: "💆", color: "from-rose-200/60 to-pink-200/60 dark:from-rose-900/30 dark:to-pink-900/30", border: "border-rose-200/60" },
  { path: "/breathe", icon: Wind, label: "Breathe", emoji: "🌬️", color: "from-emerald-200/60 to-teal-200/60 dark:from-emerald-900/30 dark:to-teal-900/30", border: "border-emerald-200/60" },
  { path: "/sounds", icon: Music, label: "Sounds", emoji: "🎵", color: "from-sky-200/60 to-blue-200/60 dark:from-sky-900/30 dark:to-blue-900/30", border: "border-sky-200/60" },
  { path: "/sleep", icon: Moon, label: "Sleep", emoji: "🌙", color: "from-indigo-200/60 to-violet-200/60 dark:from-indigo-900/30 dark:to-violet-900/30", border: "border-indigo-200/60" },
  { path: "/tracker", icon: BarChart2, label: "Tracker", emoji: "📊", color: "from-amber-200/60 to-orange-200/60 dark:from-amber-900/30 dark:to-orange-900/30", border: "border-amber-200/60" },
  { path: "/journal", icon: BookOpen, label: "Journal", emoji: "📓", color: "from-lime-200/60 to-green-200/60 dark:from-lime-900/30 dark:to-green-900/30", border: "border-lime-200/60" },
  { path: "/quotes", icon: Sparkles, label: "Quotes", emoji: "✨", color: "from-fuchsia-200/60 to-purple-200/60 dark:from-fuchsia-900/30 dark:to-purple-900/30", border: "border-fuchsia-200/60" },
  { path: "/games", icon: Gamepad2, label: "Games", emoji: "🫧", color: "from-cyan-200/60 to-sky-200/60 dark:from-cyan-900/30 dark:to-sky-900/30", border: "border-cyan-200/60" },
  { path: "/mochi", icon: Bot, label: "Mochi 🍡", emoji: "🤖", color: "from-orange-200/60 to-amber-200/60 dark:from-orange-900/30 dark:to-amber-900/30", border: "border-orange-200/60" },
];

const QUICK_MOODS = [
  { label: "😰 Anxious", path: "/mood" },
  { label: "😭 Stressed", path: "/mood" },
  { label: "😢 Sad", path: "/mood" },
  { label: "🌀 Overthinking", path: "/mood" },
  { label: "😤 Angry", path: "/mood" },
  { label: "😴 Sleepy", path: "/mood" },
  { label: "🍞 Emotionally Crispy", path: "/mood" },
  { label: "🌸 Calm", path: "/mood" },
];

const TIPS = [
  "Even 2 minutes of deep breathing can lower cortisol by 30%. 🌿",
  "The 4-7-8 method: inhale 4s, hold 7s, exhale 8s. Instant calm. ✨",
  "Gratitude journaling for 5 mins/day rewires your brain toward joy. 📓",
  "Rain sounds activate the parasympathetic nervous system. Try it! 🌧️",
  "Name your feeling out loud. It literally reduces its intensity. 💬",
];

export default function Home() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const tip = TIPS[Math.floor(Math.random() * TIPS.length)];

  return (
    <div className="min-h-screen px-4 py-8 lg:py-10 lg:px-10">
      <div className="max-w-2xl mx-auto">

        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="mb-10">
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-3 font-sans">{greeting} ✨</p>
          <h1 className="text-3xl lg:text-[2.6rem] font-serif font-bold text-foreground leading-tight mb-4">
            Your Last 2 Brain Cells<br />
            <span className="text-primary">Deserve a Vacation 🌿😭</span>
          </h1>
          <p className="text-muted-foreground text-sm font-sans leading-relaxed max-w-sm">
            A peaceful little corner of the internet for stressed students, tired humans, professional overthinkers, and people who accidentally opened 37 tabs again.
          </p>

          <motion.div
            className="mt-6 inline-block"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Link href="/breathe">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-full bg-primary text-white font-semibold text-sm font-sans shadow-lg calm-pulse"
              >
                ✨ Calm Me Now
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Did you know tip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-4 mb-8 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <span className="text-lg mt-0.5">💡</span>
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-0.5 font-sans">Did you know?</p>
              <p className="text-sm font-sans text-foreground/80 leading-relaxed">{tip}</p>
            </div>
          </div>
        </motion.div>

        {/* Feature grid */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mb-8">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 font-sans">Where would you like to go?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {quickLinks.map(({ path, label, emoji, color, border }, i) => (
              <Link key={path} href={path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.05 }}
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className={`glass rounded-2xl p-4 border ${border} bg-gradient-to-br ${color} cursor-pointer group`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{emoji}</span>
                    <ArrowRight size={13} className="text-muted-foreground/50 group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-sm font-semibold font-sans text-foreground">{label}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Quick mood check */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass rounded-2xl p-5 border border-border/50"
        >
          <p className="text-sm font-semibold font-sans text-foreground mb-1">How are you feeling right now?</p>
          <p className="text-xs text-muted-foreground font-sans mb-3">Tap your vibe → get personalized help 💚</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_MOODS.map(m => (
              <Link key={m.label} href={m.path}>
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium font-sans border border-border/50 bg-muted/40 hover:bg-muted transition-colors"
                >
                  {m.label}
                </motion.button>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
