# WHERE GODS ROT — RC49 / matriz vigente de aceptación

**Decisión: candidata técnica, no GOLD.** RC49 verifica el recorrido continuo y documenta [90 vistas comparadas](rc49/README.md); las pruebas físicas y una partida humana siguen pendientes. Consultar `QA.md` y el workflow Quality del commit publicado.

| Área | Estado | Evidencia y límite |
|---|---|---|
| Regresiones Node | Verificación local y CI | `npm test`; revisar resultado CI del commit |
| Campaña continua | Automatizada, un final | `npm run test:campaign-walk`: 14 capítulos desde partida nueva, solo final `release`; ruta guiada por código, no experiencia humana |
| Integración de finales | Automatizada con posiciones preparadas | Cuatro finales y restauraciones cubiertos por pruebas previas; no cuatro recorridos continuos |
| Arte y escenas | Parcial | Comparativa GLES Premium y Classic con 16 interiores y tres hitos exteriores; falta inspección escena por escena en dispositivo |
| GPU PC y Steam Deck | Pendiente | Sin acceso a dispositivos físicos, FPS y tiempos de fotograma no medidos |
| Mando físico y audio | Pendiente | Browser CI simula entrada; no hay mando físico ni monitorización audible |
| Distribución | CI por comprobar | Quality, Browser y Deploy deben completarse para RC49 |
| Licencias | Pendiente comercial | Confirmar derechos de AFTERLIGHT-404, ver `PROVENANCE.md` |

## Acta física aún pendiente

- [ ] Jugar personalmente una partida continua y registrar tiempo, muertes, obstáculos, ritmo y comprensión de puzles.
- [ ] PC: CPU/GPU, resolución, perfil, FPS y tiempos de fotograma en carretera, interiores, mina y jefes.
- [ ] Steam Deck: FPS, estabilidad, mando físico y reconexión.
- [ ] Audio: escuchar auriculares y altavoces, transiciones, avisos y saturación.
- [ ] Arte y traducción: todas las regiones, criaturas, jefes y maquetación ES/EN.
- [ ] Derechos y licencia si se comercializa.

No se acreditan la duración 12–16 h ni una valoración 9,5/10. El historial siguiente documenta decisiones anteriores, aunque sus cifras son históricas.

---

# WHERE GODS ROT — RC45 / historial de aceptación


# WHERE GODS ROT — RC35 / matriz de aceptación

Candidata de aceptación, no versión GOLD. Base RC34 `a3ea2e41de7a2fc9330ff6473358c3bfca945d3e`.

## Evidencia reproducible

| Criterio | Estado | Evidencia |
|---|---|---|
| Regresión lógica | Superado local | `npm test`: 210/210 |
| Progresión y cuatro finales | Superado en integración | 154 ciclos de guardado y restauración, posiciones preparadas |
| Geometría y colisiones | Pruebas existentes conservadas | Regresiones Node; sin cambio geométrico en RC35 |
| Shaders | Superado local | `python tools/check-shaders.py`: dos programas Mesa llvmpipe |
| Paquete web | Superado local | `python tools/build-site.py <directorio vacío>`: 50 módulos |
| Inicio de campaña y fallos de almacenamiento | Superado en lógica | Cuatro pruebas nuevas de slots; rollback de mejor esfuerzo |
| Browser RC34 | Superado remoto | https://github.com/ivan7800/Where-gods-rot/actions/runs/47174423975 |
| Pages RC34 | Superado remoto | https://github.com/ivan7800/Where-gods-rot/actions/runs/47174421141 |
| Browser y Pages RC35 | Pendiente al generar la candidata | Revisar Actions del commit de RC35; no equivale a partida continua |

## Pruebas de aceptación manual pendientes

1. Iniciar una partida nueva, recorrer los 14 capítulos sin editar posiciones ni guardados, registrar tiempo, muertes, recursos y obstáculos. Repetir las decisiones necesarias para los finales que falten. Cualquier bloqueo reproducible impide el cierre.
2. En PC y Steam Deck con GPU física, recorrer plaza, interiores, mina, ambos jefes y carretera. Registrar resolución, perfil, FPS y tiempos de fotograma; comprobar estabilidad en sesiones prolongadas. Comparar perfiles sin asumir FPS a partir de los vértices enviados.
3. Con mando físico, comprobar menú, ajustes, radio, motocicleta, combate, recuperación, pausa y desconexión/reconexión. Con teclado, comprobar foco, texto ampliado y contraste.
4. Escuchar con auriculares y altavoces: transiciones regionales, avisos de ataque, pasos, volumen, silencio y ausencia de saturación; registrar incidencias.
5. Revisar visualmente todas las regiones, criaturas, animaciones, composición y UI. Evaluar los criterios ponderados de ROADMAP.md con experiencia humana; no inferir nota de los tests.
6. Confirmar alcance comercial: derechos del código reutilizado de AFTERLIGHT-404, licencia y atribuciones; PROVENANCE.md indica que la fuente original carecía de LICENSE raíz.

## Diferencias respecto al objetivo original

14/14 capítulos, cuatro finales, diez zonas sonoras. Seis de 16 especies y dos de cinco jefes previstos. La duración objetivo de 12–16 h no está medida; textos en español, no traducción inglesa completa. Arte y animación procedurales. Aceptar explícitamente un alcance reducido o desarrollar lo que falta antes de declarar cumplida la propuesta inicial. No asignar 9,5 ni certificar ausencia total de bugs.

## Fallos de almacenamiento y WebGL

El nuevo inicio valida el snapshot antes de escribir. Web Storage solo es atómico por clave: se intenta recuperar el primario si falla el refugio; si también falla el rollback, la partida anterior puede recuperarse del refugio previo. Si el usuario elige jugar sin guardar, ninguna acción de guardado de esa sesión escribe en los slots. La pérdida de WebGL detiene el bucle, silencia el audio y requiere recargar; no restaura el contexto en vivo. El smoke simula el evento, no un fallo de GPU física.

## Actualización RC36
Diez de 16 especies y 19 encuentros fijos. Dos de cinco jefes. No se modifica la campaña ni el guardado. Se mantiene la aceptación manual pendiente.

## Actualización RC37
Cinco de cinco jefes previstos (tres nuevos opcionales, estacionarios y con resolución alternativa), diez de 16 especies. 222 pruebas locales y 187 restauraciones de integración. Guardado revisión 23. Faltan la validación remota y la aceptación manual, traducción inglesa, seis especies y medición de duración.

## Actualización RC38
RC37 superó Quality, Browser y Pages (run 47192205271 y 47192202782). Dieciséis de 16 especies, 25 patrullas fijas, cinco de cinco jefes, 14 capítulos, cuatro finales, 82 indicios y 45 suministros. 229 pruebas locales. Se mantiene la revisión de guardado 23. Pendientes: CI de RC38, traducción inglesa, partida continua, hardware físico y evaluación artística. No equivale a GOLD.

## Actualización RC39
Catálogo de 653 entradas en inglés, selector independiente y cobertura automatizada de los 69 objetivos, 82 documentos, 12 señales, escenas de capítulo, cuatro finales y equipo. 235 pruebas locales; faltan CI de RC39, recorrido completo en ambos idiomas, revisión de cadenas residuales y maquetación, partida continua, hardware físico y evaluación artística. No equivale a GOLD.

## Actualización RC40 — decisión de aceptación
RC39 (commit 41fef16b35fd811fe20b5b964c01f6b0defac418): Quality, Browser y Pages superados (47200465068 y 47200461694). RC38 también superó ambas ejecuciones. RC40: 238 pruebas locales, 187 restauraciones y cuatro finales en integración por coordenadas, shaders 2/2, 58 módulos. CSP, límite de guardados y tolerancia a Gamepad API bloqueada. CI RC40 pendiente. Alcance cuantitativo: 14 capítulos, 69 objetivos, cuatro finales, 16 especies, cinco jefes, diez zonas sonoras, 82 indicios, 45 suministros, siete refugios y selector de dos idiomas. No se certifica cobertura lingüística absoluta.

**Decisión: candidata de aceptación técnica, no GOLD.** Pendientes: partida continua con medición de duración y dificultad; GPU física y Steam Deck; mando real; mezcla audible; revisión lingüística y artística; derechos de reutilización antes de comercialización. El objetivo 9,5/10 no se deduce de pruebas unitarias.

## RC40 — corrección del smoke bajo CSP
RC40 superó Quality y Pages por rama (47205547965). Browser del run 47205548878 falló con EvalError en `wait_for_function`; el parche conserva la CSP y sustituye las esperas por sondeo directo. 238 pruebas locales, build y dos shaders correctos; la nueva prueba remota queda pendiente. No hay cambios en el runtime ni en el alcance de la aceptación. No GOLD hasta completar los criterios pendientes.

## RC40 — legibilidad de brazos de Daniel
Parche localizado de pose y malla: codos separados del torso, puños y mangas diferenciados, continuidad de articulaciones. Se preserva la cámara, la posición de manos de la moto, la lógica de juego y la revisión de guardado. Tres nuevas regresiones; pendientes CI y comprobación visual en PC/Steam Deck (reposo, marcha, carrera, linterna, combate y moto). No GOLD.

## RC41 — Character & Combat
RC40 con corrección de brazos: Quality, Browser y Deploy superados (47309657992), 241/241. RC41 añade acciones visuales independientes y respuesta audiovisual de impactos, sin cambiar las reglas de combate ni campaña. Cinco regresiones nuevas, CI pendiente. Revisar visualmente todas las poses, primera y tercera persona, y escuchar los impactos. No GOLD.

## RC42 — Creature Intelligence
RC41 Quality: 245/246, fallo de etiqueta de versión corregido sin relajar CSP. RC42: mejora navegación y recuperación de patrulla, cuatro pruebas nuevas; CI pendiente. Verificar persecuciones reales, pasos estrechos y rendimiento físico; no GOLD.

## RC43 — Cinematic Horror
RC42 Quality 250/250. RC43: acentos de los cinco jefes, material emisivo cromático y motas de escena. Dos regresiones nuevas, CI pendiente. Sin cambio en daño, hitboxes ni guardados. Revisión artística y física pendiente, no GOLD.

## RC44 — Definitive Experience
RC43 Quality, Browser y Deploy correctos, 252/252. RC44 añade sensibilidad, reducción de balanceo, copias locales, limitación de renderizado de menús y cuatro pruebas nuevas. CI pendiente. Se mantienen pendientes partida continua, hardware, mando, audio y arte; no GOLD.

## RC46 — Immersive First Person
RC45: 257/257 y Quality, Browser, Deploy superados (47329844009). RC46 amplía primera persona, con tres pruebas nuevas y revisión manual específica pendiente. La lógica de daño sigue horizontal y la moto conserva su dirección. CI pendiente. No GOLD.
