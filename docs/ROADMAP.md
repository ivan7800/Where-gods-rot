# Biblia viva y plan de calidad
Título comercial WHERE GODS ROT. Repositorio oficial: https://github.com/ivan7800/Where-gods-rot (main). Motor 404 Horror Engine, basado parcialmente en tecnología AFTERLIGHT. Estética PS1 Premium: low poly trabajado, texturas artesanales, iluminación moderna, efectos retro opcionales. Terror rural, psicológico, corporal y cósmico. Pirineo catalán ficticio, noviembre de 1996. Daniel Vilar busca a su hermano desaparecido hace 17 años. Tres estados: Vigilia, Memoria y Carne. Radio como herramienta y riesgo. Mundo diseñado a mano, no procedural en su estructura de campaña.

Objetivos de producción (no implementados): 14 capítulos, 10 regiones, 16 tipos de enemigos, 5 jefes, 4 finales, 12–16 h, español/inglés, PC/navegador y mando/Steam Deck. Objetivo de calidad 9,5/10, no calificación obtenida.

| RC | Entrega | Criterio de aceptación |
|---|---|---|
| 01 | The Arrival | base aislada, prólogo exploratorio, guardado, pruebas lógica y shader |
| 02 | PS1 Premium | texturas originales, materiales, iluminación y modos retro; capturas reales |
| 03 | Daniel | protagonista modelado y animado, cámara estable |
| 04 | Bosque y carreteras | topología artesanal, límites y navegación, motocicleta integrada |
| 05 | Vall Negra | pueblo identificable, edificios diferenciados |
| 06 | Interiores | puertas, mobiliario, colisiones y transiciones |
| 07 | Supervivencia | linterna, inventario, recursos, guardado seguro |
| 08 | Criaturas | IA por especie, animación y pruebas de persecución |
| 09 | Combate y sigilo | impactos, daño, ruido y equilibrio |
| 10 | Radio y realidades | cambios de mundo coherentes, pistas, guardado |
| 11 | Audio | ambiente posicional y música original, revisión auditiva |
| 12 | Capítulo I | recorrido de principio a fin, 30–60 min objetivo |
| 13 | Los ausentes | capítulo II, masías del norte, campaña persistente; implementado en lógica |
| 14 | La voz entre los árboles | capítulo III, bosque profundo y nuevos encuentros |
| 15+ | Campaña | capítulos IV–XIV, 10 regiones, jefes, 4 finales; varias RC |
| Final | QA | partida completa, regresiones, rendimiento físico, revisión artística, accesibilidad, licencias |

## Criterios para valorar 9,5
No otorgar nota por cantidad de sistemas. Evaluar con evidencia: dirección visual 20%, atmósfera/audio 15%, jugabilidad/controles 20%, narrativa 15%, diseño de mundo 15%, estabilidad/rendimiento 15%. Objetivo ponderado 9,5/10; ningún bloqueo P0/P1 conocido, finales comprobados, mando físico y GPU real, evaluación humana. Mantener separación entre evidencia automatizada y valoración subjetiva. No declarar 1.0 sin cerrar las verificaciones críticas.

## Estado RC05
RC01–05 implementadas como prólogo técnico. RC05: cinco edificios nuevos, plaza, cementerio y seis pistas opcionales; ver QA. Próxima RC06: arquitectura e interiores navegables, puertas, mobiliario, transiciones y colisiones. Las verificaciones de navegador/hardware y la evaluación artística siguen abiertas.

## Estado RC06
RC01–06 implementadas como prólogo técnico. Siete interiores, puertas, 21 investigaciones y persistencia de estado. Próxima RC07: inventario y supervivencia (recursos, batería, salud, guardado seguro). Mantener pruebas de migración, acceso interior y motocicleta. Se mantiene objetivo artístico 9,5, no alcanzado ni verificado.

## Estado RC07
RC01–07 implementadas como prólogo técnico. Inventario, pilas, resistencia, salud, diario, mapa y refugios; nueve recogibles persistentes. Salud aún sin daño ambiental o enemigos; llave y multímetro pendientes de puzles. Próxima RC08: criaturas originales, animación y comportamientos propios de percepción y persecución, navegación y refugios. Validación gráfica interactiva y hardware pendientes.

## Estado RC08
RC01–08 implementadas como prólogo técnico. Tres especies, cinco encuentros, daño, muerte y refugio. Animaciones y mallas iniciales; no combate ofensivo ni audio. Próxima RC09: combate, sigilo, recursos y equilibrio; evaluación interactiva y refinamiento artístico pendientes.

## Estado RC09
Combate básico funcional en simulación: dos armas, siete recursos nuevos, sigilo por postura/ruido/linterna y distracción. Heridas y muertes persisten. Próxima RC10: radio paranormal, estados de realidad y puzles eléctricos con llave y multímetro; preservar pruebas. QA interactiva y refinamiento artístico pendientes.

RC14: capítulo III, senderos rituales, El Oyente y puzle de tres signos implementados en lógica. Siguiente: capítulo IV, sanatorio.

## Estado RC35
Campaña I–XIV, 69 objetivos y cuatro finales implementados. Seis especies, 15 encuentros fijos, dos custodios, 16 interiores, diez motivos musicales regionales. RC33 y RC34: Quality, Browser y Pages correctos. RC35: endurecimiento de inicio de campaña y pérdida de contexto. Ver ACCEPTANCE.md para los criterios pendientes. Los objetivos de 16 especies, cinco jefes, 12–16 h e inglés no están alcanzados o acreditados; no se reducen silenciosamente para declarar GOLD.

## Estado RC36
Diez especies y 19 encuentros; dos jefes, 14 capítulos y cuatro desenlaces conservados. Restan seis especies y tres jefes para la propuesta inicial, inglés y aceptación física.

## Estado RC38
Dieciséis especies, 25 encuentros fijos, cinco jefes, 82 indicios y 45 suministros. Se alcanzan las cantidades previstas de especies y jefes, sin cambiar 14 capítulos, 69 objetivos ni cuatro desenlaces. Sigue pendiente inglés, duración real, prueba física, derechos de componentes reutilizados y aceptación artística.

## RC39 — International Edition
Español e inglés seleccionables; traducción del contenido narrativo principal y presentación. Catálogo con retorno al español para mensajes no catalogados, señalización diegética conservada. Validación de ambos idiomas pendiente de navegador y recorrido real.

## RC45 — Final Acceptance
Alcance cuantitativo completo: 14 capítulos, 69 objetivos, 16 especies, cinco jefes, cuatro finales, diez motivos musicales, dos idiomas seleccionables. RC44 verificado en CI con 256 pruebas; RC45 candidata de cierre técnico, no GOLD. La aceptación física y comercial queda registrada en ACCEPTANCE.md. No se añade contenido para inflar las cifras.
