"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, Reveal } from "./ui";

const learned = [
  "Como APIs e Webhooks funcionam",
  "Como usar Docker para subir ambientes complexos",
  "Como integrar IA generativa em automações",
  "Como dar memória contextual a um agente",
  "Como construir fluxos no n8n com boas práticas",
];

const next = [
  { emoji: "🎭", title: "Mude o System Message", desc: "Crie bots com personalidades diferentes." },
  { emoji: "🌿", title: "Mais ramos no Switch", desc: "Trate comandos específicos." },
  { emoji: "📊", title: "Conecte ao Google Sheets", desc: "Salve leads automaticamente." },
];

export default function Closing() {
  return (
    <Section id="encerramento">
      <SectionHeader
        kicker="Parte 6 · Encerramento"
        time="3 min"
        title="Você aprendeu muito mais que um bot"
        sub="A base é a mesma pra bot de Telegram, integração com CRMs, automação de e-mail, scraping… o céu é o limite."
      />

      {/* what you learned */}
      <div className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {learned.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-3 rounded-xl border border-whats/20 bg-whats/5 p-4"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-whats/20 text-whats">✓</span>
            <span className="text-sm font-medium text-white/80">{l}</span>
          </motion.div>
        ))}
      </div>

      {/* free forever banner */}
      <Reveal>
        <div className="mb-16 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-n8n/15 via-violet-600/15 to-whats/15 p-8 text-center">
          <div className="text-2xl font-black text-white sm:text-3xl">
            Tudo isso roda na sua máquina, de graça, pra sempre. 🚀
          </div>
          <p className="mt-2 text-white/60">
            Você montou uma infraestrutura que muitas empresas pagam por mês.
          </p>
        </div>
      </Reveal>

      {/* next steps */}
      <Reveal>
        <h3 className="mb-5 text-xl font-bold text-white">Próximos passos</h3>
      </Reveal>
      <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {next.map((n, i) => (
          <motion.div
            key={n.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className="glass rounded-2xl p-5"
          >
            <div className="mb-2 text-3xl">{n.emoji}</div>
            <div className="font-bold text-white">{n.title}</div>
            <p className="text-sm text-white/55">{n.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* footer */}
      <Reveal>
        <div className="mt-20 text-center">
          <p className="text-lg font-semibold text-white">
            Valeu, pessoal! Qualquer dúvida, tô aqui. 💪
          </p>
          <p className="mt-2 text-sm text-white/40">
            Bot de WhatsApp com n8n + WAHA + Gemini · Roteiro de aula interativo
          </p>
          <div className="mt-6 flex justify-center gap-2 text-2xl">
            <span>🤖</span><span>💬</span><span>⚡</span>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
