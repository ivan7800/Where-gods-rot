## 0.1.0-rc.49 — Luz de Vall Negra

262/262 pruebas Node. Campaña optimizada de 14 capítulos hasta release en 715 s simulados, 1.999 m, cero muertes, salud 100, una pila, herramienta, palanca, llave y dos botiquines. Build Pages, sintaxis y ambos shaders correctos. Comparación de 90 cámaras con y sin haz en Premium y Classic. [Matriz y capturas](docs/rc49/README.md). Los otros finales tienen cobertura con posiciones preparadas. El workflow del commit registra la prueba Chromium y el despliegue. Pendientes sesión humana, hardware y escucha.

# RC48 — recorrido continuo y modularización
- `npm run test:campaign-walk`: ruta automatizada sin teletransporte desde nueva partida por los 14 capítulos hasta `release`; 14.299 pasos, ~1.999 m recorridos y 715 s de tiempo de simulación. Resolución de puzles mediante APIs del juego, supervivencia con recursos recogidos, guardados serializados y restaurados; ruta óptima guiada por conocimiento del código. No equivale a partida humana, no prueba los otros tres finales en continuidad ni valida duración 12–16 h, dificultad subjetiva o ritmo narrativo.
- Local: 260/260 pruebas Node; sintaxis JS y Python, payload Pages de 60 módulos y ambos shaders GLES Mesa llvmpipe correctos.
- Extracción de HUD y navegación de menú con mando fuera de `main.js`; retoque visual de Daniel y materiales de piedra comparado en renderizados GLES antes/después. Sin cambio en revisión 23 del guardado ni posiciones de campaña.
- PC/Steam Deck, GPU y mando físicos y escucha de audio: pendientes. Browser CI y Pages: verificar tras publicar. Ver `docs/ACCEPTANCE.md`.

# RC47 — revisión de diseño y arquitectura
- Base: `main` fe424ec. Revisión de la interfaz, el bucle, el guardado y la automatización. Se encontró una salida sin confirmación tras un guardado fallido; corregida y cubierta en el smoke con almacenamiento denegado y cancelación/aceptación. Se añadió pausa y guardado al ocultar la pestaña, con comprobación en el smoke. Se mejoraron contraste, respuesta en pantallas estrechas y opción de movimiento reducido.
- Local: 260/260 pruebas Node; sintaxis JS y Python; build Pages de 58 módulos; dos shaders compilan y enlazan con GLES Mesa llvmpipe. No cambia la revisión 23 del guardado.
- Browser local: no ejecutado. `/usr/bin/chromium` existe como lanzador, pero su binario `/usr/lib/chromium/chromium` falta; Playwright termina antes de abrir una página. CI Browser y Pages pendientes de verificar tras publicar. Sin partida continua, medición en GPU física, mando físico, evaluación auditiva o certificación de ausencia de todos los defectos.

# RC46 — corrección de fixture y cobertura browser
- Primera ejecución 47394937025: 259/260; único fallo en fixture que equipaba revólver sin inventario. Se corrige el fixture sin relajar validación de guardados. Se amplía margen de plano cercano de las mangas y smoke de FOV/alternancia de malla en Chromium. Nueva CI pendiente.

# RC46 — Immersive First Person
- RC45: 257/257, Quality, Browser, Deploy correctos (47329844009). RC46: tres regresiones nuevas, 260 previstas, CI pendiente. Verificar encuadre, iluminación, manos, controles de ratón/mando y FPS en GPU real. Sin nuevas colisiones, cambios de campaña, balística vertical o migración. No GOLD.

# RC45 — Final Acceptance
- RC44 (47325168617): 256/256, 0 fallos, 0 omitidas; 187 restauraciones y cuatro finales; build de 58 módulos; Quality, Browser y Deploy correctos. RC45 añade una regresión de cámara y smoke de descargas/importación confirmada. CI de RC45 pendiente. No ejecución local completa, GPU física ni partida continua.
- Actualizada matriz de aceptación vigente; conserva historial. Se corrige documentación obsoleta de mando y navegación. Sin cambios de campaña ni esquema. No GOLD ni 9,5/10 acreditado.

# RC44 — Definitive Experience
- RC43: 252/252, Quality, Browser y Deploy superados (47321414686), build 58 módulos. RC44: cuatro regresiones nuevas, 256 previstas; smoke de ajustes e importación inválida/cancelada ampliado. CI pendiente. Sin mediciones físicas ni ejecución local completa.
- Importación utiliza el lector real y resetPlayable, con confirmación de sustitución de ambos slots; Web Storage no ofrece transacción multiclave. No se modifica la revisión 23. Limitación de renderizado de menús no implica FPS físicos medidos. No GOLD.

# RC43 — Cinematic Horror
- RC42: 250/250 en Quality (47319874122), sintaxis y build de 58 módulos; Browser pendiente al consultar. RC43 añade dos pruebas previstas, 252 en total. Sin ejecución local completa ni capturas reales; consultar Actions.
- Partículas y acentos exclusivamente visuales, acotados, sin alteración de simulación, geometría estática ni guardados. Verificar contraste, legibilidad de avisos y rendimiento en GPU real. No GOLD.

# RC42 — Creature Intelligence
- RC41 Quality: 245/246, único fallo en release-hardening por etiqueta RC40 fija (run 47319479051). Se generaliza esa prueba sin reducir controles CSP. RC42: cuatro regresiones nuevas, 250 previstas; CI pendiente, no ejecución local completa ni aceptación física.
- Navegación con objetivo proyectado, esquiva determinista y recuperación de patrulla. Sin alterar daño, perfiles perceptivos, encuentros, campaña ni guardados.

# RC41 — Character & Combat
- Base RC40 dcbbf70: 241/241 pruebas, Quality, Browser y Pages correctos (47309657992). RC41: cinco regresiones nuevas, 246 previstas. Sin ejecución local completa por bloqueo de red; consultar Actions del commit. Sin afirmar captura ni nota artística.
- Cambio exclusivamente de presentación de acciones y respuesta audiovisual; se preserva el daño inmediato, munición, cooldown, mundo y revisión 23. Verificar manualmente armas, transiciones, manos, sonido y cámara en PC/Steam Deck.

# RC40 — corrección de CI
- Run 47205548878: Quality correcto, Browser falló por EvalError en tools/browser-smoke.py:23 (CSP); deploy dependiente omitido. Pages por rama (47205547965) correcto.
- Sustituidas las 87 esperas por sondeo directo, sin relajar CSP ni eliminar aserciones; verificados predicados, timeouts y el helper con reloj simulado. La sonda exige evento securitypolicyviolation y dos llamadas del bucle a Gamepad API denegada.
- Repetidos 238/238 tests, sintaxis JS/Python, build de 58 módulos y shaders 2/2. Chromium local bloqueado antes de cargar (ERR_BLOCKED_BY_ADMINISTRATOR). Nueva CI pendiente. No GOLD ni prueba física.

# RC40 — verificación local
- 238/238 pruebas Node (235 regresiones y tres nuevas); 187 restauraciones y cuatro finales mediante integración por coordenadas. Sintaxis JS/Python y build de 58 módulos correctos. Shaders GLES 2/2 Mesa llvmpipe.
- RC39 y RC38: Quality, Browser y Pages superados. RC40: prueba remota ampliada para CSP y Gamepad API denegada; pendiente.
- CSP meta restringe scripts/estilos a mismo origen, sin conexiones externas; no equivale a auditoría de seguridad exhaustiva ni a cabeceras HTTP de servidor. Límite de guardados 65.536 caracteres; no se cambia revisión 23.
- Sin partida continua, validación de traducción íntegra, rendimiento físico ni evaluación humana de audio/arte. Derechos del código reutilizado pendientes de confirmar si se comercializa. No GOLD.

# RC39 — verificación local
- 235/235 pruebas Node (229 regresiones y seis nuevas): cobertura exacta de objetivos, documentos, frecuencias, radio, escenas, finales y equipo; traducciones dinámicas, conmutación estática simulada y guardados invariantes. Catálogo de 653 entradas.
- Build de 58 módulos, sintaxis JS/Python y shaders GLES 2/2. Chromium local bloqueado antes de navegar (ERR_BLOCKED_BY_ADMINISTRATOR). El smoke remoto añade selector, persistencia, introducción inglesa e inventario, cambio desde pausa y conservación del guardado; pendiente de CI.
- RC38: Pages y Quality correctos; Browser en curso al consultar. No se certifica cobertura absoluta de mensajes dinámicos ni revisión humana de traducción o maquetación. Los rótulos físicos del escenario permanecen originales. Guardado revisión 23 sin cambios.

# RC38 — verificación local
- 229/229 pruebas Node (222 anteriores, seis adaptadas a los nuevos recuentos, siete nuevas); seis perfiles de percepción/impacto, esquiva, seis rutas accesibles, seis notas y seis suministros recuperables, sonidos y guardados. Se conservan las pruebas de integración de los cuatro finales y cinco jefes.
- 109.881 triángulos estáticos; 56 módulos; sintaxis JS/Python y shaders GLES 2/2. Seis renderizados reales de los modelos en una escena de inspección de la carretera (posiciones de demostración, no ubicaciones de las patrullas); geometría procedural, colisiones circulares aproximadas. No se certifican FPS ni calidad artística 9,5.
- RC37: Quality, Browser y Pages correctos. RC38: CI pendiente; el smoke incorpora la comprobación de 25 criaturas y 16 especies. No se ha ejecutado el navegador local en esta fase. Esquema de guardado 23 conservado, 14 capítulos, 69 objetivos y cuatro finales.

# RC37 — verificación local
- 222/222 pruebas Node (216 anteriores, tres adaptadas al nuevo contenido, seis nuevas); integración de las tres resoluciones pacíficas, tres resoluciones por combate y los cuatro finales originales, 187 restauraciones válidas. Las pruebas integradas preparan posiciones y no equivalen a partida continua.
- Nueve sitios accesibles, alejados de indicios imprescindibles y refugios; sin nuevos bloqueos estáticos. Tres formas de daño, esquiva, dos fases, colisión circular a pie, estados y audio simulados. Las arenas se recolocaron tras comprobar iluminación, árboles y pendientes en renders GLES reales.
- 109.881 triángulos estáticos, 54 módulos, sintaxis JS/Python y shaders GLES 2/2. Tres vistas de los modelos (Mesa llvmpipe), no capturas de navegador. Sin mediciones de FPS ni mezcla audible física. Guardado revisión 23; se mantienen los guardados anteriores y los finales.
- RC36: publicación por rama del último commit confirmada; Quality/Browser en curso en primera consulta. RC37 pendiente de CI. Tres jefes nuevos estacionarios y opcionales, arte procedural; no se certifica GOLD ni 9,5/10.

# RC36 — verificación local
- 216/216 pruebas Node (210 anteriores, tres ampliadas para diez especies, seis nuevas); sintaxis JS/Python y build de 51 módulos correctos. Dos shaders GLES compilados y enlazados.
- Cuatro renderizados reales Mesa, 109.881 triángulos estáticos sin cambios. Ajuste visual de brillo y placas tras revisión.
- Rutas cerradas y transitables, nodos alejados de indicios, suministros, refugios y patrullas existentes. La IA sigue usando navegación local y colisiones circulares. No se ha medido dificultad de una partida real.
- RC35: Pages y Quality correctos; Browser falló en la línea 470 al devolver el método nativo Storage.prototype.setItem desde page.evaluate (Illegal invocation). RC36 restaura el método dentro de una función sin valor de retorno; smoke pendiente de CI. Sin nueva prueba local de navegador ni validación física.
- Diez de 16 especies, dos de cinco jefes. No se certifica GOLD.

# RC35 — verificación local
- 210/210 pruebas Node (206 regresiones y cuatro nuevas), incluidas 154 restauraciones en la integración de campaña y cuatro finales. Sintaxis JS/Python correcta, build de 50 módulos y shaders GLES 2/2 en Mesa llvmpipe.
- Inicio seguro: escritura inicial validada, fallo en guardado primario o refugio, restauración del primario y rechazo de estados inválidos. Web Storage no ofrece una transacción multiclave; si también falla la restitución se conserva el refugio previo cuando la segunda escritura fue rechazada.
- Modo voluntario sin guardado; no escribe la partida ni el refugio mientras la sesión está activa. Pérdida WebGL: detiene RAF, silencia audio y solicita recarga. Comprobaciones de interfaz nuevas pendientes de CI; Chromium local bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR al abrir el servidor.
- RC33 y RC34: Quality, Browser y Pages correctos (runs 47172655785/47172652672 y 47174423975/47174421141). RC35: CI pendiente. Ver docs/ACCEPTANCE.md; no declarar GOLD ni certificar 9,5/10.

# RC34 — verificación local
- 206/206 pruebas Node (202 regresiones, ampliadas las comprobaciones del bestiario, y cuatro nuevas). Se comprueba percepción de luz, rutas, modelo cuadrúpedo, audio y persistencia de heridas.
- 15 encuentros fijos y seis especies; las nuevas patrullas se sitúan a más de 7 m de los puntos de guardado en sus nodos y a más de 3 m de indicios y suministros. No son zonas inmunes. Colisión aproximada circular.
- Tres vistas GLES de la criatura y avisos de ambos custodios; 109.881 triángulos estáticos conservados. Sintaxis JS/Python, build de 50 módulos y shaders GLES 2/2.
- RC33: despliegue por rama y Quality correctos; Browser en ejecución en la comprobación previa. RC34 pendiente de CI. No se certifican FPS, partida continua, mezcla audible o mando físico. No se incorpora traducción al inglés ni se declara GOLD.

# RC33 — auditoría de regresión
- 202/202 pruebas Node (199 anteriores y tres nuevas). Prueba integrada desde partida nueva usa los métodos públicos de interacción, apertura de puertas, recogida, calibración, radio y ataque; 154 guardados restaurados y cuatro desenlaces. Se preparan posiciones y se restauran estados entre pasos; no representa locomoción continua, dificultad física ni duración.
- Guardado: escritura solo tras validar con el lector real; prueba de estados inválidos, muertos, almacenamiento denegado y refugio independiente. Transición de motocicleta conserva consistencia de realidad y linterna. Sin cambio de esquema.
- RC30: ambas ejecuciones correctas. RC31/32: despliegue por rama correcto, Browser agotó timeout al esperar play inmediatamente tras pulsar deathRecover. El código de RC31 requiere confirmar. RC33 cubre cancelar y aceptar sin eliminar la comprobación de recuperación. RC33 remoto pendiente.
- Sintaxis JS/Python y build de 49 módulos, shaders GLES 2/2. Chromium local ya bloqueado en RC32 por política del entorno; no se certifica smoke local. Pruebas existentes conservadas de geometría, rutas, puertas, colisiones, IA, audio, guardados y finales.
- Bloqueos de aceptación: partida continua de principio a fin, GPU física/FPS/Steam Deck, mando físico y mezcla audible. Arte procedural, dos jefes y cinco especies, español; no se certifican objetivos originales de duración, cantidad de criaturas, traducción ni nota de 9,5. No declarar GOLD todavía.

# RC32 — verificación local
- 199/199 pruebas Node (194 regresiones y 5 nuevas); sintaxis JS/Python y build de 48 módulos correctos. Shaders GLES 2/2 en Mesa llvmpipe.
- Se conserva el multiconjunto exacto de triángulos y atributos (329.643 vértices estáticos); 20 cámaras y 20 proyecciones de luz comprobadas con prueba homogénea independiente. Caché invalidada por recogida y nuevo juego; capacidad dinámica creciente.
- Nueve pares GLES a 640×480: tres idénticos píxel a píxel, seis con diferencias de 8 a 112 píxeles por imagen (máximo 0,037 %, posible orden de dibujo de superficies coincidentes). Ver docs/QA-RC32-render.txt. Reducción de vértices enviados no equivale a FPS medidos.
- Browser local bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR al navegar al servidor; nuevo smoke comprueba contadores y capacidad. RC31 publicado por rama, Quality/Browser en ejecución al inicio. Pendiente CI RC32, GPU física, mando y partida prolongada.

# RC31 — verificación local
- 194/194 pruebas Node (189 regresiones y 5 nuevas); sintaxis JS/Python, build de 47 módulos y shaders GLES 2/2.
- Preferencias independientes, navegación de foco, histéresis del stick, zona muerta y ajustes acotados. Smoke remoto ampliado: mando simulado, ajustes desde pausa y confirmación/cancelación sin sobrescribir guardados.
- Chromium local bloqueado al acceder al servidor HTTP (ERR_BLOCKED_BY_ADMINISTRATOR); no se ha ejecutado smoke local. Falta prueba de mando físico, captura en navegador y validación de accesibilidad con usuarios. No se añade traducción, remapeo completo ni pantalla táctil.
- RC30: publicación por rama correcta, Quality/Browser en curso en la última comprobación inicial. No se cambia formato de guardado, geometría ni campaña.

# RC30 — verificación local
- 189/189 pruebas Node (182 regresiones, dos adaptadas al nuevo bolsillo, y siete nuevas). Sintaxis JS correcta, build Pages de 46 módulos y shaders GLES 2/2 en Mesa llvmpipe.
- Todas las posiciones de suministros y refugios son accesibles en las comprobaciones; la prueba de navegación con puertas abiertas sigue pasando. Los ocho suministros nuevos son finitos, cuatro son cartuchos. Dos refugios de guardado manual fuera de las arenas de los jefes; no son zonas de inmunidad.
- El diario oculta resultados no confirmados de seis secuencias, campana y cuatro piedras rituales; los indicios visitados conservan sus IDs para no romper guardados ni detección de radio. No se altera el orden de las secuencias.
- RC29: Quality y publicación por rama correctos; Browser en ejecución en la última comprobación. RC30: pendiente de CI. No se certifica el equilibrio de una partida real de 14 capítulos, ni se añaden nuevos enemigos o niveles de dificultad.

# RC29 — verificación local
- 182/182 pruebas Node (177 regresiones y 5 nuevas); sintaxis JS y build de 45 módulos. Pruebas de zonas, motivos, acústica, eventos de jefes y grafo Web Audio simulado.
- RC28: Quality y Browser correctos, publicación por rama correcta; el deploy duplicado falló al buscar el artefacto github-pages. RC29 pendiente de CI.
- Audio sintetizado original, sin voces grabadas; no se ha validado la mezcla audible en un navegador físico. Se mantiene la configuración de volumen y el esquema de guardado.

# RC28 — verificación local
- 177/177 pruebas Node (170 regresiones y 7 nuevas): esquiva direccional, daño frontal, recuperación, poses, custodios, guardados, búsqueda y emboscada. Sintaxis JS/Python y build de 44 módulos correctos; shaders GLES 2/2 en Mesa llvmpipe.
- RC27: Quality correcto, Browser cancelado, despliegue por rama correcto. RC28 amplía el límite del trabajo Browser a 20 minutos sin eliminar aserciones; CI pendiente. Chromium local bloqueado al acceder al servidor HTTP (ERR_BLOCKED_BY_ADMINISTRATOR); no se certifica el smoke local.
- Las cinco especies y dos jefes se conservan; animación procedural y navegación local, no animación esquelética ni nuevos enemigos. No se certifican FPS ni equilibrio en una partida íntegra.

# RC27 — verificación local
- 170/170 pruebas Node (167 regresiones y 3 nuevas), sintaxis JS/Python y build de 44 módulos correctos. Shaders GLES 2/2 en Mesa llvmpipe y 8 vistas del motor.
- Geometría finita y presupuesto por actor, poses y guardianes activos/resueltos; 109.881 triángulos estáticos sin cambios. No hay medición de FPS en GPU física.
- RC26: Quality correcto, Browser agotó timeout de captura, despliegue por rama correcto. RC27 amplía timeout de captura a 90 s, sin quitar aserciones; pendiente de CI.
- Arte procedural de bajo poligonaje, no modelos esculpidos ni animación esquelética. No se añade nueva especie ni se cambia la campaña.

# RC26 — verificación local
- 167/167 pruebas Node; sintaxis JS/Python y build de 43 módulos correctos; 2/2 shaders GLES compilados y enlazados mediante Mesa llvmpipe.
- 109.881 triángulos estáticos (329.643 vértices), bajo el presupuesto anterior de 110.000. Tres pruebas nuevas cubren familias de materiales, cubiertas y accesibilidad/guardado.
- Ocho vistas GLES reales: carretera, plaza, casa Vilar, pantano, monasterio, repetidor, sala de control y mina. Se corrigió solapamiento de revestimientos observado al renderizar. No son pruebas en navegador.
- RC25: dos ejecuciones Actions correctas. RC26: pruebas remotas y rendimiento físico pendientes. Arte todavía procedural; no se certifica una nota de calidad.

# RC25 — verificación local
- 164/164 pruebas Node: 159 regresiones adaptadas y 5 nuevas. Sintaxis JS/Python correcta, build Pages 43 módulos y shaders GLES 2/2.
- Ocho combinaciones de custodios/decisión, cuatro finales, elección irreversible en el estado actual, reanudación, migración y rechazo de desenlaces inconsistentes.
- RC24: ambas ejecuciones de Actions correctas. RC25: smoke ampliado, pendiente de CI; no equivale a una partida real de principio a fin.
- Epílogos y créditos textuales; no cinemáticas animadas. Pendientes arte, audio, rendimiento y aceptación en hardware físico.

# RC24 — verificación local
- 159/159 pruebas Node (154 regresiones adaptadas y 5 nuevas); sintaxis JS y Python correcta, build Pages 42 módulos, shaders GLES 2/2.
- Acceso a los indicios, orden, colisión del umbral, cuatro variantes, recuperación tras interferencia, migración y rechazo de indicios manipulados.
- RC23: despliegue por rama correcto; Quality correcto y Browser falló por timeout de recarga. Smoke RC24 usa DOMContentLoaded y timeout de navegación de 90 s; la prueba remota queda pendiente.
- Transformación localizada; la decisión final y los finales no están implementados. No se certifican FPS ni partida completa.

# RC23 — verificación local
- 154/154 pruebas Node (149 regresiones y 5 nuevas); sintaxis JS correcta.
- 107.389 triángulos estáticos; build Pages 41 módulos; shaders GLES 2/2 en Mesa llvmpipe.
- Comprobadas rutas, anillos alternos, fases, resolución ritual y combate, bloqueo de memoria final y migración de guardado rev. 20.
- Smoke de Chromium ampliado para XII y validado sintácticamente; pendiente de CI.
- El Testigo es estacionario: colisión central, alas decorativas, sin animación esquelética ni audio exclusivo. No se certifican FPS ni partida completa.
- RC22: despliegue 47097946958 correcto; Quality 47097948607 cancelado.

# RC22 — verificación local
- 149/149 pruebas Node (144 regresiones, 5 nuevas); 106.809 triángulos estáticos, jefe 394 triángulos en descanso; shaders GLES 2/2; build 39 módulos.
- Probadas secuencias de combate y ritual, ataques esquivables, colisión del cuerpo y persistencia de ambas resoluciones. Smoke ampliado, pendiente de ejecutar en CI.
- Jefe estacionario con ataques de área; no hay animación esquelética ni audio exclusivo. No se ha medido FPS en GPU física.
- RC21: Actions 47093632024 y 47093630826 correctas.

# RC21 — verificación local
- 144 pruebas Node (139 regresiones + 5 nuevas), 106.569 triángulos estáticos, shaders GLES 2/2, build 37 módulos.
- Pruebas de ruta, colisiones y navegación continua, orden de marcas, frecuencia, retorno y guardado rev. 18. Smoke de Chromium ampliado para X; pendiente de CI.
- RC20: ejecuciones 47084576756 y 47084574263 completadas correctamente.
- Cámara cubierta horizontal con raíces low poly; no hay niveles superpuestos, jefe ni nueva especie. Los renders Mesa no son capturas de navegador ni validación artística definitiva.

# RC20 — verificación local
- 139/139 pruebas Node; sintaxis JS correcta; 105.193 triángulos estáticos, presupuesto 110.000; shaders GLES 2/2; build 36 módulos; 61 vistas GLES.
- Pruebas de rutas, colisión de maquinaria, orden del puzle, retorno de radio y migración de guardado rev. 17. Smoke Chromium ampliado para IX, pendiente de CI.
- RC19: ejecuciones 47075929659 y 47075928832 correctas.
- Galería cubierta horizontal; sin niveles superpuestos ni descenso vertical. Reutiliza El Oyente. No certifica FPS, partida completa ni acabado artístico.

# RC19 — verificación local
- 134/134 pruebas Node (129 regresiones y cinco nuevas); 103.528 triángulos estáticos, sintaxis JS correcta, shaders 2/2, build 35 módulos, 58 vistas GLES.
- Prueba de desplazamiento real en simulación contra la barrera, recuperación por interferencia y restauración del puzle. Smoke Chromium ampliado, pendiente de CI. RC18: ambas ejecuciones 47072907799 y 47072905309 correctas.
- Transformación localizada; no reconstrucción integral de Vall Negra, ni cinemáticas o voces grabadas. No se certifica rendimiento físico ni partida completa.

# RC18 — verificación local
- 129/129 pruebas Node (124 regresiones y cinco nuevas); 103.492 triángulos estáticos, límite revisado a 105.000. Sintaxis JS correcta, shaders 2/2, build 34 módulos.
- Smoke Chromium ampliado para VII, pendiente de CI. Pruebas narrativas posicionan directamente al protagonista; no equivalen a una partida completa. RC17: Quality y Browser verdes; publicación de rama correcta (47069855873), tarea deploy de workflow propio falló por artefacto ausente (47069858030).
- No se certifica rendimiento físico, partida íntegra ni acabado artístico.

# RC17 — verificación local
- 124/124 pruebas Node, 119 regresiones y cinco nuevas de ruta, rito, progresión, migración y datos inválidos.
- 99.577 triángulos estáticos, sintaxis JS correcta, shaders GLES 2/2, build 33 módulos. Se corrigió el acceso al monasterio; se simplificó el follaje lejano y la hojarasca para mantener el presupuesto.
- Smoke Playwright ampliado para capítulos V→VI y eco de Sant Bernat; pendiente de CI. Las pruebas posicionan a Daniel directamente y no equivalen a una partida completa.
- RC16 superó publicación GitHub Pages (47064600845) y la ejecución 47064602129. No se certifica respuesta HTTP, rendimiento físico o acabado artístico definitivo.

# RC16 — verificación local
- 119/119 pruebas Node, incluidas 114 regresiones y cinco nuevas de agua, compuertas, progresión, guardados y datos inválidos.
- 99.320 triángulos estáticos, sintaxis JS correcta, shaders GLES 2/2 y build estático 32 módulos. 48 vistas GLES (44 anteriores y cuatro del nuevo sector) generadas.
- Se amplió la prueba Playwright del capítulo V con guardado de prueba; pendiente de CI. No constituye una partida completa. No se certifica natación, simulación hidráulica, rendimiento físico o acabado artístico definitivo.
- RC15 superó Quality, Browser y Deploy en GitHub (47062272101).

# RC15 — verificación local
- 114/114 pruebas Node (incluidas las regresiones de RC14 y cinco nuevas de sanatorio).
- 99.828 triángulos estáticos. Reducción de caras en follaje y hojarasca; pabellones con fachadas industriales. No se certifica rendimiento físico ni calidad artística.
- Prueba Playwright ampliada para transición III→IV y radio del sanatorio; ejecución RC15 pendiente en GitHub. La prueba posiciona directamente a Daniel en la escena y no reemplaza una partida completa.
- RC14: ejecución 47060621741, quality y browser correctos, deploy falla en configure-pages por sitio Pages inexistente/no habilitado. Activar Pages con fuente GitHub Actions en ajustes; no se han deshabilitado pruebas.

# QA RC14 — La voz entre los árboles
- CI: el smoke obtiene el recuento del diario desde el módulo del mundo y comprueba la radio y el cierre del capítulo III usando un guardado de prueba. Su ejecución local sigue bloqueada.
- 109/109 pruebas Node: 103 regresiones (recuentos y transición de capítulo actualizados) y 6 pruebas nuevas. Puzle, ruido, radio, modelo, accesibilidad, guardado y migración de RC13. Las interacciones se simulan posicionando al protagonista.
- Corregidos senderos que atravesaban el oratorio y un monumento; densidad de hojarasca y geometría optimizadas. 99.824 triángulos estáticos, 426 árboles.
- 44 vistas Mesa llvmpipe y dos programas GLES compilados y enlazados. Sintaxis correcta, build Pages 30 módulos. Chromium ERR_BLOCKED_BY_ADMINISTRATOR antes de cargar; no se acredita partida completa, hardware físico ni nota 9,5.
- Las ruinas son low poly procedurales y el puzle se resuelve por interacción con signos. No se ha implementado aún geometría alternativa, audio hablado, ni capítulos IV–XIV.

# QA RC13 — Los ausentes
- Fuente: copia independiente RC12; AFTERLIGHT y ZIP RC12 intactos.
- 103/103 pruebas Node: 97 anteriores (recuentos actualizados para el mundo ampliado) y 6 nuevas. Comprobaciones de progresión, interacción real con puertas, documentos y radio, migración RC12, guardado inválido, geometría y sintonización. La prueba narrativa posiciona directamente al jugador; no acredita una partida de principio a fin.
- Se detectó y corrigió un exceso de geometría estática mediante simplificación de los árboles. Se añadió persistencia de capítulos completados para evitar que un cambio de realidad haga retroceder la campaña. 99.584 triángulos estáticos.
- Mesa llvmpipe: 40 renderizados (cuatro vistas nuevas), dos programas GLES compilados y enlazados. Sintaxis JS correcta y build Pages de 29 módulos. Las vistas son renderizados reales del motor, no capturas de navegador.
- Chromium: ERR_BLOCKED_BY_ADMINISTRATOR antes de cargar el servidor local. Sin prueba de navegador, hardware físico, rendimiento, escucha ni despliegue.
- Decisiones: ampliación rectangular del sector norte, dos masías conectadas sin cargas, tres recursos y un refugio adicional; se reutilizan especies existentes, sin nuevo bestiario. Limitaciones: viviendas de una sola planta, arte geométrico provisional, nuevo eco textual y sin cinemáticas, mapa semiabierto todavía pequeño, capítulos III–XIV sin implementar. No se acredita 9,5/10.

# QA RC12 — La llegada
- 97/97 Node (91 regresiones, 6 nuevas). Recorrido narrativo simulado invoca interacciones reales, pero posiciona al jugador directamente; no acredita recorrido físico ni combate completo. Sintaxis, build 28 módulos y dos shaders correctos. Chromium: ERR_BLOCKED_BY_ADMINISTRATOR. Sin prueba física, capturas nuevas ni publicación.
- Introducción y cierre textuales, objetivos derivados del guardado existente. Descarte irreversible con confirmación; herramientas esenciales protegidas. Sin nuevos mapas, criaturas ni cinemáticas.

# QA RC11 — The Sound of Fear
- Copia del ZIP RC10, original intacto. 91/91 pruebas Node: 84 regresiones y 7 pruebas de lógica de audio. Sintaxis JS y build Pages 27 módulos correctos. Dos shaders GLES compilados.
- Chromium del sistema: ERR_BLOCKED_BY_ADMINISTRATOR al navegar al servidor local (ver registro); el binario Playwright tampoco estaba disponible. No se acredita escucha real, rendimiento, hardware ni publicación.
- Audio procedimental, sin voz grabada, reverberación física ni música orquestada; requiere escucha y mezcla artística. Opciones iniciales 25% música, 45% efectos, silencio. No se asigna nota 9,5.

# QA RC09 — Fight or Hide
- Fuente: ZIP RC08 extraído en directorio independiente. Original sin modificar.
- Node 75/75: 66 regresiones (se amplía la comprobación de accesibilidad a los nuevos objetos) y 9 pruebas nuevas de armas, munición, impactos, obstáculos, sigilo, distracción, persistencia y migración. Registro docs/QA-RC09-tests.txt.
- Se recolocó station-ammo-b tras una prueba de colisión fallida; posición final válida y accesible en simulación.
- Mesa llvmpipe: 33 vistas de geometría real, dos shaders compilados y enlazados. Tres vistas nuevas: daniel-palanca, daniel-revolver, daniel-sigilo. No son capturas de navegador.
- Sintaxis JS correcta y build Pages de 25 módulos.
- Chromium: ERR_BLOCKED_BY_ADMINISTRATOR antes de cargar. El smoke incluye ahora equipamiento, recarga, impacto y sigilo, pero no se ha podido ejecutar ese recorrido.
- Limitaciones: apuntado por cono frontal, sin audio audible, animaciones de combate provisionales, sin escondites interactivos, sin sombras dinámicas de criaturas; patrullas intactas se reinician al cargar. Balance, hardware y UI real pendientes. No publicación ni calificación 9,5 acreditada.

# QA RC08 — The Forgotten Ones
- Fuente: copia independiente del ZIP RC07; AFTERLIGHT y RC07 no modificados.
- Node: 66/66 (57 anteriores, una adaptada para aislar la moto de los nuevos actores; 9 nuevas). Ver docs/QA-RC08-tests.txt.
- Pruebas nuevas: patrullas completas, observación, ruido, puerta cerrada, daño y recuperación, pérdida de objetivo, persecución y colisión, muerte y reinicio de encuentros, mallas. Se corrigió el retorno del Desrecordado del bar tras detectar un segmento obstruido.
- Mesa llvmpipe GLES 3.2: dos programas compilan y enlazan; 30 vistas reales de mallas y shaders. No son capturas de navegador. Materiales revisados tras detectar iluminación excesivamente clara.
- Build Pages: 24 módulos, sintaxis JS comprobada.
- Chromium: intento real bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR antes de cargar la página; script de smoke ampliado con muerte y recuperación, no ejecutado hasta esa fase. No se acredita GPU, mando, FPS, prueba de usuario o calidad artística final.
- Pendientes: animaciones con mayor expresividad y modelos detallados, sombras dinámicas de criaturas, audio, combate, sigilo avanzado, persistencia de enemigos, campaña, balance real, navegador y hardware. No publicación en GitHub.

# QA RC07 — Survival
- 57/57 pruebas Node (47 regresiones, una expectativa de malla adaptada para aislar la moto de los nuevos objetos, diez pruebas de supervivencia). Se comprueba accesibilidad en cuadrícula desde el inicio, proximidad, no duplicación, desaparición de malla, límites, agotamiento, batería, curación, migración y validación de guardado.
- Sintaxis JavaScript correcta; build Pages: 22 módulos. Dos shaders GLES compilados y enlazados; 27 vistas de mallas y shaders reales, incluida inspección de pilas en carretera. No son capturas de navegador. Ver docs/QA-RC07-*.txt.
- Chromium real: ERR_BLOCKED_BY_ADMINISTRATOR al navegar al servidor local; no se ha ejecutado la prueba interactiva de UI. El smoke incluye inventario, mapa, diario, recogida y uso de batería para CI. No se ha medido FPS ni probado mando físico. Pages no publicado.
- Decisiones: ocho unidades de capacidad, límites por tipo, 15 min de carga nominal, tres refugios con ranura separada; conserva guardado habitual. Sin enemigos ni daño causado por el mundo, pantalla de muerte, uso de llave/multímetro ni balance de campaña. Arte geométrico y materiales procedurales siguen pendientes de refinamiento. No se acredita 9,5/10.

# QA RC05 — Vall Negra
- 39/39 pruebas Node (33 previas, con expectativa de farolas actualizada de 3 a 6; seis nuevas). Incluyen seis hallazgos, accesibilidad desde el inicio en cuadrícula de 0,5 m, entrada y pasillo de cementerio, colisiones y pavimento, reversa a pie, tipografía y migración de partidas RC04 a pie/en moto. El ensayo inicial detectó que el test de reversa usaba throttle negativo en lugar de brake positivo, corregido según la API existente; el control no se cambió.
- Sintaxis JS correcta. Build Pages: 19 módulos. 275.886 vértices estáticos (91.962 triángulos); 349 árboles. Los 93 árboles retirados liberan el casco urbano. El límite anterior de 300.000 vértices sigue cumpliéndose. No se ha medido FPS.
- Mesa llvmpipe GLES 3.2: dos programas compilados/enlazados, 18 vistas renderizadas; diferencias de luz y mapa de sombras comprobadas. Vistas de plaza y cementerio inspeccionadas visualmente; se corrigió el patrón de adoquín repetitivo y se reforzó contraste de rótulos. Son renderizados reales de mallas/shaders, no capturas del navegador.
- Chromium / Playwright: ERR_BLOCKED_BY_ADMINISTRATOR al navegar a http://127.0.0.1:8080/. No se ha comprobado interacción real en navegador, FPS ni mando físico. Pages no publicado; CI exige navegador.
- Limitaciones: fachadas sólidas y cerradas, interiores para RC06; mallas facetadas y materiales procedurales todavía requieren refinamiento artístico; pequeños salientes decorativos y vegetación no tienen colisión individual. No NPC, audio, enemigos, combate ni campaña. No se acredita 9,5/10.

# QA RC03 — evidencia local
- 24/24 pruebas Node: 17 regresiones y 7 pruebas de articulación, locomoción, transición de investigación, posición de linterna, malla, cámara y compatibilidad de guardado. Sintaxis JS y build Pages comprobados.
- Modelo Daniel: 1.703 triángulos; entorno conservado: 83.188 triángulos estáticos. No son mediciones de FPS.
- Mesa llvmpipe GLES 3.2: dos programas compilados y enlazados, seis vistas renderizadas (carretera, pueblo, iglesia y tres poses del protagonista), variación de linterna y mapa de sombras comprobada. Las vistas de inspección usan cámaras de QA distintas de la cámara jugable. Ver docs/QA-RC03-render.txt y docs/previews.
- Chromium: intento real con servidor local en puerto 8765, bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR. No se ha comprobado el navegador completo, la fluidez de las animaciones en pantalla ni el mando o GPU física. El workflow de Pages sigue exigiendo pruebas de navegador. No se ha publicado en GitHub.
- Limitaciones: personaje construido con piezas articuladas rígidas, colores facetados y detalles de geometría, sin piel deformable, UV pintadas a mano ni animación facial. No hay animación de giro sobre el sitio dedicada ni apoyo de pies validado manualmente; posible deslizamiento visual. Cámara usa colisiones 2D existentes, conservadoras con muros bajos; no cubre obstáculos 3D futuros. La linterna se representa en mano en tercera persona, no hay modelo de brazos en primera persona. El mapa de sombras sigue excluyendo al personaje. Investigación es un gesto, no una animación específica de cada objeto. El mundo es aún el prólogo técnico, sin audio, motocicleta, enemigos, interiores ni combate. No se acredita 9,5/10.

# QA RC02 — evidencia local
- 17/17 pruebas Node, incluidas las 13 regresiones RC01, perfiles, matrices, señalética y geometría. Sintaxis JS correcta. Build Pages: 16 módulos.
- 249564 vértices estáticos (83188 triángulos); malla determinista. No equivale a una medición de rendimiento.
- Mesa llvmpipe GLES 3.2: compilación/enlace de los dos programas, framebuffer de profundidad 1024² completo, tres escenas reales renderizadas sin errores GL. Diferencias de píxeles verificadas al apagar linterna y al vaciar el mapa de sombras. Ver docs/previews y docs/QA-RC02-render.txt. El script reproduce el pipeline mediante GLES, no ejecuta la interfaz WebGL del navegador.
- Chromium: ERR_BLOCKED_BY_ADMINISTRATOR al navegar a localhost (registro adjunto). El smoke de GitHub incluye selección de perfiles, movimiento, cámara, linterna y guardado, no ejecutado en GitHub. No se ha publicado ni probado GPU o mando físicos; FPS sin medir.
- Limitaciones: materiales procedurales, no texturas pintadas a mano; protagonista provisional; arquitectura exterior cerrada y repetitiva; las sombras corresponden a linterna sobre geometría estática, no a farolas ni personaje; sin postprocesado CRT en las capturas GLES. Algunos elementos decorativos pequeños no tienen colisión. Escena de prólogo técnico con cuatro pistas, sin combate, enemigos, moto ni audio. El criterio artístico 9,5/10 aún no se acredita. RC03 debe mejorar anatomía, silueta, animaciones y cámara.

## RC04 — The Old Forest
- 33 pruebas Node previstas/ejecutadas (resultado exacto en docs/QA-RC04-tests.txt), incluidas las 24 anteriores, 9 nuevas de moto, rutas, guardado y hallazgos. El primer ensayo detectó final de sendero dentro del collider del oratorio, corregido antes de repetir.
- Mesa llvmpipe: 2 programas compilados y enlazados, 12 vistas reales renderizadas, prueba diferencial de luz y mapa de sombras. 286.584 vértices estáticos (95.528 triángulos), modelo moto 1.074 triángulos. Evidencia en docs/QA-RC04-render.txt y docs/previews. No son FPS ni capturas de navegador.
- Chromium: intento real de Playwright falla en navegación por ERR_BLOCKED_BY_ADMINISTRATOR; no se ha verificado el gameplay en navegador. Smoke actualizado para montar, acelerar, frenar y desmontar. El workflow de Pages requiere dicho smoke.
- Pendientes: evaluación física GPU/mando, calidad artística (modelos aún geométricos, exteriores no transitables por dentro), mezcla de audio, daños, combustible, pendientes pronunciadas/barrancos, campaña y publicación. No se considera versión final ni se otorga nota 9,5.

## RC06 — 0.1.0-rc.6
- `npm test`: 47/47 (39 regresiones adaptadas a la nueva topología y 8 nuevas). Se comprueba acceso desde inicio a las siete entradas, apertura/cierre, prevención de solapamiento, navegación a los siete indicios, pasillo de iglesia, guardado interior incluso con puerta cerrada, rechazo de datos inválidos y limitación de la moto. Se actualizó una expectativa de cantidad de indicios y el centro de iglesia libre. Registro `docs/QA-RC06-tests.txt`.
- Sintaxis: `node --check` sobre src y tests, correcta. Build: 20 módulos, correcto. Geometría estática: 291966 vértices (97322 triángulos), sin contar puertas/actores.
- Mesa llvmpipe GLES 3.2: 2 shaders compilados/enlazados, 26 vistas base, comprobaciones adicionales de linterna y sombra. `docs/QA-RC06-render.txt`. No son capturas de navegador.
- Chromium: intento real local 8766 bloqueado por política `ERR_BLOCKED_BY_ADMINISTRATOR`, antes de cargar el juego. `docs/QA-RC06-browser.txt`. Se amplía el smoke para abrir una puerta y restaurar el progreso en CI. No se ha ejecutado CI ni publicado.
- Limitaciones: puertas deslizantes instantáneas (no animadas), plantas bajas solamente, materiales/muebles originales procedurales sencillos, aliasing residual de sombras y texturas, sin audio, enemigos, combate ni campaña completa. Pruebas de rendimiento y mando físico pendientes. 9,5/10 es objetivo, no nota verificada.

## RC10
84/84 pruebas Node; dos programas GLES compilados. Ver registros QA-RC10. La prueba navegador no se considera aprobada salvo registro exitoso. No se han probado GPU ni mando físicos.
