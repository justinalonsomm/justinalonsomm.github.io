// Datos del portafolio — editar aquí para actualizar la web.
window.DATA = {
  projects: [
    {
      title: "Merecumbé Manager",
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
      cat: "web",
      featured: true,
      year: "2026",
      desc: "Plataforma oficial de TEC Innovation Labs: proyectos, equipo, galería multimedia y canales de contacto.",
      tags: ["TypeScript", "Next.js"],
      url: "https://github.com/justinalonsomm/tecverse-platform"
    },
    {
      title: "JSportCode",
      cat: "web",
      featured: true,
      year: "2026",
      desc: "Plataforma de e-commerce para mi tienda de calzado: catálogo, panel administrativo e importación de catálogos de proveedores.",
      tags: ["Next.js", "FastAPI", "PostgreSQL"],
      url: "https://justinalonsomm.github.io/catalogos/"
    },
    {
      title: "MiniPython",
      cat: "sistemas",
      year: "2025",
      desc: "Compilador e intérprete de un subconjunto de Python con ANTLR4, generación de bytecode y máquina virtual.",
      tags: ["C#", "ANTLR4", "Compiladores"],
      url: "https://github.com/FabsCR/mini-python"
    },
    {
      title: "Monitor de recursos",
      cat: "sistemas",
      year: "2025",
      desc: "Monitoreo en tiempo real con arquitectura coordinador–trabajador y Redis como intermediario de mensajes.",
      tags: ["Python", "Flask", "Redis", "Docker"],
      url: "https://github.com/Khraben/RealTime-Resource-Monitor"
    },
    {
      title: "Comercializadora Sebas",
      cat: "web",
      year: "2025",
      desc: "Gestión para una comercializadora agrícola: inventarios, aplicación de químicos por lote, boletas y calidad.",
      tags: ["Next.js", "React", "Firebase"],
      url: ""
    },
    {
      title: "Othello con Prolog",
      cat: "sistemas",
      year: "2024",
      desc: "Reglas del juego y movimientos de la máquina en Prolog, con interfaz gráfica en Python.",
      tags: ["Prolog", "Python"],
      url: "https://github.com/justinalonsomm/-Othello-Game-Implementation-with-Prolog-and-Python-GUI-"
    },
    {
      title: "Snake Retro distribuido",
      cat: "xr",
      year: "2025",
      desc: "Juego retro con arquitectura de procesamiento cooperativo y monitoreo de recursos.",
      tags: ["JavaScript", "Sistemas distribuidos"],
      url: "https://github.com/Garuco/Juego-Retro-Distribuido-Arquitectura-de-Procesamiento-Cooperativo-y-Monitoreo-de-Recursos"
    },
    {
      title: "FindMe",
      cat: "xr",
      year: "2025",
      desc: "Juego de terror desarrollado en equipo.",
      tags: ["Unity", "ShaderLab"],
      url: "https://github.com/Carlos-Arce04/FindMe"
    },
    {
      title: "Onboarding Sí Fun'K",
      cat: "web",
      year: "2026",
      desc: "Formulario de incorporación de clientes por pasos, con validaciones, borrador local y envío por correo serverless.",
      tags: ["HTML", "JavaScript", "Vercel"],
      url: ""
    },
    {
      title: "Rifa y catálogos",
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
      ["CI0200", "Examen Diagnóstico"], ["CI0202", "Inglés Básico"], ["MA0101", "Matemática General"] ] },
    { n: 1, courses: [
      ["CI1106", "Comunicación Escrita"], ["IC1400", "Fundamentos de Organización de Computadores"],
      ["IC1802", "Introducción a la Programación"], ["IC1803", "Taller de Programación"],
      ["MA1403", "Matemática Discreta"], ["SE1100", "Actividad Cultural I"] ] },
    { n: 2, courses: [
      ["CI1107", "Comunicación Oral"], ["CI1230", "Inglés I"], ["FH1000", "Centros de Formación Humanística"],
      ["IC2001", "Estructuras de Datos"], ["IC2101", "Programación Orientada a Objetos"],
      ["IC3101", "Arquitectura de Computadores"], ["MA1102", "Cálculo Diferencial e Integral"],
      ["SE1200", "Actividad Deportiva I"] ] },
    { n: 3, courses: [
      ["CI1231", "Inglés II"], ["IC3002", "Análisis de Algoritmos"], ["IC4301", "Bases de Datos I"],
      ["IC5821", "Requerimientos de Software"], ["MA1103", "Cálculo y Álgebra Lineal"],
      ["SE1400", "Actividad Cultural-Deportiva"] ] },
    { n: 4, courses: [
      ["CS2101", "Ambiente Humano"], ["IC4302", "Bases de Datos II"],
      ["IC4700", "Lenguajes de Programación"], ["IC6821", "Diseño de Software"] ] },
    { n: 5, courses: [
      ["CS3401", "Seminario de Estudios Filosóficos"], ["IC4810", "Administración de Proyectos"],
      ["IC5701", "Compiladores e Intérpretes"], ["IC6831", "Aseguramiento de la Calidad del Software"] ] },
    { n: 6, courses: [
      ["CS4402", "Seminario de Estudios Costarricenses"], ["IC4003", "Electiva I"],
      ["IC6600", "Principios de Sistemas Operativos"], ["IC7900", "Computación y Sociedad"],
      ["IC8071", "Seguridad del Software"] ] },
    { n: 7, courses: [
      ["AE4208", "Desarrollo de Emprendedores"], ["IC5001", "Electiva II"], ["IC7602", "Redes"] ] }
  ]
};
