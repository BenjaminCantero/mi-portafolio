// Contenido de los proyectos. `color` es el acento de cada uno: solo se usa en
// el filete de la captura y en la marca del listado, nunca detrás de texto.
import cosmoEscritorio800Avif from "../assets/capturas/cosmo-portada-800.avif";
import cosmoEscritorio800Webp from "../assets/capturas/cosmo-portada-800.webp";
import cosmoEscritorio1600Avif from "../assets/capturas/cosmo-portada-1600.avif";
import cosmoEscritorio1600Webp from "../assets/capturas/cosmo-portada-1600.webp";
import cosmoMovil320Avif from "../assets/capturas/cosmo-movil-320.avif";
import cosmoMovil320Webp from "../assets/capturas/cosmo-movil-320.webp";
import cosmoMovil405Avif from "../assets/capturas/cosmo-movil-405.avif";
import cosmoMovil405Webp from "../assets/capturas/cosmo-movil-405.webp";
import tkEscritorio800Avif from "../assets/capturas/totalkids-portada-800.avif";
import tkEscritorio800Webp from "../assets/capturas/totalkids-portada-800.webp";
import tkEscritorio1600Avif from "../assets/capturas/totalkids-portada-1600.avif";
import tkEscritorio1600Webp from "../assets/capturas/totalkids-portada-1600.webp";
import tkMovil320Avif from "../assets/capturas/totalkids-movil-320.avif";
import tkMovil320Webp from "../assets/capturas/totalkids-movil-320.webp";
import tkMovil405Avif from "../assets/capturas/totalkids-movil-405.avif";
import tkMovil405Webp from "../assets/capturas/totalkids-movil-405.webp";
import ffEscritorio800Avif from "../assets/capturas/fullfragance-portada-800.avif";
import ffEscritorio800Webp from "../assets/capturas/fullfragance-portada-800.webp";
import ffEscritorio1600Avif from "../assets/capturas/fullfragance-portada-1600.avif";
import ffEscritorio1600Webp from "../assets/capturas/fullfragance-portada-1600.webp";
import ffMovil320Avif from "../assets/capturas/fullfragance-movil-320.avif";
import ffMovil320Webp from "../assets/capturas/fullfragance-movil-320.webp";
import ffMovil405Avif from "../assets/capturas/fullfragance-movil-405.avif";
import ffMovil405Webp from "../assets/capturas/fullfragance-movil-405.webp";
import barberia800Avif from "../assets/capturas/barberia-portada-800.avif";
import barberia800Webp from "../assets/capturas/barberia-portada-800.webp";
import barberia1600Avif from "../assets/capturas/barberia-portada-1600.avif";
import barberia1600Webp from "../assets/capturas/barberia-portada-1600.webp";
import barberiaMovil320Avif from "../assets/capturas/barberia-movil-320.avif";
import barberiaMovil320Webp from "../assets/capturas/barberia-movil-320.webp";
import barberiaMovil640Avif from "../assets/capturas/barberia-movil-640.avif";
import barberiaMovil640Webp from "../assets/capturas/barberia-movil-640.webp";
import sfInicioAvif from "../assets/capturas/strongerfit-inicio-390.avif";
import sfInicioWebp from "../assets/capturas/strongerfit-inicio-390.webp";
import sfSesionAvif from "../assets/capturas/strongerfit-sesion-390.avif";
import sfSesionWebp from "../assets/capturas/strongerfit-sesion-390.webp";
import sfProgresoAvif from "../assets/capturas/strongerfit-progreso-390.avif";
import sfProgresoWebp from "../assets/capturas/strongerfit-progreso-390.webp";
import vcInicioAvif from "../assets/capturas/vetconecta-inicio-390.avif";
import vcInicioWebp from "../assets/capturas/vetconecta-inicio-390.webp";
import vcCitasAvif from "../assets/capturas/vetconecta-citas-390.avif";
import vcCitasWebp from "../assets/capturas/vetconecta-citas-390.webp";
import huInicioAvif from "../assets/capturas/healup-inicio-640.avif";
import huInicioWebp from "../assets/capturas/healup-inicio-640.webp";
import huMapaAvif from "../assets/capturas/healup-mapa-640.avif";
import huMapaWebp from "../assets/capturas/healup-mapa-640.webp";
import paResumenAvif from "../assets/capturas/promapp-resumen-390.avif";
import paResumenWebp from "../assets/capturas/promapp-resumen-390.webp";
import paCalculadoraAvif from "../assets/capturas/promapp-calculadora-390.avif";
import paCalculadoraWebp from "../assets/capturas/promapp-calculadora-390.webp";

const FULL = "(min-width: 1240px) 540px, (min-width: 960px) 42vw, 68vw";
const PHONE = "(min-width: 1240px) 140px, (min-width: 960px) 11vw, 18vw";

// Con sitio publicado: van primero y como caso de estudio.
export const live = [
  {
    id: "cosmo",
    name: "Cosmo",
    kind: "Empresa de software",
    color: "#286b5e",
    lead: "Cosmo ofrece licencias, implementación y soporte de software a empresas en Chile. Su sitio reúne los productos, los planes y los proyectos de la empresa, con una vía de contacto directa.",
    contribution: "Soy uno de sus fundadores. En el sitio implementé la marca, las páginas de proyectos, equipo, clientes y contacto, y el despliegue en Vercel.",
    credit: "Dos fundadores y un socio técnico",
    links: [{ href: "https://portafolioweb-inky.vercel.app", label: "Visitar sitio de Cosmo" }],
    desktop: {
      alt: "Portada de Cosmo con el titular «Software que piensa contigo.» y un diagrama que conecta la marca con las secciones del sitio",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${cosmoEscritorio800Avif} 800w, ${cosmoEscritorio1600Avif} 1600w`,
      webp: `${cosmoEscritorio800Webp} 800w, ${cosmoEscritorio1600Webp} 1600w`,
      src: cosmoEscritorio800Webp,
    },
    phone: {
      alt: "Portada móvil de Cosmo con el diagrama sobre el titular y los botones «Explorar productos» y «Hablar con ventas»",
      width: 405,
      height: 810,
      sizes: PHONE,
      avif: `${cosmoMovil320Avif} 320w, ${cosmoMovil405Avif} 405w`,
      webp: `${cosmoMovil320Webp} 320w, ${cosmoMovil405Webp} 405w`,
      src: cosmoMovil320Webp,
    },
    features: [
      ["Diagrama navegable", "Cada nodo de la portada abre una sección del sitio con clic, toque o teclado."],
      ["Contacto", "Formulario de consulta y acceso directo a WhatsApp, correo y teléfono."],
      ["Arquitectura", "Dominio, casos de uso e infraestructura separados en la web y en la API. El repositorio incluye la API de servicios, proyectos y consultas."],
    ],
    stack: ["React 19", "TypeScript", "Vite", "React Router", "Express 5", "Prisma", "PostgreSQL", "Zod"],
  },
  {
    id: "totalkids",
    name: "Totalkids",
    kind: "Tienda en línea",
    color: "#d99a1c",
    lead: "Hogares, jardines y colegios pueden comprar muebles infantiles sin crear una cuenta. El equipo de Totalkids gestiona los pedidos y el inventario desde un mismo panel.",
    contribution: "Diseñé la tienda e implementé el catálogo, el carrito y el pago. También preparé la base técnica, el acceso y el menú del panel, el SEO y el despliegue en servidor propio.",
    credit: "Equipo de 3",
    links: [{ href: "https://totalkids.cl", label: "Visitar totalkids.cl" }],
    desktop: {
      alt: "Portada de Totalkids con el titular «Regalos que se quedan para crecer» y una ilustración navideña junto a un árbol y regalos",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${tkEscritorio800Avif} 800w, ${tkEscritorio1600Avif} 1600w`,
      webp: `${tkEscritorio800Webp} 800w, ${tkEscritorio1600Webp} 1600w`,
      src: tkEscritorio800Webp,
    },
    phone: {
      alt: "Portada móvil de Totalkids con las categorías, el titular de Navidad y el botón «Ver regalos»",
      width: 405,
      height: 810,
      sizes: PHONE,
      avif: `${tkMovil320Avif} 320w, ${tkMovil405Avif} 405w`,
      webp: `${tkMovil320Webp} 320w, ${tkMovil405Webp} 405w`,
      src: tkMovil320Webp,
    },
    features: [
      ["Búsqueda", "Tolera tildes, plurales, sinónimos y errores de escritura, y sugiere productos mientras se escribe."],
      ["Compra y pagos", "El pago se procesa con Flow. Un proceso en segundo plano concilia pagos, cancela pedidos vencidos y envía correos."],
      ["Panel de administración", "Pedidos, inventario, portada, cupones, plantillas de temporada y reportes, con permisos para administradores y operadores."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Express 5", "Prisma 7", "PostgreSQL", "Flow", "Vitest", "Nginx"],
  },
  {
    id: "fullfragance",
    name: "FullFragance",
    kind: "Comparador de precios",
    color: "#a9772f",
    lead: "Un mismo perfume aparece en varias tiendas chilenas a precios distintos. FullFragance reúne las ofertas en una sola ficha y las ordena de menor a mayor precio.",
    contribution: "Rediseñé el buscador, los filtros y las fichas de perfumes. También integré las ofertas de Mercado Libre y reduje las consultas al servidor para evitar bloqueos al navegar.",
    credit: "Con Juan Valdebenito",
    links: [
      { href: "https://fullfragance.cl", label: "Visitar fullfragance.cl" },
      { href: "https://github.com/Juan-Valdebenito/FullFragance", label: "Ver código" },
    ],
    desktop: {
      alt: "Portada de FullFragance con el titular «Compara perfumes originales en las tiendas de Chile» y la ilustración de un frasco de perfume",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${ffEscritorio800Avif} 800w, ${ffEscritorio1600Avif} 1600w`,
      webp: `${ffEscritorio800Webp} 800w, ${ffEscritorio1600Webp} 1600w`,
      src: ffEscritorio800Webp,
    },
    phone: {
      alt: "Portada móvil de FullFragance con el buscador, el botón «Abrir comparador» y un frasco de perfume",
      width: 405,
      height: 790,
      sizes: PHONE,
      avif: `${ffMovil320Avif} 320w, ${ffMovil405Avif} 405w`,
      webp: `${ffMovil320Webp} 320w, ${ffMovil405Webp} 405w`,
      src: ffMovil320Webp,
    },
    features: [
      ["Recomendaciones", "El comparador explica cada sugerencia a partir de los favoritos y las respuestas a un test olfativo."],
      ["Cuentas", "JWT, acceso con Google y bcrypt. Al cambiar la contraseña se revocan las sesiones."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "Express", "PostgreSQL"],
  },
  {
    id: "barberiaapp",
    name: "BarberíaApp",
    kind: "Sistema de reservas",
    color: "#6d777d",
    lead: "Los clientes de Dragon Studio pueden reservar sin crear una cuenta. La agenda muestra las horas disponibles según el barbero y el servicio que elijan.",
    contribution: "Implementé la confirmación automática y las reglas que impiden reservar horas superpuestas, incluso con barberos distintos.",
    links: [
      { href: "https://barberiaapp-olive.vercel.app", label: "Visitar sitio" },
      { href: "https://github.com/BenjaminCantero/BarberiaApp", label: "Ver código" },
    ],
    desktop: {
      alt: "Portada del sitio de reservas de Dragon Studio en modo oscuro",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${barberia800Avif} 800w, ${barberia1600Avif} 1600w`,
      webp: `${barberia800Webp} 800w, ${barberia1600Webp} 1600w`,
      src: barberia800Webp,
    },
    phone: {
      alt: "La misma portada en el teléfono, con los botones para reservar y ver servicios",
      width: 640,
      height: 1280,
      sizes: PHONE,
      avif: `${barberiaMovil320Avif} 320w, ${barberiaMovil640Avif} 640w`,
      webp: `${barberiaMovil320Webp} 320w, ${barberiaMovil640Webp} 640w`,
      src: barberiaMovil320Webp,
    },
    features: [
      ["Reservas", "Además de enviar recordatorios, el sistema cancela las citas afectadas por cambios de horario y avisa por correo."],
      ["Gestión", "Reseñas de barberos y reportes de ingresos, ocupación y servicios más pedidos."],
    ],
    stack: ["React", "Express", "Prisma", "PostgreSQL"],
  },
];

// Resumidos: el detalle técnico se despliega.
export const others = [
  {
    id: "stronger-fit",
    name: "Stronger Fit",
    kind: "App móvil",
    color: "#3f7d5c",
    lead: "Entrenamiento y nutrición: planes de ejercicio, catálogo de alimentos y una sesión de entrenamiento que funciona sin conexión.",
    links: [{ href: "https://github.com/BenjaminCantero/StrongerFit", label: "Ver código" }],
    phones: [
      { alt: "Inicio de Stronger Fit con la rutina del día y la energía consumida", avif: sfInicioAvif, src: sfInicioWebp },
      { alt: "Sesión de entrenamiento con series, carga, repeticiones y descanso", avif: sfSesionAvif, src: sfSesionWebp },
      { alt: "Progreso de las últimas cuatro semanas con el volumen movilizado", avif: sfProgresoAvif, src: sfProgresoWebp },
    ].map((p) => ({ ...p, webp: p.src, width: 390, height: 844 })),
    features: [
      ["Sesión sin conexión", "La sesión se guarda en SQLite como borrador y se envía sola al recuperar la señal."],
      ["Planes de entrenamiento", "Plantillas con cargas, series y repeticiones según tu nivel y objetivos."],
      ["Catálogo de alimentos", "Calorías y macros de cada alimento, y planes semanales según tus metas."],
      ["Arquitectura", "Expo Router y TanStack Query en la app; Hono sobre Deno en la API; Supabase con Auth, RLS y Edge Functions; y motores de entrenamiento y nutrición en paquetes compartidos."],
    ],
    stack: ["Expo SDK 58", "React Native", "TypeScript", "Supabase", "Hono", "Deno", "SQLite", "TanStack Query"],
  },
  {
    id: "vetconecta",
    name: "VetConecta",
    kind: "App móvil",
    color: "#6b5bc4",
    lead: "Carnet veterinario digital, historial clínico, reserva de horas y recordatorios de medicamentos para dueños de mascotas.",
    credit: "Equipo de 3, con Nicolás Arriagada y Ricardo Garcés",
    links: [{ href: "https://github.com/BenjaminCantero/Vetconecta-mobile/tree/Develop", label: "Ver código" }],
    phones: [
      { alt: "Inicio de VetConecta con la ficha de Rocky: edad, peso y próximo control", avif: vcInicioAvif, src: vcInicioWebp },
      { alt: "Citas pasadas de Rocky agrupadas por mes, con su estado, veterinario y hora", avif: vcCitasAvif, src: vcCitasWebp },
    ].map((p) => ({ ...p, webp: p.src, width: 390, height: 767 })),
    features: [
      ["Todo sigue a la mascota activa", "El inicio muestra su próximo control y los medicamentos del día. Cambias de mascota y toda la app la sigue."],
      ["Carnet digital", "El historial clínico se dibuja como una línea de tiempo."],
      ["Reserva de horas", "Disponibilidad en vivo y manejo del conflicto cuando otra persona toma la misma hora."],
      ["Clean Architecture", "Cada funcionalidad se separa en presentación, dominio y datos, con fronteras verificadas por ESLint."],
      ["Trabajo en equipo", "Ramas personales que se integran en develop; main solo recibe código estable."],
    ],
    stack: ["Expo SDK 57", "React Native", "TypeScript", "React Navigation", "NativeWind", "Axios", "Jest"],
  },
  {
    id: "healup",
    name: "HealUp",
    kind: "App móvil",
    color: "#c24a33",
    lead: "Salud y entrenamiento: rutinas, sesiones, registro de dolor y lesiones, y logros. App en Flutter con backend propio.",
    links: [],
    tablet: true,
    phones: [
      { alt: "Inicio de HealUp en tablet con la racha, la lesión activa, el seguimiento diario y los ejercicios de hoy", avif: huInicioAvif, src: huInicioWebp },
      { alt: "Mapa corporal de HealUp en tablet para marcar la zona donde se siente dolor", avif: huMapaAvif, src: huMapaWebp },
    ].map((p) => ({ ...p, webp: p.src, width: 640, height: 958 })),
    features: [
      ["Tu entrenamiento, a mano", "La pantalla principal reúne el progreso de la semana, el ejercicio actual y accesos rápidos."],
      ["Rutinas y ejercicios", "Series, repeticiones y cargas. Cada rutina se inicia, pausa y completa desde el móvil."],
      ["Registro de dolor y lesiones", "Molestias por zona del cuerpo, con intensidad y notas, para evitar recaídas."],
      ["Logros", "Rachas, puntos por sesión y medallas que ayudan a mantener la constancia."],
    ],
    stack: ["Flutter", "Dart", "Node.js", "TypeScript", "API REST", "JWT"],
  },
  {
    id: "promapp",
    name: "PromApp",
    kind: "App móvil",
    color: "#2f7f8f",
    lead: "Calculadora de promedios para estudiantes: lleva las notas de cada ramo y calcula cuánto falta para llegar a la nota que buscas.",
    links: [{ href: "https://github.com/BenjaminCantero/PromApp", label: "Ver código" }],
    phones: [
      { alt: "Resumen de PromApp con el promedio general, los ramos aprobados y los que están en riesgo", avif: paResumenAvif, src: paResumenWebp },
      { alt: "Cálculo libre de PromApp con acceso al simulador de examen", avif: paCalculadoraAvif, src: paCalculadoraWebp },
    ].map((p) => ({ ...p, webp: p.src, width: 390, height: 767 })),
    features: [
      ["Cálculo de notas", "Promedio ponderado en escala de 1,0 a 7,0 y nota necesaria en lo que queda por rendir o en el examen. Cada ramo define el peso del examen y su nota de eximición."],
      ["Lógica aislada y con tests", "Los cálculos son funciones puras, separadas de la interfaz. Hay tests de cálculo, simulador, flujo de ramos y guardado."],
      ["Datos en el teléfono", "Las notas se guardan en SQLite, sin cuentas ni envío de datos. El respaldo se exporta e importa en JSON."],
      ["Arquitectura", "Código dividido por funcionalidad, con capas de dominio, datos, aplicación y presentación. Riverpod maneja el estado y go_router, la navegación."],
      ["API en el repositorio", "Backend en NestJS con Prisma, PostgreSQL y JWT. La versión actual de la app no lo usa: trabaja solo con datos locales."],
    ],
    stack: ["Flutter", "Dart", "Riverpod", "go_router", "SQLite", "fl_chart"],
  },
  {
    id: "drones",
    name: "Drones logísticos",
    kind: "Proyecto universitario",
    color: "#5d7380",
    lead: "Simulador de entregas con drones sobre un mapa real de Temuco, con batería limitada, estaciones de recarga e informes en PDF.",
    links: [{ href: "https://github.com/BenjaminCantero/DronesSistem", label: "Ver código" }],
    features: [
      ["Rutas que respetan la batería", "Búsqueda en anchura con autonomía de 50 unidades: si la carga no alcanza, la ruta pasa por una estación de recarga."],
      ["Árbol de expansión mínima", "Kruskal con unión-búsqueda conecta toda la red al menor costo."],
      ["Estructuras propias", "HashMap y árbol AVL escritos desde cero para clientes, órdenes y frecuencia de rutas."],
      ["API REST", "FastAPI expone clientes, órdenes, rutas e informes, con documentación Swagger."],
      ["Informes en PDF", "Pedidos, clientes frecuentes, rutas más usadas y gráficos, generados con un clic."],
      ["Cómo está hecho", "Panel en Streamlit con mapa interactivo y persistencia en SQLite, separados por dominio, modelo y estructuras de datos."],
    ],
    stack: ["Python", "FastAPI", "Streamlit", "SQLAlchemy", "SQLite", "Folium", "NetworkX", "fpdf2"],
  },
  {
    id: "analizador",
    name: "Analizador de funciones",
    kind: "App de escritorio",
    color: "#33619e",
    lead: "Calcula dominio, recorrido e intersecciones de una función y la grafica paso a paso.",
    links: [{ href: "https://github.com/BenjaminCantero/funciones", label: "Ver código" }],
    stack: ["Python", "Tkinter", "Matplotlib", "SymPy"],
  },
];
