"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, Reveal } from "./ui";

const types = [
  {
    name: "WhatsApp Padrão",
    emoji: "📱",
    desc: "O comum, que todo mundo usa. Conversa pessoal.",
    tone: "border-white/10",
  },
  {
    name: "WhatsApp Business",
    emoji: "🏪",
    desc: "Para pequenas empresas. Catálogo, respostas rápidas, etiquetas — mas tudo manual.",
    tone: "border-white/10",
  },
  {
    name: "WhatsApp API",
    emoji: "⚡",
    desc: "Onde a mágica acontece. Sistemas externos enviam e recebem mensagens automaticamente. É o que Nubank, iFood e todo bot usam.",
    tone: "border-whats/40 bg-whats/5",
    highlight: true,
  },
];

const apis = [
  { name: "Z-API", tag: "Paga · trial 2 dias", color: "#f59e0b" },
  { name: "Mega API", tag: "Paga", color: "#f59e0b" },
  { name: "Evolution API", tag: "Open-source", color: "#22c55e" },
  { name: "WAHA", tag: "Open-source · usaremos hoje", color: "#22c55e", star: true },
];

export default function WhatsAppTypes() {
  return (
    <Section id="tipos">
      <SectionHeader
        kicker="Parte 2 · Contexto"
        time="5 min"
        accent="whats"
        title="Os 3 tipos de WhatsApp e as APIs do mercado"
        sub="Existe o WhatsApp de sempre, o Business e a API. É na API que os bots vivem — e dentro dela temos a oficial (Meta) e as não-oficiais."
      />

      <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {types.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ y: -6 }}
            className={`glass relative rounded-2xl border p-6 ${t.tone}`}
          >
            {t.highlight && (
              <span className="absolute -top-3 right-4 rounded-full bg-whats px-3 py-1 text-xs font-bold text-black">
                nosso foco
              </span>
            )}
            <div className="mb-4 text-4xl">{t.emoji}</div>
            <h3 className="mb-2 text-xl font-bold text-white">{t.name}</h3>
            <p className="text-sm leading-relaxed text-white/55">{t.desc}</p>
          </motion.div>
        ))}
      </div>

      <Reveal>
        <div className="glass rounded-2xl p-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h4 className="text-lg font-bold text-white">Opções de WhatsApp API</h4>
            <span className="text-sm text-white/40">
              Oficial (Meta, cara e burocrática) ou não-oficiais 👇
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {apis.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-xl border p-4 ${
                  a.star
                    ? "border-whats/50 bg-whats/10"
                    : "border-white/10 bg-black/20"
                }`}
              >
                {a.star && <div className="absolute right-3 top-3 text-lg">⭐</div>}
                <div className="text-base font-bold text-white">{a.name}</div>
                <span
                  className="mt-2 inline-block rounded-md px-2 py-0.5 text-xs font-medium"
                  style={{ background: `${a.color}22`, color: a.color }}
                >
                  {a.tag}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
