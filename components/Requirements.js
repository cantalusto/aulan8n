"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const ACCOUNTS = [
  {
    id: "google",
    name: "Conta Google",
    emoji: "🔑",
    color: "#4285F4",
    time: "~2 min",
    desc: "Para gerar a API Key do Gemini no Google AI Studio (free tier generosa).",
    link: "https://aistudio.google.com/apikey",
    linkLabel: "Google AI Studio",
  },
];

const INSTALL = [
  {
    id: "docker",
    name: "Docker + Docker Compose",
    emoji: "🐳",
    color: "#2496ed",
    time: "~5 min",
    desc: "Docker Desktop no Windows/macOS, ou Docker Engine + Compose no Linux. É o que sobe os 4 containers.",
    link: "https://docs.docker.com/get-docker/",
    linkLabel: "Instalar Docker",
  },
  {
    id: "whatsapp",
    name: "WhatsApp no celular",
    emoji: "📱",
    color: "#22c55e",
    time: "já tem",
    desc: "Para escanear o QR Code e conectar a sessão no WAHA (igual ao WhatsApp Web).",
  },
];

const ALL_IDS = [...ACCOUNTS, ...INSTALL].map((i) => i.id);
const STORAGE_KEY = "prereq-checked";

export default function Requirements() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState({});

  // load saved progress
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      setChecked(saved);
    } catch (e) {}
  }, []);

  const toggle = (id) => {
    setChecked((prev) => {
      const nextState = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
      } catch (e) {}
      return nextState;
    });
  };

  const doneCount = ALL_IDS.filter((id) => checked[id]).length;
  const allDone = doneCount === ALL_IDS.length;
  const pct = Math.round((doneCount / ALL_IDS.length) * 100);

  // body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // esc + hash deep-link + auto-open on first visit
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const checkHash = () => {
      if (window.location.hash === "#prereq") setOpen(true);
    };
    checkHash();

    // abre automaticamente na primeira visita (uma vez por navegador)
    try {
      if (!localStorage.getItem("prereq-autoshown")) {
        localStorage.setItem("prereq-autoshown", "1");
        setOpen(true);
      }
    } catch (e) {}

    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", checkHash);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", checkHash);
    };
  }, []);

  return (
    <>
      {/* ---- prominent trigger ---- */}
      <div className="relative">
        <motion.span
          aria-hidden
          className="absolute -inset-1 rounded-full bg-amber-400/50 blur-md"
          animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.06, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <button
          onClick={() => setOpen(true)}
          className="relative flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-500 px-6 py-3 font-bold text-black shadow-lg shadow-amber-500/30 transition hover:scale-[1.04]"
        >
          <span className="text-lg">⚠️</span>
          Pré-requisitos
          <span className="rounded-full bg-black/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide">
            leia antes
          </span>
        </button>
      </div>

      {/* ---- modal ---- */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl"
            >
              {/* header */}
              <div className="relative border-b border-white/10 bg-gradient-to-r from-amber-500/15 via-n8n/10 to-violet-500/10 p-6 sm:p-7">
                <button
                  onClick={() => setOpen(false)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white/60 transition hover:bg-white/15 hover:text-white"
                  aria-label="Fechar"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </button>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-300">
                  ⚠️ Antes de começar
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  Pré-requisitos da aula
                </h2>
                <p className="mt-1 text-sm text-white/60">
                  Prepare estes {ALL_IDS.length} itens antes da aula — é tudo
                  gratuito e leva poucos minutos. Marque conforme for concluindo. ✅
                </p>

                {/* progress */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
                    <span className={allDone ? "text-whats" : "text-white/60"}>
                      {allDone ? "Tudo pronto! 🎉" : `${doneCount} de ${ALL_IDS.length} prontos`}
                    </span>
                    <span className="text-white/40">{pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-whats"
                      initial={false}
                      animate={{ width: `${pct}%` }}
                      transition={{ type: "spring", stiffness: 200, damping: 25 }}
                    />
                  </div>
                </div>
              </div>

              {/* body */}
              <div className="max-h-[60vh] overflow-y-auto p-6 sm:p-7">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Group
                    title="Contas que você vai criar"
                    badge="grátis"
                    items={ACCOUNTS}
                    checked={checked}
                    toggle={toggle}
                  />
                  <Group
                    title="Instalar na máquina"
                    items={INSTALL}
                    checked={checked}
                    toggle={toggle}
                  />
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-whats/25 bg-whats/5 p-4">
                  <span className="text-lg">💡</span>
                  <p className="text-sm text-white/70">
                    <strong className="text-white">WAHA, Redis e Postgres</strong>{" "}
                    não precisam de conta nem instalação manual — eles sobem
                    sozinhos via Docker quando você roda{" "}
                    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-whats">
                      docker compose up -d
                    </code>
                    .
                  </p>
                </div>

                <div className="mt-6 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-white/40">
                    Seu progresso fica salvo neste navegador.
                  </span>
                  <a
                    href="#inicio"
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-semibold transition hover:scale-[1.03] ${
                      allDone
                        ? "bg-gradient-to-r from-whats to-emerald-500 text-black"
                        : "bg-gradient-to-r from-n8n to-violet-600 text-white"
                    }`}
                  >
                    {allDone ? "Iniciar aula 🚀" : "Iniciar aula"}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Group({ title, badge, items, checked, toggle }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <h3 className="text-sm font-bold uppercase tracking-wider text-white/45">
          {title}
        </h3>
        {badge && (
          <span className="rounded-full bg-whats/15 px-2 py-0.5 text-[10px] font-bold uppercase text-whats">
            {badge}
          </span>
        )}
      </div>
      <div className="space-y-3">
        {items.map((it) => {
          const isDone = !!checked[it.id];
          return (
            <button
              key={it.id}
              onClick={() => toggle(it.id)}
              className={`group w-full rounded-2xl border p-4 text-left transition ${
                isDone
                  ? "border-whats/40 bg-whats/[0.07]"
                  : "border-white/10 bg-black/20 hover:border-white/20"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* checkbox */}
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition ${
                    isDone
                      ? "border-whats bg-whats text-black"
                      : "border-white/25 text-transparent group-hover:border-white/50"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{it.emoji}</span>
                    <span className={`font-semibold ${isDone ? "text-white/70 line-through decoration-white/30" : "text-white"}`}>
                      {it.name}
                    </span>
                    <span className="ml-auto whitespace-nowrap rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-white/40">
                      {it.time}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-snug text-white/55">{it.desc}</p>
                  {it.link && (
                    <a
                      href={it.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold transition hover:underline"
                      style={{ color: it.color }}
                    >
                      {it.linkLabel}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M7 7h10v10" /></svg>
                    </a>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
