# Resultados de QA del rediseño (22 de diciembre de 2026)

Medido con Chromium sobre el build de producción, servido con las cabeceras de `vercel.json` (CSP incluida).

| Prueba | Resultado |
| --- | --- |
| `npm run lint` y `npm run build` | Pasan. El proyecto no tiene tests automatizados. |
| Desplazamiento horizontal a 320, 360, 768, 900, 1024, 1440 y 1920 px | Ninguno, también con los detalles abiertos |
| axe-core en 9 combinaciones de ancho y tema, y en 4 con los detalles abiertos | 0 infracciones |
| Teclado | 47 paradas, todas con foco visible; los detalles se abren con Enter |
| Movimiento reducido | Sin animaciones ni desplazamiento suave |
| Consola | Sin errores ni avisos |
| Alto de la página a 360 px | 9.642 px (la versión anterior medía 16.633) |
| Red lenta simulada (1,6 Mb/s, CPU 4x, sin compresión) en móvil | LCP 2,1 s, CLS 0 |
