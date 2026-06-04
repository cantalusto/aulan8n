"use client";

import { motion } from "framer-motion";
import PhoneChat from "./PhoneChat";
import Requirements from "./Requirements";

const stack = [
  { name: "n8n", color: "#EA4B71" },
  { name: "WAHA", color: "#22c55e" },
  { name: "Redis", color: "#ef4444" },
  { name: "Gemini", color: "#4285F4" },
  { name: "Docker", color: "#2496ed" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/70"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whats opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-whats" />
            </span>
            Aula prática · 100% gratuito · roda na sua máquina
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl"
          >
            Crie um <span className="text-gradient-n8n">Bot de WhatsApp</span> com{" "}
            <span className="text-gradient">Inteligência Artificial</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/60"
          >
            Do zero ao bot respondendo sozinho — entendendo cada peça. APIs,
            Webhooks, Docker e IA generativa, na prática, com{" "}
            <strong className="text-white/90">n8n + WAHA + Google Gemini</strong>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#conceitos"
              className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-n8n to-violet-600 px-6 py-3 font-semibold text-white shadow-lg shadow-n8n/30 transition hover:scale-[1.03] hover:shadow-n8n/50"
            >
              Começar a aula
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition group-hover:translate-x-0.5">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#ambiente"
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white/80 transition hover:bg-white/10"
            >
              Ir direto ao setup
            </a>
            <Requirements />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3"
          >
            <span className="text-xs uppercase tracking-widest text-white/30">
              Stack
            </span>
            {stack.map((s) => (
              <span
                key={s.name}
                className="flex items-center gap-2 text-sm font-semibold text-white/70"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: s.color }}
                />
                {s.name}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right: phone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center"
        >
          <PhoneChat />
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#conceitos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-xs uppercase tracking-widest">Role</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.div>
      </motion.a>
    </section>
  );
}
