(function () {
  "use strict";

  const copy = {
    "pt-BR": {
      meta: {
        title: "Helix — Notas acadêmicas com agentes de IA sob o seu controle",
        description:
          "Helix é um aplicativo local-first de notas acadêmicas para teses e artigos: suas notas ficam no seu computador, e cada agente de IA conectado via MCP tem só a permissão que você der, com cada acesso registrado."
      },
      text: {
        skip: "Pular para o conteúdo principal",
        "nav.principles": "Princípios",
        "nav.features": "Recursos",
        "nav.agents": "Agentes",
        "nav.security": "Segurança",
        "nav.roadmap": "Roadmap",
        "nav.faq": "FAQ",
        "hero.badge": "Pré-venda aberta · alpha em 20/12/2026 para Linux e Windows",
        "hero.title": "Notas acadêmicas que são suas, com agentes de IA que só fazem o que você libera.",
        "hero.subline": "Um caderno local-first para teses, artigos e notas de leitura. Seus textos ficam no seu computador, sem conta obrigatória e sem telemetria. Cada agente de IA tem a permissão que você der, e cada acesso fica registrado.",
        "hero.ctaPrimary": "Garantir licença de fundador",
        "hero.ctaSecondary": "Ver o roadmap",
        "mockup.alt": "Ilustração da janela do Helix: trilho escuro com ícones à esquerda, lista de notas da tese e das leituras ao centro e, à direita, o quadro de agentes conectados (Claude Code com leitura e escrita, Codex só com leitura, Gemini CLI bloqueado) acima de um trecho da nota com um wikilink em verde-menta e o aviso de que o Claude Code editou a nota, com Desfazer.",
        "mockup.search": "Buscar notas",
        "mockup.groupThesis": "Tese",
        "mockup.note1": "Capítulo 1 · Introdução",
        "mockup.note2": "Capítulo 2 · Espaço vivido",
        "mockup.note3": "Capítulo 3 · Método",
        "mockup.note4": "Plano de escrita",
        "mockup.groupLibrary": "Leituras",
        "mockup.archived": "Arquivados",
        "mockup.path": "tese / capitulo-2-espaco-vivido.md",
        "mockup.saved": "Salvo localmente · Markdown",
        "mockup.metricLabel": "Palavras na tese",
        "mockup.metricNum": "48.210",
        "mockup.metricDelta": "↑ 1.204 hoje",
        "mockup.proseStart": "A casa abriga o devaneio, como em ",
        "mockup.wikilink": "Capítulo 2 · Espaço vivido",
        "mockup.proseMid": ". A leitura de ",
        "mockup.proseEnd": " sustenta a passagem das notas de leitura para o texto final.",
        "mockup.backlinks": "Claude Code editou há 2 min · versão anterior no histórico",
        "mockup.mcpTag": "Desfazer",
        "principles.eyebrow": "Princípios",
        "principles.title": "Feito para pesquisa de longo prazo",
        "principles.p1Title": "Arquivos que são seus",
        "principles.p1Body":
          "Suas notas ficam em uma pasta de arquivos Markdown no seu computador, sem conta obrigatória e funcionando offline.",
        "principles.p2Title": "Escrita acadêmica",
        "principles.p2Body": "Feito para teses, artigos e fichamentos: links entre notas, grifos, histórico de cada versão e, na beta, escrita à mão lado a lado. Citações em ABNT chegam na v0.2.",
        "principles.p3Title": "IA nos seus termos",
        "principles.p3Body": "Agentes rodam na sua máquina via MCP, só com leitura por padrão, com permissão por agente e cada acesso registrado.",
        "features.eyebrow": "Recursos e status",
        "features.title": "O que existe agora e o que vem depois",
        "features.lead":
          "O Helix está em desenvolvimento inicial. Cada recurso abaixo indica com clareza em qual etapa será entregue.",
        "features.alphaPill": "Disponível no alpha",
        "features.alphaMeta": "Dez 2026 · Linux e Windows",
        "features.a1": "Notas em Markdown com <code>[[wikilinks]]</code> e backlinks.",
        "features.a2": "Busca de texto completo e paleta <code>Ctrl K</code> para notas, grifos e comandos.",
        "features.a3": "Histórico de versões de cada nota, com restaurar e desfazer.",
        "features.a4": "Agentes de IA no seu computador via MCP (Claude Code, Claude Desktop, Codex, OpenCode e Gemini CLI), conectados em um clique.",
        "features.a5": "Permissão por agente (bloqueado, só leitura, leitura e escrita) e registro de cada acesso.",
        "features.a6": "Notas entregues aos agentes como dado, não como instrução.",
        "features.a7": "Aplicativo para Linux (AppImage) e Windows (experimental).",
        "features.betaPill": "No beta",
        "features.betaMeta": "Fev 2027 · v0.1.0",
        "features.b1": "Helix Sync: sincronização cifrada de ponta a ponta entre seus aparelhos.",
        "features.b2": "Android (prévia em janeiro), macOS e instalador do Windows.",
        "features.b3": "Escrita à mão com caneta e transcrição (OCR) no motor que você escolher, inclusive local.",
        "features.b4": "Seu vault em arquivos Markdown puros, legíveis diretamente pelo Obsidian.",
        "features.b5": "Criptografia ponta a ponta opcional por pasta ou para todo o vault (AES-256-GCM, Argon2id, troca de chaves híbrida pós-quântica ML-KEM-768 + X25519).",
        "features.laterPill": "Depois",
        "features.laterMeta": "Após o beta · v0.2",
        "features.l1": "Gerenciador de referências: DOI, ISBN, arXiv, PubMed e BibTeX; citações em ABNT, APA, Chicago e Vancouver; importação do Zotero.",
        "features.l2": "Agentes remotos (ChatGPT, Claude.ai, Grok, Gemini app) e mais agentes locais (Hermes Agent, OpenBot).",
        "features.l3": "Destaques em PDF e visualização em grafo das conexões entre notas.",
        "agents.eyebrow": "Arquitetura local",
        "agents.title": "Como funciona com agentes de IA",
        "agents.lead":
          "Os agentes se conectam ao Helix pelo protocolo aberto MCP na sua própria máquina. Você decide o que pode ser lido e acompanha o registro completo.",
        "agents.n1Label": "01 · Na sua máquina",
        "agents.n1Title": "Agente local",
        "agents.n2Label": "02 · Protocolo",
        "agents.n2Sub": "Model Context Protocol local",
        "agents.n3Label": "03 · Controle",
        "agents.n3Sub": "Permissão por agente + registro de acessos",
        "agents.n4Label": "04 · Disco local",
        "agents.n4Title": "Seu vault",
        "agents.n4Sub": "Pasta de arquivos Markdown",
        "agents.g1Title": "Permissão explícita",
        "agents.g1Body": "Todo agente novo começa só com leitura. Você libera a escrita, ou bloqueia, agente por agente.",
        "agents.g2Title": "Registro de auditoria",
        "agents.g2Body":
          "Cada leitura ou tentativa bloqueada é registrada localmente com horário, nome do agente e arquivo consultado.",
        "security.eyebrow": "Privado por desenho",
        "security.title": "Segurança e privacidade",
        "security.lead":
          "Sem telemetria, sem formatos proprietários e com criptografia opcional para o que precisa permanecer sigiloso.",
        "security.s1Title": "Arquivos locais",
        "security.s1Body":
          "Suas notas vivem no seu computador. O aplicativo funciona completamente offline e não exige cadastro.",
        "security.s2Title": "Sem telemetria",
        "security.s2Body": "Nenhuma métrica de uso, nenhum rastreador e nenhum envio em segundo plano.",
        "security.s3Title": "Agentes só leem por padrão",
        "security.s3Body": "O acesso via MCP começa restrito à leitura, com permissão por agente e registro local de cada acesso.",
        "security.s4Title": "Criptografia opcional (beta)",
        "security.s4Body":
          "Ative criptografia ponta a ponta apenas em pastas sensíveis ou no vault inteiro, mantendo o restante em Markdown aberto.",
        "security.techSummary": "Detalhes técnicos",
        "security.techBody":
          "A criptografia opcional prevista para o beta usa cifragem autenticada `AES-256-GCM`, derivação de chave com `Argon2id` e troca de chaves híbrida pós-quântica `ML-KEM-768 + X25519`. O recurso pode ser aplicado por pasta ou ao vault completo.",
        "roadmap.eyebrow": "Cronograma",
        "roadmap.title": "Roadmap",
        "roadmap.r1Date": "20 dez 2026",
        "roadmap.r1Title": "Alpha · Linux e Windows",
        "roadmap.r1Body": "Notas em Markdown, wikilinks, busca, histórico de versões e agentes de IA locais com permissão por agente e registro de acessos. Abre a pré-venda da licença de fundador.",
        "roadmap.r2Date": "Fev 2027 (estimativa)",
        "roadmap.r2Title": "Beta v0.1.0",
        "roadmap.r2Body": "Helix Sync cifrado de ponta a ponta, Android (com prévia em janeiro), macOS e instalador do Windows, escrita à mão com OCR, vault compatível com o Obsidian e criptografia opcional. Abre a assinatura.",
        "roadmap.r3Date": "Após o beta",
        "roadmap.r3Title": "Depois · v0.2",
        "roadmap.r3Body": "Gerenciador de referências (ABNT, APA, Chicago, Vancouver e Zotero), agentes remotos, destaques em PDF e visualização em grafo.",
        "roadmap.note": "As datas são estimativas de um projeto independente e podem mudar. O que a licença de fundador garante, com reembolso, está nos termos de uso.",
        "faq.eyebrow": "Perguntas frequentes",
        "faq.title": "Dúvidas diretas",
        "faq.q1": "Quanto custa?",
        "faq.a1": "Na pré-venda, a licença de fundador custa R$ 500, em pagamento único, e inclui o app e o Helix Sync para sempre. Depois da pré-venda, o Helix terá assinatura de R$ 14,99 por mês ou R$ 120 por ano. Você tem 14 dias para desistir e receber tudo de volta.",
        "faq.q2": "Substitui o Obsidian?",
        "faq.a2": "Pode substituir para quem quer notas acadêmicas com agentes de IA sob controle, sem obrigar migração definitiva. Na beta, o vault fica em arquivos Markdown puros que o próprio Obsidian continua lendo.",
        "faq.q3": "Funciona offline?",
        "faq.a3": "Sim. Edição, busca, wikilinks, histórico de versões e agentes locais funcionam sem conexão com a internet.",
        "faq.q4": "Quais agentes funcionam?",
        "faq.a4": "No alpha, agentes locais via MCP: Claude Code, Claude Desktop, Codex, OpenCode e Gemini CLI. Hermes Agent, OpenBot e agentes remotos (ChatGPT, Claude.ai, Grok e Gemini app) ficam para depois do beta.",
        "faq.q5": "Meus dados são enviados para algum lugar?",
        "faq.a5":
          "Não por padrão. O Helix não coleta telemetria nem sincroniza notas sem sua escolha. Os dados só saem da sua máquina se você configurar explicitamente um provedor em nuvem para OCR ou um agente remoto no futuro.",
        "signup.eyebrow": "Lista de avisos",
        "signup.title": "Prefere esperar? Receba os avisos",
        "signup.lead": "Deixe seu e-mail para saber do alpha, da prévia do Android e do beta.",
        "signup.label": "Endereço de e-mail",
        "signup.button": "Quero receber os avisos",
        "signup.privacy": "Usamos seu e-mail só para avisos sobre testes, lançamentos e a pré-venda do Helix. Você confirma a inscrição por e-mail e sai quando quiser, pelo link em cada aviso. A lista fica no Buttondown.",
        "nav.founder": "Pré-venda",
        "founder.eyebrow": "Pré-venda até 14/02/2027",
        "founder.title": "Licença de fundador",
        "founder.lead": "Um pagamento, o Helix para sempre. Quem entra agora usa o alpha desde 20 de dezembro, recebe cada versão antes e ajuda a decidir o que vem depois.",
        "founder.diffTitle": "O que o Helix faz que outros apps de notas não fazem",
        "founder.d1Title": "Cada agente com sua permissão",
        "founder.d1Body": "Bloqueado, só leitura ou leitura e escrita, agente por agente. Agentes novos só leem.",
        "founder.d2Title": "Registro de cada acesso",
        "founder.d2Body": "O que o agente pediu, em qual nota e se pôde. Fica no seu computador.",
        "founder.d3Title": "Desfazer o que a IA mudou",
        "founder.d3Body": "Antes de cada alteração de um agente, a versão anterior vai para o histórico, e você vê a mudança na hora, com Desfazer.",
        "founder.d4Title": "Notas não viram ordens",
        "founder.d4Body": "O texto das notas chega aos agentes como dado. Uma instrução escondida numa nota colada não comanda a IA.",
        "founder.d5Title": "Conectar em um clique",
        "founder.d5Body": "Claude Code, Claude Desktop, Codex, OpenCode e Gemini CLI, com prévia do que muda no arquivo e cópia de segurança.",
        "founder.d6Title": "Nada sai sem você",
        "founder.d6Body": "Sem conta, sem telemetria, funciona offline. A sincronização, quando chegar, é cifrada de ponta a ponta.",
        "founder.priceLabel": "Licença de fundador",
        "founder.price": "R$ 500",
        "founder.priceNote": "pagamento único",
        "founder.i1": "O app em todas as versões futuras, em todos os sistemas",
        "founder.i2": "Helix Sync sem mensalidade, com a cota do plano anual",
        "founder.i3": "Acesso antecipado a cada nova versão",
        "founder.i4": "Voto nas prioridades do roadmap",
        "founder.later": "Depois da pré-venda: assinatura de R$ 14,99/mês ou R$ 120/ano.",
        "founder.platformsTitle": "O que você recebe e quando",
        "founder.p1": "20/12/2026: Linux (AppImage) e Windows (experimental)",
        "founder.p2": "Janeiro de 2027: prévia do Android",
        "founder.p3": "Até 14/02/2027: instalador do Windows, macOS, Android e Helix Sync, ou seu dinheiro de volta",
        "founder.cta": "Garantir licença de fundador",
        "founder.fine": "14 dias para desistir, com reembolso integral. Pagamento pelo Stripe, com nota fiscal. Impostos do seu país aparecem no checkout. Fora do Brasil, seu banco converte o valor.",
        "founder.terms": "Termos de uso",
        "founder.refund": "Política de reembolso",
        "founder.closedTitle": "A pré-venda terminou",
        "founder.closedBody": "A licença de fundador foi vendida até 14/02/2027. Agora o Helix está disponível por assinatura: R$ 14,99/mês ou R$ 120/ano, com o app e o Helix Sync.",
        "faq.q6": "Em quais sistemas funciona?",
        "faq.a6": "Desde 20/12/2026, em Linux (AppImage) e Windows. A versão para Windows do alpha é experimental e não tem assinatura digital, então o Windows mostra um aviso na primeira vez que você a abre. A prévia do Android sai em janeiro de 2027; o instalador do Windows, o macOS e o Android ficam prontos até 14/02/2027.",
        "faq.q7": "E se uma versão prometida não sair?",
        "faq.a7": "Se o instalador do Windows, o macOS ou o Android não estiverem disponíveis até 14/02/2027, quem comprou a licença de fundador pode pedir o reembolso integral até 16/03/2027. Fora isso, você tem 14 dias para desistir de qualquer compra.",
        "notice.text": "Este site não usa cookies nem rastreamento.",
        "notice.link": "Privacidade",
        "notice.close": "Fechar",
        "founder.placeholder": "Checkout em configuração: coloque o endereço do Payment Link do Stripe no href do botão.",
        "mockup.note5": "Bachelard · A poética do espaço",
        "mockup.agentsLabel": "Agentes conectados",
        "mockup.permWrite": "Leitura e escrita",
        "mockup.permRead": "Só leitura",
        "mockup.permBlocked": "Bloqueado",
        "mockup.proseAuthor": "Bachelard",
        "footer.project": "Um projeto derossi.dev · 2026",
        "footer.terms": "Termos de uso",
        "footer.privacy": "Privacidade",
        "footer.refund": "Reembolso",
        "footer.contact": "Contato"
      },
      aria: {
        "nav.aria": "Navegação principal",
        "lang.aria": "Idioma",
        "agents.diagramAria":
          "Fluxo de acesso de agentes locais: Agente local envia consulta via MCP para o Helix, que verifica permissões somente leitura e grava no registro de auditoria antes de ler o seu vault.",
        "agents.logAria": "Exemplo de registro de auditoria",
        "notice.aria": "Aviso de privacidade"
      },
      placeholder: {
        "signup.placeholder": "voce@universidade.edu.br"
      },
      formPlaceholderNotice:
        "Formulário em modo de demonstração: conecte o endereço de destino no atributo action do HTML para receber inscrições."
    },
    "en-GB": {
      meta: {
        title: "Helix — Academic notes with AI agents you control",
        description:
          "Helix is a local-first academic notes app for theses and papers: your notes stay on your computer, and each AI agent connected via MCP gets only the permission you give it, with every access logged."
      },
      text: {
        skip: "Skip to main content",
        "nav.principles": "Principles",
        "nav.features": "Features",
        "nav.agents": "Agents",
        "nav.security": "Security",
        "nav.roadmap": "Roadmap",
        "nav.faq": "FAQ",
        "hero.badge": "Pre-sale open · alpha on 20 Dec 2026 for Linux and Windows",
        "hero.title": "Academic notes that are yours, with AI agents that only do what you allow.",
        "hero.subline": "A local-first notebook for theses, papers and reading notes. Your writing stays on your computer, with no required account and no telemetry. Each AI agent gets the permission you give it, and every access is logged.",
        "hero.ctaPrimary": "Get the founder licence",
        "hero.ctaSecondary": "View roadmap",
        "mockup.alt": "Illustration of the Helix window: a dark icon rail on the left, thesis and reading notes in the centre and, on the right, the connected agents panel (Claude Code with read and write, Codex read-only, Gemini CLI blocked) above a passage of the note with a mint-green wikilink and a notice that Claude Code edited the note, with Undo.",
        "mockup.search": "Search notes",
        "mockup.groupThesis": "Thesis",
        "mockup.note1": "Chapter 1 · Introduction",
        "mockup.note2": "Chapter 2 · Lived space",
        "mockup.note3": "Chapter 3 · Method",
        "mockup.note4": "Writing plan",
        "mockup.groupLibrary": "Reading notes",
        "mockup.archived": "Archived",
        "mockup.path": "thesis / chapter-2-lived-space.md",
        "mockup.saved": "Saved locally · Markdown",
        "mockup.metricLabel": "Words in thesis",
        "mockup.metricNum": "48,210",
        "mockup.metricDelta": "↑ 1,204 today",
        "mockup.proseStart": "The house shelters daydreaming, as in ",
        "mockup.wikilink": "Chapter 2 · Lived space",
        "mockup.proseMid": ". Reading ",
        "mockup.proseEnd": " anchors the move from reading notes to the final text.",
        "mockup.backlinks": "Claude Code edited 2 min ago · previous version in history",
        "mockup.mcpTag": "Undo",
        "principles.eyebrow": "Principles",
        "principles.title": "Built for long-term research",
        "principles.p1Title": "Files you own",
        "principles.p1Body":
          "Your notes stay in a folder of plain Markdown files on your computer. No account required, works offline.",
        "principles.p2Title": "Academic writing",
        "principles.p2Body": "Designed for theses, papers and reading notes: links between notes, highlights, every version kept and, in the beta, handwriting side by side. ABNT citations arrive in v0.2.",
        "principles.p3Title": "AI on your terms",
        "principles.p3Body": "Agents run on your machine over MCP, read-only by default, with per-agent permission and every access logged.",
        "features.eyebrow": "Features and status",
        "features.title": "What is built first and what follows",
        "features.lead":
          "Helix is in early development. Every feature below is labelled with the release stage in which it is planned.",
        "features.alphaPill": "Available in the alpha",
        "features.alphaMeta": "Dec 2026 · Linux and Windows",
        "features.a1": "Markdown notes with <code>[[wikilinks]]</code> and backlinks.",
        "features.a2": "Full-text search and a <code>Ctrl K</code> palette for notes, highlights and commands.",
        "features.a3": "Version history for every note, with restore and undo.",
        "features.a4": "AI agents on your computer via MCP (Claude Code, Claude Desktop, Codex, OpenCode and Gemini CLI), connected in one click.",
        "features.a5": "Per-agent permission (blocked, read-only, read and write) and a log of every access.",
        "features.a6": "Notes reach agents as data, not as instructions.",
        "features.a7": "App for Linux (AppImage) and Windows (experimental).",
        "features.betaPill": "Coming in the beta",
        "features.betaMeta": "Feb 2027 · v0.1.0",
        "features.b1": "Helix Sync: end-to-end encrypted sync across your devices.",
        "features.b2": "Android (preview in January), macOS and a Windows installer.",
        "features.b3": "Handwriting with a stylus and text recognition (OCR) with the engine you choose, including local ones.",
        "features.b4": "Your vault as plain Markdown files that Obsidian reads directly.",
        "features.b5": "Optional end-to-end encryption per folder or for the whole vault (AES-256-GCM, Argon2id, hybrid post-quantum key exchange ML-KEM-768 + X25519).",
        "features.laterPill": "Later",
        "features.laterMeta": "After the beta · v0.2",
        "features.l1": "Reference manager: DOI, ISBN, arXiv, PubMed and BibTeX; citations in ABNT, APA, Chicago and Vancouver; Zotero import.",
        "features.l2": "Remote agents (ChatGPT, Claude.ai, Grok, Gemini app) and more local agents (Hermes Agent, OpenBot).",
        "features.l3": "PDF highlights and a graph view of links between notes.",
        "agents.eyebrow": "Local architecture",
        "agents.title": "How it works with AI agents",
        "agents.lead":
          "Agents connect to Helix over the open MCP standard on your own machine. You control what they can read and keep a complete record.",
        "agents.n1Label": "01 · On your machine",
        "agents.n1Title": "Local agent",
        "agents.n2Label": "02 · Protocol",
        "agents.n2Sub": "Local Model Context Protocol",
        "agents.n3Label": "03 · Gatekeeper",
        "agents.n3Sub": "Per-agent permission + access log",
        "agents.n4Label": "04 · Local drive",
        "agents.n4Title": "Your vault",
        "agents.n4Sub": "Folder of Markdown files",
        "agents.g1Title": "Explicit permissions",
        "agents.g1Body": "Every new agent starts read-only. You allow writing, or block it, agent by agent.",
        "agents.g2Title": "Audit log",
        "agents.g2Body":
          "Every read request or blocked attempt is logged locally with timestamp, agent name, and file path.",
        "security.eyebrow": "Private by design",
        "security.title": "Security and privacy",
        "security.lead":
          "No telemetry, open formats, and optional encryption for material that needs to stay confidential.",
        "security.s1Title": "Local files",
        "security.s1Body":
          "Your notes stay on your computer. The app works fully offline and does not require an account.",
        "security.s2Title": "No telemetry",
        "security.s2Body": "No usage analytics, no trackers, and no background uploads.",
        "security.s3Title": "Agents read-only by default",
        "security.s3Body": "MCP access starts as read-only, with per-agent permission and a local log of every access.",
        "security.s4Title": "Optional encryption (beta)",
        "security.s4Body":
          "Enable end-to-end encryption on specific folders or the whole vault while keeping other notes in plain Markdown.",
        "security.techSummary": "Technical details",
        "security.techBody":
          "Optional encryption planned for the beta uses authenticated `AES-256-GCM` encryption, `Argon2id` key derivation, and post-quantum hybrid key exchange `ML-KEM-768 + X25519`. It can be enabled per folder or for the entire vault.",
        "roadmap.eyebrow": "Schedule",
        "roadmap.title": "Roadmap",
        "roadmap.r1Date": "20 Dec 2026",
        "roadmap.r1Title": "Alpha · Linux and Windows",
        "roadmap.r1Body": "Markdown notes, wikilinks, search, version history and local AI agents with per-agent permission and an access log. The founder pre-sale opens.",
        "roadmap.r2Date": "Feb 2027 (estimate)",
        "roadmap.r2Title": "Beta v0.1.0",
        "roadmap.r2Body": "End-to-end encrypted Helix Sync, Android (with a preview in January), macOS and a Windows installer, handwriting with OCR, an Obsidian-compatible vault and optional encryption. Subscriptions open.",
        "roadmap.r3Date": "After the beta",
        "roadmap.r3Title": "Later · v0.2",
        "roadmap.r3Body": "Reference manager (ABNT, APA, Chicago, Vancouver and Zotero), remote agents, PDF highlights and a graph view.",
        "roadmap.note": "Dates are estimates from an independent project and may change. What the founder licence guarantees, with refunds, is in the terms of use.",
        "faq.eyebrow": "Frequently asked questions",
        "faq.title": "Straight answers",
        "faq.q1": "How much does it cost?",
        "faq.a1": "During the pre-sale, the founder licence is a one-off payment of R$ 500 (Brazilian reais) and includes the app and Helix Sync for good. After the pre-sale, Helix will be a subscription at R$ 14.99 a month or R$ 120 a year. You have 14 days to change your mind and get all your money back.",
        "faq.q2": "Does it replace Obsidian?",
        "faq.a2": "It can, if you want academic notes with AI agents under your control, without forcing a permanent switch. In the beta, your vault stays plain Markdown files that Obsidian can still read directly.",
        "faq.q3": "Does it work offline?",
        "faq.a3": "Yes. Editing, search, wikilinks, version history and local agents work without an internet connection.",
        "faq.q4": "Which agents work?",
        "faq.a4": "In the alpha, local agents via MCP: Claude Code, Claude Desktop, Codex, OpenCode and Gemini CLI. Hermes Agent, OpenBot and remote agents (ChatGPT, Claude.ai, Grok and the Gemini app) come after the beta.",
        "faq.q5": "Is my data sent anywhere?",
        "faq.a5":
          "Not by default. Helix collects no telemetry and does not sync notes unless you choose to. Data leaves your machine only if you explicitly configure a cloud OCR provider or a remote agent later.",
        "signup.eyebrow": "Mailing list",
        "signup.title": "Rather wait? Get the updates",
        "signup.lead": "Leave your email to hear about the alpha, the Android preview and the beta.",
        "signup.label": "Email address",
        "signup.button": "Send me the updates",
        "signup.privacy": "We use your email only for news about testing, releases and the Helix pre-sale. You confirm by email and can leave at any time with the link in every message. The list is hosted by Buttondown.",
        "nav.founder": "Pre-sale",
        "founder.eyebrow": "Pre-sale until 14 Feb 2027",
        "founder.title": "Founder licence",
        "founder.lead": "Pay once, keep Helix for good. Founders use the alpha from 20 December, get every version first and help decide what comes next.",
        "founder.diffTitle": "What Helix does that other notes apps don’t",
        "founder.d1Title": "Each agent, its own permission",
        "founder.d1Body": "Blocked, read-only, or read and write, agent by agent. New agents can only read.",
        "founder.d2Title": "Every access logged",
        "founder.d2Body": "What the agent asked for, in which note, and whether it was allowed. Kept on your computer.",
        "founder.d3Title": "Undo what the AI changed",
        "founder.d3Body": "Before an agent changes a note, the previous version goes to the history, and you see the change at once, with Undo.",
        "founder.d4Title": "Notes don’t become commands",
        "founder.d4Body": "Note text reaches agents as data. An instruction hidden in a pasted note cannot steer the AI.",
        "founder.d5Title": "Connect in one click",
        "founder.d5Body": "Claude Code, Claude Desktop, Codex, OpenCode and Gemini CLI, with a preview of the change and a backup of the file.",
        "founder.d6Title": "Nothing leaves without you",
        "founder.d6Body": "No account, no telemetry, works offline. Sync, when it arrives, is end-to-end encrypted.",
        "founder.priceLabel": "Founder licence",
        "founder.price": "R$ 500",
        "founder.priceNote": "one-off payment, in Brazilian reais",
        "founder.i1": "The app in every future version, on every system",
        "founder.i2": "Helix Sync with no subscription fee, with the yearly plan quota",
        "founder.i3": "Early access to each new version",
        "founder.i4": "A vote on roadmap priorities",
        "founder.later": "After the pre-sale: R$ 14.99 a month or R$ 120 a year.",
        "founder.platformsTitle": "What you get, and when",
        "founder.p1": "20 Dec 2026: Linux (AppImage) and Windows (experimental)",
        "founder.p2": "January 2027: Android preview",
        "founder.p3": "By 14 Feb 2027: Windows installer, macOS, Android and Helix Sync, or your money back",
        "founder.cta": "Get the founder licence",
        "founder.fine": "14 days to change your mind, full refund. Paid through Stripe, with an invoice. Taxes due in your country are shown at checkout; your bank converts the amount.",
        "founder.terms": "Terms of use",
        "founder.refund": "Refund policy",
        "founder.closedTitle": "The pre-sale has ended",
        "founder.closedBody": "The founder licence was sold until 14 February 2027. Helix is now available by subscription: R$ 14.99 a month or R$ 120 a year, including the app and Helix Sync.",
        "faq.q6": "Which systems does it run on?",
        "faq.a6": "From 20 Dec 2026, Linux (AppImage) and Windows. The alpha Windows build is experimental and not digitally signed, so Windows shows a warning the first time you open it. The Android preview comes in January 2027; the Windows installer, macOS and Android are ready by 14 Feb 2027.",
        "faq.q7": "What if a promised version doesn’t ship?",
        "faq.a7": "If the Windows installer, macOS or Android are not available by 14 Feb 2027, founder licence buyers can ask for a full refund until 16 Mar 2027. Besides that, you have 14 days to change your mind on any purchase.",
        "notice.text": "This website uses no cookies and no tracking.",
        "notice.link": "Privacy",
        "notice.close": "Close",
        "founder.placeholder": "Checkout not set up yet: put the Stripe Payment Link address in the button’s href.",
        "mockup.note5": "Bachelard · The Poetics of Space",
        "mockup.agentsLabel": "Connected agents",
        "mockup.permWrite": "Read and write",
        "mockup.permRead": "Read-only",
        "mockup.permBlocked": "Blocked",
        "mockup.proseAuthor": "Bachelard",
        "footer.project": "A derossi.dev project · 2026",
        "footer.terms": "Terms of use",
        "footer.privacy": "Privacy",
        "footer.refund": "Refunds",
        "footer.contact": "Contact"
      },
      aria: {
        "nav.aria": "Main navigation",
        "lang.aria": "Language",
        "agents.diagramAria":
          "Local agent access flow: Local agent queries Helix over MCP, where read-only permissions and an audit log guard access to your Markdown vault.",
        "agents.logAria": "Example audit log",
        "notice.aria": "Privacy notice"
      },
      placeholder: {
        "signup.placeholder": "you@university.ac.uk"
      },
      formPlaceholderNotice:
        "Form is in placeholder mode: connect your form provider URL in the HTML action attribute to collect signups."
    }
  };

  let currentLang = "pt-BR";
  const buttons = document.querySelectorAll("[data-set-lang]");
  const form = document.querySelector(".signup-form");
  const statusEl = document.getElementById("signup-status");

  function renderSafeInlineCode(el, str) {
    if (str.indexOf("`") === -1) {
      el.textContent = str;
      return;
    }
    el.textContent = "";
    const parts = str.split("`");
    parts.forEach(function (part, idx) {
      if (idx % 2 === 1) {
        const code = document.createElement("code");
        code.textContent = part;
        el.appendChild(code);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function applyLang(lang) {
    const dict = copy[lang];
    if (!dict) return;

    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.meta.title;

    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", dict.meta.description);

    // Links para as páginas legais no idioma escolhido.
    document.querySelectorAll("[data-href-pt]").forEach(function (el) {
      el.setAttribute("href", el.getAttribute(lang === "pt-BR" ? "data-href-pt" : "data-href-en"));
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict.text, key)) {
        renderSafeInlineCode(el, dict.text[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict.aria, key)) {
        el.setAttribute("aria-label", dict.aria[key]);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict.placeholder, key)) {
        el.setAttribute("placeholder", dict.placeholder[key]);
      }
    });

    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === lang ? "true" : "false");
    });

    if (statusEl && statusEl.textContent) {
      statusEl.textContent = dict.formPlaceholderNotice;
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const lang = btn.getAttribute("data-set-lang");
      if (lang && lang !== currentLang) {
        applyLang(lang);
      }
    });
  });

  // Botão de compra ainda sem o Payment Link do Stripe: avisa em vez de levar a lugar nenhum.
  const founderStatus = document.getElementById("founder-status");
  document.querySelectorAll("[data-placeholder-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (founderStatus) founderStatus.textContent = copy[currentLang].text["founder.placeholder"];
    });
  });

  // A pré-venda vai até 14/02/2027 (inclusive, horário de Brasília). Depois, a seção mostra a assinatura.
  if (Date.now() >= Date.parse("2027-02-15T00:00:00-03:00")) {
    document.querySelectorAll(".founder").forEach(function (el) { el.classList.add("is-closed"); });
    document.querySelectorAll(".founder-open").forEach(function (el) { el.hidden = true; });
    document.querySelectorAll(".founder-closed").forEach(function (el) { el.hidden = false; });
  }

  // Aviso de privacidade: o site não usa cookies; o navegador só lembra que a pessoa fechou o aviso.
  const notice = document.getElementById("privacy-notice");
  const noticeKey = "helix-aviso-privacidade";
  let noticeClosed = false;
  try {
    noticeClosed = window.localStorage.getItem(noticeKey) === "fechado";
  } catch (e) {
    noticeClosed = false; // navegação privada sem armazenamento: o aviso volta a cada visita
  }
  if (notice && !noticeClosed) {
    notice.hidden = false;
    document.body.classList.add("has-privacy-notice");
    const closeBtn = document.getElementById("privacy-notice-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        notice.hidden = true;
        document.body.classList.remove("has-privacy-notice");
        try {
          window.localStorage.setItem(noticeKey, "fechado");
        } catch (e) {
          /* sem armazenamento: some só nesta visita */
        }
      });
    }
  }

  if (form && form.hasAttribute("data-placeholder-form")) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = copy[currentLang].formPlaceholderNotice;
      }
    });
  }
})();
