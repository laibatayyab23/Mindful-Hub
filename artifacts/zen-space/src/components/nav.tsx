import { Link, useLocation } from "wouter";
import { Home, Heart, Wind, Music, Moon, BarChart2, BookOpen, Sparkles, Gamepad2, Bot } from "lucide-react";
import { useTheme } from "@/App";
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

function cn(...c: (string | boolean | undefined)[]) { return c.filter(Boolean).join(" "); }

export default function Nav() {
  const [location] = useLocation();
  const { isDark, toggle } = useTheme();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-60 z-40 glass border-r border-border/40 py-7 px-3">
        <div className="mb-7 px-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🍃</span>
            <h1 className="text-lg font-serif font-bold text-primary">Zen Space</h1>
          </div>
          <p className="text-xs text-muted-foreground font-sans">Your wellness sanctuary</p>
        </div>

        <nav className="flex-1 flex flex-col gap-0.5 overflow-y-auto">
          {navItems.map(({ path, icon: Icon, label }) => {
            const active = location === path;
            return (
              <Link key={path} href={path}>
                <motion.div whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200 font-sans",
                    active ? "bg-primary/12 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}>
                  <Icon size={17} className={active ? "text-primary" : ""} />
                  {label}
                  {active && <motion.div layoutId="zen-active" className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        <button onClick={toggle} className="mt-4 flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors w-full font-sans">
          <span>{isDark ? "☀️" : "🌙"}</span>
          {isDark ? "Light mode" : "Dark mode"}
        </button>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-border/40">
        <div className="flex items-center justify-around px-1 py-1.5">
          {navItems.slice(0, 8).map(({ path, icon: Icon, label }) => {
            const active = location === path;
            return (
              <Link key={path} href={path}>
                <motion.div whileTap={{ scale: 0.88 }} className="flex flex-col items-center gap-0.5 px-1.5 py-1 cursor-pointer">
                  <div className={cn("p-1.5 rounded-xl transition-all", active ? "bg-primary/15 text-primary" : "text-muted-foreground")}>
                    <Icon size={18} />
                  </div>
                  <span className={cn("text-[8px] font-medium font-sans", active ? "text-primary" : "text-muted-foreground")}>
                    {label.split(" ")[0]}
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
