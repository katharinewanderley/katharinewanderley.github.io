// Bilingual dictionary — English is always the default language on load.
const translations = {
  en: {
    pageTitle: "Katharine Wanderley | IT Intern & Software Developer",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.background": "Background",
    "nav.contact": "Contact",
    "hero.badge": "IT Intern · Software & Data Development",
    "hero.subtitle":
      "Combining a <strong>Higher Diploma in Science in Computing (CCT College)</strong> with a <strong>Master's in Human Health &amp; Environment</strong> and a background in <strong>Nutrition &amp; Food Quality Control</strong> to build structured, practical software solutions.",
    "hero.ctaProjects": "View Projects",
    "card.label": "PROFILE SNAPSHOT",
    "card.roleKey": "Current Role",
    "card.roleVal": "IT Intern",
    "card.techKey": "Tech Education",
    "card.mastersKey": "Master's Degree",
    "card.mastersVal": "Human Health & Environment — UFPE/CAV",
    "card.stackKey": "Core Stack",
    "card.printBtn": "Save / Print PDF",
    "about.eyebrow": "01 / ABOUT ME",
    "about.title": "From Health & Scientific Research to Software Engineering",
    "about.p1":
      "I am an IT Intern and Computing graduate transitioning from a solid academic and professional career in Nutrition and Health Sciences into Software Development.",
    "about.p2":
      "My Master's in Human Health and Environment (UFPE/CAV) and Postgraduate Specialization in Food Quality Control (IDE) trained me in analytical thinking, evidence-based problem solving, process standards, and clear communication. Today, through my Higher Diploma in Science in Computing at CCT College, I apply that same discipline to building full-stack web applications, API automations, and structured Java systems.",
    "about.pillar1Title": "Analytical Rigor",
    "about.pillar1Text":
      "Scientific research background applied to debugging, data modeling, and algorithmic problem solving.",
    "about.pillar2Title": "Quality Mindset",
    "about.pillar2Text":
      "Experience in food quality control translates directly into clean structure, validation, and reliability.",
    "about.pillar3Title": "Domain Bridge",
    "about.pillar3Text":
      "Ability to connect real-world health and business workflows with practical technology solutions.",
    "projects.eyebrow": "02 / SELECTED WORK",
    "projects.title": "Featured Technical Projects",
    "projects.filterAll": "All",
    "projects.filterFullstack": "Full-Stack",
    "projects.filterPython": "Python & APIs",
    "projects.filterJava": "Java",
    "projects.p1Type": "Full-Stack Web Application",
    "projects.p1Desc":
      "Full-stack storefront for gut-health and probiotic nutrition products. Features a multi-page frontend, REST API endpoints for catalog and shopping cart operations, MySQL persistence, and environment-based credential security.",
    "projects.p1H1": "REST API routes for products & cart management (/api/products, /api/cart)",
    "projects.p1H2": "Relational MySQL queries with JOIN operations and .env configuration",
    "projects.p1H3": "Responsive multi-page UI: Home, Catalog, Cart, and Checkout",
    "projects.p2Type": "Python & Cloud API Automation",
    "projects.p2Desc":
      "Python automation workflow built in Jupyter Notebook to manage client and order operations. Authenticates via Google Service Account, updates spreadsheets in real time, generates sequential IDs, and outputs formatted Word documents.",
    "projects.p2H1": "Google Sheets & Drive API integration (gspread, google-auth)",
    "projects.p2H2": "Automated .docx record generation (python-docx) and logs/ archival",
    "projects.p2H3": "Sequential ID generators for clients and orders (ORD-1, ORD-2...)",
    "projects.p3Type": "Algorithms & OOP (Java)",
    "projects.p3Desc":
      "Console-based Java system for managing staff records using Object-Oriented Programming and classic data structures. Parses applicant files, sorts records with Merge Sort, searches with Binary Search, and builds a Binary Tree hierarchy.",
    "projects.p3H1": "Custom Merge Sort and Binary Search implementations",
    "projects.p3H2": "Level-order Binary Tree (EmployeeTree) calculating node count and height",
    "projects.p3H3": "Modular OOP class hierarchy with Inheritance & Enums",
    "projects.viewRepo": "View Repository",
    "skills.eyebrow": "03 / CAPABILITIES",
    "skills.title": "Technical Stack & Core Strengths",
    "skills.g1Title": "Languages & Web",
    "skills.g2Title": "Backend, APIs & Data",
    "skills.g3Title": "CS Foundations & Tools",
    "skills.g4Title": "Transferable Strengths",
    "skills.oop": "Object-Oriented Programming",
    "skills.dsa": "Data Structures & Algorithms",
    "skills.research": "Scientific Research",
    "skills.qa": "Quality Control & Standards",
    "skills.health": "Health & Nutrition Domain",
    "skills.docs": "Technical Documentation",
    "bg.eyebrow": "04 / EDUCATION & EXPERIENCE",
    "bg.title": "Academic & Professional Journey",
    "bg.expHeading": "Experience",
    "bg.eduHeading": "Education",
    "bg.currentBadge": "Current",
    "bg.prevBadge": "Previous Background",
    "bg.exp1Title": "IT Intern",
    "bg.exp1Org": "Information Technology Internship",
    "bg.exp1Desc":
      "Applying computing fundamentals, software development practices, documentation, and structured problem solving in a real-world IT environment.",
    "bg.exp2Title": "Nutritionist & Food Quality Specialist",
    "bg.exp2Org": "Health Sciences, Research & Quality Control",
    "bg.exp2Desc":
      "Built strong foundations in evidence-based analysis, quality assurance protocols, stakeholder communication, and interdisciplinary research.",
    "bg.edu1Desc":
      "Core training in software development, object-oriented programming, algorithms & data structures, databases, and full-stack web technologies.",
    "bg.postgradBadge": "Postgraduate",
    "bg.edu2Title": "Specialization in Food Quality Control",
    "bg.mastersBadge": "Master's Degree",
    "bg.edu3Title": "Master's in Human Health and Environment",
    "bg.gradBadge": "Bachelor's Degree",
    "bg.edu4Title": "B.Sc. in Nutrition",
    "contact.eyebrow": "05 / GET IN TOUCH",
    "contact.title": "Let's Connect",
    "contact.desc":
      "Open to conversations about software development, IT projects, data automation, and health-tech solutions.",
    "footer.note": "Built with HTML, CSS & JavaScript"
  },
  pt: {
    pageTitle: "Katharine Wanderley | Estagiária em TI & Desenvolvedora de Software",
    "nav.about": "Sobre",
    "nav.projects": "Projetos",
    "nav.skills": "Habilidades",
    "nav.background": "Formação",
    "nav.contact": "Contato",
    "hero.badge": "Estagiária em TI · Desenvolvimento de Software & Dados",
    "hero.subtitle":
      "Unindo o <strong>Higher Diploma in Science in Computing (CCT College)</strong> ao <strong>Mestrado em Saúde Humana e Meio Ambiente</strong> e à formação em <strong>Nutrição e Controle de Qualidade de Alimentos</strong> para construir soluções de software práticas e estruturadas.",
    "hero.ctaProjects": "Ver Projetos",
    "card.label": "RESUMO DO PERFIL",
    "card.roleKey": "Atuação Atual",
    "card.roleVal": "Estagiária em TI",
    "card.techKey": "Formação em TI",
    "card.mastersKey": "Mestrado",
    "card.mastersVal": "Saúde Humana e Meio Ambiente — UFPE/CAV",
    "card.stackKey": "Stack Principal",
    "card.printBtn": "Salvar / Imprimir PDF",
    "about.eyebrow": "01 / SOBRE MIM",
    "about.title": "Da Pesquisa Científica & Saúde para a Engenharia de Software",
    "about.p1":
      "Sou estagiária em TI e graduada em Ciência da Computação (Higher Diploma), em transição de uma carreira acadêmica e profissional sólida em Nutrição e Ciências da Saúde para o Desenvolvimento de Software.",
    "about.p2":
      "Meu Mestrado em Saúde Humana e Meio Ambiente (UFPE/CAV) e minha Pós-Graduação em Controle de Qualidade de Alimentos (IDE) desenvolveram meu raciocínio analítico, resolução de problemas baseada em evidências, foco em padrões de qualidade e comunicação clara. Hoje, com o Higher Diploma in Science in Computing (CCT College), aplico essa mesma disciplina na criação de aplicações web full-stack, automações com APIs e sistemas estruturados em Java.",
    "about.pillar1Title": "Rigor Analítico",
    "about.pillar1Text":
      "Base de pesquisa científica aplicada à depuração de código, modelagem de dados e resolução de problemas algorítmicos.",
    "about.pillar2Title": "Mentalidade de Qualidade",
    "about.pillar2Text":
      "Experiência em controle de qualidade traduzida em código organizado, validações e confiabilidade.",
    "about.pillar3Title": "Ponte entre Áreas",
    "about.pillar3Text":
      "Capacidade de conectar fluxos reais de saúde e negócios a soluções práticas de tecnologia.",
    "projects.eyebrow": "02 / PROJETOS SELECIONADOS",
    "projects.title": "Projetos Técnicos em Destaque",
    "projects.filterAll": "Todos",
    "projects.filterFullstack": "Full-Stack",
    "projects.filterPython": "Python & APIs",
    "projects.filterJava": "Java",
    "projects.p1Type": "Aplicação Web Full-Stack",
    "projects.p1Desc":
      "Loja virtual full-stack para produtos de nutrição e saúde intestinal. Possui frontend multipágina, API REST para catálogo e carrinho de compras, persistência em MySQL e credenciais protegidas via variáveis de ambiente.",
    "projects.p1H1": "Rotas REST para produtos e carrinho (/api/products, /api/cart)",
    "projects.p1H2": "Consultas relacionais MySQL com JOIN e configuração via .env",
    "projects.p1H3": "Interface multipágina responsiva: Home, Catálogo, Carrinho e Checkout",
    "projects.p2Type": "Automação Python & Cloud APIs",
    "projects.p2Desc":
      "Fluxo de automação em Python (Jupyter Notebook) para gerenciar clientes e pedidos. Autentica via Google Service Account, atualiza planilhas em tempo real, gera IDs sequenciais e cria documentos Word formatados.",
    "projects.p2H1": "Integração com Google Sheets & Drive API (gspread, google-auth)",
    "projects.p2H2": "Geração automática de registros .docx (python-docx) e pasta logs/",
    "projects.p2H3": "Geradores sequenciais de ID para clientes e pedidos (ORD-1, ORD-2...)",
    "projects.p3Type": "Algoritmos & POO (Java)",
    "projects.p3Desc":
      "Sistema em Java (console) para gestão de colaboradores aplicando Programação Orientada a Objetos e estruturas de dados clássicas. Lê arquivos de candidatos, ordena com Merge Sort, busca com Binary Search e constrói uma Árvore Binária.",
    "projects.p3H1": "Implementações próprias de Merge Sort e Binary Search",
    "projects.p3H2": "Árvore Binária por nível (EmployeeTree) calculando nós e altura",
    "projects.p3H3": "Hierarquia modular em POO com Herança e Enums",
    "projects.viewRepo": "Ver Repositório",
    "skills.eyebrow": "03 / COMPETÊNCIAS",
    "skills.title": "Stack Técnica & Pontos Fortes",
    "skills.g1Title": "Linguagens & Web",
    "skills.g2Title": "Backend, APIs & Dados",
    "skills.g3Title": "Fundamentos de Computação & Ferramentas",
    "skills.g4Title": "Competências Transferíveis",
    "skills.oop": "Programação Orientada a Objetos",
    "skills.dsa": "Estruturas de Dados & Algoritmos",
    "skills.research": "Pesquisa Científica",
    "skills.qa": "Controle de Qualidade & Padrões",
    "skills.health": "Domínio em Saúde & Nutrição",
    "skills.docs": "Documentação Técnica",
    "bg.eyebrow": "04 / FORMAÇÃO & EXPERIÊNCIA",
    "bg.title": "Trajetória Acadêmica e Profissional",
    "bg.expHeading": "Experiência",
    "bg.eduHeading": "Formação Acadêmica",
    "bg.currentBadge": "Atual",
    "bg.prevBadge": "Experiência Anterior",
    "bg.exp1Title": "Estagiária em TI",
    "bg.exp1Org": "Estágio em Tecnologia da Informação",
    "bg.exp1Desc":
      "Aplicação de fundamentos de computação, boas práticas de desenvolvimento, documentação e resolução estruturada de problemas em ambiente real de TI.",
    "bg.exp2Title": "Nutricionista & Especialista em Controle de Qualidade",
    "bg.exp2Org": "Ciências da Saúde, Pesquisa & Qualidade",
    "bg.exp2Desc":
      "Base sólida em análise baseada em evidências, protocolos de garantia de qualidade, comunicação com equipes/usuários e pesquisa interdisciplinar.",
    "bg.edu1Desc":
      "Formação técnica em desenvolvimento de software, programação orientada a objetos, algoritmos e estruturas de dados, bancos de dados e desenvolvimento web full-stack.",
    "bg.postgradBadge": "Pós-Graduação",
    "bg.edu2Title": "Pós-Graduação em Controle de Qualidade de Alimentos",
    "bg.mastersBadge": "Mestrado",
    "bg.edu3Title": "Mestrado em Saúde Humana e Meio Ambiente",
    "bg.gradBadge": "Graduação",
    "bg.edu4Title": "Graduação em Nutrição",
    "contact.eyebrow": "05 / CONTATO",
    "contact.title": "Vamos Conversar",
    "contact.desc":
      "Aberta a conversas sobre desenvolvimento de software, projetos de TI, automação de dados e soluções para saúde e tecnologia.",
    "footer.note": "Desenvolvido com HTML, CSS & JavaScript"
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "hero.subtitle") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function initLanguageSwitcher() {
  // Always start in English as requested
  setLanguage("en");

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      setLanguage(lang);
    });
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = filter === "all" || category === filter;
        card.classList.toggle("hidden", !visible);
      });
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initLanguageSwitcher();
  initProjectFilters();
  initMobileMenu();
  initYear();
});
