// Idiomas: o site abre em inglês. O corpo do index.html está em português e, em inglês, os textos são trocados ANTES de qualquer
// animação mexer no DOM (linhas mascaradas, palavras, medidas do título). Trocar de idioma recarrega a página.
import { gsap } from 'gsap';

const EN = {
  // sobre mim (texto do portfólio principal)
  "Estudante de Engenharia de Software com experiência prática em desenvolvimento full-stack e aplicações SaaS. Habilidade em construir e manter APIs RESTful usando Java, Spring Boot, React, Node.js e SQL, com experiência em modelagem de dados e design de aplicações escaláveis.": "Software Engineering student with hands-on experience in full-stack development and SaaS applications. Skilled in building and maintaining RESTful APIs using Java, Spring Boot, React, Node.js, and SQL, with experience in data modeling and scalable application design.",
  "Familiaridade com práticas modernas de desenvolvimento, incluindo fluxos de trabalho baseados em Git, metodologias ágeis (Scrum) e debugging em projetos reais. Forte capacidade de resolução de problemas e habilidade de traduzir requisitos técnicos em soluções confiáveis e focadas no usuário.": "Familiar with modern development practices including Git-based workflows, Agile (Scrum) methodologies, and debugging across real-world projects. Strong problem-solving skills and the ability to translate technical requirements into reliable, user-focused solutions.",
  "Atualmente Estagiário de Desenvolvimento de Software na GE Vernova, trabalhando em análise de requisitos, implementação de funcionalidades e revisões de código com C# e MudBlazor. Também vencedor do Hackathon Tech+Saúde 2024, onde construí uma solução full-stack com Node.js e MySQL para rastrear itens médicos garantindo conformidade sanitária.": "Currently a Software Development Intern at GE Vernova, working on requirement analysis, feature implementation, and code reviews with C# and MudBlazor. Also a Hackathon Tech+Saúde 2024 winner, where I built a full-stack solution with Node.js and MySQL to track medical items for sanitary compliance.",
  "Código de Auralis Clima no GitHub": "Auralis Clima code on GitHub",
  "Código de Caixa Quente Smash no GitHub": "Caixa Quente Smash code on GitHub",
  // janela "Chamar"
  "· demonstração": "· demo",
  "Chamar": "Get in touch",
  "Como prefere falar?": "How would you like to talk?",
  "Fechar": "Close",
  "Copiar e-mail": "Copy e-mail",
  "E-mail copiado": "E-mail copied",
  // grupos de projetos
  "Freelances": "Freelance work",
  "Projetos pessoais": "Personal projects",
  "Sites feitos como freelancer e sistemas que construí por conta própria. O resto está no meu GitHub.": "Websites built as a freelancer and systems I built on my own. The rest is on my GitHub.",
  "Climatização": "HVAC",
  "Hamburgueria": "Burger joint",
  "Site institucional": "Company website",
  "Site com cardápio": "Menu website",
  "Página inicial do site Auralis Clima, com um ar-condicionado entre nuvens": "Auralis Clima home page, with an air conditioner among clouds",
  "Página inicial do site Caixa Quente Smash, com um hambúrguer na caixa": "Caixa Quente Smash home page, with a burger in a box",
  "Demonstração de site para uma empresa de climatização, com serviços, aplicações atendidas, calculadora de BTUs, dúvidas frequentes e pedido de orçamento.": "Demo website for an air-conditioning company, with services, supported equipment, a BTU calculator, FAQ and quote requests.",
  "Demonstração de site para uma hamburgueria de smash, com abertura animada, cardápio, entrega, lojas e botão de pedido.": "Demo website for a smash burger shop, with an animated opening, menu, delivery, stores and an order button.",
  // sobre mim, detalhes dos projetos e formulário
  "Pular para o conteúdo": "Skip to content",
  "Sobre": "About",
  "Sobre mim": "About me",
  "Prazer,": "Nice to meet you,",
  "eu sou o Vitor.": "I'm Vitor.",
  "Estudo Engenharia de Software na Unilasalle e faço estágio em desenvolvimento na GE Vernova. Trabalho de ponta a ponta: APIs REST em Java, Spring Boot e Node.js, interfaces em React e bancos SQL bem modelados.": "I study Software Engineering at Unilasalle and I'm a software developer intern at GE Vernova. I work end to end: REST APIs in Java, Spring Boot and Node.js, React interfaces and well-modeled SQL databases.",
  "Gosto de resolver problemas escrevendo código que funciona, em equipe ou por conta própria, e uso IA no dia a dia para automatizar o que ainda é manual.": "I like solving problems by writing code that works, in a team or on my own, and I use AI every day to automate what is still manual.",
  "· Esteio, RS": "· Esteio, Brazil",
  "anos": "years",
  "de estudo de inglês no CCAA": "of English studies at CCAA",
  "projetos publicados no GitHub": "projects published on GitHub",
  "Detalhes": "Details",
  "Voltar": "Back",
  "Um sistema de gestão para salão de festas: eventos, pagamentos, planos, gastos e lucro em um só painel, com agenda visual e login.": "A management system for a party venue: events, payments, plans, expenses and profit in one dashboard, with a visual calendar and login.",
  "Um catálogo online para uma floricultura de Esteio, RS: escolha buquês, arranjos e cestas e envie o pedido pelo WhatsApp.": "An online catalog for a florist in Esteio, Brazil: browse bouquets, arrangements and baskets, then send the order through WhatsApp.",
  "Um backend robusto em Java para gestão de estoque, com testes unitários automatizados e logs de auditoria.": "A robust Java backend for inventory management with automated unit testing and audit logs.",
  "Um SaaS completo para finanças pessoais com autenticação, MySQL e lógica de pagamentos recorrentes.": "A complete SaaS for personal finance with authentication, MySQL and recurring payment logic.",
  "Uma SPA responsiva para um espaço de eventos, com modais interativos e formulário de contato via WhatsApp sem backend.": "A responsive SPA for an event venue, with interactive modals and a backend-less WhatsApp contact form.",
  "Uma landing page premium para uma barbearia, com cardápio de serviços dinâmico e carrossel de imagens interativo.": "A premium landing page for a barbershop, with a dynamic service menu and an interactive image carousel.",
  "Vamos": "Let's",
  "conversar.": "talk.",
  "Tem um projeto em mente, ou só quer dar um oi? Me manda uma mensagem.": "Have a project in mind, or just want to say hi? Send me a message.",
  "Nova mensagem": "New message",
  "Nome *": "Name *",
  "E-mail *": "E-mail *",
  "Mensagem *": "Message *",
  "Seu nome": "Your name",
  "Seu e-mail": "Your e-mail",
  "Sua mensagem": "Your message",
  "Sobre o que é?": "What is this about?",
  "Oportunidade de vaga": "Job opportunity",
  "Projeto freelance": "Freelance project",
  "Colaboração": "Collaboration",
    "Enviar mensagem": "Send message",
  "Enviando...": "Sending...",
  "Assuntos": "Topics",
  "Mensagem enviada com sucesso!": "Message sent successfully!",
  "Falha ao enviar. Tente de novo ou use o WhatsApp.": "Failed to send. Try again or use WhatsApp.",
  // cabeçalho e abertura
  'Vitor Noms Kuhn, voltar ao topo': 'Vitor Noms Kuhn, back to top',
  'Seções': 'Sections',
  'Como trabalho': 'How I work',
  'Projetos': 'Projects',
  'Experiência': 'Experience',
  'Contato': 'Contact',
  'Baixar CV': 'Download CV',
  'Eu construo softwares': 'I build software',
  'que resolvem': 'that solves',
  'problemas reais.': 'real problems.',
  'Você · recrutando': 'You · hiring',
  'Engenheiro de software full-stack em Esteio, RS.': 'Full-stack software engineer in Esteio, Brazil.',
  'React, TypeScript, Node.js, Java e C#.': 'React, TypeScript, Node.js, Java and C#.',
  'Falar comigo': "Let's talk",
  'Ver projetos': 'See projects',
  'Desça a trilha': 'Follow the trail',

  // como trabalho
  'Como eu trabalho': 'How I work',
  'Do requisito': 'From requirement',
  'à entrega,': 'to delivery,',
  'um passo por vez.': 'one step at a time.',
  'Passo 01': 'Step 01',
  'Passo 02': 'Step 02',
  'Passo 03': 'Step 03',
  '· requisitos': '· requirements',
  '· código': '· code',
  '· sempre': '· always',
  'Entendo o problema': 'I understand the problem',
  'Converso com quem usa, levanto requisitos e traduzo a necessidade do negócio em uma solução técnica.': 'I talk to the people who use it, gather requirements and turn the business need into a technical solution.',
  'Construo de ponta a ponta': 'I build it end to end',
  'Interfaces em React ou MudBlazor, APIs REST em Node.js ou Spring Boot e bancos SQL bem modelados.': 'Interfaces in React or MudBlazor, REST APIs in Node.js or Spring Boot and well-modeled SQL databases.',
  'Entrego e melhoro': 'I ship and improve',
  'Code review em time ágil, depuração até a causa raiz e IA para automatizar o que ainda é manual.': 'Code review in an agile team, debugging down to the root cause and AI to automate what is still manual.',

  // projetos
  'Projetos que': "Projects I've",
  'eu já construí.': 'already built.',
  'De sistemas completos a sites de negócios locais. O resto está no meu GitHub.': 'From complete systems to websites for local businesses. The rest is on my GitHub.',
  'Catálogo': 'Catalog',
  'Site': 'Website',
  '· código ↗': '· code ↗',
  'Ver online': 'Visit site',
  'Ver código': 'View code',
  'Ver projeto': 'View project',
  'Código de Party Manager no GitHub': 'Party Manager code on GitHub',
  'Código de Kalanchoê Floricultura no GitHub': 'Kalanchoê Floricultura code on GitHub',
  'Código de Inventory ERP no GitHub': 'Inventory ERP code on GitHub',
  'Código de Finance Manager no GitHub': 'Finance Manager code on GitHub',
  'Código de Alecrim Casa de Festas no GitHub': 'Alecrim Casa de Festas code on GitHub',
  'Código de Barbearia do Gustavo no GitHub': 'Barbearia do Gustavo code on GitHub',
  'Sistema de gestão para salão de festas': 'Management system for a party venue',
  'Catálogo online de uma floricultura': "A florist's online catalog",
  'API de gestão de estoque': 'Inventory management API',
  'Painel de finanças pessoais': 'Personal finance dashboard',
  'Site de um espaço de eventos': 'Website for an event venue',
  'Landing page de uma barbearia': 'Landing page for a barbershop',

  // experiência
  'Na prática,': 'In practice,',
  'não só no papel.': 'not just on paper.',
  'Na GE Vernova, crio aplicações web internas em C# e MudBlazor, em um time Scrum que trabalha com engenheiros de vários países.': 'At GE Vernova I build internal web applications with C# and MudBlazor, in a Scrum team that works with engineers from several countries.',
  'de redução média no tempo de tarefas': 'average cut in task execution time',
  'para a apresentação semanal que levava 2 h': 'for a weekly deck that used to take 2 h',
  '1º': '1st',
  'lugar no Hackathon Tech+Saúde 2024': 'place at the Tech+Saúde Hackathon 2024',
  'Trajetória': 'Journey',
  '· em andamento': '· in progress',
  'Estagiário de Desenvolvimento de Software': 'Software Developer Intern',
  'Bacharelado em Engenharia de Software': "Bachelor's in Software Engineering",
  '1º lugar no Hackathon Tech+Saúde': '1st place, Tech+Saúde Hackathon',
  'SENAC RS e Unimed': 'SENAC RS and Unimed',
  'Técnico em Informática para Internet': 'Technical degree in Internet IT',
  'Curso de inglês (fluente)': 'English course (fluent)',
  '2025 a hoje': '2025 to now',
  '2022 a 2024': '2022 to 2024',
  '2018 a 2024': '2018 to 2024',
  'nov 2024': 'Nov 2024',

  // stack
  'As ferramentas': 'The tools',
  'que eu uso.': 'I work with.',
  'React, Redux, JavaScript, TypeScript, Vite, Tailwind CSS, MudBlazor, HTML e CSS.': 'React, Redux, JavaScript, TypeScript, Vite, Tailwind CSS, MudBlazor, HTML and CSS.',
  'Interfaces claras e responsivas': 'Clear, responsive interfaces',
  'Node.js, Express, Java, Spring Boot, C#, Python, SQL Server, PostgreSQL, MySQL, SQLite e Prisma.': 'Node.js, Express, Java, Spring Boot, C#, Python, SQL Server, PostgreSQL, MySQL, SQLite and Prisma.',
  'Back-end e dados': 'Back-end and data',
  'APIs REST, JWT, Zod e rate limiting': 'REST APIs, JWT, Zod and rate limiting',
  'Claude Code no dia a dia, agentes de IA, engenharia de prompt e automação de processos.': 'Claude Code every day, AI agents, prompt engineering and process automation.',
  'IA e práticas': 'AI and practices',
  'Git, GitHub, GitLab, Figma, Scrum, code review e inglês fluente': 'Git, GitHub, GitLab, Figma, Scrum, code review and fluent English',
  'IA': 'AI',

  // como posso ajudar
  'Como posso ajudar': 'How I can help',
  'Para o seu time.': 'For your team.',
  'Ou para o seu negócio.': 'Or for your business.',
  'Escolha o caminho e me chame.': 'Pick a path and reach out.',
  'Freela': 'Freelance',
  'Para o seu negócio': 'For your business',
  'Um site': 'A website',
  'ou um sistema': 'or a system',
  'Landing pages e catálogos com pedido pelo WhatsApp': 'Landing pages and catalogs with WhatsApp ordering',
  'Sistemas de gestão com painel e login': 'Management systems with dashboard and login',
  'Automação de tarefas manuais': 'Automation of manual tasks',
  'Chamar no WhatsApp': 'Message on WhatsApp',
  'Vaga': 'Job',
  'Para o seu time': 'For your team',
  'engenharia de software': 'software engineering',
  'React, TypeScript, Node.js, Java e C#': 'React, TypeScript, Node.js, Java and C#',
  'Experiência com Scrum e code review': 'Experience with Scrum and code review',
  'Inglês fluente para times globais': 'Fluent English for global teams',
  'IA aplicada ao dia a dia': 'AI applied to daily work',
  'Chamar no LinkedIn': 'Message on LinkedIn',

  // final e rodapé
  'Vamos construir': "Let's build",
  'o próximo': 'the next',
  'projeto juntos?': 'project together?',
  'Vaga, freela ou só um oi: é só chamar.': 'A job, a freelance gig or just a hello: reach out.',
  'Mandar e-mail': 'Send an e-mail',
  'Foto de Vitor Noms Kuhn': 'Photo of Vitor Noms Kuhn',
  'Código que funciona, feito para quem vai usar.': 'Working code, made for the people who use it.',
  'Redes': 'Social',
  'E-mail': 'E-mail',
  '© 2026 Vitor Noms Kuhn · Esteio, RS': '© 2026 Vitor Noms Kuhn · Esteio, Brazil',
  'Voltar ao topo': 'Back to top',

  // cabeça do documento
  'Vitor Noms Kuhn | Engenheiro de Software': 'Vitor Noms Kuhn | Software Engineer',
  'Vitor Noms Kuhn, engenheiro de software full-stack em Esteio, RS. React, TypeScript, Node.js, Java e C#.': 'Vitor Noms Kuhn, full-stack software engineer in Esteio, Brazil. React, TypeScript, Node.js, Java and C#.',
};

const KEY = 'idioma-escolhido';
const read = (store, key) => { try { return window[store].getItem(key); } catch { return null; } };
const write = (store, key, value) => { try { window[store].setItem(key, value); } catch { /* sem armazenamento */ } };

export const lang = (new URLSearchParams(location.search).get('lang') || read('localStorage', KEY)) === 'pt' ? 'pt' : 'en';

const HEAD = {
  en: ['Vitor Noms Kuhn | Software Engineer', 'Vitor Noms Kuhn, full-stack software engineer in Esteio, Brazil. React, TypeScript, Node.js, Java and C#.'],
  pt: ['Vitor Noms Kuhn | Engenheiro de Software', 'Vitor Noms Kuhn, engenheiro de software full-stack em Esteio, RS. React, TypeScript, Node.js, Java e C#.'],
};

// textos criados por script (estado do formulário)
export const t = (s) => (lang === 'en' ? EN[s] ?? s : s);

function translate() {
  const get = (s) => EN[s.replace(/\s+/g, ' ').trim()];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = get(n.nodeValue);
    if (t != null) n.nodeValue = n.nodeValue.match(/^\s*/)[0] + t + n.nodeValue.match(/\s*$/)[0];
  }
  for (const attr of ['aria-label', 'alt', 'data-follow', 'placeholder']) {
    document.querySelectorAll(`[${attr}]`).forEach((el) => {
      const t = get(el.getAttribute(attr));
      if (t != null) el.setAttribute(attr, t);
    });
  }
}

export function i18n({ reduced = false } = {}) {
  const root = document.documentElement;
  try { sessionStorage.removeItem('troca-idioma'); } catch { /* sem armazenamento */ }
  root.lang = lang === 'en' ? 'en' : 'pt-BR';
  if (lang === 'en') translate();
  [document.title] = HEAD[lang];
  document.querySelector('meta[name="description"]').content = HEAD[lang][1];
  // todo link de download aponta para o currículo do idioma atual
  document.querySelectorAll('a[download]').forEach((a) => a.setAttribute('href', `/CV_VitorNoms_${lang.toUpperCase()}.pdf`));

  const box = document.querySelector('.lang');
  box.dataset.active = lang;
  box.querySelectorAll('button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.to === lang));
    b.addEventListener('click', () => {
      const to = b.dataset.to;
      if (to === lang) return;
      box.dataset.active = to; // a pílula desliza antes de a página sair
      write('localStorage', KEY, to);
      write('sessionStorage', 'troca-idioma', '1'); // na volta, sem a tela de carregamento
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      url.hash = '';
      const go = () => (url.href === location.href ? location.reload() : location.replace(url.href));
      if (reduced) return go();
      gsap.to(document.body, { opacity: 0, duration: 0.35, delay: 0.18, ease: 'power2.in', onComplete: go });
    });
  });
}
