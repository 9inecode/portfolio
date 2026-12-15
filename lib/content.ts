// ============================================================
//  CONTENIDO DEL PORTFOLIO
//  Edita SOLO este archivo para cambiar textos, proyectos,
//  enlaces y datos de contacto. El diseño se adapta solo.
// ============================================================

export const profile = {
  name: "Fidel Acevedo", // ← tu nombre o marca
  brand: "FA", // ← iniciales para el logo
  availability: "Disponible para nuevos proyectos",
  roles: ["videojuegos", "sistemas", "páginas web", "apps web"],
  tagline: "Desarrollador creativo · Videojuegos, sistemas y web",
  bio: [
    "Llevo varios años mezclando tres mundos que rara vez se sientan en la misma mesa: el desarrollo de videojuegos, los sistemas que hacen funcionar negocios reales y las páginas web que enamoran a primera vista.",
    "Ahora mismo estoy dando vida a Yvy Maraey — La Tierra Sin Mal, una aventura de acción en tercera persona con exploración, combate y supervivencia, inspirada en el folclore guaraní. Esa mezcla es mi ventaja: pienso como diseñador de juegos para crear productos que dan ganas de usar, y como ingeniero para que además funcionen, escalen y no te den dolores de cabeza.",
    "Trabajo directo contigo, sin capas de intermediarios. Tú cuentas la idea, yo la convierto en algo real y te explico cada paso en lenguaje humano.",
  ],
  email: "fidelgnzf@gmail.com",
  socials: [
    { label: "Instagram", href: "https://instagram.com/acevedognzfidel" },
    { label: "Twitter", href: "https://x.com/9inecode" },
  ],
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Unity",
    "C#",
    "Godot",
    "Python",
    "PostgreSQL",
    "Figma",
    "Blender",
    "Automatización",
  ],
  stats: [
    { value: "+15", label: "proyectos entregados" },
    { value: "3", label: "disciplinas en una sola mano" },
    { value: "100%", label: "hecho a medida" },
    { value: "0", label: "plantillas genéricas" },
  ],
};

export type Tone = "violet" | "yellow" | "coral";

export const services: {
  number: string;
  title: string;
  tone: Tone;
  icon: "game" | "system" | "web";
  description: string;
  bullets: string[];
}[] = [
  {
    number: "01",
    title: "Videojuegos",
    tone: "violet",
    icon: "game",
    description:
      "Juegos indie, prototipos y mecánicas que enganchan. Del game design al pulido final, con foco en que jugar se sienta increíble.",
    bullets: ["Unity y Godot", "Game design", "Prototipado rápido", "itch.io / Steam"],
  },
  {
    number: "02",
    title: "Sistemas para negocios",
    tone: "yellow",
    icon: "system",
    description:
      "Software que ordena tu operación: ventas, inventario, turnos, clientes o reportes. Automatizo lo repetitivo para que te dediques a crecer.",
    bullets: ["Web apps a medida", "Automatización", "Paneles y reportes", "Integraciones y APIs"],
  },
  {
    number: "03",
    title: "Páginas web",
    tone: "coral",
    icon: "web",
    description:
      "Sitios rápidos, expresivos y pensados para convertir visitas en clientes. Diseño propio, animaciones con propósito y SEO cuidado.",
    bullets: ["Landing y sitios corporativos", "Tiendas y catálogos", "Animaciones", "Rendimiento y SEO"],
  },
];

export const marquee = [
  "Desarrollo de videojuegos",
  "Sistemas para negocios",
  "Páginas web",
  "Automatización",
  "Diseño interactivo",
  "Soporte y evolución",
];

export const trailer = {
  title: "Mira Yvy Maraey en movimiento.",
  description:
    "Veinte segundos del tráiler oficial: exploración, combate y supervivencia en escenarios naturales inspirados en el folclore guaraní.",
  video: "/media/yvy-maraey-trailer.mp4", // ← últimos 20 s del tráiler (archivo en public/media)
  poster: "/media/yvy-maraey-poster.jpg",
  duration: "0:20",
  game: "Yvy Maraey — La Tierra Sin Mal",
  caption: "Aventura de acción en tercera persona",
};

export type Project = {
  id: string;
  title: string;
  subtitle?: string; // ← texto secundario bajo el título (opcional)
  category: "Videojuego" | "Sistemas" | "Web";
  year: string;
  description: string;
  tags: string[];
  href: string; // ← enlace al proyecto (demo, repo, tienda…)
  cover: "game" | "system" | "web";
  image?: string; // ← si se define, esta imagen sustituye a la portada CSS
  accent: [string, string];
};

export const projects: Project[] = [
  {
    id: "yvy-maraey",
    title: "Yvy Maraey",
    subtitle: "La Tierra Sin Mal",
    category: "Videojuego",
    year: "2026",
    description:
      "Aventura de acción en tercera persona: explora escenarios naturales, combate y sobrevive en un mundo inspirado en el folclore guaraní.",
    tags: ["Aventura de acción", "Supervivencia", "Folclore guaraní"],
    href: "#trailer",
    cover: "game",
    image: "/media/yvy-maraey-poster.jpg",
    accent: ["#FF5B3A", "#FFD23F"],
  },
  {
    id: "turnofacil",
    title: "TurnoFácil",
    category: "Sistemas",
    year: "2025",
    description:
      "Sistema de reservas y turnos para barberías y clínicas: agenda online, recordatorios y caja diaria en un solo panel.",
    tags: ["Next.js", "PostgreSQL", "WhatsApp API"],
    href: "#",
    cover: "system",
    accent: ["#6B3BFF", "#45D6FF"],
  },
  {
    id: "cafe-aurora",
    title: "Café Aurora",
    category: "Web",
    year: "2025",
    description:
      "Sitio y menú digital para una cafetería de especialidad: identidad colorida, animaciones suaves y pedidos por WhatsApp.",
    tags: ["Astro", "CSS", "Contenido"],
    href: "#",
    cover: "web",
    accent: ["#FFD23F", "#FF86D3"],
  },
  {
    id: "inventariopro",
    title: "InventarioPro",
    category: "Sistemas",
    year: "2024",
    description:
      "Control de inventario y ventas para una distribuidora: alertas de stock, códigos de barras y reportes automáticos.",
    tags: ["Node.js", "React", "SQL"],
    href: "#",
    cover: "system",
    accent: ["#C6F24E", "#45D6FF"],
  },
  {
    id: "lumen-studio",
    title: "Lumen Studio",
    category: "Web",
    year: "2024",
    description:
      "Portfolio y landing para un estudio de arquitectura: tipografía protagonista, galería fluida y carga instantánea.",
    tags: ["Next.js", "Animaciones", "SEO"],
    href: "#",
    cover: "web",
    accent: ["#FF86D3", "#6B3BFF"],
  },
  {
    id: "pixel-quest",
    title: "Pixel Quest",
    category: "Videojuego",
    year: "2023",
    description:
      "Plataformas 2D creado en una game jam de 48 horas: física casera, jefes y mucha personalidad retro.",
    tags: ["Godot", "GDScript", "Game Jam"],
    href: "#",
    cover: "game",
    accent: ["#45D6FF", "#6B3BFF"],
  },
];

export const beta = {
  eyebrow: "04 — Beta cerrada",
  title: "Sé de los primeros en pisar la Tierra Sin Mal.",
  description:
    "La beta de Yvy Maraey todavía no está abierta, pero ya puedes reservar tu lugar. Déjame tu correo y te aviso en cuanto haya acceso disponible.",
  perks: [
    "Acceso anticipado en cuanto la beta abra",
    "Un solo correo: el aviso de lanzamiento",
    "Sin spam ni letra pequeña",
  ],
  formLabel: "Tu correo electrónico",
  placeholder: "tu@correo.com",
  ctaLabel: "Quiero entrar a la beta",
  sendingLabel: "Enviando…",
  note: "Solo usaré tu correo para avisarte de la beta de Yvy Maraey.",
  errorInvalid: "Escribe un correo válido, por ejemplo tu@correo.com.",
  errorGeneric: "No pudimos completar tu registro. Inténtalo de nuevo en un momento.",
  successTitle: "¡Estás en la lista!",
  successText:
    "Cuando la beta de Yvy Maraey — La Tierra Sin Mal esté disponible, te llegará el aviso y el acceso a este correo:",
  successNote: "Guárdame en tus contactos para que el aviso no se pierda entre el spam.",
  againLabel: "Registrar otro correo",
};

export const processSteps = [
  {
    number: "01",
    title: "Escucho y aterrizo",
    text: "Entiendo el objetivo real, el público y el presupuesto antes de proponer.",
  },
  {
    number: "02",
    title: "Diseño y prototipo",
    text: "Bocetos, referencias y un prototipo navegable para validar temprano.",
  },
  {
    number: "03",
    title: "Construyo con calidad",
    text: "Código limpio, pruebas y avances visibles cada semana.",
  },
  {
    number: "04",
    title: "Lanzo y acompaño",
    text: "Publicación, capacitación y mejoras según lo que pasa en el mundo real.",
  },
];
