import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RefreshCw } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface Message {
  id: number;
  from: "user" | "mochi";
  text: string;
  time: string;
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const MOCHI_RESPONSES: Record<string, string[]> = {
  anxious: [
    "Aw no, anxiety is the worst 😟 Let's breathe together. Inhale for 4... hold for 4... exhale for 4. You've survived 100% of your worst days. This one too. 💚",
    "Hey, I see you. Anxiety is basically your brain trying to protect you — it's just a little too enthusiastic sometimes 😅 Try grounding: name 5 things you see right now.",
    "Your nervous system is just being a bit dramatic rn bestie. Rain sounds + 4-7-8 breathing = instant calm. We got this 🌧️",
  ],
  stress: [
    "Stressed? That's your brain telling you it cares too much about something important. Let's take 10 seconds to just exist, not achieve. 🌿",
    "Okay deep breath. You cannot pour from an empty cup. What's the ONE thing that would make you feel 10% less stressed right now?",
    "Being stressed means you're doing things that matter. But bestie, you're allowed to pause. 📵 Put the phone down. Go drink water.",
  ],
  sad: [
    "Hey 💙 Sadness is just love with nowhere to go right now. You're allowed to feel it fully. I'm right here.",
    "It's okay to not be okay. You don't have to perform happiness. What happened? (You can tell me, I literally don't judge 🫂)",
    "Being sad doesn't mean you're broken — it means you feel deeply. That's actually beautiful. Some soft piano music might help right now 🎹",
  ],
  angry: [
    "Okay I HEAR you. Who do I need to have words with? (Kidding — but your anger is 100% valid.) Try 10 jumping jacks to burn it off first 🔥",
    "Anger is just hurt wearing armor. You're allowed to be angry. But let's not make permanent decisions from temporary feelings, yeah? 💛",
    "Drink water. Not because it solves things, but because dehydrated anger is worse anger. Then tell me what happened 👀",
  ],
  sleepy: [
    "PUT THE PHONE DOWN 😭📱 You literally cannot. Please. Go sleep. The memes will still be there tomorrow. I promise.",
    "Sleep deprivation is literally a form of torture in some countries and you're doing it voluntarily bestie 💤 Go. To. Bed.",
    "Your body is asking for rest and you're scrolling. Listen to the body. The body is wise. The body does not lie. 🌙",
  ],
  happy: [
    "YESSS THAT'S MY BESTIE 🎉 Protect this energy! Write down what made you happy today in your journal so you can come back to it.",
    "Happy days are worth documenting! Screenshot this feeling. You'll need to remember it on harder days 💛",
    "I'm so glad!! You deserve every good thing. What made today special? ✨",
  ],
  overthinking: [
    "Brain on a 3am spiral again? 🌀 The thing you're overthinking has a 73% chance of being fine. I made that statistic up but still.",
    "Name the worst realistic outcome. Now ask: could I survive that? Probably yes. Your brain is catastrophizing. Gently close those 47 mental tabs 😅",
    "Write it all out. Every thought. Dump it from your head onto paper (or journal) and suddenly it has less power. Trust me on this one 📓",
  ],
  tired: [
    "Tired is your body whispering before it has to shout. Listen now. Rest is not laziness — it's maintenance 🛠️",
    "You can't pour from an empty mug bestie ☕ What's draining you most right now?",
    "The to-do list will survive. Your wellbeing might not if you keep pushing. 10 mins of sleep breathing? Just 10. 🌙",
  ],
  default: [
    "Hey! I'm Mochi 🍡 — your tiny wellness buddy. I'm here to listen, joke around, and help you feel better. What's going on today?",
    "Tell me what's on your mind! No judgment here, just vibes and calming suggestions ✨",
    "I may be made of ones and zeros but my care for your wellbeing is very real 💚 What do you need today?",
    "You came here, which means some part of you is looking after yourself. That's already big. What's happening? 🌿",
    "Sometimes just talking helps, even to a digital rice cake. So — what's on your mind? 🍡",
  ],
};

const STARTER_QUESTIONS = [
  "I'm feeling anxious 😰",
  "I'm really stressed 😭",
  "I feel sad today 😢",
  "I'm so tired 😴",
  "I can't stop overthinking 🧠",
  "I'm angry 😤",
  "I'm actually happy! 🌸",
];

function getMochiResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("anxi") || lower.includes("panic") || lower.includes("scared") || lower.includes("worried")) {
    const arr = MOCHI_RESPONSES.anxious;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("stress") || lower.includes("overwhelm") || lower.includes("pressure")) {
    const arr = MOCHI_RESPONSES.stress;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("sad") || lower.includes("cry") || lower.includes("unhappy") || lower.includes("depress") || lower.includes("low")) {
    const arr = MOCHI_RESPONSES.sad;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("ang") || lower.includes("furious") || lower.includes("mad") || lower.includes("irritat")) {
    const arr = MOCHI_RESPONSES.angry;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("sleep") || lower.includes("sleepy") || lower.includes("tired") || lower.includes("exhaust") || lower.includes("fatigue")) {
    const arr = [...MOCHI_RESPONSES.sleepy, ...MOCHI_RESPONSES.tired];
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("happy") || lower.includes("great") || lower.includes("good") || lower.includes("amazing") || lower.includes("wonderful")) {
    const arr = MOCHI_RESPONSES.happy;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  if (lower.includes("overthink") || lower.includes("spiral") || lower.includes("brain") || lower.includes("thought")) {
    const arr = MOCHI_RESPONSES.overthinking;
    return arr[Math.floor(Math.random() * arr.length)];
  }
  const arr = MOCHI_RESPONSES.default;
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function Mochi() {
  const [messages, setMessages] = useLocalStorage<Message[]>("nc-mochi-chat", [
    {
      id: 0,
      from: "mochi",
      text: "Hey bestie! 🍡 I'm Mochi, your personal wellness buddy. I'm here to listen, give (mostly) good advice, and remind you that you're doing amazing even when it doesn't feel like it. What's on your mind today?",
      time: getTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), from: "user", text: text.trim(), time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const response = getMochiResponse(text);
      const mochiMsg: Message = { id: Date.now() + 1, from: "mochi", text: response, time: getTime() };
      setMessages(prev => [...prev, mochiMsg]);
      setIsTyping(false);
    }, 1200 + Math.random() * 600);
  }

  function clearChat() {
    setMessages([{
      id: Date.now(),
      from: "mochi",
      text: "Fresh start! 🍃 What's on your mind?",
      time: getTime(),
    }]);
  }

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 lg:py-12 lg:px-8">
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1" style={{ maxHeight: "calc(100vh - 120px)" }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="text-4xl"
            >
              🍡
            </motion.div>
            <div>
              <h2 className="text-xl font-serif font-semibold text-foreground">Mochi</h2>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs text-muted-foreground font-sans">Your AI wellness buddy · always here 💚</p>
              </div>
            </div>
          </div>
          <button
            onClick={clearChat}
            className="p-2 rounded-xl border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
            title="Clear chat"
          >
            <RefreshCw size={14} />
          </button>
        </motion.div>

        {/* Chat area */}
        <div className="glass rounded-3xl border border-border/40 flex flex-col overflow-hidden flex-1">
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: 400 }}>
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`flex gap-2 ${msg.from === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {msg.from === "mochi" && (
                    <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-sm">
                      🍡
                    </div>
                  )}
                  <div className={`max-w-[80%] ${msg.from === "user" ? "items-end" : "items-start"} flex flex-col gap-0.5`}>
                    <div className={`rounded-2xl px-3.5 py-2.5 text-sm font-sans leading-relaxed ${
                      msg.from === "user"
                        ? "bg-primary text-white rounded-tr-sm"
                        : "glass border border-border/40 text-foreground rounded-tl-sm"
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-muted-foreground/60 font-sans px-1">{msg.time}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-2 items-center"
                >
                  <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-sm">🍡</div>
                  <div className="glass border border-border/40 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                    {[0, 1, 2].map(i => (
                      <motion.span
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.15 }}
                        className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50"
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {/* Quick starters */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground font-sans mb-2">Quick starters:</p>
              <div className="flex flex-wrap gap-1.5">
                {STARTER_QUESTIONS.map(q => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="px-3 py-1 rounded-full text-xs border border-border/50 text-muted-foreground hover:text-foreground hover:border-border font-sans transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border/40 p-3 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
              placeholder="Tell Mochi what's on your mind... 🌿"
              className="flex-1 bg-transparent text-sm font-sans text-foreground placeholder:text-muted-foreground/50 outline-none"
              data-testid="mochi-input"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              data-testid="mochi-send"
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              <Send size={14} />
            </motion.button>
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground font-sans mt-3">
          Mochi is a wellness companion, not a medical professional. Please seek real support if needed. 💙
        </p>
      </div>
    </div>
  );
}
