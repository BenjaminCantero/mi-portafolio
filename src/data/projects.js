// Contenido de los proyectos. Cada uno es un local de la calle:
// `rubro` es lo que dice el letrero y `wall`/`sign` son la pintura de la fachada.
import tkPortada800Avif from "../assets/capturas/totalkids-portada-800.avif";
import tkPortada1360Avif from "../assets/capturas/totalkids-portada-1360.avif";
import tkPortada800Webp from "../assets/capturas/totalkids-portada-800.webp";
import tkPortada1360Webp from "../assets/capturas/totalkids-portada-1360.webp";
import tkFicha320Avif from "../assets/capturas/totalkids-ficha-320.avif";
import tkFicha640Avif from "../assets/capturas/totalkids-ficha-640.avif";
import tkFicha320Webp from "../assets/capturas/totalkids-ficha-320.webp";
import tkFicha640Webp from "../assets/capturas/totalkids-ficha-640.webp";
import ffCatalogo800Avif from "../assets/capturas/fullfragance-catalogo-800.avif";
import ffCatalogo1360Avif from "../assets/capturas/fullfragance-catalogo-1360.avif";
import ffCatalogo800Webp from "../assets/capturas/fullfragance-catalogo-800.webp";
import ffCatalogo1360Webp from "../assets/capturas/fullfragance-catalogo-1360.webp";
import ffMovil320Avif from "../assets/capturas/fullfragance-movil-320.avif";
import ffMovil640Avif from "../assets/capturas/fullfragance-movil-640.avif";
import ffMovil320Webp from "../assets/capturas/fullfragance-movil-320.webp";
import ffMovil640Webp from "../assets/capturas/fullfragance-movil-640.webp";
import sfInicioAvif from "../assets/capturas/strongerfit-inicio-390.avif";
import sfInicioWebp from "../assets/capturas/strongerfit-inicio-390.webp";
import sfSesionAvif from "../assets/capturas/strongerfit-sesion-390.avif";
import sfSesionWebp from "../assets/capturas/strongerfit-sesion-390.webp";
import sfProgresoAvif from "../assets/capturas/strongerfit-progreso-390.avif";
import sfProgresoWebp from "../assets/capturas/strongerfit-progreso-390.webp";
import barberia640Avif from "../assets/capturas/barberia-640.avif";
import barberia1200Avif from "../assets/capturas/barberia-1200.avif";
import barberia640Webp from "../assets/capturas/barberia-640.webp";
import barberia1200Webp from "../assets/capturas/barberia-1200.webp";

const DESKTOP_SIZES = "(min-width: 1240px) 800px, (min-width: 760px) 66vw, 88vw";
const PHONE_SIZES = "(min-width: 760px) 240px, 40vw";

export const projects = [
  {
    id: "totalkids",
    name: "Totalkids",
    rubro: "Mueblería",
    kind: "Tienda online en producción",
    wall: "#f2b632",
    sign: "#1b2b3a",
    letter: { wdth: 112, wght: 900 },
    lead: "Tienda de muebles infantiles Montessori para hogares, jardines y colegios: catálogo, compra en línea y un panel con el que el equipo de la tienda maneja todo sin tocar código.",
    credit: "Equipo de 3",
    links: [{ href: "https://totalkids.cl", label: "Visitar totalkids.cl" }],
    window: {
      type: "browser",
      desktop: {
        alt: "Portada de totalkids.cl con la campaña de Navidad: menú de categorías de colores, buscador y un león ilustrado junto al árbol",
        width: 1360,
        height: 850,
        sizes: DESKTOP_SIZES,
        avif: `${tkPortada800Avif} 800w, ${tkPortada1360Avif} 1360w`,
        webp: `${tkPortada800Webp} 800w, ${tkPortada1360Webp} 1360w`,
        src: tkPortada800Webp,
      },
      phone: {
        alt: "Ficha de un túnel de madera Montessori en totalkids.cl vista en el teléfono",
        width: 640,
        height: 1385,
        sizes: PHONE_SIZES,
        avif: `${tkFicha320Avif} 320w, ${tkFicha640Avif} 640w`,
        webp: `${tkFicha320Webp} 320w, ${tkFicha640Webp} 640w`,
        src: tkFicha320Webp,
      },
    },
    features: [
      ["Buscador que perdona errores", "Entiende tildes, plurales, sinónimos y palabras mal escritas, y sugiere productos mientras escribes. El catálogo se filtra por nivel educativo y color."],
      ["Compra sin crear cuenta", "Carrito, cupones y pago con Flow. Después, el pedido se consulta con su número y el correo."],
      ["Panel de administración", "Pedidos, pagos, inventario, portada, cupones y reportes, con permisos separados para administradores y operadores."],
      ["Pagos conciliados", "Un proceso aparte concilia los pagos con Flow, vence los pedidos impagos y envía los correos."],
      ["Una tienda para cada temporada", "Plantillas de Navidad, Fiestas Patrias, invierno y otras fechas que se eligen desde el panel, con vista previa."],
      ["Mi parte", "Base técnica del proyecto, diseño de la tienda, catálogo, carrito y pago, acceso y menú del panel, SEO y despliegue en servidor propio."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Express 5", "Prisma 7", "PostgreSQL", "Flow", "Vitest", "Nginx"],
  },
  {
    id: "fullfragance",
    name: "FullFragance",
    rubro: "Perfumería",
    kind: "Web full stack en producción",
    wall: "#6d3560",
    sign: "#ffe9c9",
    letter: { wdth: 88, wght: 500 },
    lead: "Comparador de perfumes originales en Chile: reúne el mismo perfume publicado por distintas tiendas, lo ordena del más barato al más caro y te lleva a comprarlo.",
    credit: "Con Juan Valdebenito",
    links: [
      { href: "https://fullfragance.cl", label: "Visitar fullfragance.cl" },
      { href: "https://github.com/Juan-Valdebenito/FullFragance", label: "Ver código" },
    ],
    window: {
      type: "browser",
      desktop: {
        alt: "Catálogo de fullfragance.cl con filtros por precio y tamaño y perfumes disponibles en varias tiendas",
        width: 1360,
        height: 900,
        sizes: DESKTOP_SIZES,
        avif: `${ffCatalogo800Avif} 800w, ${ffCatalogo1360Avif} 1360w`,
        webp: `${ffCatalogo800Webp} 800w, ${ffCatalogo1360Webp} 1360w`,
        src: ffCatalogo800Webp,
      },
      phone: {
        alt: "El mismo catálogo en el teléfono, con el precio de cada perfume en tres tiendas",
        width: 640,
        height: 1385,
        sizes: PHONE_SIZES,
        avif: `${ffMovil320Avif} 320w, ${ffMovil640Avif} 640w`,
        webp: `${ffMovil320Webp} 320w, ${ffMovil640Webp} 640w`,
        src: ffMovil320Webp,
      },
    },
    features: [
      ["Comparador de precios", "Agrupa las publicaciones que son el mismo perfume y marca la mejor oferta."],
      ["Test olfativo", "Calificas notas en varias etapas y el resultado alimenta tus recomendaciones."],
      ["Recomendaciones", "Cruza el test con tus favoritos y explica el porqué de cada sugerencia."],
      ["Cuentas seguras", "JWT, acceso con Google y bcrypt; al cambiar la contraseña se revocan las sesiones."],
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "Express", "PostgreSQL"],
  },
  {
    id: "vetconecta",
    name: "VetConecta",
    rubro: "Veterinaria",
    kind: "App móvil",
    wall: "#2b7f63",
    sign: "#f4fbf6",
    letter: { wdth: 100, wght: 700 },
    lead: "App para dueños de mascotas: carnet veterinario, historial clínico, citas y recordatorios de medicamentos.",
    credit: "Equipo de 3, con Nicolás Arriagada y Ricardo Garcés",
    links: [{ href: "https://github.com/BenjaminCantero/Vetconecta-mobile/tree/Develop", label: "Ver código" }],
    window: { type: "vet" },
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
    id: "drones",
    name: "Drones logísticos",
    rubro: "Bodega",
    kind: "Proyecto universitario de estructuras de datos",
    wall: "#5d7380",
    sign: "#ffffff",
    letter: { wdth: 70, wght: 800 },
    lead: "Simulador de entregas con drones sobre un mapa real de Temuco: rutas con batería limitada, clientes, órdenes e informes.",
    links: [{ href: "https://github.com/BenjaminCantero/DronesSistem", label: "Ver código" }],
    window: { type: "drones" },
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
    id: "healup",
    name: "HealUp",
    rubro: "Kinesiología",
    kind: "App móvil multiplataforma",
    wall: "#c24a33",
    sign: "#fff4ec",
    letter: { wdth: 125, wght: 600 },
    lead: "App de salud y entrenamiento: rutinas, ejercicios, sesiones, registro de dolor, lesiones y logros, con app Flutter y backend propio.",
    links: [],
    window: { type: "heal" },
    features: [
      ["Tu entrenamiento, a mano", "La pantalla principal reúne el progreso de la semana, el ejercicio actual y accesos rápidos."],
      ["Rutinas y ejercicios", "Series, repeticiones y cargas. Cada rutina se inicia, pausa y completa desde el móvil."],
      ["Registro de dolor y lesiones", "Molestias por zona del cuerpo, con intensidad y notas, para evitar recaídas."],
      ["Logros", "Rachas, puntos por sesión y medallas que ayudan a mantener la constancia."],
    ],
    stack: ["Flutter", "Dart", "Node.js", "TypeScript", "API REST", "JWT"],
  },
  {
    id: "stronger-fit",
    name: "Stronger Fit",
    rubro: "Gimnasio",
    kind: "App móvil, primero para Android",
    wall: "#27503c",
    sign: "#dff2d8",
    letter: { wdth: 62, wght: 900 },
    lead: "App de entrenamiento y nutrición: planes de ejercicio, catálogo de alimentos y una sesión de entrenamiento que sigue funcionando sin conexión.",
    links: [{ href: "https://github.com/BenjaminCantero/StrongerFit", label: "Ver código" }],
    window: {
      type: "phones",
      phones: [
        { alt: "Inicio de Stronger Fit con la rutina del día y la energía consumida", avif: sfInicioAvif, src: sfInicioWebp },
        { alt: "Sesión de entrenamiento con series, carga, repeticiones y descanso", avif: sfSesionAvif, src: sfSesionWebp },
        { alt: "Progreso de las últimas cuatro semanas con el volumen movilizado", avif: sfProgresoAvif, src: sfProgresoWebp },
      ].map((p) => ({ ...p, webp: p.src, width: 390, height: 844 })),
    },
    features: [
      ["Sesión sin conexión", "La sesión se guarda en SQLite como borrador y se envía sola al recuperar la señal."],
      ["Planes de entrenamiento", "Plantillas con cargas, series y repeticiones según tu nivel y objetivos."],
      ["Catálogo de alimentos", "Calorías y macros de cada alimento, y planes semanales según tus metas."],
      ["Arquitectura", "Expo Router y TanStack Query en la app; Hono sobre Deno en la API; Supabase con Auth, RLS y Edge Functions; y motores de entrenamiento y nutrición en paquetes compartidos."],
    ],
    stack: ["Expo SDK 58", "React Native", "TypeScript", "Supabase", "Hono", "Deno", "SQLite", "TanStack Query"],
  },
  {
    id: "barberiaapp",
    name: "BarberíaApp",
    rubro: "Barbería",
    kind: "Web full stack",
    wall: "#eceff0",
    sign: "#17222b",
    letter: { wdth: 80, wght: 600 },
    small: true,
    lead: "Reservas para barberías con roles, recordatorios por correo, reseñas y reportes de ingresos y ocupación.",
    links: [
      { href: "https://barberiaapp-olive.vercel.app", label: "Visitar sitio" },
      { href: "https://github.com/BenjaminCantero/BarberiaApp", label: "Ver código" },
    ],
    window: {
      type: "shot",
      shot: {
        alt: "Portada del sitio de reservas de Dragon Studio, hecho con BarberíaApp",
        width: 1200,
        height: 628,
        sizes: "(min-width: 900px) 520px, 88vw",
        avif: `${barberia640Avif} 640w, ${barberia1200Avif} 1200w`,
        webp: `${barberia640Webp} 640w, ${barberia1200Webp} 1200w`,
        src: barberia640Webp,
      },
    },
    stack: ["React", "Express", "Prisma", "PostgreSQL"],
  },
  {
    id: "analizador",
    name: "Analizador de funciones",
    rubro: "Escuela",
    kind: "App de escritorio",
    wall: "#33619e",
    sign: "#ffffff",
    letter: { wdth: 90, wght: 700 },
    small: true,
    lead: "Calcula dominio, recorrido e intersecciones de una función y la grafica paso a paso.",
    links: [{ href: "https://github.com/BenjaminCantero/funciones", label: "Ver código" }],
    window: { type: "board" },
    stack: ["Python", "Tkinter", "Matplotlib", "SymPy"],
  },
];
