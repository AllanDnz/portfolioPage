export const profile = {
  name: "Allan Cristhian",
  initials: "AC",
  email: "allancristhianjpa@gmail.com",
  github: "https://github.com/AllanDnz",
  instagram: "https://www.instagram.com/httpsdnzallan/",
  resume: "/curriculo-allan-cristhian.pdf",
  headline: "Desenvolvedor Full Stack e Android",
  summary:
    "Sou Allan Cristhian, estudante de Engenharia da Computação na UFPB e estagiário de desenvolvimento de software na Phoebus. Trabalho com aplicações Android em Kotlin e Jetpack Compose e tenho experiência em desenvolvimento full stack, APIs REST, mensageria e bancos de dados relacionais.",
  availability: "Aberto a oportunidades e projetos",
};

export const navigationItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#skills", label: "Skills" },
  { href: "#contato", label: "Contato" },
];

export const quickStats = [
  { value: "Phoebus", label: "Estágio em desenvolvimento Android" },
  { value: "Formação", label: "Eng. da Comp." },
  { value: "Full Stack", label: "Jr." },
];

export const codeHighlights = [
  'stack: "Kotlin, Jetpack Compose, Spring Boot, Angular",',
  'focus: "Android, full stack e APIs REST",',
  'architecture: "Clean Code, SOLID, design em camadas",',
  'async: "Filas, mensageria e processamento assíncrono",',
  'workflow: "Docker, Git, JIRA, Postman, metodologias ágeis",',
];

export const aboutParagraphs = [
  "Na Phoebus, desenvolvo e mantenho aplicações Android com Kotlin e Jetpack Compose, aplicando MVVM e escrevendo testes unitários e de interface.",
  "Sou um desenvolvedor com foco em full stack e construção de soluções bem estruturadas, com qualidade, organização e escalabilidade. Tenho experiência com POO, boas práticas como Clean Code e SOLID, além de modelagem de dados e consultas SQL.",
  "Também atuo com desenvolvimento e testes de APIs utilizando Postman ou Insomnia, além de metodologias ágeis como Scrum e Kanban no dia a dia.",
];

export const projects = [
  {
    label: "Full stack",
    title: "Akon Cup",
    detailHref: "/projetos/akon-cup/",
    description:
      "Aplicação web de bolão esportivo com palpites por partida, autenticação, ranking, histórico de apostas e área administrativa para importação e manutenção de jogos.",
    longDescription:
      "Projeto full stack desacoplado, com frontend Angular consumindo uma API REST em Spring Boot. O backend centraliza autenticação JWT, autorização por perfil e regras de disponibilidade dos dados, enquanto o frontend entrega uma experiência responsiva com rotas protegidas, empty states, loading states, toasts, modais, dark mode persistido e fluxos administrativos.",
    tags: ["Angular", "TypeScript", "SCSS", "Spring Boot", "Spring Security", "JWT", "JPA", "Railway", "Vercel"],
    highlights: [
      "Standalone components, rotas por feature, guards e interceptor HTTP para token JWT.",
      "Fluxos de apostas, ranking, minhas apostas, FAQ de regras e liberação progressiva de dados.",
      "Backend com API REST, regras de negócio centralizadas, perfis de acesso e persistência relacional.",
    ],
    images: [
      { src: "/projects/akon-cup/jogos.png", alt: "Tela de jogos do Akon Cup" },
      { src: "/projects/akon-cup/minhas-apostas.png", alt: "Tela de minhas apostas do Akon Cup" },
      { src: "/projects/akon-cup/ranking.png", alt: "Tela de ranking do Akon Cup" },
      { src: "/projects/akon-cup/empty-state-palpites-do-dia.png", alt: "Empty state da tela de palpites do dia" },
      { src: "/projects/akon-cup/faq-regras.png", alt: "Modal de FAQ de regras do Akon Cup" },
      { src: "/projects/akon-cup/modal-novidades.png", alt: "Modal de novidades do Akon Cup" },
      { src: "/projects/akon-cup/admin-protegido.png", alt: "Tela administrativa protegida do Akon Cup" },
      { src: "/projects/akon-cup/jogos-empty-state.png", alt: "Empty state da tela de jogos" },
    ],
    links: [
      { href: "/projetos/akon-cup/", label: "Ver projeto" },
      { href: "https://github.com/AllanDnz", label: "GitHub" },
    ],
  },
  {
    label: "Financeiro",
    title: "Finance App",
    description:
      "Aplicação financeira para organizar receitas, despesas e indicadores de acompanhamento, com foco em clareza visual e evolução incremental.",
    longDescription:
      "Projeto pensado para consolidar boas práticas de desenvolvimento, com componentes reutilizáveis, organização por feature e arquitetura preparada para evolução. A proposta também é ampliar o entendimento de regras de negócio, planejamento e escalonamento de sistemas financeiros utilizados em bancos, fintechs e sistemas internos.",
    tags: ["Angular", "TypeScript", "SCSS", "Spring Boot", "Spring Security", "JWT", "JPA", "Flyway"],
    highlights: [
      "Organização de lançamentos por tipo e período.",
      "Componentes reutilizáveis para cards, listas e indicadores.",
      "Base preparada para evoluir com filtros, gráficos e persistência.",
    ],
    links: [
      { href: "#contato", label: "Ver projeto" },
      { href: "https://github.com/AllanDnz", label: "GitHub" },
    ],
  },
];

export const skillGroups = [
  {
    title: "Habilidades técnicas",
    sections: [
      {
        title: "Linguagens",
        skills: ["Kotlin", "Java", "JavaScript", "Python", "TypeScript"],
      },
      {
        title: "Desenvolvimento Android",
        skills: ["Jetpack Compose", "Coroutines", "Flow", "Retrofit", "Room", "JUnit", "MVVM"],
      },
      {
        title: "Frameworks",
        skills: ["Spring Boot", "Groovy", "Grails", "Angular", "Django", "Next.js"],
      },
      {
        title: "Banco de dados",
        skills: ["MySQL", "PostgreSQL", "SQL Server"],
      },
      {
        title: "Workflow e ferramentas",
        skills: ["Git", "GitHub", "Docker", "JIRA", "Postman", "Scrum", "Kanban", "RabbitMQ", "Redis"],
      },
    ],
  },
  {
    title: "Habilidades interpessoais",
    skills: [
      "Proatividade",
      "Comunicação clara",
      "Colaboração em equipe",
      "Adaptabilidade",
      "Receptividade a feedbacks",
      "Aprendizado contínuo",
    ],
  },
];

export const timelineItems = [
  {
    title: "Phoebus - Estagiário em Desenvolvimento de Software",
    description:
      "Atuo no desenvolvimento e na manutenção de aplicações Android, da implementação de funcionalidades à investigação de problemas e à revisão de código.",
    responsibilities: [
      "Desenvolvo funcionalidades em Kotlin e implemento e mantenho interfaces declarativas com Jetpack Compose.",
      "Aplico MVVM para organizar o código e facilitar testes e manutenção. Uso Coroutines e Flow em operações assíncronas e no gerenciamento de estado.",
      "Integro APIs REST com Retrofit e uso Room para persistir e gerenciar dados locais.",
      "Escrevo testes unitários e de interface com JUnit e ferramentas do ecossistema Android. Investigo bugs, identifico suas causas e implemento correções.",
      "Participo de revisões de código e cerimônias da equipe, acompanho as atividades e comunico impedimentos.",
      "Mantenho a documentação técnica atualizada e compartilho conhecimento com a equipe.",
    ],
  },
  {
    title: "Asaas - Estagiário de Engenharia de Software",
    description: `
      No Asaas, atuei no desenvolvimento e manutenção de funcionalidades
      nos produtos de Análise, Antecipação e Recuperação de Crédito,
      contribuindo diretamente para a evolução contínua dessas soluções.

      Trabalhei com foco em qualidade de código e organização, aplicando
      boas práticas como Clean Architecture, princípios SOLID e orientação
      a objetos.

      Tive experiência com integrações e fluxos críticos, lidando com regras
      de negócio relacionadas a pagamentos. Também atuei na implementação
      de soluções envolvendo processamento assíncrono, filas e mensageria.

      Possuo experiência em modelagem de dados, além da criação e
      otimização de queries SQL utilizadas nas regras de negócio do sistema.

      Atuei na validação de funcionalidades por meio de testes de integração
      e testes end-to-end (E2E), além da documentação de funcionalidades
      existentes e novas.

      Também participei de rotinas de suporte a incidentes, analisando e
      corrigindo problemas em produção, contribuindo para a estabilidade
      e confiabilidade dos serviços.

      Utilizei metodologias ágeis como Scrum e Kanban, com gestão de tarefas
      via JIRA, além de ferramentas como Postman para testes de APIs e
      validação de fluxos.
      `,
  },
];
