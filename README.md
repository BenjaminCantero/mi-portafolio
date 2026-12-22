# Portafolio de Benjamín Cantero

Sitio de una página hecho con React 19 y Vite. La portada es una calle: cada proyecto es un local con su fachada, su letrero y su vitrina, y la calle entera se puede ver de día o de noche.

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
| Dibujo de las fachadas | `src/components/Facade.jsx` |
| Frontis, vitrina y ficha de cada proyecto | `src/components/Shop.jsx` y `ShopWindow.jsx` |
| Colores de día y de noche | `src/styles/base.css` |
| Cabeceras y CSP | `vercel.json` |

## Agregar un proyecto

1. Suma un objeto en `src/data/projects.js`. `rubro` es el texto del letrero; `wall` y `sign` son la pintura de la fachada y de las letras (contraste mínimo 4,5:1).
2. Dibuja la parte alta de la fachada en `uppers` y lo que hay en la vitrina en `goods`, dentro de `Facade.jsx`, con el mismo `id`.
3. Si hay capturas, guárdalas en `src/assets/capturas/` en AVIF y WebP. Si no, usa `small: true` o crea un dibujo en `ShopWindow.jsx`.
4. La calle tiene ocho columnas en escritorio y cuatro en móvil: ajústalas en `src/styles/street.css`.
