"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const SCRIPT = [
  { from: "user", text: "Oi! Vocês abrem no domingo?" },
  { from: "bot", text: "Olá! 😊 Sim, abrimos das 9h às 13h aos domingos." },
  { from: "user", text: "Top! Qual o endereço?" },
  { from: "bot", text: "Rua das Flores, 123 — Centro. Te espero por aí! 🚀" },
];

export default function PhoneChat() {
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let i = 0;
    let timers = [];
    const run = () => {
      timers.forEach(clearTimeout);
      timers = [];
      setCount(0);
      i = 0;
      const next = () => {
        if (i >= SCRIPT.length) {
          timers.push(setTimeout(run, 2600));
          return;
        }
        const msg = SCRIPT[i];
        if (msg.from === "bot") {
          setTyping(true);
          timers.push(
            setTimeout(() => {
              setTyping(false);
              setCount((c) => c + 1);
              i++;
              timers.push(setTimeout(next, 900));
            }, 1100)
          );
        } else {
          setCount((c) => c + 1);
          i++;
          timers.push(setTimeout(next, 1100));
        }
      };
      timers.push(setTimeout(next, 700));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, []);

  const visible = SCRIPT.slice(0, count);

  return (
    <div className="relative animate-float">
      {/* glow */}
      <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-whats/30 via-n8n/20 to-violet-500/30 blur-2xl" />

      <div className="relative h-[560px] w-[290px] rounded-[2.6rem] border-[6px] border-[#1a1a24] bg-[#0b141a] shadow-2xl">
        {/* notch */}
        <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-[#1a1a24]" />

        {/* header */}
        <div className="flex items-center gap-3 rounded-t-[2.1rem] bg-[#1f2c33] px-4 pb-3 pt-7">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-n8n to-violet-600 text-lg">
            🤖
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">Meu Bot IA</div>
            <div className="text-[11px] text-whats">online</div>
          </div>
          <div className="ml-auto flex gap-3 text-white/40">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17 10.5V7a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3.5l4 4v-11l-4 4z"/></svg>
          </div>
        </div>

        {/* chat bg */}
        <div
          className="flex h-[440px] flex-col gap-2 overflow-hidden px-3 py-4"
          style={{
            backgroundColor: "#0b141a",
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        >
          <AnimatePresence>
            {visible.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[78%] rounded-2xl px-3 py-2 text-[13px] leading-snug shadow ${
                    m.from === "user"
                      ? "rounded-br-sm bg-[#005c4b] text-white"
                      : "rounded-bl-sm bg-[#1f2c33] text-white"
                  }`}
                >
                  {m.text}
                  <span className="ml-2 inline-block text-[9px] text-white/40">
                    {m.from === "user" ? "✓✓" : ""}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {typing && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-[#1f2c33] px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1.5 w-1.5 rounded-full bg-white/50"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      delay: d * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* input */}
        <div className="flex items-center gap-2 px-3 pb-4">
          <div className="flex h-9 flex-1 items-center rounded-full bg-[#1f2c33] px-4 text-[12px] text-white/30">
            Mensagem
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-whats text-white">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
