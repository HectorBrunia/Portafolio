import type { Localized } from "../i18n/language";

// Datos centralizados del portafolio. Todo texto visible en contenido (no interfaz) vive aquí.
// Cada dato verificable tiene su fuente en el comentario; lo pendiente se marca en el resumen final.

export const SITE_URL = "https://hectorb.netlify.app";

export const PERSON = {
  name: "Héctor Bruña",
  email: "hectorbct.2002@gmail.com",
  linkedin: "https://www.linkedin.com/in/h%C3%A9ctor-bru%C3%B1a/",
  github: "https://github.com/HectorBrunia",
  cvHref: encodeURI("/pdf/HectorBruña.pdf"),
  cvDownloadName: "Hector-Brunia-CV.pdf",
};

// La web actual muestra "DISPONIBLE". Mantenerlo en true solo mientras siga vigente.
export const AVAILABLE_FOR_WORK = true;

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
}

export interface Project {
  slug: string;
  name: string;
  category: Localized;
  period?: Localized;
  summary: Localized;
  stack: string[];
  images: ProjectImage[];
  demo?: string;
  repo?: string;
}

export interface CaseStudy {
  problem: Localized;
  contribution: Localized;
  decisions: Localized[];
  results: Localized;
  architecture?: { nodes: string[]; note: Localized };
}

export interface FeaturedProject extends Project {
  role: Localized;
  caseStudy: CaseStudy;
}

// Cada captura lleva sus dimensiones reales para reservar el espacio y mantener la proporción.
function shots(files: Array<[string, number, number]>, name: string): ProjectImage[] {
  return files.map(([file, width, height], index) => ({
    src: `/images/optimized/${file}.webp`,
    width,
    height,
    alt: {
      es: `${name}, captura ${index + 1}`,
      en: `${name}, screenshot ${index + 1}`,
    },
  }));
}

// Proyectos destacados en orden de aparición. Las imágenes son capturas reales del repositorio.
export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "ares-steel-frame",
    name: "Ares Steel Frame",
    category: { es: "Cliente real · Freelance", en: "Real client · Freelance" },
    period: { es: "Feb. – abr. 2025", en: "Feb – Apr 2025" },
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    summary: {
      es: "Sitio comercial para una empresa de construcción en steel framing, con galería multimedia, formularios con adjuntos y SEO.",
      en: "Commercial website for a steel-frame construction company, with a multimedia gallery, forms with attachments and SEO.",
    },
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "Cloudinary", "EmailJS"],
    images: shots(
      [
        ["ares-live-1", 1280, 800],
        ["ares-live-2", 1280, 1619],
      ],
      "Ares Steel Frame"
    ),
    demo: "https://aressteelframe.com/",
    repo: "https://github.com/HectorBrunia/Ares-Steel-Frame",
    caseStudy: {
      problem: {
        es: "Centralizar la información comercial de la empresa, mostrar sus trabajos y recibir consultas y postulaciones con adjuntos.",
        en: "Centralize the company's commercial information, showcase its work and receive inquiries and applications with attachments.",
      },
      contribution: {
        es: "Diseño y desarrollo de la aplicación, integración de servicios externos, optimización SEO y despliegue.",
        en: "Design and development of the application, integration of external services, SEO optimization and deployment.",
      },
      decisions: [
        { es: "React para la interfaz y la navegación.", en: "React for the interface and navigation." },
        {
          es: "Node.js y Express para la validación de archivos y reCAPTCHA.",
          en: "Node.js and Express for file validation and reCAPTCHA.",
        },
        { es: "Cloudinary para la gestión de recursos multimedia.", en: "Cloudinary for managing multimedia assets." },
        { es: "EmailJS para los formularios de contacto.", en: "EmailJS for the contact forms." },
      ],
      results: {
        es: "Sitio comercial responsive, galería multimedia y formularios con adjuntos. No se publican métricas de negocio porque no están verificadas.",
        en: "Responsive commercial site, multimedia gallery and forms with attachments. No business metrics are published because they are not verified.",
      },
    },
  },
  {
    slug: "tranquiliza-360",
    name: "Tranquiliza.360°",
    category: {
      es: "Práctica profesional · NOS Usina de Ideas / PLADEMA",
      en: "Professional internship · NOS Usina de Ideas / PLADEMA",
    },
    period: { es: "Oct. 2024 – mar. 2025", en: "Oct 2024 – Mar 2025" },
    role: {
      es: "Full Stack Developer, en colaboración con otro alumno",
      en: "Full Stack Developer, working with another student",
    },
    summary: {
      es: "Plataforma de neurorehabilitación con contenido multimedia, un blog de novedades en MongoDB y administración autenticada.",
      en: "Neurorehabilitation platform with multimedia content, a news blog on MongoDB and authenticated admin access.",
    },
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose"],
    images: shots(
      [
        ["tranqui_1", 1280, 646],
        ["tranquiliza_2", 1280, 645],
        ["tranquiliza_3", 1280, 645],
        ["tranquiliza_4", 1280, 640],
        ["tranquiliza_5", 1280, 644],
        ["tranquiliza_6", 1280, 650],
      ],
      "Tranquiliza.360°"
    ),
    demo: "https://www.tranquiliza360.com.ar/",
    caseStudy: {
      problem: {
        es: "Dar visibilidad al producto Tranquiliza.360° con contenido multimedia y novedades que se pudieran actualizar sin tocar el código.",
        en: "Give visibility to the Tranquiliza.360° product with multimedia content and news that can be updated without touching the code.",
      },
      contribution: {
        es: "Desarrollo full stack junto a otro alumno: sitio público, blog de novedades y panel de administración autenticado. No hay registro general de usuarios.",
        en: "Full stack development alongside another student: public site, news blog and authenticated admin panel. There is no general user registration.",
      },
      decisions: [
        { es: "MongoDB Atlas con Mongoose para el modelo de novedades.", en: "MongoDB Atlas with Mongoose for the news model." },
        { es: "Panel de administración protegido por autenticación.", en: "Admin panel protected by authentication." },
        {
          es: "Contenido multimedia (video, imágenes y texto) en la página principal.",
          en: "Multimedia content (video, images and text) on the main page.",
        },
      ],
      results: {
        es: "Sitio publicado con contenido multimedia y un blog administrable. No se publican métricas de uso porque no están verificadas.",
        en: "Live site with multimedia content and a manageable blog. No usage metrics are published because they are not verified.",
      },
    },
  },
  {
    slug: "ai-gym-coach",
    name: "AI Gym Coach",
    category: { es: "Proyecto final · AI Engineering", en: "Final project · AI Engineering" },
    period: { es: "2026", en: "2026" },
    role: { es: "Diseño e implementación del sistema", en: "System design and implementation" },
    summary: {
      es: "Coach de entrenamiento conversacional: un grafo de agentes con LangGraph, RAG híbrido sobre Qdrant y una capa de seguridad determinista antes de cualquier respuesta.",
      en: "Conversational training coach: a LangGraph agent graph, hybrid RAG on Qdrant and a deterministic safety layer before any response.",
    },
    stack: ["Python", "FastAPI", "LangGraph", "RAG", "Qdrant", "PostgreSQL", "Redis", "Docker"],
    images: shots(
      [
        ["coach-2", 661, 490],
        ["coach-1", 279, 573],
        ["coach-3", 407, 634],
      ],
      "AI Gym Coach"
    ),
    repo: "https://github.com/HectorBrunia/Entrega-Final-coach-gimnasio",
    caseStudy: {
      problem: {
        es: "Armar rutinas personalizadas sin recomendar ejercicios contraindicados por lesiones, y sin presentar las respuestas como diagnóstico médico.",
        en: "Build personalized routines without recommending exercises contraindicated by injuries, and without presenting answers as a medical diagnosis.",
      },
      contribution: {
        es: "Diseño y desarrollo del sistema: API, grafo de agentes, RAG, persistencia, trazas y pruebas.",
        en: "Design and development of the system: API, agent graph, RAG, persistence, tracing and tests.",
      },
      decisions: [
        {
          es: "Supervisor en LangGraph que enruta entre nodos especialistas (evaluador, programador, progreso, seguridad, HITL y síntesis).",
          en: "LangGraph supervisor that routes between specialist nodes (evaluator, planner, progress, safety, HITL and synthesis).",
        },
        {
          es: "Seguridad determinista, sin LLM: filtra ejercicios por lesión y, ante la duda, pausa para revisión humana.",
          en: "Deterministic safety layer, no LLM: filters exercises by injury and, when in doubt, pauses for human review.",
        },
        {
          es: "RAG híbrido (denso + BM25) sobre Qdrant, con fusión RRF en el servidor.",
          en: "Hybrid RAG (dense + BM25) on Qdrant, with RRF fusion on the server.",
        },
        {
          es: "PostgreSQL para los datos de dominio y Redis como checkpointer del estado de la conversación.",
          en: "PostgreSQL for domain data and Redis as the conversation-state checkpointer.",
        },
        {
          es: "Trazas por petición en Phoenix y arranque con Docker Compose, también sin clave de API.",
          en: "Per-request traces in Phoenix and startup with Docker Compose, also without an API key.",
        },
      ],
      architecture: {
        nodes: ["API FastAPI", "Supervisor (LangGraph)", "Nodos especialistas", "Seguridad (determinista)", "Síntesis"],
        note: {
          es: "Resumen basado en el README del repositorio. Cada rutina pasa por la capa de seguridad antes de llegar al usuario.",
          en: "Summary based on the repository README. Every routine passes through the safety layer before reaching the user.",
        },
      },
      results: {
        es: "Suite automatizada de pruebas (906 pasan sin Docker ni clave, según el README) y arranque con un solo comando. No se publican métricas de precisión.",
        en: "Automated test suite (906 passing without Docker or a key, according to the README) and single-command startup. No accuracy metrics are published.",
      },
    },
  },
  {
    slug: "nightsus",
    name: "NightSus",
    category: { es: "Proyecto personal", en: "Personal project" },
    summary: {
      es: "Juego web de deducción social inspirado en el Mafia: cada jugador usa su celular, la app reparte roles en secreto y narra la noche.",
      en: "Web social-deduction game inspired by Mafia: each player uses their phone, the app deals roles in secret and narrates the night.",
    },
    stack: ["React", "TypeScript", "Node.js", "Express", "Socket.IO"],
    images: shots(
      [
        ["nightsus-1", 1280, 800],
        ["nightsus-2", 390, 844],
      ],
      "NightSus"
    ),
    demo: "https://nightsus.onrender.com/",
    repo: "https://github.com/HectorBrunia/NightSus",
    role: { es: "Diseño y desarrollo", en: "Design and development" },
    caseStudy: {
      problem: {
        es: "Llevar a la web el juego de deducción social cara a cara sin reemplazar la mesa: los roles y la votación viven en los celulares y el debate sigue siendo presencial.",
        en: "Bring the face-to-face social-deduction game to the web without replacing the table: roles and voting live on phones while the debate stays in person.",
      },
      contribution: {
        es: "Diseño y desarrollo de la aplicación: motor de reglas, salas, comunicación en tiempo real y cliente móvil.",
        en: "Design and development of the app: rules engine, rooms, real-time communication and mobile client.",
      },
      decisions: [
        {
          es: "Motor de reglas puro: (estado, acción, rng) → estado, separado del servidor y del cliente.",
          en: "Pure rules engine: (state, action, rng) → state, separate from the server and the client.",
        },
        {
          es: "Tipos compartidos entre cliente y servidor: roles, acciones y eventos.",
          en: "Types shared between client and server: roles, actions and events.",
        },
        { es: "Socket.IO para la comunicación en tiempo real.", en: "Socket.IO for real-time communication." },
        {
          es: "Interfaz mobile-first con React y Vite.",
          en: "Mobile-first interface with React and Vite.",
        },
      ],
      architecture: {
        nodes: ["shared/ · tipos", "server/ · Node, Express, Socket.IO", "engine/ · reglas puras", "client/ · React + Vite"],
        note: {
          es: "Estructura del repositorio según el README.",
          en: "Repository structure according to the README.",
        },
      },
      results: {
        es: "Pruebas del motor de reglas, de las salas y de una partida completa por sockets. El objetivo declarado es de hasta 20 jugadores, sin pruebas de carga verificadas.",
        en: "Tests for the rules engine, the rooms and a full game over sockets. The declared target is up to 20 players, with no verified load tests.",
      },
    },
  },
];

// Proyectos anteriores de cursada: sección compacta, sin caso de estudio.
export const OTHER_PROJECTS: Project[] = [
  {
    slug: "pagina-de-juegos",
    name: "Página de juegos",
    category: { es: "Trabajo práctico · Interfaces", en: "Coursework · Interfaces" },
    summary: {
      es: "Sitio de juegos con HTML, CSS y JavaScript: slider, catálogo y un juego de 4 en línea.",
      en: "Games site built with HTML, CSS and JavaScript: slider, catalog and a Connect Four game.",
    },
    stack: ["HTML", "CSS", "JavaScript"],
    images: [],
    demo: "https://hectorbrunia.github.io/InterfacesTP/TP-3/index.html",
    repo: "https://github.com/HectorBrunia/InterfacesTP/tree/master/TP-3",
  },
  {
    slug: "catalogo-de-celulares",
    name: "Catálogo de celulares",
    category: { es: "Proyecto personal · Angular", en: "Personal project · Angular" },
    summary: {
      es: "Tienda de celulares en Angular y TypeScript, con datos de una API simulada (MockAPI).",
      en: "Phone store in Angular and TypeScript, with data from a mock API (MockAPI).",
    },
    stack: ["Angular", "TypeScript"],
    images: [],
    demo: "https://stackblitz.com/edit/angular-ivy-yzmvuo?authuser=1&file=src%2Fapp%2Fphone-data.service.ts",
    repo: "https://github.com/HectorBrunia/Angular",
  },
];

export interface ExperienceItem {
  role: Localized;
  kind: Localized;
  org: string;
  period: Localized;
  description: Localized;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    kind: { es: "Freelance", en: "Freelance" },
    org: "Ares Steel Frame",
    period: { es: "Feb. 2025 – abr. 2025", en: "Feb 2025 – Apr 2025" },
    description: {
      es: "Desarrollo completo del sitio institucional y comercial: interfaz, formularios con adjuntos, multimedia y SEO.",
      en: "End-to-end development of the institutional and commercial website: interface, forms with attachments, multimedia and SEO.",
    },
  },
  {
    role: { es: "Full Stack Developer", en: "Full Stack Developer" },
    kind: { es: "Práctica profesional", en: "Professional internship" },
    org: "NOS Usina de Ideas / PLADEMA",
    period: { es: "Oct. 2024 – mar. 2025", en: "Oct 2024 – Mar 2025" },
    description: {
      es: "Desarrollo del sitio de Tranquiliza.360° junto a otro alumno: contenido multimedia, blog de novedades y administración autenticada.",
      en: "Development of the Tranquiliza.360° website alongside another student: multimedia content, news blog and authenticated admin.",
    },
  },
];

export interface EducationItem {
  kind: Localized;
  title: Localized;
  org: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  {
    kind: { es: "Universidad", en: "University" },
    title: {
      es: "Técnico Universitario en Desarrollo de Aplicaciones Informáticas",
      en: "University Technician in Application Development",
    },
    org: "UNICEN · Tandil, Argentina",
    period: "2021 – 2025",
  },
  {
    kind: { es: "Certificación", en: "Certification" },
    title: { es: "AI Engineering", en: "AI Engineering" },
    org: "Coderhouse",
    period: "2026",
  },
  {
    kind: { es: "Curso", en: "Course" },
    title: {
      es: "React y Next.js: frontend y backend full stack",
      en: "React and Next.js: full stack frontend and backend",
    },
    org: "Udemy",
    period: "2024 – 2025",
  },
  {
    kind: { es: "Secundaria técnica", en: "Technical high school" },
    title: {
      es: "Técnico en informática personal y profesional",
      en: "Technician in personal and professional computing",
    },
    org: "EEST N.º 2 Ing. Felipe Senillosa",
    period: "2014 – 2020",
  },
];

export interface StackGroup {
  icon: string;
  title: Localized;
  tags: string[];
  note?: Localized;
}

export const STACK_GROUPS: StackGroup[] = [
  { icon: "</>", title: { es: "Frontend", en: "Frontend" }, tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"] },
  { icon: "{ }", title: { es: "Backend", en: "Backend" }, tags: ["Node.js", "Express", "Java", "Spring Boot", "REST"] },
  {
    icon: "✳",
    title: { es: "AI Engineering", en: "AI Engineering" },
    tags: ["Python", "FastAPI", "LangGraph", "LLMs", "RAG", "AI agents"],
  },
  {
    icon: "▤",
    title: { es: "Datos", en: "Data" },
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Qdrant"],
  },
  {
    icon: "⌘",
    title: { es: "Herramientas", en: "Dev tools" },
    tags: ["Git", "Vercel", "Render", "Docker"],
    note: { es: "Docker: nivel básico.", en: "Docker: basic level." },
  },
  { icon: "✓", title: { es: "Testing", en: "Testing" }, tags: ["Jest", "Testing Library", "JUnit", "Pytest"] },
];

export const STACK_SUMMARY = ["React", "TypeScript", "Next.js", "Node.js", "Java", "Python"];

export const NAV_SECTION_IDS = ["proyectos", "experiencia", "stack", "sobre-mi", "contacto"] as const;

// Configuración del formulario de contacto (EmailJS). Las claves son públicas por diseño del servicio.
export const EMAILJS_CONFIG = {
  serviceId: "service_tve2nrj",
  templateId: "template_ggirzir",
  publicKey: "MbiAbGPFHhaTGc8nN",
};
