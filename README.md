# 🎓 Aula — Bot de WhatsApp com IA (n8n + WAHA + Gemini)

Apresentação interativa em scroll para conduzir a aula passo a passo. Feita em
**Next.js + Tailwind + Framer Motion**, pronta para deploy na **Vercel**.

A página cobre todo o roteiro:

1. **Abertura** — hero com mockup de WhatsApp respondendo sozinho
2. **Conceitos** — API (analogia do garçom), Webhook (PULL × PUSH animado), Docker (4 containers)
3. **WhatsApp & APIs** — 3 tipos de WhatsApp + APIs do mercado
4. **Ambiente** — terminais com copiar, download do `docker-compose.yml`
5. **Automação** — fluxo de nodes do n8n visualizado + os 10 passos detalhados
6. **Testar & Ativar** — pipeline de execução + produção
7. **Encerramento** — recap, próximos passos e dicas para o instrutor

> O material `docker-compose.yml` que os alunos baixam fica em `public/docker-compose.yml`
> (já com webhook no path `webhook`, Redis com senha `default` e as 4 portas mapeadas).

## Rodar localmente

```bash
npm install
npm run dev
# abre em http://localhost:3000
```

## Build de produção

```bash
npm run build
npm start
```

## Deploy na Vercel

A forma mais simples:

1. Suba este projeto num repositório no GitHub.
2. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repo.
3. A Vercel detecta o Next.js automaticamente — só clicar em **Deploy**.

Ou pelo CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # produção
```

Nenhuma variável de ambiente é necessária — é tudo estático.

## Personalizar

- Cores e animações: `tailwind.config.js` e `app/globals.css`
- Conteúdo de cada parte: arquivos em `components/`
- Material para download: `public/docker-compose.yml`
