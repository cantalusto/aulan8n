"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, Reveal, Card } from "./ui";
import WebhookCompare from "./WebhookCompare";

const apiParts = [
  { k: "Método", v: "POST · GET · PUT · DELETE", d: "O tipo de ação", color: "#EA4B71" },
  { k: "URL", v: "https://api.waha...", d: "O endereço de quem você chama", color: "#8b5cf6" },
  { k: "Headers", v: "Authorization, X-Api-Key", d: "O crachá de identificação", color: "#3b82f6" },
  { k: "Body", v: "{ \"chatId\": \"...\", \"text\": \"oi\" }", d: "O conteúdo que você envia", color: "#22c55e" },
];

const containers = [
  { name: "WAHA", port: "3000", role: "Conecta ao WhatsApp", emoji: "💬", color: "#22c55e" },
  { name: "n8n", port: "5678", role: "Orquestra a automação", emoji: "🔀", color: "#EA4B71" },
  { name: "Redis", port: "6379", role: "Memória das conversas", emoji: "🧠", color: "#ef4444" },
  { name: "Postgres", port: "5432", role: "Banco de dados do n8n", emoji: "🗄️", color: "#3b82f6" },
];

export default function Concepts() {
  return (
    <Section id="conceitos">
      <SectionHeader
        kicker="Parte 1 · Fundamentos"
        time="10 min"
        title="Três conceitos que você vai usar pra sempre"
        sub="Antes do código: API, Webhook e Docker. Eles aparecem o tempo todo na vida de dev — então bora entender de verdade."
      />

      {/* ---- 1.1 API ---- */}
      <Reveal>
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-n8n/15 font-bold text-n8n">
            1.1
          </span>
          <h3 className="text-2xl font-bold text-white">O que é uma API?</h3>
        </div>
      </Reveal>

      <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <Card className="h-full">
            <p className="text-lg leading-relaxed text-white/70">
              Imagina um <strong className="text-white">restaurante</strong>. Você
              não entra na cozinha pra pegar a comida — você chama o{" "}
              <span className="text-n8n font-semibold">garçom</span>. Ele leva seu
              pedido, a cozinha prepara, e ele traz de volta.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              A <strong className="text-white">API é o garçom</strong>: o
              intermediário entre dois sistemas que precisam conversar.
            </p>
            {/* restaurant flow */}
            <div className="mt-6 flex items-center justify-between gap-2 rounded-xl bg-black/30 p-4">
              <FlowNode emoji="📱" label="Seu App" />
              <Arrow />
              <FlowNode emoji="🤵" label="API (garçom)" highlight />
              <Arrow />
              <FlowNode emoji="🍳" label="Sistema" />
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="h-full">
            <div className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/40">
              Anatomia de uma chamada
            </div>
            <div className="grid grid-cols-1 gap-3">
              {apiParts.map((p, i) => (
                <motion.div
                  key={p.k}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-3"
                >
                  <span
                    className="rounded-lg px-3 py-1 font-mono text-sm font-bold"
                    style={{ background: `${p.color}22`, color: p.color }}
                  >
                    {p.k}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate font-mono text-sm text-white/80">{p.v}</div>
                    <div className="text-xs text-white/40">{p.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal>
        <Insight color="#EA4B71">
          Hoje o bot vai chamar a API do WAHA o tempo todo: “manda essa mensagem
          para esse número”.
        </Insight>
      </Reveal>

      {/* ---- 1.2 Webhook ---- */}
      <Reveal>
        <div className="mb-6 mt-20 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 font-bold text-violet-400">
            1.2
          </span>
          <h3 className="text-2xl font-bold text-white">O que é um Webhook?</h3>
        </div>
      </Reveal>

      <Reveal>
        <p className="mb-8 max-w-3xl text-lg text-white/60">
          Como o sistema vai <em>saber</em> que chegou uma mensagem nova? Existem
          duas formas — e a diferença é toda a graça.
        </p>
      </Reveal>

      <WebhookCompare />

      <Reveal>
        <Insight color="#8b5cf6">
          No bot: quando alguém manda mensagem, o WAHA detecta e{" "}
          <strong>avisa o n8n via Webhook</strong>. O n8n não fica perguntando —
          só recebe quando tem novidade.
        </Insight>
      </Reveal>

      {/* ---- 1.3 Docker ---- */}
      <Reveal>
        <div className="mb-6 mt-20 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 font-bold text-sky-400">
            1.3
          </span>
          <h3 className="text-2xl font-bold text-white">O que é Docker?</h3>
        </div>
      </Reveal>

      <Reveal>
        <p className="mb-8 max-w-3xl text-lg text-white/60">
          Docker roda qualquer software dentro de uma “caixinha” isolada — o{" "}
          <strong className="text-white">container</strong>. Cada caixinha já vem
          com tudo dentro. Um comando, e em 30 segundos você tem um ambiente
          completo. Hoje vamos subir <strong className="text-white">4 containers</strong>:
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {containers.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass relative overflow-hidden rounded-2xl p-5"
          >
            <div
              className="absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl"
              style={{ background: `${c.color}40` }}
            />
            <div className="mb-3 text-3xl">{c.emoji}</div>
            <div className="text-lg font-bold text-white">{c.name}</div>
            <div className="mb-3 text-sm text-white/50">{c.role}</div>
            <span
              className="rounded-md px-2 py-1 font-mono text-xs font-semibold"
              style={{ background: `${c.color}22`, color: c.color }}
            >
              :{c.port}
            </span>
          </motion.div>
        ))}
      </div>

      <Reveal>
        <Insight color="#22c55e">
          Tudo gratuito, open-source e rodando na sua máquina. Sem mensalidade,
          sem trial expirando, sem limite de mensagens.
        </Insight>
      </Reveal>
    </Section>
  );
}

function FlowNode({ emoji, label, highlight }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1.5 text-center">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${
          highlight ? "bg-n8n/20 ring-2 ring-n8n/50" : "bg-white/5"
        }`}
      >
        {emoji}
      </div>
      <span className="text-xs font-medium text-white/60">{label}</span>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="28" height="16" viewBox="0 0 28 16" fill="none" className="shrink-0 text-white/30">
      <motion.path
        d="M0 8h24M20 3l5 5-5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
    </svg>
  );
}

function Insight({ children, color }) {
  return (
    <div
      className="mt-8 flex items-start gap-3 rounded-2xl border-l-4 bg-white/[0.03] p-5"
      style={{ borderColor: color }}
    >
      <span className="text-xl">💡</span>
      <p className="text-base leading-relaxed text-white/75">{children}</p>
    </div>
  );
}
