# Resultados de QA del rediseño (22 de diciembre de 2026)

Medido con Chromium sobre el build de producción (`npm run build && npm run preview`).

| Prueba | Resultado |
| --- | --- |
| `npm run lint` y `npm run build` | Pasan. El proyecto no tiene tests automatizados. |
| Desplazamiento horizontal a 320, 360, 768, 900, 1024, 1440 y 1920 px | Ninguno |
| axe-core, WCAG 2.0 a 2.2 A/AA y buenas prácticas, en 9 combinaciones de ancho y tema | 0 infracciones |
| Contraste que axe no puede medir (letreros, vereda, vitrinas) | Calculado aparte: mínimo 4,5:1 |
| Teclado | 38 paradas en orden lógico, todas con foco visible |
| Zonas táctiles | 44 px de alto o más |
| Movimiento reducido | Sin animaciones ni desplazamiento suave |
| Consola | Sin errores ni avisos |
| Red lenta simulada (1,6 Mb/s, CPU 4x) en móvil | LCP 1,2 s, CLS 0,001, 235 KB |
