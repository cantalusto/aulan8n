"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "inicio", label: "Início" },
  { id: "conceitos", label: "Conceitos" },
  { id: "tipos", label: "WhatsApp & APIs" },
  { id: "ambiente", label: "Ambiente" },
  { id: "automacao", label: "Automação" },
  { id: "testar", label: "Testar" },
  { id: "encerramento", label: "Encerramento" },
];

export default function ProgressNav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState("inicio");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* top progress bar */}
      <motion.div
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-n8n via-violet-500 to-whats"
        style={{ scaleX }}
      />

      {/* desktop side dots */}
      <nav className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium opacity-0 transition group-hover:opacity-100 ${
                active === s.id ? "text-white" : "text-white/50"
              }`}
            >
              {s.label}
            </span>
            <span
              className={`h-2.5 w-2.5 rounded-full border transition-all duration-300 ${
                active === s.id
                  ? "scale-125 border-n8n bg-n8n shadow-[0_0_12px_2px_rgba(234,75,113,0.6)]"
                  : "border-white/30 bg-transparent group-hover:border-white/60"
              }`}
            />
          </a>
        ))}
      </nav>

      {/* mobile menu button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="glass-strong fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
        aria-label="Menu"
      >
        <div className="flex flex-col gap-1">
          <span
            className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </div>
      </button>

      {open && (
        <div className="glass-strong fixed right-4 top-16 z-50 flex flex-col gap-1 rounded-2xl p-2 lg:hidden">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                active === s.id ? "bg-n8n/20 text-white" : "text-white/60"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
