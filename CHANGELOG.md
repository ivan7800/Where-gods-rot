## 0.1.0-rc.49 — Luz de Vall Negra

Luminarias compartidas entre geometría y shader, tres hitos exteriores y diario de investigación ordenado por recencia. Entrada de movimiento y transiciones de capítulo extraídas del bucle. Guardado revisión 23.

## 0.1.0-rc.48 — Recorrido continuo y modularización

- Nueva prueba automatizada desde `newGame()` hasta un final: desplazamiento con `step`, interacción real, puzles, combate, recursos y guardados restaurados. Añadida a Quality CI. No acredita partida humana ni duración estimada.
- HUD y navegación de menú con mando extraídos de `main.js`. Ropa de Daniel más detallada y variación de piedra menos repetitiva. Capturas GLES locales comparadas; revisión visual y hardware físico pendientes.
- Campaña, colisiones y revisión 23 del guardado conservadas.

## 0.1.0-rc.47 — Revisión de interfaz y continuidad

- Salida segura cuando falla el guardado: confirmación para descartar el progreso de la sesión, con posibilidad de cancelar. Pausa y guardado al ocultar la pestaña. Smoke de ambas rutas preparado para Browser CI.
- HUD de mayor contraste, controles adaptados a pantallas estrechas, paneles utilizables con poca altura y reducción de transiciones de interfaz. Traducción inglesa del aviso nuevo.
- Sin cambios en la campaña, las colisiones ni el formato de partida (revisión 23). Consultar QA para resultados y límites de verificación.

- RC46 parche de CI: fixture con inventario válido, margen de plano cercano y verificación de malla/FOV en browser. Primera ejecución 259/260; repetición pendiente.

## 0.1.0-rc.46 — Immersive First Person

- Malla de primera persona con manos, mangas, linterna, armas animadas y manillar; pase de profundidad independiente. Mirada vertical, captura de ratón, FOV 65–100° y perspectiva configurable. Tercera persona, física y combate horizontal conservados.
- RC45: 257/257 y Quality, Browser y Deploy superados. RC46 añade tres pruebas (260 previstas); CI pendiente, no evaluación visual/física.

## 0.1.0-rc.45 — Final Acceptance

- Manejo de errores de exportación, prueba de cámara reducida y smoke de descarga real e importación confirmada en navegador aislado. Matriz de aceptación vigente y documentación de mando actualizada.
- RC44: 256/256, 187 restauraciones, cuatro finales, Quality, Browser y Deploy correctos. RC45: 257 previstas, CI pendiente. Sin cambio de campaña, reglas de combate o esquema de guardado. No GOLD.

## 0.1.0-rc.44 — Definitive Experience

- Sensibilidad de giro a pie, reducción del balanceo, exportación de partida/refugio e importación local confirmada con validación y rollback de mejor esfuerzo. Traducción de los nuevos controles.
- Menús limitados a 15 FPS de renderizado, con actualización inmediata de ajustes; simulación y lectura de mando sin limitación adicional. Cuatro pruebas nuevas (256 previstas) y smoke ampliado. CI pendiente.

## 0.1.0-rc.43 — Cinematic Horror

- Acentos de fase de cinco jefes, partículas suspendidas y contraste de los tres custodios opcionales; motas deterministas localizadas, material de emisión cromática moderada.
- Se preservan avisos de daño, arenas, colisiones y guardados. Dos nuevas regresiones previstas (252), CI y revisión visual pendientes.

## 0.1.0-rc.42 — Creature Intelligence

- Destinos accesibles, actualización de rutas, esquiva lateral y recuperación de patrulla sin teletransporte. Se conservan perfiles, encuentros y ataques.
- Corrige la prueba RC41 que fijaba RC40: ahora deriva la etiqueta del paquete y exige traducción y HTML coherentes. Cuatro regresiones nuevas, CI pendiente.

## 0.1.0-rc.41 — Character & Combat

- Acciones visuales transitorias independientes para palanca, disparo y recarga; orientación del arma y recuperación según fase. No se altera el instante de daño, munición, cooldown ni guardado.
- Reacción de impacto mediante rotación coherente de geometría y normales; sonido de impacto espacial de jefes. Se conservan cámara y agarre de moto.
- Cinco nuevas regresiones previstas (246 totales); CI y aceptación visual/auditiva pendientes.

### RC40 — legibilidad de Daniel

- Codos y manos separados del torso al caminar, correr, agacharse, investigar y equipar armas; balanceo del brazo de la linterna cuando baja. Mangas facetadas más contrastadas, continuidad en hombros y codos y puños oscuros. Se conservan agarres de motocicleta, origen del haz ligado a la mano, cámara y guardados.
- Tres regresiones de pose, agarre y geometría. Validación CI y aceptación visual en navegador pendientes; no se declara GOLD.

### RC40 — corrección de validación remota

- RC40: Quality y publicación por rama correctos; Browser falló en `wait_for_function` por CSP sin `unsafe-eval`. Se mantienen la CSP y los 87 predicados de espera; ahora se consultan directamente mediante Playwright. La sonda comprueba una violación CSP real y dos lecturas del mando denegado desde el bucle. No cambia el juego ni su versión. Validación remota del parche pendiente.

## 0.1.0-rc.40 — Final Quality Assurance

- CSP de origen propio sin conexiones externas; recuperación del control por teclado si Gamepad API no está disponible o está bloqueada.
- Límite de 65.536 caracteres para los guardados antes del análisis JSON; revisión 23 conservada.
- 238/238 pruebas locales, 187 restauraciones de integración, cuatro finales, 58 módulos y dos shaders GLES. RC39 superó Quality, Browser y Pages. RC40 pendiente de CI.

## 0.1.0-rc.39 — International Edition

- Selector Español/English persistente, sin modificar claves de guardado, objetivos ni progresión. Catálogo de 653 entradas, 69 objetivos, 82 documentos, 12 señales, introducción, cierres de capítulos y cuatro finales; interfaz y mensajes de interacción.
- 235/235 pruebas locales, 58 módulos, dos shaders compilados. Nuevas comprobaciones de navegador preparadas, CI pendiente. Los textos no catalogados conservan el original.

## 0.1.0-rc.38 — Beyond the Veil

- Seis especies originales nuevas con seis perfiles de percepción/impacto, animaciones propias y seis sonidos diferenciados. Dieciséis especies y 25 encuentros fijos.
- Seis documentos y seis suministros opcionales situados en el perímetro de las rutas existentes; 82 indicios y 45 suministros. Los cinco jefes, los 69 objetivos, 14 capítulos y cuatro finales no cambian.
- 229/229 pruebas locales, 56 módulos, seis renderizados y dos shaders correctos. Guardado revisión 23 conservado.

## 0.1.0-rc.37 — The Ancient Guardians

- Tres jefes opcionales originales: El Cirujano (línea de corte), El Abad sin Rostro (anillo) y El Dios Sepultado (círculo anclado al objetivo). Dos fases, ataques anunciados, núcleo vulnerable durante el descanso y dos ofrendas en orden como alternativa al combate.
- Modelos procedurales originales, marcadores de interacción, mapa, avisos HUD, audio diferenciado y nueve indicios. Cinco jefes en total; los cuatro finales y los 69 objetivos obligatorios se conservan.
- Guardado revisión 23, migración desde RC36 y corrección de compatibilidad de finales. 222/222 pruebas locales, 187 restauraciones en integración, tres renderizados y dos shaders correctos.

## 0.1.0-rc.36 — The Things Beneath

- Cuatro especies, cuatro patrullas fijas, sonidos propios y pistas diegéticas; diez especies y 19 encuentros.
- Blindaje direccional del Calcinado, percepción por realidad de La Campana, sensibilidad al movimiento de El Desollado y rastreo auditivo de La Hilandera.
- Modelos originales de bajo poligonaje, animaciones procedurales y guardados compatibles. 216/216 pruebas locales, cuatro vistas GLES, shaders 2/2 y 51 módulos.

## 0.1.0-rc.35 — Final Acceptance

- Inicio de campaña con validación de ambos guardados, restitución de la partida anterior si falla la escritura del refugio y modo voluntario sin guardado.
- Pérdida de contexto WebGL: se detiene el bucle gráfico, se silencia el audio y se requiere recargar.
- 210/210 pruebas locales, sintaxis JS/Python, build de 50 módulos y shaders GLES 2/2. Smoke ampliado con fallo de almacenamiento y pérdida sintética de contexto. Pendiente de CI y aceptación física.

## 0.1.0-rc.34 — Ultimate Polish

- El Remendado: sexta especie, anatomía cuadrúpeda, persecución sensible a la luz, sonido propio y dos patrullas diseñadas. Pistas en sanatorio y cámara ancestral.
- Indicadores progresivos de los ataques de ambos custodios; no cambia el daño ni el radio.
- 206/206 pruebas locales, 50 módulos, shaders GLES 2/2 y tres vistas del motor. Sin cambios en guardados ni campaña.

## 0.1.0-rc.33 — The Final Audit

- Valida cada snapshot antes de sustituir la partida o el refugio; excluye partidas muertas o ilegibles del menú.
- Transición de motocicleta coherente desde realidades alternativas y con linterna sin carga, incluso antes del siguiente tick.
- Corrige el smoke de recuperación tras muerte: comprueba cancelación, conservación de guardado y aceptación. RC31/32 esperaban omitir la confirmación añadida en RC31.
- 202/202 pruebas locales; integración de campaña desde partida nueva, 154 ciclos de guardado válidos y los cuatro desenlaces. Sin modificar esquema de guardado, geometría, narrativa o equilibrio.

## 0.1.0-rc.32 — Performance Edition

- Partición espacial estática, descarte conservador por frustum de cámara y luz, margen de vertex snapping. Malla original completa conservada.
- Búfer dinámico de actores reutilizable con crecimiento geométrico, caché de suministros y datos de lámparas. Contadores de envío de geometría en diagnóstico del motor.
- 199/199 pruebas locales, build de 48 módulos, shaders GLES 2/2; nueve comparaciones de renderizado. Sin cambios en guardados, perfiles visuales ni campaña.

## 0.1.0-rc.31 — Definitive Interface

- Navegación con mando en menú y paneles, cruceta/stick, ajustes de listas y deslizadores, LB + X radio. Confirmaciones internas con cancelación segura.
- Ajustes desde pausa, texto ampliado, alto contraste, reducción de filtros de pantalla y zona muerta persistentes; presentación de menú, HUD, mapa y epílogo.
- 194/194 pruebas locales; 47 módulos, shaders GLES 2/2; prueba de navegador ampliada, pendiente de CI.

## 0.1.0-rc.30 — The Price of Remembering

- Ocho suministros opcionales distribuidos desde el embalse al santuario primordial; dos refugios nuevos en los caminos de la mina y los custodios.
- Llave y multímetro en bolsillo esencial separado de los ocho espacios ordinarios, sin cambiar el formato de guardado.
- Cinco objetivos de puzles revisados, dos inscripciones deductivas y diario que distingue seis mecanismos visitados de los resueltos; campana y piedras de guardianes sin revelaciones prematuras.
- 189/189 pruebas locales, sintaxis JS y build de 46 módulos, shaders GLES 2/2. Sin cambios en la campaña, finales ni parámetros de daño.

## 0.1.0-rc.29 — Echoes of the Forgotten

- Diez motivos musicales regionales, cinco voces, variaciones por realidad y peligro, silencios y transiciones suaves.
- Ambientes regionales, pasos por superficie, reverberación estéreo, cinco sonidos propios de criaturas y avisos de ambos custodios. Máximo de 24 efectos transitorios simultáneos.
- 182/182 pruebas locales, sintaxis y build de 45 módulos. Sin cambios en guardados ni campaña.

## 0.1.0-rc.28 — Living Nightmare

- Cinco perfiles de marcha, búsqueda, emboscada y recuperación. Ataques direccionales con orientación bloqueada durante la preparación, esquiva lateral y animación progresiva.
- Búsqueda acotada alrededor del último indicio, pausas de emboscada para Enraizado y Hundido; deformación animada de ambos custodios sin modificar sus zonas de daño.
- 177/177 pruebas locales, sintaxis y build de 44 módulos, shaders GLES 2/2. Sin cambios en guardados, especies ni campaña.

## 0.1.0-rc.27 — Creatures of the Hollow

- Daniel: costuras, facetas faciales, detalles de ropa; cinco diseños diferenciados con siluetas y materiales por faceta.
- Madre: raíces, caja torácica y núcleo visible. Testigo: iris segmentado y membranas. Sin modificar ataques, hitboxes ni guardados.
- 170/170 pruebas locales; 109.881 triángulos estáticos, 44 módulos, shaders GLES 2/2 y 8 renderizados. Capturas del smoke con timeout de 90 s; pendiente de CI.

## 0.1.0-rc.26 — PS1 Premium World

- Mampostería irregular, humedad, pizarra, cristal envejecido, pavimentos, tablones, cerámica, tejidos, papel, chapa y corteza diferenciados.
- Siluetas de cubiertas, remates de madera y follaje variado; revestimientos y detalles interiores según uso. Sin cambios en colisiones, campaña ni guardados.
- 167/167 pruebas locales; 109.881 triángulos estáticos, 43 módulos, shaders GLES 2/2 y 8 renderizados. Navegador remoto pendiente.

## 0.1.0-rc.25 — Lo que queda de nosotros

- Capítulo XIV: regreso a la carretera, decisión final, cuatro epílogos y créditos.
- Desenlace persistente según los dos custodios y la decisión final; guardado rev. 22 y migración RC24.
- 164/164 pruebas locales, sintaxis JS/Python, build de 43 módulos, shaders GLES 2/2; smoke de final y recarga pendiente de CI.

## 0.1.0-rc.24 — El último recuerdo

- Capítulo XIII: tres indicios, eco de 96.3 MHz, arcos y umbral con colisión dependiente de la realidad.
- Cuatro variantes narrativas según las resoluciones de los custodios; diario consistente y migración de guardado rev. 21.
- 159/159 pruebas locales, sintaxis JS, build de 42 módulos y shaders GLES 2/2. Smoke ampliado y timeout de navegación de 90 s; pendiente de CI.

## 0.1.0-rc.23 — Donde los dioses se pudren

- Capítulo XII: santuario primordial, El Testigo, dos fases y pulsos concéntricos alternos.
- Resolución por combate o ritual; memoria final protegida hasta resolver el encuentro.
- Guardado rev. 20 con migración desde RC22 y validación del estado del jefe.
- 154/154 pruebas locales; 107.389 triángulos estáticos, 41 módulos; shaders GLES 2/2.

## 0.1.0-rc.22 — La madre de las raíces

- Capítulo XI, santuario natural, primer jefe original de dos fases, ataques anunciados, ventana de vulnerabilidad y resolución ritual alternativa.
- Guardado compatible con RC21 y persistencia de resultado; marcador de mapa y HUD.

# RC21 — El corazón de la montaña
- Cámara ancestral, ramal minero, tres marcas, nuevo eco, una batería y geometría orgánica original.
- Capítulo X con cuatro objetivos y guardado rev. 18; migración de posiciones previas dentro de la cámara.
- Corrección de numeración del HUD al pasar a diez capítulos; cierre de IX enlazado al nuevo capítulo.

# RC20 — El descenso
- Mina 17, ramal suroeste, galerías cubiertas, soportes y obstáculos sólidos, nuevo encuentro y dos recursos.
- Capítulo IX con cuatro objetivos, secuencia freno/cabrestante, radio 96.3 MHz y migración de guardado rev. 17.
- Presupuesto estático revisado a 110.000 triángulos; no es una medición de FPS.
- Descenso vertical y especie exclusiva pendientes.

# RC19 — Los que nunca nacieron
- Capítulo VIII con cuatro objetivos, placa, niño y retrato, eco 88.1 MHz, umbral con colisión dinámica y guardado migrable.
- 134/134 pruebas locales, 103.528 triángulos estáticos, dos shaders compilados, build 35 módulos.

# RC18 — La frecuencia muerta
- Capítulo VII con cuatro objetivos, repetidor, torre, sala de control, generador y eco 107.9 MHz; nuevo encuentro con El Oyente y pilas. Guardado migrable.
- 129/129 pruebas locales, 103.492 triángulos, dos shaders compilados, build 34 módulos. Presupuesto revisado a 105.000 sin recortar hojarasca.

# RC17 — El evangelio de la carne
- Capítulo VI, cinco objetivos, biblioteca y nave del monasterio, claustro parcial, rito persistente, eco 91.7 MHz, un nuevo encuentro con el Sacristán y dos recursos.
- Migración RC16, mapa y textos de interfaz actualizados; reducción de caras del follaje y hojarasca. Presupuesto estático 99.577 triángulos.
- 124/124 pruebas Node locales, shaders 2/2, build 33 módulos. Smoke Chromium ampliado, pendiente de CI.

# RC16 — Bajo el agua negra
- Capítulo V, cinco objetivos, embalse y embarcadero, dos compuertas secuenciales, nuevo eco 103.1 MHz, El Hundido y dos recursos.
- Agua con colisión; pasarela solo a pie; mapa y pasos sobre tablones, guardado y migración RC15.
- 119/119 pruebas Node locales, 99.320 triángulos, dos shaders compilados y build de 32 módulos. Smoke Chromium ampliado, pendiente de CI.

# RC15 — Los pacientes de nadie
- Capítulo IV, cinco objetivos, dos pabellones explorables, ruta, registro y cinta clínica, eco 96.3 MHz, un Oyente, dos recursos y refugio.
- Migración RC14 y guardado de progreso, mapa y textos de interfaz actualizados; presupuesto estático 99.828 triángulos.
- 114/114 pruebas Node locales; prueba Chromium ampliada, pendiente de ejecutar en CI. Pages requiere habilitación inicial; RC14 superó Quality y Browser en GitHub.

# RC14 — La voz entre los árboles
- Capítulo III: cinco objetivos, puzle ritual persistente y eco a 88.1 MHz. Dos senderos, nueve elementos arquitectónicos, cinco indicios, dos recursos y El Oyente, criatura ciega.
- Optimización de geometría, migración de guardados RC13, marcadores de signos y mapa.
- 109/109 Node; 44 renderizados GLES, shaders 2/2; build 30 módulos. Chromium bloqueado.

# RC13 — Los ausentes
- Capítulo II: seis objetivos, transición desde capítulo I, nuevo eco de radio y cierre narrativo. Progreso persistente sin regresión por cambios de realidad; migración de guardados anteriores.
- Sector norte ampliado 48 m, Can Roure y Cal Freixe con interiores, buzón, pozo, dos rutas, dos encuentros y tres recursos nuevos; un refugio adicional.
- Presupuesto estático conservado al simplificar la geometría de árboles: 99.584 triángulos.
- 103/103 Node, 40 renderizados GLES, shaders 2/2, build 29 módulos. Chromium bloqueado.

# RC12 — La llegada
- Capítulo I: 13 objetivos enlazados, introducción y cierre narrativos, progreso en HUD, descarte de objetos no esenciales, compatibilidad con partidas previas. Prueba browser adaptada a la introducción.

# RC11 — The Sound of Fear
- Música sintetizada original por capas, cuatro frases y efectos ambientales y de acción.
- Paneo, atenuación, filtrado por obstáculos y opciones persistentes.
- 91/91 pruebas Node; dos shaders compilados; build 27 módulos.

# RC10 — The Other Side
- Radio de cinco frecuencias, dos ecos, tres estados visuales y exposición con retorno automático.
- Puzle ficticio de calibración con llave, multímetro e indicios.
- Guardado revisión 9 y migración RC09.
- 84/84 pruebas Node y dos shaders compilados.

# RC09 — Fight or Hide
- Palanca y revólver equipables, cartuchos finitos, impactos con alcance y visibilidad, recuperación, muerte persistente de criaturas.
- Sigilo con postura agachada, reducción de ruido y de visibilidad en oscuridad, piedras consumibles para distraer.
- Siete recogibles nuevos, modelos 3D de armas, pose y cámara agachadas; estado de combate en HUD.
- Guardado revisión 8 compatible con RC01–08, conserva heridas y derrota; patrullas intactas se reinician.
- Cartucho de gasolinera recolocado tras detectar colisión. 75/75 pruebas, 33 renderizados GLES, 2 shaders, 25 módulos. Chromium bloqueado.

# RC08 — The Forgotten Ones
- Tres especies, cinco encuentros y patrullas manuales; percepción, memoria, navegación, ataques y recuperación.
- Modelos originales articulados y materiales específicos; HUD de peligro y pantalla de muerte con refugio.
- Colisiones de cuerpos y bloqueo de puertas ocupadas. Se conserva el formato de guardado y se reinician los encuentros al cargar.
- Corregido el tramo de retorno de la patrulla del bar. 66/66 pruebas; 30 vistas GLES y dos shaders. Chromium bloqueado.

# RC07 — Survival
- Inventario de ocho espacios, cinco tipos de objeto y nueve recogibles 3D con persistencia.
- Salud, resistencia con agotamiento y recuperación, pilas de linterna, consumibles y HUD.
- Diario de indicios, mapa del mundo y tres refugios con ranura de recuperación independiente.
- Guardados anteriores migrados; validación del estado nuevo; controles de campo y navegación de paneles.
- 57/57 pruebas Node, 27 vistas GLES, shaders 2/2, build 22 módulos; Chromium bloqueado. Sin combate ni muerte jugable todavía.

# RC06 — Behind Closed Doors
- Siete interiores continuos, geometría hueca, mobiliario original con colisiones, pistas y luz local.
- Puertas deslizantes F/RB con bloqueo coherente, persistencia y sombras actualizadas.
- Cámara y motocicleta adaptadas a umbrales; preservación de objetivos y guardados anteriores.
- 47/47 pruebas, shaders 2/2, 26 vistas GLES y build estático; navegador bloqueado por política.

# RC05 — Vall Negra
- Cinco edificios exteriores diferenciados, plaza, fuente, bancos, dos vehículos, cementerio con diez tumbas y entrada abierta; caminos pavimentados manuales.
- Seis pistas opcionales nuevas; cuatro principales sin cambios, cuatro opcionales RC04 conservadas.
- Adoquines irregulares con musgo, señalética catalana original, luces cálidas: seis fuentes (tres nuevas).
- Colisiones de elementos sólidos, despeje de vegetación del casco urbano, migración de posiciones previas de jugador y motocicleta sin cambiar la clave de guardado.
- 39 pruebas Node, 18 vistas GLES, build estático correcto; navegador bloqueado por política. No se acredita 9,5/10.

# RC03 — Daniel Vilar
- Modelo original facetado de 1.703 triángulos con anatomía articulada, rostro, ropa, bolsa y linterna; colores locales de la malla.
- Cinemática inversa de piernas, marcha, carrera, retroceso, desplazamiento lateral, respiración y transición de investigación.
- Haz y mapa de sombras vinculados a la lente, transición del brazo y caché de sombras con umbral de movimiento.
- Cámara sobre el hombro con comprobación del brazo completo, contracción y recuperación gradual; vista próxima de emergencia.
- Conserva cuatro perfiles, cuatro pistas, controles y formato de guardado de RC01/02.
- Siete pruebas nuevas, seis vistas GLES. Chromium bloqueado por política de navegación local.

# RC02 — PSX Premium
- Cuatro perfiles gráficos persistentes; PS1 Premium por defecto.
- Materiales procedurales diferenciados, tejados de pizarra, variantes de fachada, balcones, arco románico, señalética pixel y teléfono.
- Niebla por altura, luces cálidas de farolas, sombras de linterna de geometría estática, dithering ordenado.
- Siluetas de pinos variadas, ramaje, hojarasca, grietas y cresta montañosa.
- Corrige normales de tejados y sentido de giro/desplazamiento lateral de controles respecto a cámara. Conserva clave y formato de guardado RC01.
- 17 pruebas Node; dos programas GLES enlazados; render Mesa comprobado. Browser bloqueado por política.

# Cambios
## 0.1.0-rc.1 — The Arrival
- Proyecto independiente; extracción de diez módulos originales y nuevo mundo/estado/UI/renderizador.
- Carretera, siete edificios, 408 árboles, muros bajos, cuatro pistas, linterna y dos cámaras.
- Shader preliminar con grano por material, piedra y madera procedurales, fog, cuantización de color, ajuste de vértices a rejilla y resolución interna reducida.
- Progreso local y menú de pausa; movimiento y colisión; soporte básico de mando en partida.
- QA automatizado, build estático y workflow de CI con navegador obligatorio.
- No incluye campaña completa, enemigos, combate, interiores navegables, moto, sombras proyectadas, audio, texturas pintadas ni modelos finales. Ver QA.

## 0.1.0-rc.4 — The Old Forest
- Cuatro rutas diseñadas a mano y cuatro localizaciones exteriores con indicios opcionales; terreno ampliado, nuevos detalles y arbolado determinista.
- Motocicleta propia con modelo low poly, piloto sentado, ruedas, faro, transmisión automática, adherencia y suspensión heredadas; montar/aparcar, colisiones y guardado.
- Migración de guardados anteriores y HUD de conducción; pruebas nuevas de recorridos, moto, pistas y migración. Smoke del navegador ampliado.
