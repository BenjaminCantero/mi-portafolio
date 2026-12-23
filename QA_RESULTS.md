# Verificación del portafolio · 22 de diciembre de 2026

Comparé el commit `02ee5f1` con la nueva interfaz en Chromium a 360 × 780, 768 × 1024 y 1440 × 900. La portada anterior daba el mismo peso a los nueve proyectos y apenas dejaba ver la captura de Totalkids en PC. Ahora los tres sitios publicados tienen vistas previas y el índice secundario se despliega con teclado o puntero. La formación sigue en «Sobre mí».

Las pruebas finales usaron el build de producción y las cabeceras de `vercel.json`, salvo HSTS y la actualización de HTTP a HTTPS en localhost.

| Prueba | Resultado |
| --- | --- |
| `npm run lint` y `npm run build` | Pasan. El proyecto no incluye una suite de tests. |
| Ancho de 320 a 1920 px | Sin desbordamiento horizontal en 22 anchos, con los seis desplegables abiertos y cerrados |
| Alto a 360 px | 8.230 px en ambos temas, frente a 9.642 px en la rama anterior y un límite de 8.698 px |
| axe-core | 0 infracciones en nueve combinaciones de ancho y tema y otras cuatro con los desplegables abiertos |
| Teclado y navegación | 42 paradas con foco visible en PC, apertura de los seis desplegables con Enter y sección activa comprobada en móvil, tablet y PC |
| Movimiento reducido | Sin animaciones, transformaciones de teléfonos ni desplazamiento suave |
| Tema y consola | El tema persiste al recargar. Sin errores ni avisos de consola. |
| Enlaces | Todas las anclas tienen destino. Los seis PDF y los demás enlaces consultados respondieron 200, salvo LinkedIn (999). Se excluyó totalkids.cl de las solicitudes. |
| Red móvil simulada antes del cambio de capturas | LCP 2,18 s y CLS inferior a 0,001 en una ejecución a 1,6 Mb/s con CPU 4× más lenta, sin compresión |

## Nuevas imágenes de Totalkids

Se usaron únicamente las dos capturas aportadas por el dueño, sin visitar la tienda. El recorte de escritorio excluye el navegador y el escritorio. El móvil conserva 405 px útiles de ancho tras quitar el borde, por lo que la variante grande usa ese ancho en lugar de ampliar la imagen a 640 px.

- Chromium en PC, tablet y móvil, en claro y oscuro. La miniatura y ambas vistas del caso cargaron sin errores de consola, deformación ni desbordamiento. Se comprobó el encuadre del titular y de la ilustración, además de la portada para redes.
- Se verificó la decodificación en AVIF y WebP a densidades 1× y 3×. Las variantes de escritorio miden 800 × 459 y 1600 × 917 px. Las de móvil miden 320 × 640 y 405 × 810 px.
- Pasaron lint y build. Se repitieron las comprobaciones de ancho, navegación y movimiento reducido. Los resultados de axe y enlaces de la tabla corresponden a la revisión anterior.

## Capturas del build

| Vista | Portada | Totalkids | Página completa |
| --- | --- | --- | --- |
| PC claro | [Ver](docs/capturas/portada-pc.webp) | [Ver](docs/capturas/totalkids-pc.webp) | [Ver](docs/capturas/completa-pc.webp) |
| PC oscuro | [Ver](docs/capturas/portada-pc-oscuro.webp) | [Ver](docs/capturas/totalkids-pc-oscuro.webp) | [Ver](docs/capturas/completa-pc-oscuro.webp) |
| Móvil claro | [Ver](docs/capturas/portada-movil.webp) | [Ver](docs/capturas/totalkids-movil.webp) | [Ver](docs/capturas/completa-movil.webp) |
| Móvil oscuro | [Ver](docs/capturas/portada-movil-oscuro.webp) | [Ver](docs/capturas/totalkids-movil-oscuro.webp) | [Ver](docs/capturas/completa-movil-oscuro.webp) |
| Tablet claro | [Ver](docs/capturas/portada-tablet.webp) | [Ver](docs/capturas/totalkids-tablet.webp) | [Ver](docs/capturas/completa-tablet.webp) |
| Tablet oscuro | [Ver](docs/capturas/portada-tablet-oscuro.webp) | [Ver](docs/capturas/totalkids-tablet-oscuro.webp) | [Ver](docs/capturas/completa-tablet-oscuro.webp) |
