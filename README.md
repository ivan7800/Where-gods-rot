# WHERE GODS ROT
*Antes de los hombres, algo ya rezaba aquí.*

**0.1.0-rc.49 — Luz de Vall Negra** · Capítulos I–XIV con 69 objetivos y cuatro desenlaces.

Pirineo catalán, noviembre de 1996. Daniel Vilar, técnico de telecomunicaciones, recibe una orden de reparación cerca de Vall Negra. Su hermano desapareció allí hace diecisiete años.

## RC49 — Luz de Vall Negra

La luz distingue los 16 interiores por uso. El diario reúne la pista vigente y los documentos más recientes. La plaza, el muelle y el repetidor tienen nuevos hitos. [Comparativa y matriz de escenarios](docs/rc49/README.md).

## RC48 — Recorrido continuo y arquitectura

`npm run test:campaign-walk` ejecuta, sin fijar coordenadas ni preparar estados de capítulo, un recorrido automatizado desde nueva partida hasta un desenlace. Mueve a Daniel con `step`, interactúa, resuelve mecanismos y confirma que se pueden serializar y restaurar guardados durante la ruta. El recorrido optimizado cubre 14 capítulos; el tiempo simulado no indica la duración humana ni valida dificultad, ritmo o comprensión de puzles. La prueba se ejecuta en Quality CI junto a las regresiones.

La proyección del HUD y la navegación de menús con mando se separan de `main.js`. Daniel gana detalles de ropa y la variación de algunos materiales de piedra se suaviza; las capturas GLES comparadas son de renderizado por software. El hardware PC/Steam Deck, el mando físico y la escucha de la mezcla necesitan sesiones sobre esos dispositivos.

## RC47 — Revisión de diseño y arquitectura

El HUD mejora su contraste en escenarios claros y oscuros y mantiene accesibles sus controles en pantallas estrechas o de poca altura. Reducir balanceo también elimina las transiciones de la interfaz; se respeta la preferencia del sistema para reducir movimiento. Al ocultar la pestaña se pausa la simulación y se intenta guardar. Si el guardado falla al salir, una confirmación permite permanecer en la partida; el modo voluntario sin guardado pide confirmar antes de perder el progreso de esa sesión. Las partidas existentes y la revisión 23 del guardado siguen siendo compatibles.

La batería de Node, la sintaxis, los shaders Mesa y el build se verifican por separado de la prueba de navegador; ver `QA.md`. Las pruebas de integración previas preparaban estados; el recorrido automatizado nuevo de RC48 empieza con `newGame()`.

## RC46 — Immersive First Person

C / X cambia de perspectiva; en primera persona clic en el escenario captura el ratón (Esc libera), stick derecho vertical mira arriba/abajo. Campo de visión vertical 65–100°, manos, linterna, armas y cabina de moto originales en pase de profundidad independiente. La linterna a pie sigue la mirada; en moto el faro sigue la dirección del vehículo. El ratón no altera la dirección de la moto. Combate conserva alcance y cono horizontal: mirar arriba/abajo no introduce puntería balística vertical. Preferencias locales y guardado revisión 23 conservados; CI y revisión visual/física pendientes.

## RC45 — Final Acceptance

Candidata de aceptación técnica, no GOLD. RC44: 256/256, 187 restauraciones y cuatro finales mediante integración; Quality, Browser y Deploy superados. RC45 refuerza el manejo de errores de exportación, añade una regresión de cámara y amplía Chromium con descargas reales y confirmación de importación en perfil aislado. Consultar [matriz actual](docs/ACCEPTANCE.md). Pendientes partida continua, hardware, mando físico, escucha, revisión visual/lingüística y derechos de reutilización comercial.

## RC44 — Definitive Experience

Sensibilidad de giro a pie (50–150 %), reducción opcional del balanceo de cámara, copias JSON locales desde el menú principal y restauración con confirmación y validación de ambos slots. El fondo de menús se limita a 15 FPS sin limitar controles ni juego. No cambia la revisión 23 ni la campaña. CI y aceptación física pendientes.

## RC43 — Cinematic Horror

Cinco custodios con partículas y acentos cromáticos dependientes de fase y estado, mayor legibilidad de los tres opcionales y motas ambientales en anclajes fijos. Material emisivo moderado, sin luces de destello ni cambios en hitboxes, avisos de daño, geometría estática o guardados. CI y revisión visual pendientes.

## RC42 — Creature Intelligence

Navegación local con destino accesible para el radio de cada criatura, replanificación de objetivo móvil, desvíos laterales deterministas y recuperación de nodos de patrulla bloqueados. Se conservan las 16 especies, 25 encuentros, percepción, daño y guardado revisión 23. Pruebas y aceptación manual pendientes.

## RC41 — Character & Combat

Poses diferenciadas para palanca, disparo y recarga, orientación geométrica del arma ligada a la mano, retroceso y recuperación visual. Las criaturas se inclinan al recibir impactos conservando normales coherentes; los custodios emiten impactos posicionales al perder salud. Daño, alcance, munición, tiempos, campaña, cámara y guardado revisión 23 conservados. CI y revisión visual/auditiva pendientes.

## RC40 — Final Quality Assurance

La política CSP limita scripts y estilos al origen propio, sin conexiones externas. Lectura de mando tolerante a API bloqueada; límite de 65.536 caracteres para guardados. Sin cambios de revisión de guardado, campaña ni gráficos. RC39 superó Quality, Browser y Pages. Consulta `docs/ACCEPTANCE.md` antes de declarar GOLD.

## RC39 — International Edition

Selecciona Español o English desde el menú principal o Ajustes en pausa. El catálogo inglés cubre los 69 objetivos, 82 documentos, introducción y cierres de capítulos, 12 señales narrativas de radio, cuatro finales, equipo, menús y mensajes de interacción. Las claves de progresión y el guardado revisión 23 no cambian. Las cadenas no catalogadas conservan el español; falta comprobar todos los recorridos ingleses, los rótulos físicos del escenario y la maquetación en navegador.

## RC38 — Beyond the Veil

Dieciséis especies y 25 patrullas fijas: El Farolero (sensibilidad inversa a la luz), La Viuda (mejor detección cuando Daniel mira hacia otro lado), La Sanguijuela (drena resistencia), El Coro (escucha distracciones más lejanas), La Polilla (rastrea la luz y agota las pilas) y El Peregrino (visión panorámica sin ventaja por agacharse). Seis notas de campo y seis suministros recuperables en rutas periféricas. Cinco jefes, 14 capítulos, 69 objetivos y cuatro finales conservados. Modelos y sonidos sintetizados originales; sin cambios en el esquema de guardado.

## RC37 — The Ancient Guardians

Tres encuentros opcionales (El Cirujano, El Abad sin Rostro y El Dios Sepultado), desbloqueados tras los capítulos IV, VI y X. Cada uno tiene dos fases, advertencias geométricas, sonido propio y una vía ritual sin gastar munición. El mapa muestra sus zonas; las notas de región indican su ubicación. Los cuatro finales originales no cambian. Revisión de guardado 23 compatible con las anteriores.

## RC36 — The Things Beneath

Cuatro especies originales nuevas: La Hilandera (ciega y auditiva), El Calcinado (blindaje frontal, vulnerable por detrás o en recuperación), La Campana (visión amplificada en Memoria y Carne) y El Desollado (detecta mejor el movimiento rápido). Diez especies, 19 encuentros fijos, cuatro nuevos sonidos y pistas integradas en documentos existentes. Sin cambios en la campaña ni en el esquema de guardado.

## RC35 — Final Acceptance

Inicio seguro de campaña: valida la nueva partida antes de reemplazar guardado y refugio, intenta restaurar el guardado previo si falla la segunda escritura y ofrece un modo explícito sin guardar. Si se pierde WebGL, detiene el bucle y silencia el audio hasta recargar. RC33 y RC34 superaron Quality, Browser y Pages. Consulta [criterios de aceptación](docs/ACCEPTANCE.md) antes de declarar GOLD.

## RC34 — Ultimate Polish

El Remendado: criatura cuadrúpeda original, sensible a la linterna, con dos patrullas fijas (accesos al sanatorio y a la cámara ancestral), sonido propio y ataque direccional. Los custodios anuncian sus pulsos con anillos progresivos. Se mantienen los cuatro finales, daños de los jefes y esquema de guardado.

## RC33 — The Final Audit

Validación previa a la escritura de cada partida y refugio, transición de motocicleta consistente y recuperación tras muerte con confirmación/cancelación. Prueba de integración desde partida nueva: interacciones reales, posiciones preparadas, 154 guardados restaurados y cuatro desenlaces. No sustituye una partida física.

## RC32 — Performance Edition

Sectores de geometría con descarte conservador de cámara y sombras, búfer dinámico reutilizable y caché de suministros. Sin cambiar geometría, calidad de shaders, campaña ni guardados.

## RC31 — Definitive Interface

Menús y ajustes navegables mediante mando estándar: cruceta o stick izquierdo, A aceptar, B volver, izquierda/derecha para controles deslizantes y listas. LB + X abre la radio. Ajustes desde pausa, texto ampliado, contraste, filtros reducidos y zona muerta persistentes. Las confirmaciones destructivas son internas y empiezan en Cancelar. Los guardados mantienen su esquema.

## RC30 — The Price of Remembering

Pistas de investigación en el diario, ocho recursos opcionales, dos nuevos refugios y bolsillo separado para los objetos esenciales. Se conservan las secuencias, las cuatro rutas de desenlace y el formato de guardado.

## RC29 — Echoes of the Forgotten

Diez motivos regionales originales sintetizados con Web Audio, variaciones por realidad y peligro, silencios, ambientes y efectos espaciales, reverberación interior y señales de los custodios. Sin recursos externos ni cambios de guardado.

## RC28 — Living Nightmare

Ataques direccionales con preparación y recuperación animadas, ritmos de búsqueda y marcha por especie, deformación visual de los custodios. Sin cambios de guardado.

## RC27 — Creatures of the Hollow

Daniel: costuras, facetas faciales y detalles de ropa. Cinco criaturas: siluetas y detalles propios; dos guardianes: raíces, caja torácica, iris y membranas. Geometría procedural original. Sin modificar ataques, hitboxes ni guardados.

## RC26 — PS1 Premium World

Piedra de mampostería irregular, humedad y desconchados, pizarra diferenciada, pavimento, suelos de tablas y cerámica, tejidos, papel y corteza; vigas y bordes de cubierta, interiores con decoración por uso. La distribución, las colisiones y los guardados se conservan.

## RC25 — Lo que queda de nosotros

Tras completar el capítulo XIII, regresa al inicio de la carretera, baja de la moto y examina la señal. Decide si dejas la memoria o la llevas contigo. Los dos custodios y la última decisión determinan el desenlace. La partida completada vuelve al epílogo al continuar. La campaña está implementada, pendiente de aceptación completa, refinamiento artístico y pruebas físicas.

## RC24 — El último recuerdo

Regresa a la calle al norte del retrato y escucha 96.3 MHz. Recupera la fotografía y la última memoria en orden. Los resultados de la Madre y el Testigo determinan cuatro variantes narrativas persistentes. El capítulo XIV y la decisión final se incorporaron en RC25.

## RC23 — Donde los dioses se pudren

Desde la piedra oeste de la Madre, sigue el nuevo sendero al santuario primordial. El Testigo alterna pulsos interiores y exteriores; durante el descanso golpea el iris o activa las piedras oeste y este. Recupera la primera memoria al norte después de resolver el encuentro.

## RC22 — La madre de las raíces

Desde el altar de las voces, sigue el nuevo sendero al norte. Lee la inscripción y activa el umbral (E). La Madre anuncia sus ataques con un círculo de raíces. Sal del área y golpea durante la recuperación, o toca las piedras este y oeste en orden para recuperar los nombres sin destruirla. El jefe cambia a fase II al llegar a la mitad de salud. La resolución persiste.

## RC21 — El corazón de la montaña
Cámara ancestral cubierta junto a Mina 17. Sigue el ramal, lee la inscripción, abre el umbral y activa piedra, raíz y corazón en ese orden. Sintoniza 103.1 MHz ante el corazón y vuelve a la Vigilia. Raíces poligonales, roca fracturada, manifestación exclusiva en La Carne y pilas. El espacio sigue en el plano horizontal del motor; no hay descenso vertical ni jefe nuevo.

## RC20 — El descenso
Mina 17 al suroeste: galería cubierta con dos ramales, soportes, raíles y maquinaria con colisión. Lee el aviso, abre la puerta, libera el freno y acciona el cabrestante. Sintoniza 96.3 MHz y vuelve a la Vigilia. Nuevo encuentro con El Oyente y dos recursos. La mina se representa en el plano horizontal del motor: sin descenso vertical ni niveles superpuestos.

## RC19 — Los que nunca nacieron
Al norte del pueblo, busca la placa y sintoniza 88.1 MHz tras completar el repetidor. En La Memoria aparece un umbral con colisión que se abre al escuchar al niño. Examina después el retrato y vuelve a la Vigilia. Si se agota la señal, regresa a la placa: los recuerdos recuperados se conservan. Se trata de una transformación localizada, no de todo el pueblo.

## RC18 — La frecuencia muerta
Repetidor de Vall Negra: torre de antenas, sala de control, generador, secuencia de dos interacciones y eco de 107.9 MHz. Requiere completar Sant Bernat, leer la orden y conservar el multímetro. Un nuevo encuentro con El Oyente y pilas. La secuencia es ficticia, no un procedimiento eléctrico real.

## RC17 — El evangelio de la carne
Sant Bernat: biblioteca y nave románica conectadas mediante sendero, claustro parcial, rito de sello y relicario, otro Sacristán, dos recursos y cinco objetivos. La radio de 91.7 MHz exige completar el pantano, leer la inscripción y la antífona y resolver el rito. No incluye una especie nueva ni dependencias monásticas adicionales.

## RC16 — Bajo el agua negra
Embalse al este de Vall Negra, orilla y pasarela de madera, agua no transitable, dos compuertas secuenciales, una campana sumergida, El Hundido (encuentro de orilla), dos recursos y cinco objetivos. La radio requiere completar el sanatorio, leer los cuatro indicios y activar ambas compuertas; 103.1 MHz revela La Carne. No hay natación, inmersión, simulación hidráulica ni interiores inundados.

## RC15 — Los pacientes de nadie
Dos pabellones del sanatorio de Santa Llúcia conectados por carretera, mobiliario clínico, un encuentro adicional con El Oyente, dos recursos y refugio. El registro del paciente 17 identifica la cinta; tras los capítulos I–III y tres indicios, la señal de 96.3 MHz permite concluir el capítulo IV. La siguiente región es el pantano. No incluye sótanos ni especie nueva.

### Publicación web
[GitHub Pages](https://ivan7800.github.io/Where-gods-rot/). Si aparece 404, habilitar en [Settings → Pages](https://github.com/ivan7800/Where-gods-rot/settings/pages) la fuente **GitHub Actions**. La ejecución RC14 47060621741 superó quality y browser, pero configure-pages falló porque no encontró un sitio Pages configurado. RC15: ejecución 47062272101 completó quality, browser y deploy. No se debe omitir el control de calidad para publicar.

## Ejecutar
Windows: descomprime el ZIP, abre `START-WINDOWS.bat` y visita http://127.0.0.1:8080. Requiere Python 3 y un navegador compatible con WebGL2. Linux: `sh start-linux.sh`. También `npm run serve` si Python está disponible. No abrir index.html mediante file:// (módulos ES).

WASD/arriba-abajo: caminar; flechas izquierda/derecha: girar; Mayús: correr; E: investigar; F: puertas; L: linterna; C: cámara; Escape: pausa. Mando durante partida: stick izquierdo, stick derecho horizontal, LB correr, A investigar, RB puertas, Y linterna, X cámara, Start pausa. Desde RC31, el menú principal y los paneles admiten navegación por cruceta o stick, A/B; el selector de archivos de importación depende del navegador/sistema. No se ha verificado mando físico.

El capítulo I enlaza indicios de carretera, casa familiar, bosque, rectoría e iglesia con la radio y el cuadro de servicio. El HUD indica el siguiente objetivo pendiente; los indicios descubiertos fuera de orden cuentan. El progreso se guarda localmente con una clave nueva, no compatible con AFTERLIGHT. Para reiniciar, Nueva partida solicita confirmación si existe guardado.

## Dirección artística RC02
PS1 Premium (480 líneas) por defecto, PS1 clásico (240), retro limpio (720) y CRT (480). Preferencia guardada aparte de la partida. Materiales originales procedurales por superficie, farolas cálidas, niebla por altura y sombras de linterna del mundo estático mediante mapa de profundidad 1024². Las capturas de `docs/previews/` se renderizaron con Mesa GLES y las mallas/shaders reales, no son capturas de navegador. Para reproducirlas: `pip install pillow` y `python tools/render-preview.py docs/previews` en Linux con EGL/Mesa.

## Protagonista RC03
Modelo original de 1.703 triángulos, construido por superficies facetadas con colores locales, rostro, chaqueta, bolsillos, cremallera, bolsa de herramientas, botas y linterna. Piernas articuladas por cinemática inversa de dos segmentos; desplazamiento hacia delante, atrás y lateral, carrera, respiración en reposo y gesto de investigación. El haz sigue la posición real de la lente, y el brazo cambia gradualmente de postura. La cámara elevada sobre el hombro examina el recorrido completo hasta el jugador, se retrae inmediatamente ante obstáculos y recupera distancia gradualmente. Si no cabe, usa una vista próxima a primera persona sin dibujar el cuerpo. Los guardados RC01/02 siguen siendo compatibles: el estado de animación es transitorio. Las vistas de Daniel de `docs/previews/` son renderizados GLES con cámaras de inspección, no capturas del navegador.

## Arquitectura
Sin dependencias JS ni recursos remotos. `src/engine` conserva 10 módulos independientes de AFTERLIGHT RC45. La locomoción, arquitectura y el ciclo de pies de rig.js están conectados al runtime; la navegación local se usa en las criaturas y NPC; drivetrain y traction se conectan en RC04; los otros módulos se reservan para integración posterior. El mundo, renderizador WebGL2, narrativa, estado, UI y guardado de WGR son nuevos. No se ha portado el renderizador PBR original ni su mapa o campaña.

## Pruebas y publicación
`npm test` con Node 18+. `python tools/build-site.py site` (directorio vacío). En Linux con EGL/Mesa: `python tools/check-shaders.py`. Para navegador: `pip install playwright`, `python -m playwright install chromium`, iniciar servidor y ejecutar `python tools/browser-smoke.py`. GitHub Pages: crear repositorio independiente, subir archivos, configurar Settings > Pages > Source: GitHub Actions. El workflow exige quality y browser antes de desplegar.

Ver QA.md, CHANGELOG.md, docs/ROADMAP.md y docs/PROVENANCE.md. El nombre comercial aún no ha sido comprobado jurídicamente.

## RC04 — The Old Forest
Área jugable de 152 × 162 m (límites rectangulares, no superficie de campaña final). 442 árboles; cuatro ramales trazados a mano (unos 203 m en total), gasolinera, cruz del bosque, oratorio y mirador con cuatro hallazgos opcionales. Se preserva el objetivo principal de cuatro indicios. Los edificios de RC04 son exteriores; los interiores se abordarán en RC06.

La motocicleta espera en el arcén cerca del inicio. Acércate y pulsa B (teclado o mando); W/S o stick adelante/atrás aceleran/frenan, flechas o stick giran. B desmonta únicamente con la moto casi parada y si hay espacio libre. E/A investiga a pie. El indicador muestra velocidad, marcha y superficie. Reutiliza drivetrain.js y traction.js de AFTERLIGHT, con marchas automáticas, adherencia, suspensión y colisión por pasos cortos. Modelo original de 1.074 triángulos, piloto sentado, inclinación, ruedas y faro. Física arcade, no simulación real; sin combustible consumible, audio del motor ni daños todavía. La moto se guarda en su posición, con restauración detenida. Los guardados antiguos reciben una motocicleta nueva y, si un nuevo objeto ocupa su posición, se reubican cerca. El esquema original sigue en versión 1. Las decoraciones dispersas son deterministas; topología y puntos de interés son manuales.

## RC05 — Vall Negra
El pueblo se amplía con cinco edificios originales (Queviures, Bar del Pont, Ajuntament, granero y rectoría), plaza con fuente y bancos, cementerio visitable con diez sepulturas y entrada abierta, dos vehículos de época y seis nuevos indicios narrativos opcionales. El prólogo conserva los cuatro indicios principales y las cuatro pistas de RC04: 14 investigaciones en total. Las rutas pavimentadas se trazan a mano; seis farolas aportan iluminación cálida (tres nuevas). Material de adoquín irregular con musgo, rótulos propios y fachadas diferenciadas. Se despeja el casco urbano: 349 árboles en el mundo frente a 442 de RC04. La extensión del área jugable no cambia. Los modelos y materiales son procedurales artesanales en código, no modelos UV pintados a mano.

La clave de guardado y esquema 1 se conservan; RC05 añade worldRevision:5. Las partidas RC01–04 sin revisión se reubican cerca si una construcción de RC05 ocupa la posición previa, tanto a pie como en moto (aparcada o montada). Un guardado de RC05 con posición inválida se rechaza. Los interiores siguen cerrados. No hay NPC, criaturas, audio, combate ni campaña completa. Las pruebas de navegador y hardware físico siguen pendientes; ver QA.md.

## RC06 — Behind Closed Doors
Siete plantas bajas explorables sin carga ni teletransporte: casas de los Vilar y de la maestra, iglesia, gasolinera, Queviures, Bar del Pont y rectoría. F/RB abre o cierra la hoja deslizante de la puerta próxima; E/A lee la pista. Los interiores tienen paredes y muebles sólidos, luz local, niebla reducida y siete nuevos hallazgos (21 investigaciones en total, 4 principales y 17 opcionales). Las puertas cambian instantáneamente y se incluyen en el mapa de sombras; no hay animación de giro. La moto permanece fuera. Las plantas altas y otros edificios no están habilitados. Los guardados RC01–05 válidos migran a revisión 6 con puertas cerradas; la posición interior y las puertas se conservan a partir de RC06. Los muebles son geometría original simplificada; todavía no son assets de acabado premium, y algunas superficies presentan aliasing de sombras/texturas. No hay combate ni audio aún.

## Supervivencia RC07
Q recoge objetos cercanos, I abre la bolsa, J el diario, M el mapa, G guarda un refugio. En mando: cruceta arriba recoge, abajo guarda refugio, izquierda diario, derecha mapa, View abre bolsa; cruceta y A/B navegan paneles. Ocho espacios de inventario por unidad, límites por tipo. Daniel empieza con multímetro y pilas de repuesto. Nueve objetos colocados a mano (4 pares de pilas, 2 botiquines, 2 cantimploras, 1 llave). Los objetos recogidos desaparecen y no reaparecen al cargar. La linterna consume una carga cada 15 minutos de simulación encendida a pie; el faro de la moto no consume pilas. La carrera consume resistencia si hay desplazamiento real; recupera al caminar o descansar. Botiquín +45 salud, cantimplora +60 resistencia; no se desperdician al máximo. Salud preparada para combate pero todavía no hay amenazas que causen daño ni flujo de muerte. Llave y multímetro reservados para puzles posteriores.

El diario conserva los 21 indicios ya disponibles, el mapa representa carreteras, edificios, posición y moto a partir de las coordenadas del mundo. Tres refugios (arcén, casa de los Vilar, gasolinera): G guarda una copia independiente; Recuperar refugio en menú pide confirmación antes de sustituir el progreso normal. Se mantiene el guardado manual y automático anterior. RC06 y anteriores migran a los valores iniciales de supervivencia.

Pruebas: 57/57 Node, dos shaders compilados, 27 renderizados GLES, build 22 módulos. Chromium bloqueado por política; no hay captura real del inventario ni verificación física de mando. La interfaz es funcional en código, pendiente de validar en navegador. No se acredita 9,5/10.

## RC08 — The Forgotten Ones
Cinco encuentros colocados a mano: dos Desrecordados (carretera y bar), dos Enraizados (bosque y oratorio) y el Sacristán (exterior de la iglesia). Patrullas cíclicas, visión direccional y línea de visión, ruido de paso/carrera/moto simulado, memoria de última posición, búsqueda y navegación local A* heredada. Los Desrecordados se inmovilizan al ser observados; los Enraizados tienen audición y velocidad superiores; el Sacristán retiene el objetivo durante más tiempo. Ataques con preparación (0,8–1,25 s), daño y recuperación. Muros, puertas y cuerpos bloquean el desplazamiento; se impide mover puertas sobre criaturas. La percepción acústica es una aproximación, no audio real; el observador se calcula según orientación de Daniel, no profundidad real de la cámara. No hay armas todavía. Evita las amenazas corriendo, rompiendo contacto visual o cerrando puertas.

Al morir, aparece una pantalla con recuperación explícita del último refugio o regreso al menú; no se sobrescribe el guardado con salud cero. Los guardados RC01–07 siguen siendo compatibles y el esquema RC07 se mantiene: los enemigos y su memoria son transitorios y vuelven a sus posiciones iniciales al cargar. El progreso del protagonista se conserva. Los refugios no ofrecen inmunidad automática; deben usarse antes de una persecución. Los modelos y animaciones geométricas originales tienen materiales específicos de tejido, corteza y piel, pero son una primera iteración, no activos artísticos definitivos. Las criaturas no proyectan sombras dinámicas propias en el mapa de sombras estático; no hay audio, armas, muerte de enemigos ni sigilo avanzado.

QA: 66/66 Node, dos programas de shaders compilados, 30 vistas GLES, build 24 módulos. Chromium bloqueado por política; recuperación y UI de muerte sin verificación interactiva. No se acredita 9,5/10.

## RC09 — Fight or Hide
Recoge la palanca junto al arcén y el revólver en la gasolinera. Hay tres cartuchos individuales y dos piedras adicionales repartidos manualmente. Selecciona un arma en la bolsa para equiparla o guardarla. Espacio / RT: ataque; R / L3: recargar un cartucho; Ctrl / LT: agacharse o levantarse; T / R3: lanzar una piedra si hay espacio. El ataque se resuelve mediante orientación, alcance y línea de visión, con tiempo de recuperación; los impactos interrumpen brevemente a las criaturas, que tienen salud individual. Las derrotadas quedan tendidas y no bloquean la navegación. No hay disparos a través de muros ni munición infinita.

Agacharse reduce velocidad, ruido y altura del modelo/cámara. Apagar la linterna estando agachado reduce el alcance visual de las criaturas; el contacto cercano sigue siendo peligroso. El ruido de piedras y ataques es un evento de simulación para la IA, no sonido audible. Las piedras se consumen y desvían la búsqueda cuando no se ha localizado al jugador. La colisión y la visibilidad de las puertas se mantienen. No hay todavía escondites interactivos dedicados.

Guardados: worldRevision 8 conserva equipamiento, cartuchos cargados y heridas/muerte y posición de los enemigos heridos o derrotados. Las patrullas intactas y los estados de búsqueda se reinician al cargar. Los guardados RC01–08 migran; se mantiene la clave anterior. Las posturas, ruido y enfriamiento son transitorios. Los modelos de armas y las poses son originales pero geométricos y provisionales; no hay apuntado libre, animación de recarga completa, sonido audible ni sombras dinámicas de los actores. El inventario sigue teniendo ocho espacios.

QA: 75/75 pruebas Node, 33 renderizados GLES, shaders 2/2, build 25 módulos. Chromium bloqueado antes de cargar la página por política del entorno. No se acredita prueba interactiva, rendimiento físico o nota artística final.

## RC10 — Radio y realidades
U o botón Radio del HUD abre el receptor; cinco frecuencias, dos ecos, interferencia y retorno automático. Investiga la cruz del bosque y el libro de difuntos para conocer sus frecuencias. Para la segunda señal, recoge la llave en la rectoría, lee el aviso de mantenimiento y diario del rector, y calibra el cuadro ficticio con la hora de la orden. El multímetro inicial es obligatorio. La activación genera ruido para la IA. La Memoria y La Carne cambian la iluminación, niebla y añaden geometría espectral no sólida; no hay todavía mapas alternativos ni rutas desbloqueadas. Los ecos se muestran como texto y no tienen voz ni audio. Guardado revisión 9, compatible con RC09 y anteriores.

## Audio RC11
Web Audio sintetizado original: cuatro frases armónicas de 12 segundos, cinco voces, tensión por peligro y estado paranormal, viento, motor, estática, pasos según terreno y efectos de combate/interacción. Paneo estéreo relativo al jugador, caída por distancia y filtrado por obstáculos para efectos puntuales. Música 25 %, efectos 45 %, silencio configurable en el menú, preferencias locales independientes del guardado. Requiere interacción para desbloquear audio. Sin voces grabadas ni reverberación física; mezcla y calidad auditiva pendientes de escucha real.

## RC12 y RC13 — Campaña
El capítulo I ofrece 13 objetivos y la transición narrativa a Los ausentes. El capítulo II añade seis objetivos: buzón del camino, carta de Mercè en Can Roure, pozo, cuaderno de Cal Freixe, eco a 107.9 MHz y regreso a Vigilia. Las dos masías son accesibles por rutas diseñadas a mano al norte de Vall Negra, sin teletransporte. El mapa se amplía de 24.624 a 31.920 m² de superficie delimitada. Hay 9 interiores, 25 indicios, 7 encuentros de las 3 especies existentes, 19 objetos recogibles y 4 refugios. Se añaden 83 árboles al sector norte y se simplifica la geometría de todos los árboles para preservar el presupuesto de 100.000 triángulos estáticos (99.584 medidos).

El progreso de campaña queda persistido en la revisión 10 del guardado y se deriva de las evidencias anteriores al migrar. Los cambios de realidad ya no invalidan capítulos cerrados. Los encuentros y la exploración anticipada son libres; no se exige combatir. El capítulo II termina con texto narrativo, no una cinemática. Las voces se presentan por escrito. Los modelos de masías y la vegetación son originales pero todavía provisionales. Pruebas: 103/103 Node, 40 renderizados Mesa GLES, shaders 2/2, build 29 módulos. Chromium bloqueado por política; sin partida completa ni publicación en GitHub.

## RC14 — La voz entre los árboles
El tercer capítulo incorpora cinco objetivos, dos senderos rituales, cinco lugares de investigación y nueve elementos de ruinas con colisiones. El puzle exige leer la inscripción, activar raíz, hueso y campana en orden y usar la radio a 88.1 MHz en el altar. Los errores reinician los signos y generan ruido. El Oyente es ciego y se guía por sonidos. Dos recursos nuevos. Revisión 11 de guardados, con migración desde RC13. 109 pruebas Node y build de 30 módulos; navegador pendiente.
