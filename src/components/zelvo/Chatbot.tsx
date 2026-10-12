import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Message = { from: "bot" | "user"; text: string };

const GREET: Message = {
  from: "bot",
  text: "👋 Hi! I'm samaralagan's assistant. Ask me about our services, process, or how to get started.",
};

const RESPONSES: { match: RegExp; reply: string }[] = [
  { match: /service|offer|build|develop/i, reply: "I build frontend & backend web apps, SaaS platforms, business websites, and full-stack custom software. What are you looking to build?" },
  { match: /price|cost|budget|quote/i, reply: "Pricing depends on the project scope. Reach out via the contact section and I'll give you an honest estimate — no obligation." },
  { match: /process|how.*work|step/i, reply: "I keep it simple: we align on the plan, I build with regular previews, then we review and launch together. You're in the loop the whole time." },
  { match: /tech|stack|language|react|java/i, reply: "I work with React, TypeScript, Next.js, Node.js, PostgreSQL, and more. I pick what fits your project best." },
  { match: /contact|reach|talk|consult/i, reply: "Just scroll down to the contact form and send me a message. I usually reply within a day." },
  { match: /time|long|duration|deadline/i, reply: "Timelines vary by scope. A landing page can be live in a week; a full-stack app usually takes 4–8 weeks. I'll give you a clear timeline upfront." },
  { match: /hello|hi|hey|good/i, reply: "Hey! 👋 How can I help? Feel free to ask about my services, process, or pricing." },
  { match: /thank/i, reply: "You're welcome! Anything else I can help with?" },
];

function getBotReply(input: string): string {
  for (const r of RESPONSES) {
    if (r.match.test(input)) return r.reply;
  }
  return "Great question! For detailed answers, please use the contact form below. We'd love to chat!";
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREET]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send() {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: getBotReply(text) }]);
    }, 900);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-80 sm:w-96 rounded-2xl glass-strong border border-border shadow-[0_20px_60px_-10px_oklch(0_0_0/0.5)] overflow-hidden flex flex-col"
            style={{ height: "440px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-primary/10">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-full bg-highlight/20 border border-highlight/30 grid place-items-center">
                  <Bot className="h-4 w-4 text-highlight" />
                </div>
                <div>
                  <div className="text-sm font-semibold">samaralagan Assistant</div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400 inline-block" />
                    Online
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="h-7 w-7 rounded-lg hover:bg-muted grid place-items-center transition">
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.from === "user"
                        ? "bg-highlight text-highlight-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-2.5 flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t border-border">
              <form
                onSubmit={(e) => { e.preventDefault(); send(); }}
                className="flex items-center gap-2 rounded-xl bg-background/60 border border-border px-3 py-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask something…"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="h-7 w-7 rounded-lg bg-highlight grid place-items-center disabled:opacity-40 transition"
                >
                  <Send className="h-3.5 w-3.5 text-highlight-foreground" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-highlight shadow-[0_0_32px_-4px_oklch(0.88_0.18_185/0.6)] grid place-items-center transition-all"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X className="h-6 w-6 text-highlight-foreground" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="h-6 w-6 text-highlight-foreground" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
