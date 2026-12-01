// Datos del portafolio — editar aquí para actualizar la web.
window.DATA = {
  projects: [
    {
      title: "Merecumbé Manager",
      en: { desc: "Management system for a dance academy: students, groups, payments, digital receipts, attendance, reports and role-based permissions. The client uses it daily.", role: "Team of 3 · External Delivery Manager" },
      cat: "web",
      featured: true,
      year: "2024",
      desc: "Sistema para una academia de baile: alumnos, grupos, pagos, recibos digitales, asistencia, reportes y permisos por rol. El cliente lo usa a diario.",
      tags: ["Next.js", "React", "Firebase", "Scrum"],
      url: "https://github.com/Khraben/DanceManager",
      role: "Equipo de 3 · Delivery Manager externo"
    },
    {
      title: "TecVerse VR",
      en: { desc: "University virtual-reality environment for TEC, presented at the Universidad Técnica Nacional, San Carlos campus.", role: "Team project" },
      cat: "xr",
      featured: true,
      year: "2024",
      desc: "Entorno universitario de realidad virtual del TEC, presentado en la Universidad Técnica Nacional, sede San Carlos.",
      tags: ["Unity", "C#", "Meta Quest Pro"],
      url: "",
      role: "Proyecto en equipo"
    },
    {
      title: "TECVerse Platform",
      en: { desc: "Official platform for TEC Innovation Labs: projects, team, media gallery and contact channels." },
      cat: "web",
      featured: true,
      year: "2026",
      desc: "Plataforma oficial de TEC Innovation Labs: proyectos, equipo, galería multimedia y canales de contacto.",
      tags: ["TypeScript", "Next.js"],
      url: "https://github.com/justinalonsomm/tecverse-platform"
    },
    {
      title: "JSportCode",
      en: { desc: "E-commerce platform for my sneaker store: catalog, admin panel and supplier catalog import." },
      cat: "web",
      featured: true,
      year: "2026",
      desc: "Plataforma de e-commerce para mi tienda de calzado: catálogo, panel administrativo e importación de catálogos de proveedores.",
      tags: ["Next.js", "FastAPI", "PostgreSQL"],
      url: "https://justinalonsomm.github.io/catalogos/"
    },
    {
      title: "MiniPython",
      en: { desc: "Compiler and interpreter for a Python subset built with ANTLR4, bytecode generation and a virtual machine." },
      cat: "sistemas",
      year: "2025",
      desc: "Compilador e intérprete de un subconjunto de Python con ANTLR4, generación de bytecode y máquina virtual.",
      tags: ["C#", "ANTLR4", "Compiladores"],
      url: "https://github.com/FabsCR/mini-python"
    },
    {
      title: "Monitor de recursos",
      en: { desc: "Real-time monitoring with a coordinator–worker architecture and Redis as message broker.", title: "Resource Monitor" },
      cat: "sistemas",
      year: "2025",
      desc: "Monitoreo en tiempo real con arquitectura coordinador–trabajador y Redis como intermediario de mensajes.",
      tags: ["Python", "Flask", "Redis", "Docker"],
      url: "https://github.com/Khraben/RealTime-Resource-Monitor"
    },
    {
      title: "Comercializadora Sebas",
      en: { desc: "Management system for an agricultural trader: inventory, chemical application per lot, tickets and quality." },
      cat: "web",
      year: "2025",
      desc: "Gestión para una comercializadora agrícola: inventarios, aplicación de químicos por lote, boletas y calidad.",
      tags: ["Next.js", "React", "Firebase"],
      url: ""
    },
    {
      title: "Othello con Prolog",
      en: { desc: "Game rules and computer moves in Prolog, with a Python graphical interface.", title: "Othello in Prolog" },
      cat: "sistemas",
      year: "2024",
      desc: "Reglas del juego y movimientos de la máquina en Prolog, con interfaz gráfica en Python.",
      tags: ["Prolog", "Python"],
      url: "https://github.com/justinalonsomm/-Othello-Game-Implementation-with-Prolog-and-Python-GUI-"
    },
    {
      title: "Snake Retro distribuido",
      en: { desc: "Retro game with a cooperative processing architecture and resource monitoring.", title: "Distributed Retro Snake" },
      cat: "xr",
      year: "2025",
      desc: "Juego retro con arquitectura de procesamiento cooperativo y monitoreo de recursos.",
      tags: ["JavaScript", "Sistemas distribuidos"],
      url: "https://github.com/Garuco/Juego-Retro-Distribuido-Arquitectura-de-Procesamiento-Cooperativo-y-Monitoreo-de-Recursos"
    },
    {
      title: "FindMe",
      en: { desc: "Horror game built as a team." },
      cat: "xr",
      year: "2025",
      desc: "Juego de terror desarrollado en equipo.",
      tags: ["Unity", "ShaderLab"],
      url: "https://github.com/Carlos-Arce04/FindMe"
    },
    {
      title: "Onboarding Sí Fun'K",
      en: { desc: "Multi-step client onboarding form with validation, local drafts and serverless email delivery." },
      cat: "web",
      year: "2026",
      desc: "Formulario de incorporación de clientes por pasos, con validaciones, borrador local y envío por correo serverless.",
      tags: ["HTML", "JavaScript", "Vercel"],
      url: ""
    },
    {
      title: "Rifa y catálogos",
      en: { desc: "Micro-sites shared via WhatsApp: available raffle numbers and price catalogs.", title: "Raffle & catalogs" },
      cat: "web",
      year: "2026",
      desc: "Micrositios para compartir por WhatsApp: números disponibles de rifa y catálogos con precios.",
      tags: ["HTML", "CSS", "GitHub Pages"],
      url: "https://justinalonsomm.github.io/rifa-jsportcode/"
    }
  ],

  // Malla curricular — solo cursos aprobados.
  semesters: [
    { n: 0, courses: [
      ["CI0200", "Examen Diagnóstico", "Diagnostic Exam"], ["CI0202", "Inglés Básico", "Basic English"], ["MA0101", "Matemática General", "General Mathematics"] ] },
    { n: 1, courses: [
      ["CI1106", "Comunicación Escrita", "Written Communication"], ["IC1400", "Fundamentos de Organización de Computadores", "Fundamentals of Computer Organization"],
      ["IC1802", "Introducción a la Programación", "Introduction to Programming"], ["IC1803", "Taller de Programación", "Programming Workshop"],
      ["MA1403", "Matemática Discreta", "Discrete Mathematics"], ["SE1100", "Actividad Cultural I", "Cultural Activity I"] ] },
    { n: 2, courses: [
      ["CI1107", "Comunicación Oral", "Oral Communication"], ["CI1230", "Inglés I", "English I"], ["FH1000", "Centros de Formación Humanística", "Humanities Studies"],
      ["IC2001", "Estructuras de Datos", "Data Structures"], ["IC2101", "Programación Orientada a Objetos", "Object-Oriented Programming"],
      ["IC3101", "Arquitectura de Computadores", "Computer Architecture"], ["MA1102", "Cálculo Diferencial e Integral", "Differential & Integral Calculus"],
      ["SE1200", "Actividad Deportiva I", "Sports Activity I"] ] },
    { n: 3, courses: [
      ["CI1231", "Inglés II", "English II"], ["IC3002", "Análisis de Algoritmos", "Analysis of Algorithms"], ["IC4301", "Bases de Datos I", "Databases I"],
      ["IC5821", "Requerimientos de Software", "Software Requirements"], ["MA1103", "Cálculo y Álgebra Lineal", "Calculus & Linear Algebra"],
      ["SE1400", "Actividad Cultural-Deportiva", "Cultural-Sports Activity"] ] },
    { n: 4, courses: [
      ["CS2101", "Ambiente Humano", "Human Environment"], ["IC4302", "Bases de Datos II", "Databases II"],
      ["IC4700", "Lenguajes de Programación", "Programming Languages"], ["IC6821", "Diseño de Software", "Software Design"] ] },
    { n: 5, courses: [
      ["CS3401", "Seminario de Estudios Filosóficos", "Philosophical Studies Seminar"], ["IC4810", "Administración de Proyectos", "Project Management"],
      ["IC5701", "Compiladores e Intérpretes", "Compilers & Interpreters"], ["IC6831", "Aseguramiento de la Calidad del Software", "Software Quality Assurance"] ] },
    { n: 6, courses: [
      ["CS4402", "Seminario de Estudios Costarricenses", "Costa Rican Studies Seminar"], ["IC4003", "Electiva I", "Elective I"],
      ["IC6600", "Principios de Sistemas Operativos", "Operating Systems Principles"], ["IC7900", "Computación y Sociedad", "Computing & Society"],
      ["IC8071", "Seguridad del Software", "Software Security"] ] },
    { n: 7, courses: [
      ["AE4208", "Desarrollo de Emprendedores", "Entrepreneurship Development"], ["IC5001", "Electiva II", "Elective II"], ["IC7602", "Redes", "Networks"] ] }
  ]
};
