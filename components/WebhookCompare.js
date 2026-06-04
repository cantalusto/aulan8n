"use client";

import { motion } from "framer-motion";
import { Reveal } from "./ui";

export default function WebhookCompare() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Polling */}
      <Reveal>
        <div className="glass h-full rounded-2xl p-6">
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-md bg-amber-500/15 px-2 py-1 text-xs font-bold uppercase tracking-wide text-amber-400">
              PULL
            </span>
            <h4 className="text-lg font-bold text-white">Polling (API tradicional)</h4>
          </div>
          <p className="mb-6 text-sm text-white/55">
            Ligar pra transportadora a cada 5 min: “já chegou?”. Funciona, mas
            cansa e gasta recurso.
          </p>

          <div className="space-y-2.5">
            {["já chegou?", "já chegou?", "já chegou?", "agora chegou! ✅"].map(
              (q, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.5, repeat: Infinity, repeatDelay: 2, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-xs">📞</span>
                  <span
                    className={`rounded-lg px-3 py-1.5 text-sm ${
                      i === 3
                        ? "bg-whats/20 text-whats"
                        : "bg-white/5 text-white/50"
                    }`}
                  >
                    {q}
                  </span>
                </motion.div>
              )
            )}
          </div>
        </div>
      </Reveal>

      {/* Webhook */}
      <Reveal delay={0.1}>
        <div className="glass relative h-full overflow-hidden rounded-2xl border-violet-500/30 p-6">
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/20 blur-2xl" />
          <div className="mb-1 flex items-center gap-2">
            <span className="rounded-md bg-violet-500/15 px-2 py-1 text-xs font-bold uppercase tracking-wide text-violet-400">
              PUSH
            </span>
            <h4 className="text-lg font-bold text-white">Webhook</h4>
          </div>
          <p className="mb-6 text-sm text-white/55">
            “Me liga quando chegar.” Você cuida da sua vida — e <em>eles</em> te
            avisam na hora.
          </p>

          <div className="flex flex-col items-center gap-3 py-2">
            <div className="flex w-full items-center justify-between">
              <Box emoji="📦" label="Transportadora" />
              <motion.div
                animate={{ x: [0, 60, 60, 0], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, times: [0, 0.3, 0.7, 1] }}
                className="rounded-full bg-violet-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-violet-500/40"
              >
                chegou! 🔔
              </motion.div>
              <Box emoji="🧑‍💻" label="Você" />
            </div>
            <p className="text-center text-xs text-white/40">
              Sem perguntar. A informação <strong className="text-violet-400">vem até você</strong>.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function Box({ emoji, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-xl">
        {emoji}
      </div>
      <span className="text-[11px] text-white/50">{label}</span>
    </div>
  );
}
