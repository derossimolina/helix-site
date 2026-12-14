(function () {
  "use strict";

  const copy = {
    "pt-BR": {
      meta: {
        title: "Helix — Notas acadêmicas em Markdown, escrita à mão e agentes de IA locais",
        description:
          "Helix é um aplicativo local-first de notas acadêmicas em arquivos Markdown que pertencem a você, com escrita à mão, referências e agentes de IA via MCP no seu computador."
      },
      text: {
        skip: "Pular para o conteúdo principal",
        "nav.principles": "Princípios",
        "nav.features": "Recursos",
        "nav.agents": "Agentes",
        "nav.security": "Segurança",
        "nav.roadmap": "Roadmap",
        "nav.faq": "FAQ",
        "hero.badge": "Alpha em 20/12/2026 · Arch Linux",
        "hero.title": "Notas acadêmicas que são suas: Markdown, escrita à mão e agentes de IA no seu computador.",
        "hero.subline":
          "Um caderno local-first para teses, artigos e notas de leitura. Seus textos ficam em arquivos Markdown no seu disco, sem conta obrigatória e sem aprisionamento. Cite Bachelard, 1957, p. 26 em ABNT com um atalho.",
        "hero.ctaPrimary": "Quero testar o beta",
        "hero.ctaSecondary": "Ver o roadmap",
        "mockup.alt":
          "Ilustração da janela do aplicativo Helix: barra lateral escura com ícones à esquerda, lista de notas da tese e da biblioteca ao centro, e painel de leitura à direita exibindo a contagem de palavras da tese (48.210) e um trecho em fonte serifada com um wikilink sublinhado em verde-menta.",
        "mockup.search": "Buscar notas",
        "mockup.groupThesis": "Tese",
        "mockup.note1": "Capítulo 1 · Introdução",
        "mockup.note2": "Capítulo 2 · Espaço vivido",
        "mockup.note3": "Capítulo 3 · Método",
        "mockup.note4": "Anotação manuscrita (pendente)",
        "mockup.groupLibrary": "Biblioteca",
        "mockup.archived": "Arquivados",
        "mockup.path": "tese / capitulo-2-espaco-vivido.md",
        "mockup.saved": "Salvo localmente · Markdown",
        "mockup.metricLabel": "Palavras na tese",
        "mockup.metricNum": "48.210",
        "mockup.metricDelta": "↑ 1.204 hoje",
        "mockup.proseStart": "A casa abriga o devaneio, como em ",
        "mockup.wikilink": "Capítulo 2 · Espaço vivido",
        "mockup.proseMid": ". A leitura de ",
        "mockup.proseEnd": " sustenta a passagem das anotações manuscritas para o texto final em ABNT.",
        "mockup.backlinks": "4 backlinks · histórico de versões ativo",
        "mockup.mcpTag": "MCP · somente leitura",
        "principles.eyebrow": "Princípios",
        "principles.title": "Feito para pesquisa de longo prazo",
        "principles.p1Title": "Arquivos que são seus",
        "principles.p1Body":
          "Suas notas ficam em uma pasta de arquivos Markdown no seu computador, sem conta obrigatória e funcionando offline.",
        "principles.p2Title": "Escrita acadêmica",
        "principles.p2Body":
          "Feito para teses, artigos e fichamentos: links entre notas, referências, citações em ABNT e escrita à mão lado a lado.",
        "principles.p3Title": "IA nos seus termos",
        "principles.p3Body":
          "Agentes rodam na sua máquina via MCP, em modo somente leitura por padrão, com cada acesso registrado e notas protegidas fora de alcance.",
        "features.eyebrow": "Recursos e status",
        "features.title": "O que existe agora e o que vem depois",
        "features.lead":
          "O Helix está em desenvolvimento inicial. Cada recurso abaixo indica com clareza em qual etapa será entregue.",
        "features.alphaPill": "Disponível no alpha",
        "features.alphaMeta": "Dez 2026 · Arch Linux",
        "features.a1": "Notas em Markdown com `[[wikilinks]]` e backlinks.",
        "features.a2": "Busca de texto completo em todo o vault.",
        "features.a3": "Escrita à mão com caneta stylus (sensível à pressão), salva junto da nota.",
        "features.a4":
          "Foto de página manuscrita para texto (OCR), com provedores locais ou em nuvem à sua escolha.",
        "features.a5": "Histórico de versões para cada nota.",
        "features.a6":
          "Agentes de IA no seu computador via MCP (Claude Code, Claude Desktop, Codex, OpenCode e Gemini CLI), somente leitura por padrão e com registro de cada acesso.",
        "features.a7": "Aplicativo desktop para Arch Linux.",
        "features.betaPill": "No beta",
        "features.betaMeta": "Fev 2027 · v0.1.0",
        "features.b1": "Seu vault em arquivos Markdown puros, legíveis diretamente pelo Obsidian.",
        "features.b2":
          "Gerenciador de referências dentro do vault: adicione por DOI, ISBN, arXiv, PubMed ou BibTeX; cite com `[@citekey, p. 26]`; ABNT (padrão), APA, Chicago e Vancouver; importação do Zotero.",
        "features.b3":
          "Criptografia ponta a ponta opcional por pasta ou para todo o vault (AES-256-GCM, Argon2id, troca de chaves híbrida pós-quântica ML-KEM-768 + X25519).",
        "features.b4": "Aplicativos nativos para Android, Windows e macOS.",
        "features.b5": "Mais agentes locais: Hermes Agent e OpenBot.",
        "features.laterPill": "Depois",
        "features.laterMeta": "Após o beta",
        "features.l1": "Agentes remotos (ChatGPT, Claude.ai, Grok, Gemini app).",
        "features.l2": "Destaques e anotações em PDF.",
        "features.l3": "Visualização em grafo das conexões entre notas.",
        "agents.eyebrow": "Arquitetura local",
        "agents.title": "Como funciona com agentes de IA",
        "agents.lead":
          "Os agentes se conectam ao Helix pelo protocolo aberto MCP na sua própria máquina. Você decide o que pode ser lido e acompanha o registro completo.",
        "agents.n1Label": "01 · Na sua máquina",
        "agents.n1Title": "Agente local",
        "agents.n2Label": "02 · Protocolo",
        "agents.n2Sub": "Model Context Protocol local",
        "agents.n3Label": "03 · Controle",
        "agents.n3Sub": "Permissões somente leitura + registro de auditoria",
        "agents.n4Label": "04 · Disco local",
        "agents.n4Title": "Seu vault",
        "agents.n4Sub": "Pasta de arquivos Markdown",
        "agents.g1Title": "Permissão explícita",
        "agents.g1Body":
          "Todo agente começa em modo somente leitura. Pastas e notas marcadas como protegidas ficam invisíveis para qualquer agente.",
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
        "security.s3Title": "Agentes somente leitura por padrão",
        "security.s3Body":
          "O acesso via MCP começa restrito à leitura, com notas protegidas bloqueadas e log local de auditoria.",
        "security.s4Title": "Criptografia opcional (beta)",
        "security.s4Body":
          "Ative criptografia ponta a ponta apenas em pastas sensíveis ou no vault inteiro, mantendo o restante em Markdown aberto.",
        "security.techSummary": "Detalhes técnicos",
        "security.techBody":
          "A criptografia opcional prevista para o beta usa cifragem autenticada `AES-256-GCM`, derivação de chave com `Argon2id` e troca de chaves híbrida pós-quântica `ML-KEM-768 + X25519`. O recurso pode ser aplicado por pasta ou ao vault completo.",
        "roadmap.eyebrow": "Cronograma",
        "roadmap.title": "Roadmap",
        "roadmap.r1Date": "20 dez 2026 (estimativa)",
        "roadmap.r1Title": "Alpha · Arch Linux",
        "roadmap.r1Body":
          "Primeira compilação pública para desktop em Arch Linux, com Markdown, wikilinks, busca, escrita à mão, OCR, histórico de versões e MCP local.",
        "roadmap.r2Date": "Fev 2027 (estimativa)",
        "roadmap.r2Title": "Beta v0.1.0",
        "roadmap.r2Body":
          "Compatibilidade direta do vault com Obsidian, gerenciador de referências (ABNT, APA, Chicago, Vancouver e Zotero), criptografia opcional e apps para Android, Windows e macOS.",
        "roadmap.r3Date": "Após o beta",
        "roadmap.r3Title": "Depois",
        "roadmap.r3Body":
          "Agentes remotos (ChatGPT, Claude.ai, Grok e Gemini app), destaques em PDF e visualização em grafo.",
        "roadmap.note":
          "As datas acima são estimativas de um projeto independente e podem ser ajustadas conforme o desenvolvimento.",
        "faq.eyebrow": "Perguntas frequentes",
        "faq.title": "Dúvidas diretas",
        "faq.q1": "É gratuito?",
        "faq.a1": "A definir; o alpha é gratuito para testadores.",
        "faq.q2": "Substitui o Obsidian?",
        "faq.a2":
          "Pode substituir para quem trabalha com escrita acadêmica, escrita à mão e referências, mas sem obrigar migração definitiva. No beta, o vault permanece em arquivos Markdown puros que o próprio Obsidian continua lendo.",
        "faq.q3": "Funciona offline?",
        "faq.a3":
          "Sim. Edição, busca, wikilinks, escrita à mão, histórico de versões e provedores locais de OCR ou agentes locais funcionam sem conexão com a internet.",
        "faq.q4": "Quais agentes funcionam?",
        "faq.a4":
          "No alpha, agentes locais via MCP: Claude Code, Claude Desktop, Codex, OpenCode e Gemini CLI. No beta entram Hermes Agent e OpenBot. Agentes remotos (ChatGPT, Claude.ai, Grok e Gemini app) ficam para depois do beta.",
        "faq.q5": "Meus dados são enviados para algum lugar?",
        "faq.a5":
          "Não por padrão. O Helix não coleta telemetria nem sincroniza notas sem sua escolha. Os dados só saem da sua máquina se você configurar explicitamente um provedor em nuvem para OCR ou um agente remoto no futuro.",
        "signup.eyebrow": "Lista do beta",
        "signup.title": "Receba aviso quando os testes abrirem",
        "signup.lead": "Deixe seu e-mail para acompanhar o alpha em Arch Linux e o beta v0.1.0.",
        "signup.label": "Endereço de e-mail",
        "signup.button": "Quero testar o beta",
        "signup.privacy": "Seu e-mail será usado apenas para avisos sobre o beta.",
        "footer.project": "Um projeto derossi.dev · 2026",
        "footer.contact": "Contato"
      },
      aria: {
        "nav.aria": "Navegação principal",
        "lang.aria": "Idioma",
        "agents.diagramAria":
          "Fluxo de acesso de agentes locais: Agente local envia consulta via MCP para o Helix, que verifica permissões somente leitura e grava no registro de auditoria antes de ler o seu vault.",
        "agents.logAria": "Exemplo de registro de auditoria"
      },
      placeholder: {
        "signup.placeholder": "voce@universidade.edu.br"
      },
      formPlaceholderNotice:
        "Formulário em modo de demonstração: conecte o endereço de destino no atributo action do HTML para receber inscrições."
    },
    "en-GB": {
      meta: {
        title: "Helix — Academic notes in Markdown, handwriting, and local AI agents",
        description:
          "Helix is a local-first academic note-taking app built on plain Markdown files you own, with stylus handwriting, references, and local AI agents over MCP."
      },
      text: {
        skip: "Skip to main content",
        "nav.principles": "Principles",
        "nav.features": "Features",
        "nav.agents": "Agents",
        "nav.security": "Security",
        "nav.roadmap": "Roadmap",
        "nav.faq": "FAQ",
        "hero.badge": "Alpha on 20 Dec 2026 · Arch Linux",
        "hero.title": "Academic notes that belong to you: Markdown, handwriting, and AI agents on your own computer.",
        "hero.subline":
          "A local-first notebook for theses, papers, and reading notes. Your writing lives as plain Markdown files on your drive, with no account required and no lock-in. Cite Bachelard, 1957, p. 26 in ABNT with one keystroke.",
        "hero.ctaPrimary": "Join the beta list",
        "hero.ctaSecondary": "View roadmap",
        "mockup.alt":
          "Illustration of the Helix desktop window: a dark graphite icon rail on the left, a sidebar listing thesis chapters and library references in the centre, and a reading panel on the right showing the thesis word count (48,210) and serif prose with a mint underlined wikilink.",
        "mockup.search": "Search notes",
        "mockup.groupThesis": "Thesis",
        "mockup.note1": "Chapter 1 · Introduction",
        "mockup.note2": "Chapter 2 · Lived space",
        "mockup.note3": "Chapter 3 · Method",
        "mockup.note4": "Handwritten note (pending)",
        "mockup.groupLibrary": "Library",
        "mockup.archived": "Archived",
        "mockup.path": "thesis / chapter-2-lived-space.md",
        "mockup.saved": "Saved locally · Markdown",
        "mockup.metricLabel": "Words in thesis",
        "mockup.metricNum": "48,210",
        "mockup.metricDelta": "↑ 1,204 today",
        "mockup.proseStart": "The house shelters daydreaming, as in ",
        "mockup.wikilink": "Chapter 2 · Lived space",
        "mockup.proseMid": ". Reading ",
        "mockup.proseEnd": " anchors the move from handwritten reading notes into the final ABNT citation.",
        "mockup.backlinks": "4 backlinks · version history active",
        "mockup.mcpTag": "MCP · read-only",
        "principles.eyebrow": "Principles",
        "principles.title": "Built for long-term research",
        "principles.p1Title": "Files you own",
        "principles.p1Body":
          "Your notes stay in a folder of plain Markdown files on your computer. No account required, works offline.",
        "principles.p2Title": "Academic writing",
        "principles.p2Body":
          "Designed for theses, papers, and reading notes: links between notes, references, citations, and handwriting side by side.",
        "principles.p3Title": "AI on your terms",
        "principles.p3Body":
          "Agents run on your machine over MCP, read-only by default, with every access logged and protected notes kept off-limits.",
        "features.eyebrow": "Features and status",
        "features.title": "What is built first and what follows",
        "features.lead":
          "Helix is in early development. Every feature below is labelled with the release stage in which it is planned.",
        "features.alphaPill": "Available in the alpha",
        "features.alphaMeta": "Dec 2026 · Arch Linux",
        "features.a1": "Notes in Markdown with `[[wikilinks]]` and backlinks.",
        "features.a2": "Full-text search across your vault.",
        "features.a3": "Pressure-sensitive stylus handwriting, saved alongside the note.",
        "features.a4":
          "Photo of a handwritten page to text (OCR), with local or cloud providers of your choice.",
        "features.a5": "Version history for every note.",
        "features.a6":
          "AI agents on your own computer through MCP (Claude Code, Claude Desktop, Codex, OpenCode, and Gemini CLI), read-only by default, with every access logged.",
        "features.a7": "Desktop app for Arch Linux.",
        "features.betaPill": "Coming in the beta",
        "features.betaMeta": "Feb 2027 · v0.1.0",
        "features.b1": "Your vault as plain Markdown files, readable directly by Obsidian.",
        "features.b2":
          "Reference manager inside the vault: add by DOI, ISBN, arXiv, PubMed or BibTeX; cite with `[@citekey, p. 26]`; ABNT (default), APA, Chicago, and Vancouver; Zotero import.",
        "features.b3":
          "Optional end-to-end encryption per folder or for the whole vault (AES-256-GCM, Argon2id, post-quantum hybrid key exchange ML-KEM-768 + X25519).",
        "features.b4": "Native apps for Android, Windows, and macOS.",
        "features.b5": "More local agents: Hermes Agent and OpenBot.",
        "features.laterPill": "Later",
        "features.laterMeta": "After the beta",
        "features.l1": "Remote agents (ChatGPT, Claude.ai, Grok, Gemini app).",
        "features.l2": "PDF highlights and annotations.",
        "features.l3": "Graph view of links between notes.",
        "agents.eyebrow": "Local architecture",
        "agents.title": "How it works with AI agents",
        "agents.lead":
          "Agents connect to Helix over the open MCP standard on your own machine. You control what they can read and keep a complete record.",
        "agents.n1Label": "01 · On your machine",
        "agents.n1Title": "Local agent",
        "agents.n2Label": "02 · Protocol",
        "agents.n2Sub": "Local Model Context Protocol",
        "agents.n3Label": "03 · Gatekeeper",
        "agents.n3Sub": "Read-only permissions + audit log",
        "agents.n4Label": "04 · Local drive",
        "agents.n4Title": "Your vault",
        "agents.n4Sub": "Folder of Markdown files",
        "agents.g1Title": "Explicit permissions",
        "agents.g1Body":
          "Every agent starts read-only. Folders and notes marked as protected stay out of reach for all agents.",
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
        "security.s3Title": "Read-only agents by default",
        "security.s3Body":
          "MCP access starts read-only, with protected notes excluded and a local audit log of every request.",
        "security.s4Title": "Optional encryption (beta)",
        "security.s4Body":
          "Enable end-to-end encryption on specific folders or the whole vault while keeping other notes in plain Markdown.",
        "security.techSummary": "Technical details",
        "security.techBody":
          "Optional encryption planned for the beta uses authenticated `AES-256-GCM` encryption, `Argon2id` key derivation, and post-quantum hybrid key exchange `ML-KEM-768 + X25519`. It can be enabled per folder or for the entire vault.",
        "roadmap.eyebrow": "Schedule",
        "roadmap.title": "Roadmap",
        "roadmap.r1Date": "20 Dec 2026 (estimate)",
        "roadmap.r1Title": "Alpha · Arch Linux",
        "roadmap.r1Body":
          "First public desktop build for Arch Linux with Markdown, wikilinks, search, handwriting, OCR, version history, and local MCP.",
        "roadmap.r2Date": "Feb 2027 (estimate)",
        "roadmap.r2Title": "Beta v0.1.0",
        "roadmap.r2Body":
          "Obsidian-readable Markdown vault, built-in reference manager (ABNT, APA, Chicago, Vancouver, and Zotero import), optional encryption, and native apps for Android, Windows, and macOS.",
        "roadmap.r3Date": "After the beta",
        "roadmap.r3Title": "Later",
        "roadmap.r3Body":
          "Remote agents (ChatGPT, Claude.ai, Grok, and Gemini app), PDF highlights, and graph view.",
        "roadmap.note":
          "Dates above are estimates for an independent project and may shift as development progresses.",
        "faq.eyebrow": "Frequently asked questions",
        "faq.title": "Straight answers",
        "faq.q1": "Is it free?",
        "faq.a1": "To be decided; the alpha is free for testers.",
        "faq.q2": "Does it replace Obsidian?",
        "faq.a2":
          "It can for academic writing, handwriting, and references, without forcing a permanent switch. In the beta, your vault stays plain Markdown files that Obsidian can still read directly.",
        "faq.q3": "Does it work offline?",
        "faq.a3":
          "Yes. Editing, search, wikilinks, handwriting, version history, local OCR providers, and local agents all work without an internet connection.",
        "faq.q4": "Which agents work?",
        "faq.a4":
          "In the alpha, local MCP agents: Claude Code, Claude Desktop, Codex, OpenCode, and Gemini CLI. Hermes Agent and OpenBot join in the beta. Remote agents (ChatGPT, Claude.ai, Grok, and Gemini app) come later.",
        "faq.q5": "Is my data sent anywhere?",
        "faq.a5":
          "Not by default. Helix collects no telemetry and does not sync notes unless you choose to. Data leaves your machine only if you explicitly configure a cloud OCR provider or a remote agent later.",
        "signup.eyebrow": "Beta list",
        "signup.title": "Hear when testing opens",
        "signup.lead": "Leave your email for updates on the Arch Linux alpha and beta v0.1.0.",
        "signup.label": "Email address",
        "signup.button": "Join the beta list",
        "signup.privacy": "Your email will be used only for beta news.",
        "footer.project": "A derossi.dev project · 2026",
        "footer.contact": "Contact"
      },
      aria: {
        "nav.aria": "Main navigation",
        "lang.aria": "Language",
        "agents.diagramAria":
          "Local agent access flow: Local agent queries Helix over MCP, where read-only permissions and an audit log guard access to your Markdown vault.",
        "agents.logAria": "Example audit log"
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

  if (form && form.hasAttribute("data-placeholder-form")) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (statusEl) {
        statusEl.textContent = copy[currentLang].formPlaceholderNotice;
      }
    });
  }
})();
