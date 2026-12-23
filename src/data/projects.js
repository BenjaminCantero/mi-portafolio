// Contenido de los proyectos. `color` es el acento de cada uno: solo se usa en
// el filete de la captura y en la marca del listado, nunca detrás de texto.
import tkEscritorio800Avif from "../assets/capturas/totalkids-ficha-800.avif";
import tkEscritorio800Webp from "../assets/capturas/totalkids-ficha-800.webp";
import tkEscritorio1600Avif from "../assets/capturas/totalkids-ficha-1600.avif";
import tkEscritorio1600Webp from "../assets/capturas/totalkids-ficha-1600.webp";
import tkMovil320Avif from "../assets/capturas/totalkids-movil-320.avif";
import tkMovil320Webp from "../assets/capturas/totalkids-movil-320.webp";
import tkMovil640Avif from "../assets/capturas/totalkids-movil-640.avif";
import tkMovil640Webp from "../assets/capturas/totalkids-movil-640.webp";
import ffEscritorio800Avif from "../assets/capturas/fullfragance-catalogo-800.avif";
import ffEscritorio800Webp from "../assets/capturas/fullfragance-catalogo-800.webp";
import ffEscritorio1600Avif from "../assets/capturas/fullfragance-catalogo-1600.avif";
import ffEscritorio1600Webp from "../assets/capturas/fullfragance-catalogo-1600.webp";
import ffMovil320Avif from "../assets/capturas/fullfragance-movil-320.avif";
import ffMovil320Webp from "../assets/capturas/fullfragance-movil-320.webp";
import ffMovil640Avif from "../assets/capturas/fullfragance-movil-640.avif";
import ffMovil640Webp from "../assets/capturas/fullfragance-movil-640.webp";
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

const FULL = "(min-width: 1240px) 900px, (min-width: 760px) 72vw, 66vw";
const PHONE = "(min-width: 760px) 220px, 18vw";

// Con sitio publicado: van primero y como caso de estudio.
export const live = [
  {
    id: "totalkids",
    name: "Totalkids",
    kind: "Tienda en línea",
    color: "#d99a1c",
    lead: "Tienda de muebles infantiles para hogares, jardines y colegios. Reúne el catálogo, la compra en línea y un panel desde el que el equipo de la tienda administra todo el negocio.",
    credit: "Equipo de 3",
    links: [{ href: "https://totalkids.cl", label: "Visitar totalkids.cl" }],
    desktop: {
      alt: "Ficha de producto en totalkids.cl: foto de un túnel de madera, precio de oferta y disponibilidad a pedido",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${tkEscritorio800Avif} 800w, ${tkEscritorio1600Avif} 1600w`,
      webp: `${tkEscritorio800Webp} 800w, ${tkEscritorio1600Webp} 1600w`,
      src: tkEscritorio800Webp,
    },
    phone: {
      alt: "La misma ficha de producto vista en el teléfono",
      width: 640,
      height: 1280,
      sizes: PHONE,
      avif: `${tkMovil320Avif} 320w, ${tkMovil640Avif} 640w`,
      webp: `${tkMovil320Webp} 320w, ${tkMovil640Webp} 640w`,
      src: tkMovil320Webp,
    },
    features: [
      ["Mi parte", "Base técnica del proyecto, diseño de la tienda, catálogo, carrito y pago, acceso y menú del panel, SEO y despliegue en servidor propio."],
      ["Búsqueda", "Tolera tildes, plurales, sinónimos y errores de escritura, y sugiere productos mientras se escribe."],
      ["Compra y pagos", "Compra sin cuenta y pago con Flow. Un proceso aparte concilia los pagos, vence los pedidos impagos y envía los correos."],
      ["Panel de administración", "Pedidos, inventario, portada, cupones, plantillas de temporada y reportes, con permisos para administradores y operadores."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Express 5", "Prisma 7", "PostgreSQL", "Flow", "Vitest", "Nginx"],
  },
  {
    id: "fullfragance",
    name: "FullFragance",
    kind: "Comparador de precios",
    color: "#a9772f",
    lead: "Comparador de perfumes originales en Chile. Agrupa el mismo perfume publicado por distintas tiendas y lo ordena del más barato al más caro.",
    credit: "Con Juan Valdebenito",
    links: [
      { href: "https://fullfragance.cl", label: "Visitar fullfragance.cl" },
      { href: "https://github.com/Juan-Valdebenito/FullFragance", label: "Ver código" },
    ],
    desktop: {
      alt: "Catálogo de fullfragance.cl con filtros y perfumes disponibles en varias tiendas",
      width: 1600,
      height: 917,
      sizes: FULL,
      avif: `${ffEscritorio800Avif} 800w, ${ffEscritorio1600Avif} 1600w`,
      webp: `${ffEscritorio800Webp} 800w, ${ffEscritorio1600Webp} 1600w`,
      src: ffEscritorio800Webp,
    },
    phone: {
      alt: "El catálogo en el teléfono, con el precio de cada perfume en tres tiendas",
      width: 640,
      height: 1280,
      sizes: PHONE,
      avif: `${ffMovil320Avif} 320w, ${ffMovil640Avif} 640w`,
      webp: `${ffMovil320Webp} 320w, ${ffMovil640Webp} 640w`,
      src: ffMovil320Webp,
    },
    features: [
      ["Recomendaciones", "Un test olfativo por etapas y los favoritos alimentan sugerencias que explican su motivo."],
      ["Cuentas", "JWT, acceso con Google y bcrypt. Al cambiar la contraseña se revocan las sesiones."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "Express", "PostgreSQL"],
  },
  {
    id: "barberiaapp",
    name: "BarberíaApp",
    kind: "Sistema de reservas",
    color: "#6d777d",
    lead: "Reserva de horas para barberías, con roles para cliente, barbero y administrador. En la imagen, el sitio de Dragon Studio.",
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
      ["Reservas", "Disponibilidad en tiempo real, reserva sin cuenta y recordatorios por correo."],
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
      ["Mi parte", "Carnet como línea de tiempo, disponibilidad y reserva, selector de mascota activa, detalle de mascota y rediseño de las pantallas según la maqueta."],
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
