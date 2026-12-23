# PROGRESS.md — Bitácora de traspaso entre agentes

Lee este archivo al empezar. Al terminar, agrega una entrada **al principio** con este formato:

```
## AAAA-MM-DD — <agente> (Claude Code / Gemini)
**Hecho:** …
**Archivos cambiados:** …
**Pendiente o sin verificar:** …
**Sigue:** …
**¿Requiere republicar el artifact?** sí/no
```

---

## 2026-12-23 — Claude Code (banco equilibrado por longitud)
**Hecho:** se reescribieron 1101 opciones (394 preguntas y 40 ítems de juicio situacional) para que la correcta no se reconozca por su tamaño.
- Solo cambió el texto de `o`. Enunciados, justificaciones, fuentes, ids, orden y respuesta correcta (`o[0]`) son los mismos, así que el historial se conserva.
- Medido en renglones de celular: elegir siempre la opción más larga acierta el 27 % (antes 70 %; al azar, 25 %). En juicio situacional, 35 % (antes 99 %; al azar, 33 %).

**Verificado:** comparación con los datos originales (0 diferencias fuera de `o`), `node --check`, validación de datos y un simulacro de 130 preguntas a 375 px sin errores ni desbordamiento.

**Archivos cambiados:** `academia/data/` → `q_m9.js`, `q_u_m9.js`, `q_m9c.js`, `q_m1a.js`, `q_m1b.js`, `q_m1d.js`, `q_u_m1.js`, `q_m6.js`, `q_m11_12.js`, `m13.js`; `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- Las palabras absolutas («solo», «siempre», «nunca») siguen delatando algo: están en el 13 % de las opciones falsas y en el 1 % de las correctas.

**Sigue:** Módulos 8 y 10.

**Publicado:** artifact republicado (los 10 archivos de datos), versión `1798067343-ddfb`.

**¿Requiere republicar el artifact?** No (ya se republicó).

## 2026-12-23 — Claude Code (corrección de los siete fallos del código)
**Hecho** (fallos 1 y 3 a 8 de la entrada siguiente):
- **Sincronización:** `syncRemote` lee la cuenta antes de escribir, combina con `mergeState` y no escribe si no hay cambios. Al volver a la pestaña trae lo del otro equipo. Reintenta a los 30 s si falla. Borrar o importar marca `gen`, para que otro equipo no reviva lo borrado.
- **Simulacros:** 70 % situacionales (`SIT_SHARE`) y primero las menos respondidas. En la simulación, 10 simulacros de 90 recorren las 381 preguntas; los bloques de caso siguen juntos.
- **Repasar fallos:** abre los del examen que se está viendo (máximo 30). El repaso general toma primero los más vencidos.
- **Repaso espaciado:** acertar antes de la fecha ya no alarga el intervalo.
- **Tutor:** ya no se bloquea al salir de la vista ni con «Nueva conversación».
- **Duración:** cuenta solo el tiempo con el examen abierto y visible (`active.spent`). El cronómetro de los exámenes con tiempo sigue igual.
- **Lección 9.6:** su evaluación no cuenta en el nivel, el promedio, la gráfica ni la estimación.

**Verificado** en una copia aislada con cuenta simulada, más 63 rutas a 375 y 1200 px sin errores ni desbordamiento.

**Archivos cambiados:** `academia/app.js`, `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- La sincronización no se probó dentro de claude.ai con la cuenta real.
- El tiempo de estudio del mismo día en dos equipos toma el mayor, no la suma.
- Sigue el sesgo del banco (fallo 2): la opción correcta es la más larga en el 76 % de las preguntas.

**Sigue:** equilibrar la longitud de las opciones sin cambiar ids ni orden.

**Publicado:** artifact republicado (solo `app.js`), versión `1798066703-8a45`. Hay que cerrar las pestañas abiertas antes de esa versión: siguen con el código anterior.

**¿Requiere republicar el artifact?** No (ya se republicó).

---

## 2026-12-23 — Claude Code (revisión del código y del banco, sin cambios en la app)
**Hecho:** revisión completa de `app.js`, validación de datos y prueba de las 62 rutas a 375 y 1200 px (sin desbordamiento ni errores de consola al navegar). La lógica se probó en una copia aislada con cuenta simulada. Nada de lo siguiente está corregido:
1. **Sincronización: puede borrar progreso** (reproducido). `boot()` pinta antes de leer la cuenta; si se abre directo en una lección nueva, `touch()` marca el estado viejo como el más reciente y sobrescribe el remoto. También al ocultar una pestaña vieja: `visibilitychange` guarda aunque no haya cambios.
2. **Banco: la opción correcta es la más larga en 301 de 394 preguntas (76 %)**, y mide en promedio el doble que las otras. En juicio situacional pasa en 40 de 40.
3. **Simulacros:** `pickFunctional` solo recurre a no situacionales si faltan situacionales; por eso usa 187 de las 381 preguntas y repite cerca de 44 de 90 entre dos simulacros.
4. **«Repasar fallos»** desde un resultado abre los fallos vencidos de antes, no los de ese examen; además baraja antes de cortar a 15.
5. **Tutor:** si se sale de la vista o se pulsa «Nueva conversación» mientras responde, queda bloqueado hasta recargar (`tutorBusy`).
6. **Repaso:** acertar una pregunta el mismo día en que se falló alarga el intervalo a 3 días.
7. **Duración:** un examen retomado días después suma el tiempo en pausa.
8. **Lección 9.6 (informativa):** su evaluación sí cuenta en el nivel y en el promedio de exámenes.

**Archivos cambiados:** `PROGRESS.md`.

**Sigue:** decidir con el usuario qué se corrige y qué mejoras de aprendizaje se hacen.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-20 — Claude Code (tutor por voz para un proyecto de claude.ai)
**Hecho:**
- Carpeta nueva `tutor_voz/`, con la misma estructura que el tutor por voz de la DIAN que el usuario usaba manejando (prompt que él aportó): rol, reglas de seguridad y de voz, formato de preguntas (caso A/B/C, directa, verdadero o falso), retroalimentación de 40 s con fuente y regla para recordar, 12 ejes con sus conceptos clave, comandos de voz y cierre.
- Personalizado con el diagnóstico (los datos personales van solo en `mi_diagnostico.md`): «Mezcla» con cuatro de cada diez preguntas de seguridad, dos de contratación y proyectos, tres del núcleo general y una de infraestructura o competencias; en seguridad sin lo básico, en derecho y gestión desde cero.
- `exportar.js` genera `conocimiento_pgn.md` (36 lecciones y 66 preguntas orales, 310 KB) y `mi_diagnostico.md` (no versionado, en `.gitignore`).
- Los datos dudosos de «Por verificar» van como regla en las instrucciones: el tutor no los pregunta como seguros.

**Archivos cambiados:** `tutor_voz/` (nuevo), `.gitignore`, `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:** no se probó el proyecto en claude.ai (eso lo monta el usuario). Ejes 7, 8 y 11 usan conocimiento general donde no hay lecciones. No está la Res. 133 de 2026 entre los archivos con ese nombre.

**Sigue:** volver a correr `node tutor_voz/exportar.js` cada vez que se agreguen lecciones o preguntas orales, y subir de nuevo `conocimiento_pgn.md` al proyecto.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-20 — Claude Code (vista «Mi diagnóstico»)
**Hecho:**
- Vista nueva **Mi diagnóstico** (`#diagnostico`, segunda en el menú). Importa el perfil que genera el Observatorio del Mérito (`scripts/28_perfil_estudio.ps1` → `reportes/perfil_estudio_PGN-ASESOR.json`, esquema `perfil_estudio 1.0`) y muestra:
  - meta en conocimientos (editable; por defecto la del perfil, 80), estimación actual (promedio de las últimas 3 evaluaciones de 20+ preguntas), brecha, admitidos por vacante y días para la prueba;
  - lo que dicen los concursos anteriores (cuello de botella, veces cerca del corte, notas con que ganó, tendencia, competencia, operador, inasistencias);
  - reparto sugerido del tiempo por módulo según la brecha entre el dominio y la meta (M13 al 5 % si la comportamental es su fuerte). **No cambia los pesos de `meta.js`**;
  - simulador de puntaje final con la comportamental del historial y los antecedentes guardados;
  - gráfica e historial de concursos;
  - alerta si la estimación baja de la nota más baja con que ganó un 1.er puesto (sale del perfil privado).
- Estado nuevo en `blank()`: `perfil` (null) y `diag: {meta, A}`. **El perfil solo vive en el progreso privado** (localStorage y la base de datos por usuario); nunca va en `data/*.js`, porque el artifact es público.
- Tablero: aviso con la meta y la estimación cuando hay perfil. Resultado de examen: usa los antecedentes de `diag.A` (antes, 60 fijo). `chartLine` acepta la línea y la etiqueta de la meta.
- Verificado en el navegador (escritorio y 375 px, sin desbordamiento ni errores de consola): importar, persistir tras recargar, cambiar la meta, estimación con exámenes de prueba (luego borrados).

**Archivos cambiados:** `academia/app.js`, `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:** no se probó dentro de claude.ai (guardado remoto del perfil).

**Publicado:** artifact republicado (solo `app.js`), versión `1797779468-8880`.

**Sigue:** cuando la Universidad de Antioquia publique los ejes, cruzarlos con el reparto del tiempo.

**¿Requiere republicar el artifact?** No (ya se republicó).

---

## 2026-12-14 — Claude Code (lección 9.11, resto del Código General Disciplinario)
**Hecho:**
- Se mapeó todo el Código (Ley 1952 de 2019, modificada por la Ley 2094 de 2021) frente a lo ya cubierto en las lecciones 9.9 y 9.10.
- **Lección nueva 9.11** (al final de `data/m9c.js`) con lo que faltaba:
  - principios rectores (arts. 4-22, incluida la cláusula de exclusión del art. 21);
  - causales de exclusión de responsabilidad (art. 31) y renuncia a la prescripción (art. 34);
  - deberes y prohibiciones pertinentes para TI (arts. 38 y 39; docencia de máximo 5 horas semanales dentro de la jornada);
  - catálogo de faltas gravísimas (arts. 52-65, con detalle de los arts. 54, 55, 60 y 61);
  - particulares (arts. 69-74);
  - impedimentos y recusaciones, sujetos procesales (el quejoso no lo es), derechos del disciplinado, pruebas, confesión (reduce la sanción hasta la mitad o un tercio), nulidades, revocatoria directa y quejas temerarias.
- **19 preguntas nuevas** de la 9.11, al final de `q_m9c.js`.
- `app.js`: la clase larga del modo carro del M9 queda en tres partes: `[[0,4],[4,8],[8,11]]`.
- Se republicó el artifact: versión `1797303618-d7dc`.

**Archivos cambiados:** `academia/app.js`, `academia/data/m9c.js`, `academia/data/q_m9c.js`, `AGENTS.md`, `PROGRESS.md`.

**Pendiente:**
- Podcast y preguntas orales de las lecciones 9.9 a 9.11.
- No se cubrió el régimen de notarios ni el de funcionarios judiciales (arts. 75-82 y 239-262): poco pertinente para el cargo.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-14 — Claude Code (inhabilidades, notificaciones, ISO 27001 y MSPI)
**Hecho:**
- El usuario subió a `Recursos estudio/` la Ley 80 de 1993, la Ley 1474 de 2011, la Ley 1437 de 2011 y la carpeta `iso27001 y mspi/`, que incluye la UNE-EN ISO/IEC 27001:2022, el Documento Maestro del MSPI v5, las resoluciones 500 de 2021, 746 de 2022 y 2277 de 2025, el Decreto 612 de 2018, los Lineamientos de Gestión de Incidentes v5 y la Circular Única de la SIC.
- **Lección nueva 9.10** (al final de `data/m9c.js`): inhabilidades, incompatibilidades y conflicto de intereses (Constitución arts. 122 y 127-129, DL 262 arts. 85-86, Ley 1952 arts. 40-45 y 56, Ley 80 arts. 8-10, Ley 1474 art. 4), sanciones (arts. 48-50), notificaciones (arts. 120-129) y recursos (arts. 130-138), comparados con el CPACA (arts. 66-76).
  - Dato clave verificado: el art. 3 de la Ley 1474 (2 años para asesorar a la entidad tras el retiro) fue derogado por el art. 265 de la Ley 1952. Hoy rige 1 año (Ley 1952, art. 56 num. 4).
- **19 preguntas de la 9.10**, al final de `q_m9c.js`.
- **19 preguntas de ISO 27001 y MSPI** (`data/q_m1d.js`, nuevo, después de `q_m9c.js`), para las lecciones 1.1, 1.2 y 1.8.
- **Correcciones en el M1:**
  - `m1a.js`, lección 1.2: en el MSPI v5 la tercera fase se llama **operación**, no «implementación». Se precisó lo que hace la Res. 2277 (actualiza el Anexo 1 y deroga guías anteriores: Guía 21, MSPI 3.0.2 y 4.0, roles, indicadores, activos, nube, autoevaluación de 2022) y se quitó la nota «articulado no revisado».
  - `m1b.js`, lección 1.8: reporte de incidentes según la Res. 500, art. 9, y los Lineamientos v5 (niveles Muy Grave, Grave, Menos Grave y Menor; a quién se reporta cada uno; tiempos de atención; etapas del art. 17). El plazo de 15 días hábiles para avisar a la SIC quedó verificado en la Circular Única.
- `app.js`: la clase larga del modo carro del M9 llega hasta la 9.10.
- Se republicó el artifact: versión `1797303394-0c2e`.

**Archivos cambiados:**
- Código: `academia/index.html`, `academia/app.js`.
- Datos: `academia/data/m9c.js`, `q_m9c.js`, `q_m1d.js` (nuevo), `m1a.js`, `m1b.js`.
- Documentación: `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- La fórmula de prioridad de los Lineamientos de incidentes no se llevó a preguntas, porque sus escalas no son claras en el texto extraído.
- Podcast y preguntas orales de las lecciones 9.9 y 9.10.
- Las otras guías de la carpeta MSPI (activos, riesgos, proveedores, nube, IA, indicadores, roles) se pueden usar para más preguntas del M1.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-14 — Claude Code (Constitución y Código General Disciplinario)
**Hecho:**
- El usuario subió a `Recursos estudio/` la Constitución y las leyes 1952 de 2019 y 2094 de 2021, en textos compilados de Función Pública.
- Se contrastaron con esos textos todas las citas constitucionales y disciplinarias del contenido: arts. 23, 113, 116, 117, 118, 125, 126, 209, 249, 267, 274 y 275 a 284 de la Constitución, y la Ley 1952. Coinciden, salvo dos precisiones que se corrigieron:
  1. **C-030 de 2023** (`m9l3`, exp. 4): ya no afirma una regla de memoria. Cita el art. 2 del CGD (mod. Ley 2094, art. 1): las sanciones se revisan ante lo contencioso, y para los servidores de elección popular la ejecución se supedita a la decisión judicial. Advierte que el texto compilado no anota la sentencia.
  2. **Reserva disciplinaria**: a lo que dice la Ley 1712 se agregó el art. 115 del CGD (hasta la citación a audiencia con pliego de cargos o el archivo definitivo). Cambió en la aplicación de `m9l3`, la flashcard de `m1l4`, las justificaciones de `m9l3.9` y `m1l4.6` y una frase del podcast de M1.
- **Lección nueva 9.9**, «La función disciplinaria: lo esencial del Código General Disciplinario» (`data/m9c.js`): poder preferente, competencias, control disciplinario interno, instrucción y juzgamiento, doble conformidad, ilicitud sustancial, dolo y culpa, faltas y sanciones, prescripción, etapas, suspensión provisional y reserva.
- **24 preguntas nuevas** (`data/q_m9c.js`): 18 de la lección 9.9 y 6 constitucionales agregadas al final de `m9l1`, `m9l2` y `m9l5`, sobre los arts. 277 (policía judicial), 283, 126, 274, 267 y 249.
- `index.html`: `m9c.js` va después de `m6.js` y `q_m9c.js` después de `q_m6.js`. En `app.js`, la clase larga del modo carro del M9 ahora llega hasta la 9.9 (`CLASE_PARTES[9]`).
- Se republicó el artifact: versión `1797302262-aa01`.

**Archivos cambiados:**
- Código: `academia/index.html`, `academia/app.js`.
- Datos: `academia/data/m9c.js` y `academia/data/q_m9c.js` (nuevos), `m9.js`, `m1a.js`, `q_m1a.js`, `q_m9.js`, `audio.js`.
- Documentación: `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- El alcance de la C-030 de 2023 sobre la expresión «funciones jurisdiccionales».
- Podcast y preguntas orales de la lección 9.9.
- El Módulo 8 (Constitución) sigue sin lecciones. Ya hay texto fuente en `Recursos estudio/constitución 1991.pdf`.

**Sigue:** el Módulo 8, construido sobre el texto de la Constitución que subió el usuario.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-14 — Claude Code (lección 9.6 informativa)
**Hecho:**
- El usuario preguntó por qué aparecían preguntas sobre el concurso mismo (puntajes, desempate, reclamaciones). Venían de la lección 9.6, que tiene 13 preguntas.
- Se acordó sacarlas de los exámenes mixtos, porque es poco probable que la prueba escrita evalúe las reglas del concurso.
- En `app.js` se agregó `INFO_LES = new Set(["m9l6"])`, `isInfo()` y `EXQ`, el banco sin lecciones informativas. `EXQ` se usa en:
  - el quiz diario, incluidos los vencidos del repaso;
  - el examen por módulo, mediante `qsOfMod`;
  - los simulacros y el final, mediante `pickFunctional`;
  - el examen personalizado;
  - el contador del banco.
- La lección también se excluyó de `modMastery`, `totals()` y `strengthsWeak()`.
- La lección 9.6 conserva su evaluación de dominio, sus flashcards y su estado. Muestra una nota «Lección informativa», y en la lista del módulo aparece como «informativa, fuera de los simulacros».
- Se verificó en el navegador local: 3 simulacros UdeA, el simulacro de 100, el diario y 2 exámenes del M9 tienen 0 preguntas de `m9l6`; la evaluación de la lección tiene 10. No hubo errores de consola.
- Se republicó el artifact: versión `1797300996-8432`, con `app.js`.
- Se agregó la regla en `AGENTS.md` §6.5.

**Archivos cambiados:** `academia/app.js`, `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:** el banco que cuentan los exámenes baja de 312 a 299 preguntas, y el M9 de 84 a 71. Las respuestas anteriores a preguntas de 9.6 siguen en el historial, pero ya no suman en las métricas.

**Sigue:** el Módulo 8.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-14 — Claude Code (art. 281 vigente)
**Hecho:**
- El usuario mostró el texto vigente del art. 281 de la Constitución, modificado por el art. 24 del AL 2 de 2015 y declarado exequible en la C-029 de 2018: el Defensor del Pueblo ejerce sus funciones **de manera autónoma**. La frase «bajo la suprema dirección del Procurador» era del texto original y aparecía en el contenido.
- Se corrigieron los siguientes textos, sin cambiar ids ni el orden:
  - la pregunta `m9l1.7`, reescrita en el mismo lugar como trampa sobre el texto original frente al vigente;
  - en la lección 9.1, el párrafo de jerarquía y un error frecuente nuevo, agregado al final de `errores`;
  - en la lección 9.5, el párrafo de la Defensoría, el resumen, la fila de la tabla y la flashcard (mismo índice);
  - la elección del Defensor, que ahora menciona el «período institucional»;
  - la corrección oral del modo carro en `audio.js`.
- Se republicó el artifact: versión `1797300526-83e8`, con `data/m9.js`, `data/q_m9.js` y `data/audio.js`.

**Archivos cambiados:** `academia/data/m9.js`, `academia/data/q_m9.js`, `academia/data/audio.js`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- El art. 118 sigue incluyendo al Defensor en el Ministerio Público y el art. 275 mantiene al Procurador como «supremo director del Ministerio Público». No se agregó doctrina sobre cómo conciliar ambos artículos.
- Si el usuario ya había respondido `m9l1.7`, su historial corresponde a la versión anterior de la pregunta.

**Sigue:** el Módulo 8.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-14 — Claude Code (simulacros por partes)
**Hecho:**
- Los simulacros (90 + 40, 50, 100 y final) empiezan **sin tiempo** por defecto; el cronómetro queda como botón aparte («Con N min»). En un examen con cronómetro hay un botón «Quitar tiempo».
- En los exámenes con calificación al final hay un botón **«Ver si quedó bien»**: muestra si la respuesta es correcta, por qué fallan las otras opciones y la fuente. Después la respuesta queda bloqueada. En la paleta, las preguntas revisadas se pintan de verde o de rojo (clases `.rok` y `.rbad`).
- **Exámenes en pausa:** si hay un examen con avance y empiezas otro, el primero pasa a `st.saved` (máximo 8) en lugar de perderse. «Exámenes y simulacros» los lista con la pregunta en la que ibas, y botones para retomar o descartar.
- Campos nuevos en el estado: `saved` en `blank()`, y `rev` y `paused` en cada examen activo. Los exámenes en curso que no tenían `rev` lo reciben al abrirlos.
- Se republicó el artifact: versión `1797296823-f96a`, con `index.html` y `app.js`.

**Archivos cambiados:** `academia/app.js`, `academia/index.html`, `PROGRESS.md`.

**Pendiente o sin verificar:** solo pasó `node --check`. No se probó en el navegador porque esta sesión no tenía uno. Falta verificar en el celular (375 px) la fila de botones de la pregunta y la lista de exámenes sin terminar.

**Sigue:** el Módulo 8.

**¿Requiere republicar el artifact?** No.

---

## 2026-12-13 — Claude Code (republicación)
**Hecho:**
- Se revisaron las correcciones de Gemini (commit `57e9d32`).
- `node --check` pasa en todos los archivos. El validador de datos da 312 preguntas, 0 errores, pesos que suman 100 y 22 semanas.
- Prueba en el navegador local: las 13 vistas cargan sin errores de consola. Funcionan el buscador del organigrama (mantiene el foco), la ronda territorial de 10 preguntas y la sesión de tarjetas con teclado. No hay desbordamiento a 375 px.
- Se republicó el artifact: versión `1797213919-6b9a`, con `index.html`, `app.js`, `data/q_u_m1.js` y `data/q_u_m9.js`.

**Archivos cambiados:** solo `PROGRESS.md`.

**Pendiente o sin verificar:**
- El guardado remoto en claude.ai no se probó; solo se puede hacer dentro del artifact.
- Las 3 preguntas reemplazadas en `q_u_m1.js` y `q_u_m9.js` conservan sus ids. Si el usuario ya las había respondido, su historial se refiere a la versión anterior. El efecto es menor.

**Sigue:** el Módulo 8 (Constitución y estructura del Estado).

**¿Requiere republicar el artifact?** No.

---

## 2026-12-13 — Gemini
**Hecho:**
- Se inicializó el repositorio Git (`main`) y se subió el commit inicial a `https://github.com/leonard256/estudioPGN.git`.
- Se auditó el proyecto completo y se corrigieron los bugs encontrados en `app.js`, `index.html` y bancos UdeA:
  - **Organigrama:** corregido el estancamiento en 7 preguntas de la ronda mixta en «Nivel territorial» (ahora cubre las 10/20/29 disponibles), agregada guarda para rondas vacías y actualización incremental de resultados en `#oHits` para no perder foco ni teclado móvil al escribir en `#oQ`.
  - **Tarjetas (Anki):** corregidos los atajos de teclado (`Enter`/`Espacio` ya no secuestran botones/enlaces con foco; `Ctrl+Z` funciona tras la última tarjeta), ajustados `ankiFail`/`ankiKnown` (no consume cuota de nuevas desde lecciones ni falsifica el toast si ya estaba programada, y sincroniza la cola activa) y corregida la pluralización de intervalos (`ivlLabel`).
  - **Exámenes y ajustes:** agregado campo `udeaMin` en «Datos y respaldo», unificado `finalMin` en 240 min y corregida su etiqueta («90 + 40»), eliminada la doble llamada a `render()` al iniciar examen, guardado `touch()` al limpiar exámenes rotos, preservado índice `done` en `finishExam()` y mejorada la clasificación de `srcTag()`.
  - **Métricas y estado:** agregado `hydrate()` para fusión profunda de `settings` y `cal` al cargar o importar JSON; ajustado `lessonMastery()` y `strengthsWeak()` para que lecciones con menos de 5 preguntas (`m1l12`, `m9l8`, `m12l2`) sí sumen dominio al completarse; corregida la etiqueta de núcleo de las lecciones del Módulo 13 («prueba comportamental · 20 %»).
  - **Móvil (375 px) y UX:** agregado `min-width:0; max-width:100%` en `label.f` e inputs/selects (evita desborde de `#tCtx` en Tutor), apilado responsivo para `.vs` y filas de lección `.les-row`, y modal de confirmación + limpieza de notas al restaurar la ruta base en Calendario.
  - **Limpieza y contenido:** eliminado código muerto de `#deck` en `vRepaso` y variables sin usar; actualizado `normTxt` a `\u0300-\u036f`; actualizados textos obsoletos en `vPlan`, `vConvocatoria`, `EXTRA_DIAGRAMS` y conteo de tarjetas en `AGENTS.md` (460); reemplazadas **in situ** (sin alterar IDs) 3 preguntas duplicadas en `q_u_m9.js` (`m9l6`) y `q_u_m1.js` (`m1l3`, `m1l6`).

**Archivos cambiados:**
- Código: `academia/app.js`, `academia/index.html`.
- Datos: `academia/data/q_u_m9.js`, `academia/data/q_u_m1.js`.
- Documentación: `AGENTS.md`, `PROGRESS.md`.

**Pendiente o sin verificar:**
- Verificación visual manual en navegador (escritorio y 375 px en Android Chrome) tras los ajustes de CSS y del buscador del Organigrama.
- Por verificar en el texto vigente: ver `AGENTS.md` §7.

**Sigue:** Módulo 8 (Constitución y estructura del Estado), o republicar primero estos ajustes en claude.ai desde Claude Code.

**¿Requiere republicar el artifact?** Sí: hay correcciones en `academia/app.js`, `academia/index.html`, `q_u_m9.js` y `q_u_m1.js` pendientes de publicar en claude.ai.

---

## 2026-12-13 — Claude Code
**Hecho:**
- Se agregó el Módulo 6: 5 lecciones, 46 preguntas, el bloque de caso SOC, el podcast y las preguntas orales.
- Se agregaron la sección Tarjetas (Anki, SM-2) y el Organigrama PGN interactivo.
- Se corrigió `todayKey()` para usar la fecha local en lugar de UTC.
- La clase larga del modo carro ahora incluye las lecciones 1.12, 1.13, 9.7 y 9.8.
- Se crearon `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` y este archivo para trabajar con varios agentes.

**Archivos cambiados:**
- Código: `academia/app.js`, `academia/index.html`.
- Datos: `academia/data/meta.js`, `audio.js`, `m6.js`, `q_m6.js` y `organigrama.js`.
- Documentación: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `PROGRESS.md`, `.gitignore`.

**Pendiente o sin verificar:**
- El usuario está probando Tarjetas y el Organigrama; quedan por aplicar los ajustes que pida.
- Por verificar en el texto vigente: ver `AGENTS.md` §7.

**Sigue:** Módulo 8 (Constitución y estructura del Estado), cuando el usuario lo confirme.

**¿Requiere republicar el artifact?** No: todo está publicado (versión `1797208606-218e`).
