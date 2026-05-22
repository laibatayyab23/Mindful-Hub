import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RefreshCw } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface Message { id: number; from: "user" | "mochi"; text: string; time: string; }

const t = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const RESPONSES: Record<string, string[]> = {
  anxious: [
    "Aw bestie, anxiety is the WORST 😟 Let's breathe together. Inhale 4 counts… hold 4… exhale 4. You've survived 100% of your hard days. This one too. 💚",
    "Your brain is just trying to protect you — it's a little too enthusiastic rn. Ground yourself: name 5 things you can see right now. I'll wait. 👀",
    "Try this: cold water on your face. Triggers the dive reflex and actually calms your nervous system fast. Not joking. Science said so. 🧊",
  ],
  stress: [
    "Stressed? Your brain is telling you it cares about something. But bestie, you can't pour from an empty cup. What's ONE thing draining you most right now?",
    "Deep breath. You cannot fix everything right now. But you can do ONE thing. What's the smallest step forward? Just that. 🌿",
    "Your WiFi survived. You will too. 📶 Go drink water and take 5 minutes for yourself. Everything else can wait 300 seconds.",
  ],
  sad: [
    "Hey 💙 I'm really glad you're here. Sadness is just love with nowhere to go right now. You're allowed to feel it fully. What happened?",
    "It's okay to not be okay. You don't have to perform happiness. Let it out — crying is literally your body detoxing. 🌧️",
    "Being sad doesn't mean you're broken. It means you feel deeply. That's actually beautiful. Some soft piano might help right now. 🎹",
  ],
  angry: [
    "Okay I HEAR you. Anger is hurt wearing armor. Before you do anything permanent, let's burn it off: 10 jumping jacks? Seriously. Try it. 🔥",
    "Drink water before fighting people. Not because it solves things — because dehydrated anger is worse anger. 💧 Then tell me what happened.",
    "Your anger is valid. But so is your future self who doesn't want to send that text. Pause for 10 minutes. I'll be here. ⏳",
  ],
  sleepy: [
    "PUT THE PHONE DOWN 😭 The memes will still be there tomorrow. Your sleep will NOT come back. Go. To. Bed. 💤",
    "Sleep deprivation is literally a form of torture in some countries and you're doing it voluntarily, bestie. Your body is asking for rest. Listen to it. 🌙",
    "Close your eyes. I'm not going anywhere. I'll still be here when you wake up. Sleep now. 💚",
  ],
  happy: [
    "YESSS THAT'S MY BESTIE 🎉 Screenshot this energy. You'll need this memory on harder days. Write it in your journal so future-you can smile too!",
    "I am SO glad!! You deserve every good thing. What made today special? Tell me everything. ✨",
    "Happy days are worth celebrating! Protect this feeling. What can you do to have more days like this? 🌸",
  ],
  overthinking: [
    "Brain going 500km/h at 3am again? 🌀 Here's the thing: 73% of the things we worry about never happen. I made that up, but it's probably true.",
    "Write. Every. Thought. Down. Brain dump everything — once it's on paper, it has less power over you. Empty your head. 📓",
    "Name your worst realistic outcome. Now ask: could you survive that? Probably yes. Your brain is catastrophizing. Close those mental tabs. 😅",
  ],
  default: [
    "Hey! I'm Mochi 🍡 — your tiny wellness buddy. I'm here to listen, joke around, and help you feel a little better. What's going on today?",
    "Tell me what's on your mind! I don't judge. I just listen and suggest breathing exercises. 🌿",
    "You showed up, which already means you're taking care of yourself. That's big. What do you need today? 💚",
    "Fully here for you. No agenda, no judgment, just vibes and breathing tips. What's happening? ✨",
  ],
};

function getResponse(input: string): string {
  const l = input.toLowerCase();
  const key =
    l.match(/anxi|panic|scared|worried/) ? "anxious" :
    l.match(/stress|overwhelm|pressure|too much/) ? "stress" :
    l.match(/sad|cry|unhappy|depress|low|down/) ? "sad" :
    l.match(/ang|furious|mad|irritat|hate/) ? "angry" :
    l.match(/sleep|sleepy|tired|exhaust|fatigue/) ? "sleepy" :
    l.match(/happy|great|good|amazing|wonderful|yay/) ? "happy" :
    l.match(/overthink|spiral|brain|thought|racing|loop/) ? "overthinking" :
    "default";
  const arr = RESPONSES[key];
  return arr[Math.floor(Math.random() * arr.length)];
}

const STARTERS = [
  "I'm feeling anxious 😰", "I'm so stressed 😭", "I feel sad today 😢",
  "I can't stop overthinking 🧠", "I'm angry 😤", "I'm exhausted 😴", "I'm happy today! 🌸",
];

const INITIAL: Message[] = [{
  id: 0, from: "mochi",
  text: "Hey bestie! 🍡 I'm Mochi, your personal wellness buddy. I'm here to listen, make you smile, and remind you that you're doing amazing even when it doesn't feel like it. What's on your mind?",
  time: t(),
}];

export default function Mochi() {
  const [messages, setMessages] = useLocalStorage<Message[]>("zs-mochi", INITIAL);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  function send(text: string) {
    if (!text.trim()) return;
    const user: Message = { id: Date.now(), from: "user", text: text.trim(), time: t() };
    setMessages(p => [...p, user]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages(p => [...p, { id: Date.now() + 1, from: "mochi", text: getResponse(text), time: t() }]);
      setTyping(false);
    }, 1100 + Math.random() * 600);
  }

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 lg:py-12 lg:px-10">
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }} className="text-4xl">🍡</motion.span>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground">Mochi</h2>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-xs text-muted-foreground font-sans">Your AI wellness buddy · always here 💚</p>
              </div>
            </div>
          </div>
          <button onClick={() => setMessages(INITIAL)} className="p-2 rounded-xl border border-border/40 text-muted-foreground hover:text-foreground transition-colors">
            <RefreshCw size={13} />
          </button>
        </motion.div>

        <div className="glass rounded-3xl border border-border/40 flex flex-col overflow-hidden flex-1">
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: 400 }}>
            <AnimatePresence initial={false}>
              {messages.map(msg => (
                <motion.div key={msg.id} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.22 }}
                  className={`flex gap-2 ${msg.from === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  {msg.from === "mochi" && <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs">🍡</div>}
                  <div className={`max-w-[82%] flex flex-col gap-0.5 ${msg.from === "user" ? "items-end" : "items-start"}`}>
                    <div className={`rounded-2xl px-3.5 py-2.5 text-sm font-sans leading-relaxed ${msg.from === "user" ? "bg-primary text-white rounded-tr-sm" : "glass border border-border/40 text-foreground rounded-tl-sm"}`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-muted-foreground/50 font-sans px-1">{msg.time}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <AnimatePresence>
              {typing && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-2 items-center">
                  <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center text-xs">🍡</div>
                  <div className="glass border border-border/40 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1 items-center">
                    {[0,1,2].map(i => (
                      <motion.span key={i} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.14 }}
                        className="w-1.5 h-1.5 rounded-full bg-muted-foreground/40" />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={bottomRef} />
          </div>

          {messages.length <= 2 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-muted-foreground font-sans mb-2">Quick starters:</p>
              <div className="flex flex-wrap gap-1.5">
                {STARTERS.map(s => (
                  <button key={s} onClick={() => send(s)} className="px-2.5 py-1 rounded-full text-xs border border-border/40 text-muted-foreground hover:text-foreground hover:border-border font-sans transition-all">{s}</button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-border/40 p-3 flex items-center gap-2">
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
              placeholder="Tell Mochi what's on your mind... 🌿" type="text"
              className="flex-1 bg-transparent text-sm font-sans text-foreground placeholder:text-muted-foreground/40 outline-none" />
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => send(input)} disabled={!input.trim() || typing}
              className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-35 transition-opacity">
              <Send size={13} />
            </motion.button>
          </div>
        </div>
        <p className="text-xs text-center text-muted-foreground font-sans mt-3">Mochi is a wellness companion, not a medical professional. Please seek real support if needed. 💙</p>
      </div>
    </div>
  );
}
