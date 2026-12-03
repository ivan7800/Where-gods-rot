# Procedencia y alcance
Fuente aportada por el propietario: AFTERLIGHT-404-main.zip, package.json 1.0.0-rc.45; comentario ZIP 3a35c47884eb1135c194f3d6f81f016230067cb3. No se consultó ni modificó GitHub. El ZIP de origen no fue modificado.

Módulos copiados sin modificar: pedestrian, navigation, architecture, lighting, visibility, world-index, drivetrain, traction, rig, skinning. El runtime usa pedestrian y architecture; navigation tiene prueba aislada; los otros siete quedan reservados. Los scripts de servidor, build y comprobación EGL proceden de la misma fuente; el de EGL se adaptó a los shaders nuevos. No se incluyen modelos GLB, mapas, música ni campañas de AFTERLIGHT. Geometría y materiales de WGR se generan localmente por código; no se descargaron activos. Los detalles de fachada y cubierta vienen de architecture.js. El ZIP original no contiene LICENSE en raíz; confirmar derechos de reutilización y licencia elegida antes de una publicación comercial. No se impone una licencia nueva al código heredado.

RC02: materiales procedurales, geometría adicional, paleta y letras de píxeles originales implementadas en src/art.js, src/mesh.js y src/render.js. Ajuste de tejados en módulo heredado. Sin imágenes, fuentes o recursos externos incorporados.

RC03: src/daniel.js implementa geometría original y articulación mediante cinemática inversa propia; reutiliza footCycle de rig.js. Colores por faceta y detalles geométricos, sin texturas UV externas ni modelos importados.

RC04: drivetrain.js y traction.js se usan sin modificar; src/bike.js aporta la integración arcade. Las rutas, localizaciones y modelo de motocicleta son originales y se construyen por código. No se descargan ni incorporan recursos externos.
