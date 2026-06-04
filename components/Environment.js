"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, Reveal, Card, CodeBlock } from "./ui";

const steps = [
  {
    n: "3.1",
    title: "Subir o Docker Compose",
    body: (
      <>
        <p className="mb-4 text-white/65">
          O <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-n8n">docker-compose.yml</code>{" "}
          é uma receita: descreve quais containers subir e como configurá-los.
          Coloque numa pasta vazia, abra o terminal nela e rode:
        </p>
        <CodeBlock title="terminal">docker compose up -d</CodeBlock>
        <p className="my-4 text-sm text-white/50">
          O <code className="font-mono text-white/70">-d</code> roda em segundo
          plano. Na 1ª vez baixa as imagens (3–5 min). Depois, instantâneo.
          Verifique com:
        </p>
        <CodeBlock title="terminal">docker compose ps</CodeBlock>
        <p className="mt-4 text-sm text-white/50">
          Os 4 containers devem aparecer com status <strong className="text-whats">Up</strong>.
        </p>
      </>
    ),
  },
  {
    n: "3.2",
    title: "Conectar o WhatsApp no WAHA",
    body: (
      <>
        <p className="mb-4 text-white/65">
          Igual conectar ao WhatsApp Web. Acesse{" "}
          <Mono>localhost:3000</Mono>:
        </p>
        <NumberedList
          items={[
            "Conectar ao servidor → Name: default · URL: http://localhost:3000",
            "Criar a sessão default",
            "Start → Login → escanear o QR Code",
          ]}
        />
        <p className="mt-4 text-sm text-white/50">
          Status muda para <strong className="text-whats">WORKING</strong>. Pronto —
          o WAHA já detecta tudo que chega no seu número.
        </p>
      </>
    ),
  },
  {
    n: "3.3",
    title: "Configurar o n8n",
    body: (
      <>
        <p className="text-white/65">
          Acesse <Mono>localhost:5678</Mono>. Na 1ª vez ele pede pra criar uma
          conta — pode ser qualquer e-mail e senha, é tudo local. Depois pede uma{" "}
          <strong className="text-white">chave de ativação gratuita</strong>{" "}
          (chega no e-mail, basta cadastrar).
        </p>
      </>
    ),
  },
  {
    n: "3.4",
    title: "Instalar o Community Node do WAHA",
    body: (
      <>
        <p className="mb-4 text-white/65">
          O n8n tem centenas de integrações nativas, mas para o WAHA precisamos
          de uma extensão da comunidade — gratuita e oficial:
        </p>
        <NumberedList
          items={[
            "Settings → Community Nodes → Install",
            "Digitar: n8n-nodes-waha",
            "Aceitar os termos → Install",
          ]}
        />
      </>
    ),
  },
];

export default function Environment() {
  return (
    <Section id="ambiente">
      <SectionHeader
        kicker="Parte 3 · Setup"
        time="10 min"
        accent="gemini"
        title="Subindo o ambiente em minutos"
        sub="Um arquivo, um comando, quatro containers. WAHA, n8n, Redis e Postgres prontos pra trabalhar."
      />

      {/* download CTA */}
      <Reveal>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-n8n/30 bg-gradient-to-r from-n8n/10 to-violet-500/10 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="text-lg font-bold text-white">📦 Material da aula</div>
            <p className="text-sm text-white/55">
              Baixe o <code className="font-mono text-n8n">docker-compose.yml</code> já configurado (webhook no path certo, Redis com senha, portas mapeadas).
            </p>
          </div>
          <a
            href="/docker-compose.yml"
            download
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-2.5 font-semibold text-black transition hover:scale-105"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
            </svg>
            Baixar arquivo
          </a>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gemini/30 to-violet-500/20 font-mono text-sm font-bold text-sky-300">
                  {s.n}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="mb-3 text-xl font-bold text-white">{s.title}</h3>
                  {s.body}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Mono({ children }) {
  return (
    <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-sky-300">
      {children}
    </code>
  );
}

function NumberedList({ items }) {
  return (
    <ol className="space-y-2">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white/70">
            {i + 1}
          </span>
          <span className="text-sm text-white/65">{it}</span>
        </li>
      ))}
    </ol>
  );
}
