"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, Reveal } from "./ui";

const pipeline = [
  "Webhook recebe",
  "Dados extrai",
  "Switch filtra",
  "IA gera resposta",
  "Marca como visto",
  "Envia 📤",
];

export default function TestActivate() {
  return (
    <Section id="testar">
      <SectionHeader
        kicker="Parte 5 · Go live"
        time="5 min"
        accent="whats"
        title="Testar e ativar em produção"
        sub="Veja cada peça acontecendo em tempo real — depois é só publicar pra rodar 24/7."
      />

      {/* 5.1 test pipeline */}
      <Reveal>
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="mb-1 text-lg font-bold text-white">5.1 · Testar</h3>
          <p className="mb-6 text-sm text-white/55">
            Peça pra alguém mandar mensagem e acompanhe a execução fluindo pelo
            workflow:
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {pipeline.map((p, i) => (
              <motion.div
                key={p}
                initial={{ opacity: 0.2 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.25, repeat: Infinity, repeatType: "reverse", duration: 0.6, repeatDelay: 1.5 }}
                className="flex items-center gap-2"
              >
                <span className="rounded-lg border border-whats/30 bg-whats/10 px-3 py-2 text-sm font-medium text-whats">
                  {p}
                </span>
                {i < pipeline.length - 1 && <span className="text-white/30">→</span>}
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 5.2 activate */}
      <Reveal delay={0.1}>
        <div className="rounded-2xl border border-n8n/30 bg-gradient-to-br from-n8n/10 to-transparent p-6">
          <h3 className="mb-1 text-lg font-bold text-white">5.2 · Ativar em produção</h3>
          <p className="mb-5 text-sm text-white/55">
            Em modo teste, o webhook só funciona enquanto você clica em “Listen”.
            Pra rodar 24h por dia:
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-black/20 p-4">
              <div className="mb-1 flex items-center gap-2 font-semibold text-white">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-n8n/20 text-xs text-n8n">1</span>
                Publish / Active
              </div>
              <p className="text-sm text-white/55">
                Clique em <strong className="text-white">Active</strong> no canto superior direito.
              </p>
            </div>
            <div className="rounded-xl bg-black/20 p-4">
              <div className="mb-1 flex items-center gap-2 font-semibold text-white">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-n8n/20 text-xs text-n8n">2</span>
                Trocar a URL no WAHA
              </div>
              <p className="text-sm text-white/55">
                Use a URL de produção (<strong className="text-white">sem o /test/</strong>).
              </p>
            </div>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-whats">
            <span>✅</span> Pronto! Pode fechar o n8n — o bot continua vivo enquanto o Docker rodar.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
