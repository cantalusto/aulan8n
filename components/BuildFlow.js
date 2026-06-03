"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Section, SectionHeader, Reveal, CodeBlock } from "./ui";

/* The visual node flow */
const NODES = [
  { id: "webhook", label: "Webhook", emoji: "🪝", color: "#EA4B71", step: 0 },
  { id: "dados", label: "Dados (Set)", emoji: "📋", color: "#8b5cf6", step: 1 },
  { id: "switch", label: "Switch", emoji: "🔀", color: "#f59e0b", step: 2 },
  { id: "agent", label: "AI Agent", emoji: "🧠", color: "#3b82f6", step: 3 },
  { id: "seen", label: "Send Seen", emoji: "👀", color: "#22c55e", step: 6 },
  { id: "send", label: "Send Text", emoji: "📤", color: "#22c55e", step: 7 },
];

const SUB = [
  { label: "Gemini", emoji: "✨", color: "#4285F4" },
  { label: "Redis Memory", emoji: "🧠", color: "#ef4444" },
];

const STEPS = [
  {
    n: "4.1",
    title: "Criando o Webhook",
    color: "#EA4B71",
    desc: "Toda automação começa com um gatilho. O nosso: chegou mensagem no WhatsApp.",
    points: [
      "New Workflow → renomear para “Bot WhatsApp”",
      "Adicionar node → Webhook",
      "HTTP Method: POST (o WAHA manda em POST)",
      "Path: webhook (exatamente assim — é como o WAHA está configurado)",
      "Copiar a URL de teste do webhook",
    ],
  },
  {
    n: "4.2",
    title: "Configurar o webhook no WAHA",
    color: "#EA4B71",
    desc: "Agora avisamos o WAHA: “sempre que chegar mensagem, manda nesse endereço”.",
    points: [
      "Voltar em localhost:3000",
      "Configuração da sessão → Webhooks",
      "Colar a URL do n8n",
      "Events: deixar marcado APENAS message",
      "Update",
    ],
    warn: "Outros eventos (status, presença online) vão poluir o fluxo. Só message.",
  },
  {
    n: "4.3",
    title: "Receber a primeira mensagem",
    color: "#EA4B71",
    desc: "No n8n, clique em “Listen for test event” e peça pra alguém te mandar mensagem.",
    points: [
      "Não pode ser você mesmo — o WAHA não dispara webhook pra mensagens próprias",
      "Olha quanta info vem: telefone, nome, texto, ID, timestamp…",
      "Mudar para modo Schema (mais fácil de visualizar)",
      "PINAR a mensagem — pra ficar salva nos próximos passos",
    ],
  },
  {
    n: "4.4",
    title: "Node “Dados” (Set Fields)",
    color: "#8b5cf6",
    desc: "Boa prática: um único lugar onde extraímos só o que importa. Se o WAHA mudar amanhã, você mexe num lugar só.",
    table: [
      ["event", "body → event"],
      ["session", "body → session"],
      ["chatId", "body → payload → from"],
      ["pushName", "body → payload → _data → Info → PushName"],
      ["payload_id", "body → payload → id"],
      ["message", "body → payload → body"],
      ["fromMe", "body → payload → fromMe"],
    ],
  },
  {
    n: "4.5",
    title: "Switch — filtrar eventos",
    color: "#f59e0b",
    desc: "Só queremos responder a mensagens novas. Se vier outro evento, o fluxo simplesmente para.",
    points: [
      "Adicionar node → Switch · Modo: Rules",
      "Condição: event igual a message",
      "Renomear o output para “message”",
    ],
  },
  {
    n: "4.6",
    title: "AI Agent — o cérebro",
    color: "#3b82f6",
    desc: "Recebe a mensagem do usuário e gera a resposta.",
    points: [
      "Source for Prompt: Define Below",
      "Prompt: arrastar message do node Dados",
      "Add Option → System Message (a personalidade do bot):",
    ],
    code: `Você é um assistente virtual simpático e prestativo.
Responda sempre em português brasileiro.
Seja conciso e direto nas respostas.
Não use markdown — as respostas serão enviadas no WhatsApp.`,
  },
  {
    n: "4.7",
    title: "Chat Model — Google Gemini",
    color: "#4285F4",
    desc: "O cérebro do agente. Gemini tem free tier generosa.",
    points: [
      "Node Google Gemini → Create credential",
      "Google AI Studio → Create API Key → copiar → colar no n8n",
      "Model: models/gemini-2.0-flash",
      "Add Option → Temperature: 0.4 (natural sem alucinar)",
    ],
    tip: "Temperature: 0 = robótico · 1 = criativo (pode alucinar) · 0.4 = meio-termo bom.",
  },
  {
    n: "4.8",
    title: "Memory — Redis",
    color: "#ef4444",
    desc: "Sem memória, o bot esquece tudo a cada mensagem. Com Redis, ele lembra do contexto.",
    points: [
      "Create credential → Host: host.docker.internal · Port: 6379 · Password: default",
      "Session ID: Define Below → arrastar chatId do node Dados",
      "Session TTL: 1800 (30 min) · Context Window: 5 mensagens",
    ],
    tip: "chatId identifica a conversa: cada número tem memória separada. 100 pessoas ao mesmo tempo, 100 contextos.",
  },
  {
    n: "4.9",
    title: "WAHA Send Seen — marcar como visto",
    color: "#22c55e",
    desc: "Marca a mensagem como visualizada antes de responder. Dá uma sensação natural (checkzinho azul).",
    points: [
      "Adicionar node → WAHA → Send Seen",
      "Create credential → URL: http://host.docker.internal:3000",
      "Mapear: session ← Dados.session · chatId ← Dados.chatId · messageId ← Dados.payload_id",
    ],
  },
  {
    n: "4.10",
    title: "WAHA Send Text — enviar resposta",
    color: "#22c55e",
    desc: "A última peça: enviar a resposta de volta pro WhatsApp.",
    points: [
      "Adicionar node → WAHA → Send Text",
      "Mapear: session ← Dados.session · chatId ← Dados.chatId",
      "text ← OUTPUT do AI Agent (a resposta gerada, não a mensagem do usuário!)",
    ],
    warn: "Atenção: text é o output do AI Agent, não a message do usuário.",
  },
];

export default function BuildFlow() {
  const [active, setActive] = useState(null);

  return (
    <Section id="automacao">
      <SectionHeader
        kicker="Parte 4 · Mão na massa"
        time="25 min"
        title="Construindo a automação no n8n"
        sub="Dez passos, do gatilho à resposta. Aqui está o fluxo completo — clique num node pra ver onde ele entra."
      />

      {/* visual flow */}
      <Reveal>
        <div className="mb-14 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-y-6">
            {NODES.map((node, i) => (
              <div key={node.id} className="flex items-center">
                <FlowChip node={node} active={active === node.step} />
                {i < NODES.length - 1 && <Connector />}
              </div>
            ))}
          </div>

          {/* sub-nodes hanging off the agent */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs text-white/40">AI Agent usa →</span>
            {SUB.map((s) => (
              <span
                key={s.label}
                className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium"
                style={{
                  borderColor: `${s.color}55`,
                  background: `${s.color}15`,
                  color: s.color,
                }}
              >
                {s.emoji} {s.label}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* steps timeline */}
      <div className="relative space-y-5">
        <div className="absolute left-[27px] top-2 hidden h-full w-px bg-gradient-to-b from-n8n/40 via-violet-500/30 to-whats/40 sm:block" />
        {STEPS.map((s, i) => (
          <StepCard key={s.n} step={s} index={i} onHover={setActive} />
        ))}
      </div>
    </Section>
  );
}

function FlowChip({ node, active }) {
  return (
    <motion.div
      whileHover={{ scale: 1.06 }}
      className="flex flex-col items-center gap-2 px-1"
    >
      <div
        className="flex h-14 w-14 items-center justify-center rounded-2xl text-2xl transition-all duration-300"
        style={{
          background: `${node.color}1f`,
          boxShadow: active ? `0 0 24px 2px ${node.color}80` : "none",
          border: `1.5px solid ${node.color}${active ? "" : "44"}`,
        }}
      >
        {node.emoji}
      </div>
      <span className="whitespace-nowrap text-xs font-semibold text-white/70">
        {node.label}
      </span>
    </motion.div>
  );
}

function Connector() {
  return (
    <svg width="40" height="14" viewBox="0 0 40 14" className="mx-0.5 shrink-0 text-white/25 sm:mx-1">
      <line x1="0" y1="7" x2="32" y2="7" stroke="currentColor" strokeWidth="2" className="dashed-flow" />
      <path d="M30 2l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StepCard({ step, index, onHover }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => onHover(stepToNode(step.n))}
      onMouseLeave={() => onHover(null)}
      className="relative sm:pl-16"
    >
      {/* node dot */}
      <div
        className="absolute left-0 top-5 hidden h-14 w-14 items-center justify-center rounded-2xl font-mono text-xs font-bold sm:flex"
        style={{ background: `${step.color}22`, color: step.color, border: `1.5px solid ${step.color}55` }}
      >
        {step.n}
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="mb-2 flex items-center gap-2">
          <span
            className="rounded-md px-2 py-0.5 font-mono text-xs font-bold sm:hidden"
            style={{ background: `${step.color}22`, color: step.color }}
          >
            {step.n}
          </span>
          <h3 className="text-xl font-bold text-white">{step.title}</h3>
        </div>
        <p className="mb-4 text-white/60">{step.desc}</p>

        {step.points && (
          <ul className="space-y-2">
            {step.points.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white/70">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: step.color }} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}

        {step.table && (
          <div className="mt-2 overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-white/5 text-xs uppercase tracking-wide text-white/40">
                  <th className="px-4 py-2 font-semibold">Campo</th>
                  <th className="px-4 py-2 font-semibold">De onde vem</th>
                </tr>
              </thead>
              <tbody>
                {step.table.map(([field, from], i) => (
                  <tr key={field} className={i % 2 ? "bg-white/[0.02]" : ""}>
                    <td className="px-4 py-2 font-mono font-semibold" style={{ color: step.color }}>
                      {field}
                    </td>
                    <td className="px-4 py-2 font-mono text-xs text-white/55">{from}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {step.code && (
          <div className="mt-4">
            <CodeBlock title="System Message" lang="text">
              {step.code}
            </CodeBlock>
          </div>
        )}

        {step.tip && (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/[0.03] p-3 text-sm text-white/60">
            <span>💡</span>
            <span>{step.tip}</span>
          </div>
        )}
        {step.warn && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200/90">
            <span>⚠️</span>
            <span>{step.warn}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function stepToNode(n) {
  const map = {
    "4.1": 0, "4.2": 0, "4.3": 0,
    "4.4": 1, "4.5": 2,
    "4.6": 3, "4.7": 3, "4.8": 3,
    "4.9": 6, "4.10": 7,
  };
  return map[n];
}
