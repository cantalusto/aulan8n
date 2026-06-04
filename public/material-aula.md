# 🤖 Bot de WhatsApp com IA — n8n + WAHA + Gemini

> Material de apoio da aula. Construa, do zero, um bot de WhatsApp com inteligência artificial — **100% gratuito** e rodando na **sua própria máquina**.

Ao final você terá um **agente de IA respondendo mensagens automaticamente** no WhatsApp — e, mais importante, vai entender **como cada peça funciona**.

**Stack:** `n8n` · `WAHA` · `Redis` · `Postgres` · `Google Gemini` · `Docker`

---

## 📋 Conteúdo

1. Pré-requisitos
2. Conceitos fundamentais (API · Webhook · Docker)
3. Tipos de WhatsApp e APIs
4. Subindo o ambiente
5. Construindo a automação (10 passos)
6. Testando e ativando
7. Próximos passos
8. Solução de problemas
9. Links úteis

> 💡 **No Notion:** digite `/sumário` (ou `/table of contents`) logo abaixo para gerar um índice navegável automático.

---

## ✅ Pré-requisitos

Prepare estes itens **antes** da aula. É tudo gratuito e leva poucos minutos.

### 🔑 Contas que você vai criar

- [ ] **Conta Google** — para gerar a *API Key* do Gemini no [Google AI Studio](https://aistudio.google.com/apikey) (tem free tier generosa).

> 💡 A conta do **n8n** você cria na hora, quando o Docker estiver rodando — não precisa fazer antes.

### 💻 Instalar na máquina

- [ ] **Docker + Docker Compose** — Docker Desktop no Windows/macOS, ou Docker Engine + Compose no Linux. É o que sobe todos os containers. → [Instalar Docker](https://docs.docker.com/get-docker/)
- [ ] **WhatsApp no celular** — para escanear o QR Code e conectar a sessão (igual ao WhatsApp Web).

> 💡 **WAHA, Redis e Postgres** não precisam de conta nem instalação manual — eles sobem sozinhos via Docker quando você roda `docker compose up -d`.

---

## 📚 Conceitos fundamentais

Três conceitos que aparecem o tempo todo na vida de dev. Vale entender de verdade.

### 1. O que é uma API?

Imagina um **restaurante**. Você não entra na cozinha para pegar a comida — você chama o **garçom**. Ele leva o seu pedido, a cozinha prepara, e ele traz de volta.

A **API é o garçom**: o intermediário entre dois sistemas que precisam conversar. Quando você usa o iFood, o app não fala direto com o restaurante — fala com a **API do iFood**, que fala com o restaurante.

**Anatomia de uma chamada de API:**

| Parte | O que é | Exemplo |
| --- | --- | --- |
| **Método** | O tipo de ação | `POST` (criar), `GET` (ler), `PUT` (atualizar), `DELETE` (deletar) |
| **URL** | O endereço de quem você chama | `https://api.exemplo.com/mensagens` |
| **Headers** | Autenticação (o "crachá") | `Authorization`, `X-Api-Key` |
| **Body** | O conteúdo que você envia | `{ "chatId": "...", "text": "oi" }` |

> 🎯 Hoje o bot vai chamar a **API do WAHA** o tempo todo: *"manda essa mensagem para esse número"*.

### 2. O que é um Webhook?

Como o sistema vai **saber** que chegou uma mensagem nova? Existem duas formas:

**🔁 Polling (PULL) — API tradicional**
Ligar para a transportadora a cada 5 min: *"já chegou? já chegou?"*. Funciona, mas cansa e gasta recurso.

**🔔 Webhook (PUSH)**
*"Me liga quando chegar."* Você cuida da sua vida e **eles** te avisam na hora.

| | Quem age | Como funciona |
| --- | --- | --- |
| **API tradicional** | Você | Vai **buscar** a informação (PULL) |
| **Webhook** | O outro sistema | A informação **vem até você** (PUSH) |

> 🎯 No bot: quando alguém manda mensagem, o **WAHA** detecta e **avisa o n8n via Webhook**. O n8n não fica perguntando — só recebe quando tem novidade.

### 3. O que é Docker?

Docker roda qualquer software dentro de uma "caixinha" isolada — o **container**. Cada caixinha já vem com tudo dentro (não precisa instalar Node, banco, dependências…). Um comando, e em ~30 segundos você tem um ambiente completo.

**Os 4 containers que vamos subir:**

| Container | Porta | Papel |
| --- | --- | --- |
| 💬 **WAHA** | `3000` | Conecta ao WhatsApp |
| 🔀 **n8n** | `5678` | Orquestra a automação |
| 🧠 **Redis** | `6379` | Memória das conversas (contexto por usuário) |
| 🗄️ **Postgres** | `5432` | Banco de dados interno do n8n |

> 🎯 Tudo gratuito, open-source e na sua máquina. Sem mensalidade, sem trial expirando, sem limite de mensagens.

---

## 📖 Tipos de WhatsApp e APIs

Existem **3 "tipos" de WhatsApp**:

1. **WhatsApp Padrão** — o comum, conversa pessoal.
2. **WhatsApp Business** — para pequenas empresas (catálogo, respostas rápidas, etiquetas), mas tudo manual.
3. **WhatsApp API** — onde a mágica acontece: sistemas externos enviam e recebem mensagens **automaticamente**. É o que Nubank, iFood e todo bot usam.

Dentro da API, você pode usar a **oficial** (Meta — mais cara e burocrática) ou as **não-oficiais**:

| API | Tipo |
| --- | --- |
| Z-API | Paga (trial de 2 dias) |
| Mega API | Paga |
| Evolution API | Open-source |
| **WAHA** ⭐ | Open-source — **é a que vamos usar** |

---

## ⚙️ Subindo o ambiente

### 3.1 · Subir o Docker Compose

O `docker-compose.yml` é uma **receita**: descreve quais containers subir e como configurá-los. Coloque o arquivo numa pasta vazia, abra o terminal nela e rode:

```bash
docker compose up -d
```

> O `-d` roda em segundo plano. Na **1ª vez**, o Docker baixa as imagens (3–5 min). Depois é instantâneo.

Verifique se subiu:

```bash
docker compose ps
```

Os 4 containers devem aparecer com status **Up**.

#### 📦 Conteúdo do `docker-compose.yml`

```yaml
services:
  # WhatsApp HTTP API — conecta ao WhatsApp
  waha:
    image: devlikeapro/waha:latest
    container_name: waha
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - WHATSAPP_HOOK_URL=http://host.docker.internal:5678/webhook/webhook
      - WHATSAPP_HOOK_EVENTS=message
      - WAHA_PRINT_QR=false
    volumes:
      - waha_sessions:/app/.sessions
    extra_hosts:
      - "host.docker.internal:host-gateway"

  # n8n — orquestra a automação
  n8n:
    image: n8nio/n8n:latest
    container_name: n8n
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - N8N_HOST=localhost
      - N8N_PORT=5678
      - N8N_PROTOCOL=http
      - WEBHOOK_URL=http://localhost:5678/
      - GENERIC_TIMEZONE=America/Sao_Paulo
      - DB_TYPE=postgresdb
      - DB_POSTGRESDB_HOST=postgres
      - DB_POSTGRESDB_PORT=5432
      - DB_POSTGRESDB_DATABASE=n8n
      - DB_POSTGRESDB_USER=n8n
      - DB_POSTGRESDB_PASSWORD=n8n
      - N8N_COMMUNITY_PACKAGES_ENABLED=true
      - N8N_COMMUNITY_PACKAGES_ALLOW_TOOL_USAGE=true
    volumes:
      - n8n_data:/home/node/.n8n
    extra_hosts:
      - "host.docker.internal:host-gateway"
    depends_on:
      - postgres
      - redis

  # Redis — memória das conversas
  redis:
    image: redis:7-alpine
    container_name: redis
    restart: unless-stopped
    command: redis-server --requirepass default
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  # Postgres — banco de dados interno do n8n
  postgres:
    image: postgres:16-alpine
    container_name: postgres
    restart: unless-stopped
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=n8n
      - POSTGRES_PASSWORD=n8n
      - POSTGRES_DB=n8n
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  waha_sessions:
  n8n_data:
  redis_data:
  postgres_data:
```

### 3.2 · Conectar o WhatsApp no WAHA

Acesse `localhost:3000` (igual conectar ao WhatsApp Web):

1. Conectar ao servidor → **Name:** `default` · **URL:** `http://localhost:3000`
2. Criar a sessão `default`
3. **Start → Login →** escanear o **QR Code**

Status muda para **WORKING**. Pronto — o WAHA já detecta tudo que chega no seu número.

### 3.3 · Configurar o n8n

Acesse `localhost:5678`. Na 1ª vez ele pede para criar uma conta — pode ser qualquer e-mail e senha, é tudo local. Depois pede uma **chave de ativação gratuita** (chega no e-mail, basta cadastrar).

### 3.4 · Instalar o Community Node do WAHA

O n8n tem centenas de integrações nativas, mas para o WAHA precisamos de uma extensão da comunidade (gratuita e oficial):

1. **Settings → Community Nodes → Install**
2. Digitar: `n8n-nodes-waha`
3. Aceitar os termos → **Install**

---

## 🔧 Construindo a automação

O fluxo completo, do gatilho à resposta:

```
Webhook → Dados (Set) → Switch → AI Agent → Send Seen → Send Text
                                     ├── Google Gemini (modelo)
                                     └── Redis (memória)
```

### 4.1 · Criando o Webhook

Toda automação começa com um **gatilho**. O nosso: chegou mensagem no WhatsApp.

1. **New Workflow** → renomear para "Bot WhatsApp"
2. Adicionar node → **Webhook**
3. **HTTP Method:** `POST` (o WAHA manda em POST)
4. **Path:** `webhook` (exatamente assim — é como o WAHA está configurado)
5. Copiar a **URL de teste** do webhook

### 4.2 · Configurar o webhook no WAHA

Avise o WAHA: *"sempre que chegar mensagem, manda nesse endereço"*.

1. Voltar em `localhost:3000`
2. Configuração da sessão → **Webhooks**
3. Colar a URL do n8n
4. Em **Events**: deixar marcado **APENAS** `message`
5. **Update**

> ⚠️ Outros eventos (status, presença online) vão poluir o fluxo. Só `message`.

### 4.3 · Receber a primeira mensagem

1. No n8n, clique em **"Listen for test event"**
2. Peça para **alguém** te mandar mensagem (⚠️ **não pode ser você mesmo** — o WAHA não dispara webhook para suas próprias mensagens)
3. Veja quanta informação vem: telefone, nome, texto, ID, timestamp…
4. Mude para o modo **Schema** (mais fácil de visualizar)
5. **PINE** a mensagem (importante!) — para ficar salva nos próximos passos

### 4.4 · Node "Dados" (Set Fields)

**Boa prática:** ter um único lugar onde extraímos só o que importa. Se a estrutura do WAHA mudar amanhã, você mexe num lugar só.

1. Adicionar node → **Set** (renomear para "Dados")
2. Adicionar os campos abaixo (arrastando do JSON da esquerda):

| Campo | De onde vem |
| --- | --- |
| `event` | body → event |
| `session` | body → session |
| `chatId` | body → payload → from |
| `pushName` | body → payload → _data → Info → PushName |
| `payload_id` | body → payload → id |
| `message` | body → payload → body |
| `fromMe` | body → payload → fromMe |

3. Executar e **pinar**

### 4.5 · Switch — filtrar eventos

Só queremos responder a mensagens novas. Se vier outro evento, o fluxo simplesmente para.

1. Adicionar node → **Switch** · Modo: **Rules**
2. Condição: `event` **igual a** `message`
3. Renomear o output para "message"

### 4.6 · AI Agent — o cérebro

Recebe a mensagem do usuário e gera a resposta.

1. Adicionar node → **AI Agent**
2. **Source for Prompt:** Define Below
3. **Prompt:** arrastar `message` do node Dados
4. **Add Option → System Message** (a personalidade do bot):

```
Você é um assistente virtual simpático e prestativo.
Responda sempre em português brasileiro.
Seja conciso e direto nas respostas.
Não use markdown — as respostas serão enviadas no WhatsApp.
```

> 💡 O System Message é a **personalidade** do bot. Tudo que você escrever aqui, ele segue.

### 4.7 · Chat Model — Google Gemini

O cérebro do agente. O Gemini tem free tier generosa.

1. No node **Google Gemini** → Create credential
2. Google AI Studio → **Create API Key** → copiar → colar no n8n → salvar
3. **Model:** `models/gemini-2.0-flash` (ou outro disponível na free tier)
4. **Add Option → Temperature:** `0.4`

> 💡 **Temperature** controla a "criatividade": `0` = robótico · `1` = criativo (pode alucinar) · `0.4` = meio-termo bom.

### 4.8 · Memory — Redis

Sem memória, o bot esquece tudo a cada mensagem. Com Redis, ele lembra do contexto.

1. No node **Redis Memory** → Create credential:
   - **Host:** `host.docker.internal`
   - **Port:** `6379`
   - **Password:** `default`
2. **Session ID:** Define Below → arrastar `chatId` do node Dados
3. **Session TTL:** `1800` (segundos = 30 minutos)
4. **Context Window Length:** `5` (últimas 5 mensagens)

> 💡 Por que `chatId`? Ele identifica a conversa: **cada número tem memória separada**. Dá para conversar com 100 pessoas ao mesmo tempo, com 100 contextos diferentes.
>
> **TTL** = por quanto tempo a conversa fica salva (depois disso, o bot "esquece"). **Context Window** = quantas mensagens passadas ele considera.

### 4.9 · WAHA Send Seen — marcar como visto

Marca a mensagem como visualizada antes de responder (sensação natural — o checkzinho azul).

1. Adicionar node → **WAHA → Send Seen**
2. Create credential → **URL:** `http://host.docker.internal:3000`
3. Mapear:
   - `session` ← Dados.session
   - `chatId` ← Dados.chatId
   - `messageId` ← Dados.payload_id

### 4.10 · WAHA Send Text — enviar resposta

A última peça: enviar a resposta de volta pro WhatsApp.

1. Adicionar node → **WAHA → Send Text**
2. Mapear:
   - `session` ← Dados.session
   - `chatId` ← Dados.chatId
   - `text` ← **output do AI Agent**

> ⚠️ **Atenção:** o `text` é o **output do AI Agent** (a resposta gerada), **não** a `message` do usuário.

---

## ▶️ Testando e ativando

### 5.1 · Testar

1. Peça para alguém mandar mensagem
2. Acompanhe a execução fluindo pelo workflow:

```
Webhook recebe → Dados extrai → Switch filtra → IA gera resposta → Marca como visto → Envia 📤
```

### 5.2 · Ativar em produção

Em modo de teste, o webhook só funciona enquanto você clica em "Listen". Para rodar 24h por dia:

1. Clicar em **Active** (Publish) no canto superior direito
2. **Trocar a URL no WAHA** pela URL de **produção** (sem o `/test/`)

> ✅ Pronto! Pode fechar o n8n — o bot continua vivo enquanto o Docker estiver rodando.

---

## 🚀 Próximos passos

Você aprendeu muito mais que um bot:

- ✅ Como APIs e Webhooks funcionam
- ✅ Como usar Docker para subir ambientes complexos
- ✅ Como integrar IA generativa em automações
- ✅ Como dar memória contextual a um agente
- ✅ Como construir fluxos no n8n com boas práticas

A base é a mesma para bot de Telegram, integração com CRMs, automação de e-mail, scraping… **o céu é o limite.**

**Experimente:**

- 🎭 Mudar o **System Message** para criar bots com personalidades diferentes
- 🌿 Adicionar mais ramos no **Switch** para tratar comandos específicos
- 📊 Conectar ao **Google Sheets** para salvar leads automaticamente

---

## 🆘 Solução de problemas

| Problema | O que fazer |
| --- | --- |
| Containers não sobem | Veja os logs: `docker compose logs <serviço> --tail 50` |
| Não recebo o webhook de teste | A mensagem **não pode** ser enviada por você mesmo; peça para outra pessoa |
| WAHA não fica `WORKING` | Reescaneie o QR Code; confira se o celular está com internet |
| Bot não responde | Confira se o workflow está **Active** e se a URL no WAHA é a de **produção** (sem `/test/`) |
| Erro de conexão com Redis | Use `host.docker.internal` como host (não `localhost`) e senha `default` |
| Gemini retorna erro | Verifique se a **API Key** está válida e se o modelo escolhido existe na free tier |

> Comandos úteis:
> ```bash
> docker compose ps                      # status dos containers
> docker compose logs n8n --tail 50      # logs do n8n
> docker compose restart                 # reiniciar tudo
> docker compose down                    # parar e remover
> ```

---

## 🔗 Links úteis

- [Google AI Studio (API Key do Gemini)](https://aistudio.google.com/apikey)
- [Instalar Docker](https://docs.docker.com/get-docker/)
- [n8n](https://n8n.io) · [Documentação](https://docs.n8n.io)
- [WAHA — WhatsApp HTTP API](https://waha.devlike.pro)
- [Community Node `n8n-nodes-waha`](https://www.npmjs.com/package/n8n-nodes-waha)

---

> 💪 Você acabou de montar uma infraestrutura que muitas empresas pagam por mês — de graça, na sua máquina, pra sempre. Qualquer dúvida, é só chamar!
