import { motion } from "framer-motion";
import { Link } from "wouter";
import { Wind, Music, Moon, BarChart2, BookOpen, Sparkles, Heart, ArrowRight } from "lucide-react";
import NatureBg from "@/components/nature-bg";

const quickLinks = [
  { path: "/breathe", icon: Wind, label: "Breathe", color: "from-emerald-400/20 to-teal-400/20", border: "border-emerald-300/30", glow: "glow-green" },
  { path: "/sounds", icon: Music, label: "Sounds", color: "from-sky-400/20 to-blue-400/20", border: "border-sky-300/30", glow: "glow-blue" },
  { path: "/mood", icon: Heart, label: "Mood", color: "from-rose-400/20 to-pink-400/20", border: "border-rose-300/30", glow: "" },
  { path: "/sleep", icon: Moon, label: "Sleep", color: "from-violet-400/20 to-purple-400/20", border: "border-violet-300/30", glow: "glow-lavender" },
  { path: "/tracker", icon: BarChart2, label: "Tracker", color: "from-amber-400/20 to-orange-400/20", border: "border-amber-300/30", glow: "" },
  { path: "/journal", icon: BookOpen, label: "Journal", color: "from-green-400/20 to-emerald-400/20", border: "border-green-300/30", glow: "" },
  { path: "/quotes", icon: Sparkles, label: "Quotes", color: "from-fuchsia-400/20 to-purple-400/20", border: "border-fuchsia-300/30", glow: "glow-lavender" },
];

const greetings = [
  "Welcome back. Take a breath.",
  "A moment for yourself.",
  "You deserve this peace.",
  "Let nature calm your mind.",
  "Your sanctuary is ready.",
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
  const greeting = greetings[Math.floor(Math.random() * greetings.length)];
  const tip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="relative min-h-screen px-4 py-8 lg:py-12 lg:px-8 overflow-hidden">
      <NatureBg />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-10"
        >
          <p className="text-muted-foreground text-sm font-sans tracking-wide mb-1">{timeGreeting}</p>
          <h1 className="text-3xl lg:text-4xl font-serif font-semibold text-foreground leading-tight">
            {greeting}
          </h1>
          <p className="mt-2 text-muted-foreground text-base font-sans">
            Nature Calm is your personal space for stillness.
          </p>
        </motion.div>

        {/* Wellness tip card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="glass rounded-2xl p-5 mb-8 border border-primary/20"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Sparkles size={14} className="text-primary" />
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
          transition={{ delay: 0.25, duration: 0.5 }}
          className="mb-8"
        >
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 font-sans">Where would you like to go?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {quickLinks.map(({ path, icon: Icon, label, color, border, glow }, i) => (
              <Link key={path} href={path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.35 }}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid={`home-quick-${label.toLowerCase()}`}
                  className={`glass rounded-2xl p-4 border ${border} bg-gradient-to-br ${color} cursor-pointer group transition-all duration-200 ${glow}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white/30 dark:bg-white/10 flex items-center justify-center">
                      <Icon size={18} className="text-foreground/70 group-hover:text-foreground transition-colors" />
                    </div>
                    <ArrowRight size={14} className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-sm font-semibold font-sans text-foreground">{label}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Today's quick mood check */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass rounded-2xl p-5 border border-border/50"
        >
          <p className="text-sm font-semibold text-foreground mb-3 font-sans">How are you feeling right now?</p>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: "Anxious", path: "/mood", color: "hover:bg-purple-100/60 dark:hover:bg-purple-900/30" },
              { label: "Stressed", path: "/mood", color: "hover:bg-orange-100/60 dark:hover:bg-orange-900/30" },
              { label: "Sad", path: "/mood", color: "hover:bg-blue-100/60 dark:hover:bg-blue-900/30" },
              { label: "Overthinking", path: "/mood", color: "hover:bg-indigo-100/60 dark:hover:bg-indigo-900/30" },
              { label: "Angry", path: "/mood", color: "hover:bg-red-100/60 dark:hover:bg-red-900/30" },
              { label: "Calm", path: "/mood", color: "hover:bg-emerald-100/60 dark:hover:bg-emerald-900/30" },
            ].map(m => (
              <Link key={m.label} href={m.path}>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  data-testid={`home-mood-${m.label.toLowerCase()}`}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium font-sans border border-border/50 bg-muted/50 ${m.color} transition-colors cursor-pointer`}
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
