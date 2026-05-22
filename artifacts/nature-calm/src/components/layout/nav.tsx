import { Link, useLocation } from "wouter";
import { Home, Wind, Music, Moon, BarChart2, BookOpen, Sparkles, Heart, Gamepad2, Bot } from "lucide-react";
import { useTheme } from "@/App";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/mood", icon: Heart, label: "Mood" },
  { path: "/breathe", icon: Wind, label: "Breathe" },
  { path: "/sounds", icon: Music, label: "Sounds" },
  { path: "/sleep", icon: Moon, label: "Sleep" },
  { path: "/tracker", icon: BarChart2, label: "Tracker" },
  { path: "/journal", icon: BookOpen, label: "Journal" },
  { path: "/quotes", icon: Sparkles, label: "Quotes" },
  { path: "/games", icon: Gamepad2, label: "Games" },
  { path: "/mochi", icon: Bot, label: "Mochi 🍡" },
];

export default function Nav() {
  const [location] = useLocation();
  const { isDark, toggle } = useTheme();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 z-40 glass-strong border-r border-border/50 py-8 px-4">
        <div className="mb-8 px-2">
          <h1 className="text-xl font-serif font-semibold text-primary tracking-wide">Nature Calm</h1>
          <p className="text-xs text-muted-foreground mt-0.5 font-sans">Your wellness sanctuary</p>
        </div>

        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = location === path;
            return (
              <Link key={path} href={path}>
                <motion.div
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid={`nav-${label.toLowerCase()}`}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200",
                    active
                      ? "bg-primary/15 text-primary glow-green"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  )}
                >
                  <Icon size={18} className={active ? "text-primary" : ""} />
                  {label}
                  {active && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={toggle}
          data-testid="toggle-theme"
          className="mt-4 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/70 transition-colors w-full"
        >
          <span>{isDark ? "☀️" : "🌙"}</span>
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-border/50">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = location === path;
            return (
              <Link key={path} href={path}>
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  data-testid={`mobile-nav-${label.toLowerCase()}`}
                  className="flex flex-col items-center gap-0.5 px-2 py-1 cursor-pointer"
                >
                  <div className={cn(
                    "p-1.5 rounded-xl transition-all duration-200",
                    active ? "bg-primary/15 text-primary" : "text-muted-foreground"
                  )}>
                    <Icon size={20} />
                  </div>
                  <span className={cn(
                    "text-[9px] font-medium transition-colors",
                    active ? "text-primary" : "text-muted-foreground"
                  )}>
                    {label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
