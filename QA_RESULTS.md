# Verificación del portafolio · 22 de diciembre de 2026

Comparé el commit `02ee5f1` con la nueva interfaz en Chromium a 360 × 780, 768 × 1024 y 1440 × 900. La portada anterior daba el mismo peso a los nueve proyectos y apenas dejaba ver la captura de Totalkids en PC. Ahora los tres sitios publicados tienen vistas previas y el índice secundario se despliega con teclado o puntero. La formación sigue en «Sobre mí».

Las pruebas finales usaron el build de producción y las cabeceras de `vercel.json`, salvo HSTS y la actualización de HTTP a HTTPS en localhost.

| Prueba | Resultado |
| --- | --- |
| `npm run lint` y `npm run build` | Pasan. El proyecto no incluye una suite de tests. |
| Ancho de 320 a 1920 px | Sin desbordamiento horizontal en 27 anchos en ambos temas, con los seis desplegables abiertos y cerrados |
| Alto a 360 px | 10.054 px en ambos temas con las previsualizaciones y las habilidades |
| axe-core | 0 infracciones en 14 combinaciones de ancho y tema y otras cuatro con los desplegables abiertos |
| Teclado y navegación | 42 paradas con foco visible en PC, apertura de los seis desplegables con Enter y sección activa comprobada en móvil, tablet y PC |
| Movimiento reducido | Sin animaciones, transformaciones de teléfonos ni desplazamiento suave |
| Tema y consola | El tema persiste al recargar. Sin errores ni avisos de consola. |
| Enlaces | Todas las anclas tienen destino. Los seis PDF y los demás enlaces consultados respondieron 200, salvo LinkedIn (999). Se excluyó totalkids.cl de las solicitudes. |
| Red móvil simulada | LCP 2,18 s y CLS inferior a 0,001 en una ejecución a 1,6 Mb/s con CPU 4× más lenta, sin compresión |

## Certificaciones

La cuadrícula muestra los seis certificados completos en marcos de proporción 8∶5. Usa una columna en móvil, dos desde 640 px y tres desde 1024 px. Las imágenes WebP de 1152 px de ancho se generaron desde los PDF. En las pruebas de carga inicial no se descargó ninguna miniatura antes de desplazarse hacia la sección.

En Chromium, al pulsar cada imagen se abrió su PDF en otra pestaña con respuesta HTTP 200 y tipo `application/pdf`. Los dos enlaces de Coursera conservaron sus respectivos códigos al redirigir a la página de verificación y respondieron 200. La sección tiene ocho paradas de teclado para ocho destinos. La imagen y «Ver PDF» comparten el mismo enlace y ambos muestran el foco.

## Habilidades

«Sobre mí» conserva los datos de formación, especialidad, intereses y ubicación. El bloque de habilidades agrupa 21 tecnologías en cinco categorías. Se comprobó en Chromium que los 21 SVG locales se decodifican y que sus nombres son texto. Los logos son decorativos, con `alt=""`. Se revisó el contraste de las marcas monocromas en los dos temas.

Los [archivos y licencias](public/tecnologias/README.md) se incluyen en el repositorio. Veinte logos proceden de Devicon 2.18.0 (MIT) y Render procede de Simple Icons 16.41.0 (CC0 1.0). Los SVG optimizados ocupan 31.833 bytes en total.

## Nuevas imágenes de Totalkids y FullFragance

Las cuatro imágenes provienen de las capturas originales del dueño. Se trabajó con copias locales, sin visitar las tiendas ni retocar el contenido. Los recortes excluyen las barras del navegador y del escritorio, el borde móvil y las insignias de Netlify de FullFragance. Los móviles tienen 405 px útiles de ancho, por lo que se evitó ampliarlos a 640 px.

- Se revisaron las miniaturas, las dos vistas de cada caso y la [imagen para redes](public/og-cover.png). En PC, tablet y móvil, los titulares e ilustraciones quedan dentro del encuadre. Las imágenes oscuras de FullFragance se distinguen del fondo en ambos temas.
- Chromium cargó los dos casos sin errores de consola, deformación ni desbordamiento. Se comprobó la decodificación en AVIF y WebP a densidades 1× y 3×. Las versiones de escritorio miden 800 × 459 y 1600 × 917 px. Las de móvil miden 320 × 640 y 405 × 810 px en Totalkids, y 320 × 624 y 405 × 790 px en FullFragance.
- Pasaron lint y build. Se repitieron las comprobaciones de ancho, navegación y movimiento reducido.

## Capturas del build

| Vista | Portada | Totalkids | FullFragance | Certificaciones | Habilidades | Página completa |
| --- | --- | --- | --- | --- | --- | --- |
| PC claro | [Ver](docs/capturas/portada-pc.webp) | [Ver](docs/capturas/totalkids-pc.webp) | [Ver](docs/capturas/fullfragance-pc.webp) | [Ver](docs/capturas/certificaciones-pc.webp) | [Ver](docs/capturas/habilidades-pc.webp) | [Ver](docs/capturas/completa-pc.webp) |
| PC oscuro | [Ver](docs/capturas/portada-pc-oscuro.webp) | [Ver](docs/capturas/totalkids-pc-oscuro.webp) | [Ver](docs/capturas/fullfragance-pc-oscuro.webp) | [Ver](docs/capturas/certificaciones-pc-oscuro.webp) | [Ver](docs/capturas/habilidades-pc-oscuro.webp) | [Ver](docs/capturas/completa-pc-oscuro.webp) |
| Tablet claro | [Ver](docs/capturas/portada-tablet.webp) | [Ver](docs/capturas/totalkids-tablet.webp) | [Ver](docs/capturas/fullfragance-tablet.webp) | [Ver](docs/capturas/certificaciones-tablet.webp) | [Ver](docs/capturas/habilidades-tablet.webp) | [Ver](docs/capturas/completa-tablet.webp) |
| Tablet oscuro | [Ver](docs/capturas/portada-tablet-oscuro.webp) | [Ver](docs/capturas/totalkids-tablet-oscuro.webp) | [Ver](docs/capturas/fullfragance-tablet-oscuro.webp) | [Ver](docs/capturas/certificaciones-tablet-oscuro.webp) | [Ver](docs/capturas/habilidades-tablet-oscuro.webp) | [Ver](docs/capturas/completa-tablet-oscuro.webp) |
| Móvil claro | [Ver](docs/capturas/portada-movil.webp) | [Ver](docs/capturas/totalkids-movil.webp) | [Ver](docs/capturas/fullfragance-movil.webp) | [Ver](docs/capturas/certificaciones-movil.webp) | [Ver](docs/capturas/habilidades-movil.webp) | [Ver](docs/capturas/completa-movil.webp) |
| Móvil oscuro | [Ver](docs/capturas/portada-movil-oscuro.webp) | [Ver](docs/capturas/totalkids-movil-oscuro.webp) | [Ver](docs/capturas/fullfragance-movil-oscuro.webp) | [Ver](docs/capturas/certificaciones-movil-oscuro.webp) | [Ver](docs/capturas/habilidades-movil-oscuro.webp) | [Ver](docs/capturas/completa-movil-oscuro.webp) |
