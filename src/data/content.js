// =============================================================
//  CONTEÚDO DO PORTFÓLIO
//  Edite os textos aqui — os componentes leem tudo deste arquivo.
// =============================================================

export const profile = {
  firstName: 'Gustavo',
  lastName: 'Bozzo',
  role: 'Desenvolvedor Full Stack',
  location: 'São Paulo, Brasil',
  tagline: 'Python • Django • React • TypeScript',
  photo: '/images/gustavo.webp',
  // Currículo em /public/documents — abre no visualizador de PDF do navegador
  cvUrl: encodeURI('/documents/Currículo Gustavo Bozzo Dezembro 2026.pdf'),
  available: true,
}

export const nav = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'stacks', label: 'Stacks' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'formacao', label: 'Formação' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
]

export const about = {
  statement:
    'Olá, me chamo Gustavo Bozzo! Sou desenvolvedor Full-Stack e trabalho de ponta a ponta — da modelagem de dados e das APIs às interfaces — com IA e automação no meio do caminho.',
  paragraphs: [
    'Atualmente sou Desenvolvedor Full-Stack Júnior na Numeric Brasil, onde atuo no desenvolvimento e na evolução dos sistemas internos que apoiam a operação dos times da empresa: modelagem de dados, construção de APIs, interfaces, testes automatizados e documentação, principalmente com React, TypeScript, Next.js, Node.js, NestJS, Python e Django REST Framework sobre MySQL. Também desenvolvo automações e integrações com n8n e atuo em iniciativas de IA aplicada, criando agentes especializados para apoiar cada departamento.',
    'Pela formação PROPROFISSÃO do Instituto PROA, me graduei em Desenvolvimento Web Java (HTML5, CSS, JavaScript, React.js, Java, Spring Boot e MySQL), com treinamentos intensivos em soft skills: trabalho em equipe, apresentação corporativa, resolução de problemas e metodologias ágeis. Tenho grande interesse em criar soluções que unam tecnologia, acessibilidade e experiência do usuário.',
  ],
  stats: [
    { value: '6', label: 'Pessoas lideradas no SinalizaAI' },
    { value: '15+', label: 'Tecnologias no dia a dia' },
    { value: '2', label: 'Formações em tecnologia' },
  ],
}

// Ícones em /public/icons/*.webp
export const stacks = [
  {
    category: 'Frontend',
    color: 'blue',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
    ],
  },
  {
    category: 'Backend',
    color: 'violet',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
    ],
  },
  {
    category: 'Ferramentas',
    color: 'cyan',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'DBeaver', icon: 'dbeaver' },
      { name: 'n8n', icon: 'n8n' },
    ],
  },
  {
    category: 'IA',
    color: 'magenta',
    items: [
      { name: 'Hermes Agent', icon: 'hermes' },
      { name: 'Claude Code', icon: 'claude-code' },
      { name: 'Codex', icon: 'codex' },
      { name: 'Opencode', icon: 'opencode' },
    ],
  },
  {
    category: 'Aprendendo',
    color: 'blue',
    learning: true,
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Framework', icon: 'spring' },
    ],
  },
]

export const experience = [
  {
    period: 'jul 2026 — Atual',
    role: 'Desenvolvedor Full Stack Júnior',
    company: 'Numeric Brasil · Sumaré, SP',
    description:
      'Manutenção e evolução do HUB, sistema interno que centraliza CRM, timesheet, gestão de clientes e colaboradores, faturamento, cofre de senhas, chamados e um assistente de IA. Também atuo com automações em n8n, agentes de IA por departamento (Mastra AI), plataforma de RH (Next.js + NestJS), autenticação com Keycloak e CI/CD com Docker e GitHub Actions.',
    tags: ['React', 'TypeScript', 'Python', 'Django/DRF', 'Next.js', 'NestJS', 'MySQL', 'n8n'],
  },
  {
    period: 'fev 2026 — jul 2026',
    role: 'Scrum Master & Dev Full Stack',
    company: 'Sinaliza AI · São Paulo, SP',
    description:
      'Conduzi uma equipe de 6 integrantes no SinalizaAI, tradutor de Libras para português em tempo real criado para o Demoday do Instituto PROA 2026. Além da liderança ágil, desenvolvi a solução com Java, Python e MySQL e participei da criação de um dataset próprio para treinar modelos de IA com PyTorch.',
    tags: ['Scrum', 'Java', 'Python', 'PyTorch', 'MySQL'],
  },
  {
    period: 'fev 2024 — fev 2025',
    role: 'Assistente de Vendas',
    company: 'Lopes Representações · São Paulo, SP',
    description: 'Cargo focado em vendas, administração da empresa e prospecção de clientes.',
    tags: ['Vendas', 'Prospecção', 'Administrativo'],
  },
  {
    period: 'jan 2020 — mar 2021',
    role: 'Controle de Estoque',
    company: 'Fortsmaq · São Paulo, SP',
    description: 'Controle de estoque, recebimento e despacho de mercadorias.',
    tags: ['Estoque', 'Logística'],
  },
]

// start/end no formato AAAA-MM — usados para a barra de progresso do curso
export const education = [
  {
    institution: 'Universidade Anhembi Morumbi',
    course: 'Análise e Desenvolvimento de Sistemas',
    level: 'Ensino Superior',
    start: '2025-04',
    end: '2028-07',
  },
  {
    institution: 'Instituto PROA',
    course: 'Programação e Desenvolvimento Web (PROPROFISSÃO — Desenvolvimento Web Java)',
    level: 'Ensino Técnico',
    start: '2026-02',
    end: '2026-07',
  },
]

// image: capa em /public/images/projetos/ (se vazio, usa bloco de cor)
// imagePosition: parte da imagem que fica visível no recorte (ex.: 'center', 'top left')
// color: blue | violet | cyan | magenta  ·  link/repo: deixe '' para esconder
export const projects = [
  {
    title: 'SinalizaAI',
    category: 'IA / Acessibilidade',
    year: '2026',
    description: 'Tradutor de Libras para português em tempo real, com modelos treinados em PyTorch sobre um dataset próprio. Demoday Instituto PROA 2026.',
    tags: ['Java', 'Python', 'PyTorch', 'MySQL'],
    color: 'magenta',
    image: '/images/projetos/sinalizaai.webp',
    imagePosition: 'center',
    link: 'https://www.sinalizaai.com/',
    repo: '',
  },
  {
    title: 'HUB Numeric',
    category: 'Sistema interno',
    year: '2026',
    description: 'Plataforma que centraliza CRM, timesheet, clientes, colaboradores, faturamento, cofre de senhas, chamados e um assistente de IA.',
    tags: ['React', 'TypeScript', 'Django/DRF', 'MySQL'],
    color: 'blue',
    image: '/images/projetos/hub.webp',
    imagePosition: 'top left',
    link: '',
    repo: '',
  },
  {
    title: 'Plataforma de RH',
    category: 'Web App',
    year: '2026',
    description: 'Plataforma de RH com autenticação e controle de acesso por perfil via Keycloak.',
    tags: ['Next.js', 'NestJS', 'Keycloak'],
    color: 'cyan',
    image: '/images/projetos/plataforma-rh.webp',
    imagePosition: 'top left',
    link: '',
    repo: '',
  },
]

export const socials = [
  { name: 'LinkedIn', handle: '/in/gustavobozzo', url: 'https://www.linkedin.com/in/gustavobozzo' },
  { name: 'Instagram', handle: '@gustavobozzo.desenvolvedor', url: 'https://www.instagram.com/gustavobozzo.desenvolvedor' },
  { name: 'Email', handle: 'gustavobozzo.desenvolvedor@gmail.com', url: 'mailto:gustavobozzo.desenvolvedor@gmail.com' },
  { name: 'WhatsApp', handle: '(11) 9 3057-9502', url: 'https://wa.me/5511930579502' },
  { name: 'GitHub', handle: '@Gusbzz', url: 'https://github.com/Gusbzz' },
]

export const budget = {
  title: 'Solicite um orçamento',
  subtitle: 'Conte sobre o seu projeto — site, sistema web, API ou automação com IA — e eu retorno com uma proposta.',
  // Número que recebe a mensagem (apenas dígitos, com DDI)
  whatsapp: '5511930579502',
  email: 'gustavobozzo.desenvolvedor@gmail.com',
  services: ['Site institucional', 'Landing page', 'Sistema web', 'Automação / IA', 'API / Backend', 'Outro'],
  ranges: ['Até R$ 2 mil', 'R$ 2 – 5 mil', 'R$ 5 – 10 mil', 'Acima de R$ 10 mil'],
}
