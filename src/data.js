// Todo o conteúdo do site fica aqui. Edite este arquivo e a página atualiza sozinha.
export const profile = {
  name: "Daniel Cardoso",
  initials: "DC",
  status: "Disponível para projetos",
  email: "seu@email.com", // TROQUE pelo seu e-mail
  linkedin: "https://www.linkedin.com/", // TROQUE
  github: "https://github.com/", // TROQUE
};

export const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

export const stats = [
  { value: "2°", label: "Período · Eng. Software" },
  { value: "3", label: "Projetos entregues" },
  { value: "2026", label: "Início na computação" },
];

// Resumo cards (grade 2x2 da seção Sobre)
export const quickFacts = [
  { icon: "🎓", title: "Estudante", text: "Engenharia de Software" },
  { icon: "💻", title: "Desenvolvedor", text: "Em formação" },
  { icon: "🎨", title: "Interesse", text: "Front-end & UX" },
  { icon: "⚡", title: "Paixão", text: "Tecnologia & Inovação" },
];

export const values = [
  { icon: "💡", title: "Criatividade", text: "Busco soluções inovadoras e penso fora do convencional para resolver problemas." },
  { icon: "🚀", title: "Proatividade", text: "Tomo iniciativa, antecipo problemas e busco constantemente evoluir." },
  { icon: "🤝", title: "Trabalho em equipe", text: "Colaboro bem em times, comunico com clareza e respeito diferentes perspectivas." },
  { icon: "🖥️", title: "Conhecimento em Hardware", text: "Montagem, diagnóstico e manutenção de computadores e redes." },
];

// level = porcentagem da barra (0–100). Ajuste como preferir.
export const skillGroups = [
  {
    title: "Front-end",
    active: true,
    items: [
      { icon: "🟠", name: "HTML", level: 80 },
      { icon: "🔵", name: "CSS", level: 75 },
      { icon: "🟡", name: "JavaScript", level: 65 },
      { icon: "⚛️", name: "React", level: 55 },
    ],
  },
  {
    title: "Ferramentas",
    items: [
      { icon: "🔴", name: "Git", level: 70 },
      { icon: "⚫", name: "GitHub", level: 70 },
      { icon: "🟣", name: "Figma", level: 60 },
      { icon: "🔷", name: "VS Code", level: 85 },
    ],
  },
  {
    title: "Em desenvolvimento",
    items: [
      { icon: "🔵", name: "TypeScript", level: 35, learning: true },
      { icon: "🟢", name: "Node.js", level: 30, learning: true },
      { icon: "🗄️", name: "Banco de Dados", level: 25, learning: true },
    ],
  },
];

export const projects = [
  {
    id: 1,
    badge: "Projeto Principal",
    image: "/projects/gestao.jpg",
    category: "Frontend",
    year: "2026",
    title: "Sistema de Gestão para Pequenas Empresas",
    description: "Uma solução pensada para ajudar pequenos comerciantes e empresas a organizar o dia a dia do negócio.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    url: "#",
  },
  {
    id: 2,
    badge: "Everest",
    image: "/projects/navega.jpg",
    category: "Full-Stack",
    year: "2026",
    title: "Navega — Sistema Portuário",
    description: "Sistema de gestão portuária desenvolvido na Everest para controle de operações.",
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    url: "#",
  },
  {
    id: 3,
    badge: "Plus Mídia",
    image: "/projects/plus.jpg",
    category: "Full-Stack",
    year: "2026",
    title: "Token & Convênio Digital",
    description: "Token digital e sistema de convênio para parceiros da Plus Mídia, facilitando o acesso e o controle dos benefícios.",
    tags: ["React", "Node.js", "API REST", "PostgreSQL"],
    url: "#",
  },
];
