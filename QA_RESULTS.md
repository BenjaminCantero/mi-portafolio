# Verificación del portafolio · 22 de diciembre de 2026

Comparé el commit `02ee5f1` con la nueva interfaz en Chromium a 360 × 780, 768 × 1024 y 1440 × 900. La portada anterior daba el mismo peso a los nueve proyectos y apenas dejaba ver la captura de Totalkids en PC. Ahora los sitios publicados tienen vistas previas y el índice secundario se despliega con teclado o puntero. La formación sigue en «Sobre mí».

Las pruebas finales usaron el build de producción y las cabeceras de `vercel.json`, salvo HSTS y la actualización de HTTP a HTTPS en localhost.

| Prueba | Resultado |
| --- | --- |
| `npm run lint` y `npm run build` | Pasan. El proyecto no incluye una suite de tests. |
| Ancho de 320 a 1920 px | Sin desbordamiento horizontal en 27 anchos en ambos temas, con y sin movimiento reducido y con los seis desplegables abiertos y cerrados |
| Alto a 360 px | 11.234 px en ambos temas con las previsualizaciones, las habilidades y el caso de Cosmo |
| axe-core | 0 infracciones en 12 recorridos, 14 pruebas de ancho y tema y otras cuatro con los desplegables abiertos |
| Teclado y navegación | 44 paradas con foco visible en PC, apertura de los seis desplegables con Enter y sección activa comprobada en móvil, tablet y PC |
| Movimiento reducido | Sin animaciones, transformaciones de teléfonos ni desplazamiento suave |
| Tema y consola | El tema persiste al recargar. Sin errores ni avisos de consola. |
| Enlaces | Todas las anclas tienen destino. Los seis PDF y los demás enlaces consultados respondieron 200, salvo LinkedIn (999). Se excluyó totalkids.cl de las solicitudes. |
| Red móvil simulada | Mediana de LCP de 648 ms y CLS inferior a 0,001 en cinco cargas en frío |

## Movimiento y carga inicial

La portada entra en una secuencia de 970 ms en PC y 680 ms en móvil. El HTML generado durante el build contiene los proyectos, certificados, habilidades y enlaces antes de la hidratación. La entrada de la portada usa CSS y comparte sus duraciones, distancias y curva con las animaciones de Framer Motion. Las importaciones parciales de `framer-motion/dom` controlan las entradas al desplazarse. La profundidad de los teléfonos requiere una pantalla de al menos 960 px y soporte para `animation-timeline: view()`.

Se comparó `d885a09` con este cambio en Chromium, con cinco cargas en frío por versión. Se usó una ventana de 412 × 823, tema claro, movimiento normal, caché desactivada, CPU 4× más lenta, latencia de 150 ms y 1,6 Mb/s de bajada y 720 kb/s de subida. El servidor local entregó los recursos sin comprimir. Los pesos gzip se calcularon por archivo con zlib, incluido `tema.js`. Son medidas de laboratorio.

| Medida | Antes | Con movimiento |
| --- | ---: | ---: |
| Mediana de LCP, mismo párrafo de la portada | 2.100 ms | 620 ms |
| Mediana de CLS | 0,000033 | 0,000033 |
| JavaScript sin comprimir | 290.638 B | 228.548 B |
| JavaScript gzip | 94.943 B | 73.421 B |
| HTML sin comprimir | 1.844 B | 34.840 B |
| HTML, CSS y JavaScript gzip | 99.758 B | 86.974 B |

- En 1440 × 900, 768 × 1024 y 360 × 780 se probó cada tema con movimiento normal y reducido. Se recorrió la página en 4,2 s y se repitió el desplazamiento en ambos sentidos en aproximadamente medio segundo. Se revisaron la navegación, el cambio de tema, los desplegables y la confirmación de copia. Tras las animaciones, axe no detectó infracciones.
- Se comprobó la lectura sin JavaScript, con observadores ausentes o que lanzan excepciones, en impresión, al abrir una URL con ancla y al recargar en Certificaciones. Se activó el movimiento reducido durante una entrada y se comprobó que los elementos quedaban en su posición final.
- Las portadas de PC, tablet y móvil mantienen la composición en reposo, por lo que se conservan las capturas. Los vídeos de Chromium se guardaron como `recorrido-pc.mp4` y `recorrido-movil.mp4` fuera del repositorio, en el directorio local de trabajo de la revisión.

## Certificaciones

La cuadrícula muestra los seis certificados completos en marcos de proporción 8∶5. Usa una columna en móvil, dos desde 640 px y tres desde 1024 px. Las imágenes WebP de 1152 px de ancho se generaron desde los PDF. En las pruebas de carga inicial no se descargó ninguna miniatura antes de desplazarse hacia la sección.

En Chromium, al pulsar cada imagen se abrió su PDF en otra pestaña con respuesta HTTP 200 y tipo `application/pdf`. Los dos enlaces de Coursera conservaron sus respectivos códigos al redirigir a la página de verificación y respondieron 200. La sección tiene ocho paradas de teclado para ocho destinos. La imagen y «Ver PDF» comparten el mismo enlace y ambos muestran el foco.

## Habilidades

«Sobre mí» conserva los datos de formación, especialidad, intereses y ubicación. El bloque de habilidades agrupa 21 tecnologías en cinco categorías. Se comprobó en Chromium que los 21 SVG locales se decodifican y que sus nombres son texto. Los logos son decorativos, con `alt=""`. Se revisó el contraste de las marcas monocromas en los dos temas.

Los [archivos y licencias](public/tecnologias/README.md) se incluyen en el repositorio. Veinte logos proceden de Devicon 2.18.0 (MIT) y Render procede de Simple Icons 16.41.0 (CC0 1.0). Los SVG optimizados ocupan 31.833 bytes en total.

## Cosmo

La portada suma «Fundador de Cosmo, empresa de software» y Cosmo pasa a ser el primero de los cuatro proyectos en producción. El rol aparece también en «Sobre mí» y en las descripciones para buscadores y redes. El sitio no usa datos estructurados.

- **Datos.** Salen de las capturas del dueño, de [la web de Cosmo](https://portafolioweb-inky.vercel.app) y de su repositorio. La web declara tres socios: dos fundadores y un socio técnico. El aporte personal se redactó a partir de los commits de Benjamín. No se copiaron las cifras, los precios ni los clientes que publica la web.
- **Imágenes.** Se recortaron copias de las capturas, sin retocarlas ni ampliarlas. La de escritorio mide 1600 × 917 px a tamaño original y excluye el navegador y la barra de desplazamiento. La de móvil mide 405 × 810 px y excluye el borde oscuro. Chromium decodificó AVIF y WebP a densidades 1× y 3× con la proporción correcta.
- **Pruebas.** Se repitieron lint, build, 27 anchos entre 320 y 1920 px en ambos temas, con y sin movimiento reducido y con los desplegables abiertos y cerrados, los 12 recorridos, las 14 pruebas de ancho y tema, las cuatro con desplegables abiertos, la navegación y la lectura sin JavaScript. Pasaron sin desbordamiento, infracciones de axe ni mensajes de consola. El enlace de Cosmo abre su sitio en otra pestaña con el teclado.
- **Corrección.** Al volver al inicio y achicar la ventana, el indicador oculto del menú conservaba su posición y ensanchaba la página 49 px a 360 px. Ahora se restablece.
- **Alcance de axe.** En los 12 recorridos, axe se ejecuta con la página al inicio. A 360 px, con un desplazamiento que deja los botones de la portada a medias bajo la barra fija, informa `target-size` por esa superposición momentánea.

## Nuevas imágenes de Totalkids y FullFragance

Las cuatro imágenes provienen de las capturas originales del dueño. Se trabajó con copias locales, sin visitar las tiendas ni retocar el contenido. Los recortes excluyen las barras del navegador y del escritorio, el borde móvil y las insignias de Netlify de FullFragance. Los móviles tienen 405 px útiles de ancho, por lo que se evitó ampliarlos a 640 px.

- Se revisaron las miniaturas, las dos vistas de cada caso y la [imagen para redes](public/og-cover.png). En PC, tablet y móvil, los titulares e ilustraciones quedan dentro del encuadre. Las imágenes oscuras de FullFragance se distinguen del fondo en ambos temas.
- Chromium cargó los dos casos sin errores de consola, deformación ni desbordamiento. Se comprobó la decodificación en AVIF y WebP a densidades 1× y 3×. Las versiones de escritorio miden 800 × 459 y 1600 × 917 px. Las de móvil miden 320 × 640 y 405 × 810 px en Totalkids, y 320 × 624 y 405 × 790 px en FullFragance.
- Pasaron lint y build. Se repitieron las comprobaciones de ancho, navegación y movimiento reducido.

## Capturas del build

| Vista | Portada | Cosmo | Totalkids | FullFragance | Certificaciones | Habilidades | Página completa |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PC claro | [Ver](docs/capturas/portada-pc.webp) | [Ver](docs/capturas/cosmo-pc.webp) | [Ver](docs/capturas/totalkids-pc.webp) | [Ver](docs/capturas/fullfragance-pc.webp) | [Ver](docs/capturas/certificaciones-pc.webp) | [Ver](docs/capturas/habilidades-pc.webp) | [Ver](docs/capturas/completa-pc.webp) |
| PC oscuro | [Ver](docs/capturas/portada-pc-oscuro.webp) | [Ver](docs/capturas/cosmo-pc-oscuro.webp) | [Ver](docs/capturas/totalkids-pc-oscuro.webp) | [Ver](docs/capturas/fullfragance-pc-oscuro.webp) | [Ver](docs/capturas/certificaciones-pc-oscuro.webp) | [Ver](docs/capturas/habilidades-pc-oscuro.webp) | [Ver](docs/capturas/completa-pc-oscuro.webp) |
| Tablet claro | [Ver](docs/capturas/portada-tablet.webp) | [Ver](docs/capturas/cosmo-tablet.webp) | [Ver](docs/capturas/totalkids-tablet.webp) | [Ver](docs/capturas/fullfragance-tablet.webp) | [Ver](docs/capturas/certificaciones-tablet.webp) | [Ver](docs/capturas/habilidades-tablet.webp) | [Ver](docs/capturas/completa-tablet.webp) |
| Tablet oscuro | [Ver](docs/capturas/portada-tablet-oscuro.webp) | [Ver](docs/capturas/cosmo-tablet-oscuro.webp) | [Ver](docs/capturas/totalkids-tablet-oscuro.webp) | [Ver](docs/capturas/fullfragance-tablet-oscuro.webp) | [Ver](docs/capturas/certificaciones-tablet-oscuro.webp) | [Ver](docs/capturas/habilidades-tablet-oscuro.webp) | [Ver](docs/capturas/completa-tablet-oscuro.webp) |
| Móvil claro | [Ver](docs/capturas/portada-movil.webp) | [Ver](docs/capturas/cosmo-movil.webp) | [Ver](docs/capturas/totalkids-movil.webp) | [Ver](docs/capturas/fullfragance-movil.webp) | [Ver](docs/capturas/certificaciones-movil.webp) | [Ver](docs/capturas/habilidades-movil.webp) | [Ver](docs/capturas/completa-movil.webp) |
| Móvil oscuro | [Ver](docs/capturas/portada-movil-oscuro.webp) | [Ver](docs/capturas/cosmo-movil-oscuro.webp) | [Ver](docs/capturas/totalkids-movil-oscuro.webp) | [Ver](docs/capturas/fullfragance-movil-oscuro.webp) | [Ver](docs/capturas/certificaciones-movil-oscuro.webp) | [Ver](docs/capturas/habilidades-movil-oscuro.webp) | [Ver](docs/capturas/completa-movil-oscuro.webp) |
