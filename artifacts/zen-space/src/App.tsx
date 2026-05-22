import { createContext, useContext, useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Nav from "@/components/nav";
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

interface ThemeCtx { isDark: boolean; toggle: () => void; }
const ThemeContext = createContext<ThemeCtx>({ isDark: false, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/mood" component={Mood} />
      <Route path="/breathe" component={Breathe} />
      <Route path="/sounds" component={Sounds} />
      <Route path="/sleep" component={Sleep} />
      <Route path="/tracker" component={Tracker} />
      <Route path="/journal" component={Journal} />
      <Route path="/quotes" component={Quotes} />
      <Route path="/games" component={Games} />
      <Route path="/mochi" component={Mochi} />
      <Route>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <p className="text-5xl mb-4">🍃</p>
            <h2 className="text-xl font-serif font-bold text-foreground mb-2">Page not found</h2>
            <a href="/" className="text-primary text-sm font-sans hover:underline">← Back to home</a>
          </div>
        </div>
      </Route>
    </Switch>
  );
}

function AppInner() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const stored = localStorage.getItem("zs-theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });

  function toggle() {
    setIsDark(d => {
      const next = !d;
      try { localStorage.setItem("zs-theme", next ? "dark" : "light"); } catch {}
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggle }}>
      <div className={isDark ? "dark" : ""}>
        <div className="zen-bg">
          <Nav />
          <main className="lg:ml-60 pb-20 lg:pb-0 min-h-screen">
            <Router />
          </main>
          <CalmButton />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppInner />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
