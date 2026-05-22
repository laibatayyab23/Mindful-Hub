import { motion } from "framer-motion";
import { Link } from "wouter";
import { Wind, Music, Moon, BarChart2, BookOpen, Sparkles, Heart, ArrowRight, Gamepad2, Bot } from "lucide-react";
import NatureBg from "@/components/nature-bg";

const quickLinks = [
  { path: "/breathe", icon: Wind, label: "Breathe", color: "from-emerald-400/20 to-teal-400/20", border: "border-emerald-300/30", glow: "glow-green" },
  { path: "/sounds", icon: Music, label: "Sounds", color: "from-sky-400/20 to-blue-400/20", border: "border-sky-300/30", glow: "glow-blue" },
  { path: "/mood", icon: Heart, label: "Mood", color: "from-rose-400/20 to-pink-400/20", border: "border-rose-300/30", glow: "" },
  { path: "/sleep", icon: Moon, label: "Sleep", color: "from-violet-400/20 to-purple-400/20", border: "border-violet-300/30", glow: "glow-lavender" },
  { path: "/tracker", icon: BarChart2, label: "Tracker", color: "from-amber-400/20 to-orange-400/20", border: "border-amber-300/30", glow: "" },
  { path: "/journal", icon: BookOpen, label: "Journal", color: "from-green-400/20 to-emerald-400/20", border: "border-green-300/30", glow: "" },
  { path: "/quotes", icon: Sparkles, label: "Quotes", color: "from-fuchsia-400/20 to-purple-400/20", border: "border-fuchsia-300/30", glow: "glow-lavender" },
  { path: "/games", icon: Gamepad2, label: "Games", color: "from-pink-400/20 to-rose-400/20", border: "border-pink-300/30", glow: "" },
  { path: "/mochi", icon: Bot, label: "Mochi 🍡", color: "from-orange-400/20 to-amber-400/20", border: "border-orange-300/30", glow: "" },
];

const tips = [
  "Breathing slowly for 2 minutes can reduce cortisol by up to 30%.",
  "Spending time in nature — even virtually — lowers heart rate and blood pressure.",
  "Journaling for 5 minutes daily can significantly improve emotional wellbeing.",
  "The sound of rain activates the parasympathetic nervous system, promoting calm.",
  "Gratitude journaling rewires the brain toward positivity over time.",
  "The 4-7-8 breathing technique was designed to promote instant relaxation.",
];

export default function Home() {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const tip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="relative min-h-screen px-4 py-8 lg:py-10 lg:px-8 overflow-hidden">
      <NatureBg />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Funny hero header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          <p className="text-muted-foreground text-xs font-sans tracking-widest uppercase mb-3">{timeGreeting} ✨</p>
          <h1 className="text-3xl lg:text-4xl font-serif font-bold text-foreground leading-tight mb-3">
            Your Last 2 Brain Cells<br />
            <span className="text-primary">Deserve a Vacation 🌿😭</span>
          </h1>
          <p className="text-muted-foreground text-sm font-sans leading-relaxed max-w-md">
            A peaceful little corner of the internet for stressed students, tired humans, professional overthinkers, and people who accidentally opened 37 tabs again.
          </p>

          {/* Calm Me Now button */}
          <motion.div
            className="mt-6"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            <Link href="/breathe">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 rounded-full bg-primary text-white font-semibold text-sm font-sans shadow-lg glow-green transition-all"
                style={{ boxShadow: "0 0 24px rgba(100,160,110,0.4), 0 4px 16px rgba(0,0,0,0.15)" }}
              >
                ✨ Calm Me Now
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Wellness tip card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass rounded-2xl p-4 mb-8 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles size={13} className="text-primary" />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary tracking-wide uppercase mb-1 font-sans">Did you know?</p>
              <p className="text-sm text-foreground/80 font-sans leading-relaxed">{tip}</p>
            </div>
          </div>
        </motion.div>

        {/* Quick access grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 font-sans">Where would you like to go?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {quickLinks.map(({ path, icon: Icon, label, color, border, glow }, i) => (
              <Link key={path} href={path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.35 + i * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid={`home-quick-${label.toLowerCase().replace(/[^a-z]/g, "")}`}
                  className={`glass rounded-2xl p-4 border ${border} bg-gradient-to-br ${color} cursor-pointer group transition-all duration-200 ${glow}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-xl bg-white/30 dark:bg-white/10 flex items-center justify-center">
                      <Icon size={16} className="text-foreground/70 group-hover:text-foreground transition-colors" />
                    </div>
                    <ArrowRight size={13} className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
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
          <p className="text-sm font-semibold text-foreground mb-1 font-sans">How are you feeling right now?</p>
          <p className="text-xs text-muted-foreground font-sans mb-3">Tap your vibe and we'll help you out 💚</p>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: "😰 Anxious", path: "/mood" },
              { label: "😭 Stressed", path: "/mood" },
              { label: "😢 Sad", path: "/mood" },
              { label: "🌀 Overthinking", path: "/mood" },
              { label: "😤 Angry", path: "/mood" },
              { label: "😴 Sleepy", path: "/mood" },
              { label: "🍞 Crispy", path: "/mood" },
              { label: "😌 Calm", path: "/mood" },
            ].map(m => (
              <Link key={m.label} href={m.path}>
                <motion.button
                  whileTap={{ scale: 0.93 }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium font-sans border border-border/50 bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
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
