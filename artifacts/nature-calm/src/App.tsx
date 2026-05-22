import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Nav from "@/components/layout/nav";
import CalmButton from "@/components/calm-button";
import Home from "@/pages/home";
import Mood from "@/pages/mood";
import Breathe from "@/pages/breathe";
import Sounds from "@/pages/sounds";
import Sleep from "@/pages/sleep";
import Tracker from "@/pages/tracker";
import Journal from "@/pages/journal";
import Quotes from "@/pages/quotes";
import Games from "@/pages/games";
import Mochi from "@/pages/mochi";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

interface ThemeContextType {
  isDark: boolean;
  toggle: () => void;
}
export const ThemeContext = createContext<ThemeContextType>({ isDark: false, toggle: () => {} });
export function useTheme() { return useContext(ThemeContext); }

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.18, ease: "easeIn" } },
};

function AnimatedRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <motion.div
      key={Component.name}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex-1 overflow-y-auto"
    >
      <Component />
    </motion.div>
  );
}

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={() => <AnimatedRoute component={Home} />} />
        <Route path="/mood" component={() => <AnimatedRoute component={Mood} />} />
        <Route path="/breathe" component={() => <AnimatedRoute component={Breathe} />} />
        <Route path="/sounds" component={() => <AnimatedRoute component={Sounds} />} />
        <Route path="/sleep" component={() => <AnimatedRoute component={Sleep} />} />
        <Route path="/tracker" component={() => <AnimatedRoute component={Tracker} />} />
        <Route path="/journal" component={() => <AnimatedRoute component={Journal} />} />
        <Route path="/quotes" component={() => <AnimatedRoute component={Quotes} />} />
        <Route path="/games" component={() => <AnimatedRoute component={Games} />} />
        <Route path="/mochi" component={() => <AnimatedRoute component={Mochi} />} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("nc-theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("nc-theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggle: () => setIsDark(d => !d) }}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <div className="nature-gradient min-h-screen flex flex-col lg:flex-row">
              <Nav />
              <main className="flex-1 flex flex-col lg:pl-64 pb-20 lg:pb-0 overflow-hidden">
                <Router />
              </main>
              <CalmButton />
            </div>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}

export default App;
