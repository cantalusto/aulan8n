"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/* ---------- Scroll reveal ---------- */
export function Reveal({ children, delay = 0, y = 28, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section wrapper ---------- */
export function Section({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-32 ${className}`}
    >
      {children}
    </section>
  );
}

/* ---------- Section header with kicker ---------- */
export function SectionHeader({ kicker, title, sub, time, accent = "n8n" }) {
  const accentClass =
    accent === "whats"
      ? "text-whats border-whats/40 bg-whats/10"
      : accent === "gemini"
      ? "text-gemini border-gemini/40 bg-gemini/10"
      : "text-n8n border-n8n/40 bg-n8n/10";
  return (
    <Reveal>
      <div className="mb-12 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${accentClass}`}
          >
            {kicker}
          </span>
          {time && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-white/40">
              <ClockIcon /> {time}
            </span>
          )}
        </div>
        <h2 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
        {sub && <p className="max-w-2xl text-base text-white/55 sm:text-lg">{sub}</p>}
      </div>
    </Reveal>
  );
}

/* ---------- Code block with copy ---------- */
export function CodeBlock({ children, lang = "bash", title }) {
  const [copied, setCopied] = useState(false);
  const code = String(children).trim();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (e) {}
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c16] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          {title && (
            <span className="ml-3 font-mono text-xs text-white/40">{title}</span>
          )}
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-white/50 transition hover:bg-white/10 hover:text-white"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "Copiado!" : "Copiar"}
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words p-4 text-sm leading-relaxed">
        <code className="font-mono text-[#e6e6f0]">
          {lang === "bash" && <span className="select-none text-n8n">$ </span>}
          {code}
        </code>
      </pre>
    </div>
  );
}

/* ---------- Glass card ---------- */
export function Card({ children, className = "", glow = false }) {
  return (
    <div
      className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-white/20 ${
        glow ? "hover:glow-n8n" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Small icons ---------- */
function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
