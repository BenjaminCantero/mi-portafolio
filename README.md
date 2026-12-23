# Portafolio de Benjamín Cantero

Sitio de una página hecho con React 19 y Vite. Presenta los proyectos en producción como casos de estudio y resume los demás en un listado. Tiene modo claro y oscuro.

## Comandos

```bash
npm install
npm run dev      # desarrollo
npm run lint
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Textos, enlaces, colores y capturas de los proyectos | `src/data/projects.js` |
| Certificados | `src/data/certifications.js` y `public/certificados/` |
| Caso de estudio | `src/components/CaseStudy.jsx` |
| Fila de «Otros proyectos» | `src/components/ProjectRow.jsx` |
| Colores, tipografía y espacios | `src/styles/base.css` |
| Cabeceras y CSP | `vercel.json` |

## Agregar un proyecto

1. Suma un objeto en `src/data/projects.js`: en `live` si tiene sitio publicado, o en `others` si va resumido.
2. `color` es el acento del proyecto. Se usa en el filete de la captura o en la marca del listado, nunca detrás de texto.
3. Guarda las capturas en `src/assets/capturas/`, en AVIF y WebP. Las de escritorio van a 800 y 1600 px de ancho; las de móvil, a 320 y 640 px. En `live`, incluye una captura de escritorio para el índice y un texto `contribution` con el aporte personal. En `others`, `phones` lleva capturas de teléfono a 390 px; con `tablet: true` son de tablet, a 640 px. Recorta antes la barra de estado y la de navegación.
