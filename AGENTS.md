# AGENTS.md — Procuraduría Master Academy

Contexto compartido para cualquier agente que trabaje en este proyecto (Claude Code, Gemini en Google Antigravity u otro). Las instrucciones exclusivas de un agente van en su propio archivo (`CLAUDE.md`, `GEMINI.md`), que importa este.

## Regla de traspaso (obligatoria)

**Lee `PROGRESS.md` al empezar y actualízalo al terminar.** Al cerrar tu turno de trabajo agrega una entrada al principio de `PROGRESS.md` con: fecha, agente, qué hiciste, qué archivos cambiaste, qué quedó pendiente o sin verificar y qué sigue.

## 1. Propósito y público

- **Qué es:** plataforma de estudio interactiva para preparar la **prueba escrita** del concurso de méritos de la Procuraduría General de la Nación (PGN), **convocatoria 51-2026**, cargo **Asesor 1AS-19**, Oficina de Tecnología, Innovación y Transformación Digital (proceso Tecnología de la Información).
- **Usuario único:** un ingeniero de sistemas con dos especializaciones en seguridad informática, maestría en ciberseguridad y experiencia como auditor ISO.
  - En **seguridad** no se explica lo básico: se lleva a la aplicación en una entidad pública colombiana, normativa vigente y casos de asesoría.
  - En **derecho público, estructura de la PGN, gestión pública, gestión documental y atención al usuario** se explica desde cero.
- **Meta:** superar con amplitud el mínimo de 65/100 en la prueba de conocimientos y quedar arriba en la lista de elegibles (≥ 70 del puntaje total).
- **Operador de la prueba:** Universidad de Antioquia. El cuadernillo del examen de la Contraloría (CGR, mismo operador) se usó **solo como referencia de estilo**; sus preguntas no se copian.
- **Especificación original:** `prompt_academia_pgn_51-2026.md` (raíz). Es el documento de requisitos del producto; consúltalo ante cualquier duda de alcance.
- **Idioma:** todo el contenido y la interfaz en español de Colombia.

## 2. Stack

- **HTML + CSS + JavaScript puro**, sin framework, sin build, sin dependencias npm. Una SPA con rutas por hash (`#inicio`, `#modulo-6`, `#leccion-m6l1`, `#tarjetas`, `#organigrama`…).
- Fuentes de Google Fonts (Source Serif 4, IBM Plex Sans, IBM Plex Mono).
- **Persistencia:**
  - `localStorage`, clave `pgnAcademy.v1` (siempre).
  - Dentro de claude.ai, además, un documento privado por usuario en la base de datos del artifact (`data/users/<id>/estado`, campo `json`). Lo maneja `initRemote` / `syncRemote` en `app.js` (lee siempre antes de escribir y combina con `mergeState` si otro equipo guardó algo) mediante `window.claude.use("db")` y `use("user")`.
  - El usuario puede exportar e importar su progreso en JSON (vista «Datos y respaldo»).
- **Capacidades del entorno claude.ai usadas** (solo existen dentro del artifact publicado; fuera de él, la app degrada con elegancia):
  - `db` y `user`: guardado remoto.
  - `sample`: el Tutor, que usa un modelo de lenguaje.
  - `tts`: modo carro, con respaldo en `speechSynthesis`.
  - `downloads`: exportar JSON.

## 3. Estructura de carpetas

```
EstudioPGN/
├── AGENTS.md                  ← este archivo (contexto compartido)
├── CLAUDE.md / GEMINI.md      ← importan AGENTS.md
├── PROGRESS.md                ← bitácora de traspaso entre agentes
├── prompt_academia_pgn_51-2026.md  ← especificación del producto
├── academia/                  ← LA APLICACIÓN
│   ├── index.html             ← shell, todo el CSS (tokens claro/oscuro) y las etiquetas <script>
│   ├── app.js                 ← toda la lógica (IIFE): estado, métricas, vistas, motor de exámenes, tarjetas, organigrama
│   └── data/
│       ├── meta.js            ← convocatoria, funciones del cargo, módulos y pesos, temario pendiente, calendario de 22 semanas
│       ├── m9.js, m9b.js, m9c.js ← lecciones del Módulo 9 (PGN); m9c = 9.9 a 9.11, Código General Disciplinario (9.10 inhabilidades, sanciones, notificaciones y recursos; 9.11 principios, deberes, prohibiciones, gravísimas y garantías)
│       ├── m1a.js, m1b.js, m1c.js ← lecciones del Módulo 1 (Seguridad)
│       ├── m6.js              ← lecciones del Módulo 6 (contratación TI, proyectos, indicadores)
│       ├── m11_12.js          ← lecciones de los Módulos 11 y 12 (primera entrega)
│       ├── m13.js             ← Módulo 13: diccionario de competencias + 40 ítems de juicio situacional (PGN.sjt)
│       ├── q_*.js             ← bancos de preguntas (q_u_* = estilo situacional UdeA, con bloques de caso)
│       ├── audio.js           ← podcasts de 5 min y preguntas orales del modo carro (PGN.audio)
│       └── organigrama.js     ← 42 dependencias de la PGN (PGN.organigrama)
├── tutor_voz/                 ← proyecto de claude.ai para estudiar por voz manejando (ver tutor_voz/README.md)
│   ├── instrucciones_proyecto.md ← instrucciones para pegar en el proyecto (estructura del tutor DIAN: rol, voz, preguntas, retroalimentación, ejes, comandos)
│   ├── exportar.js            ← `node tutor_voz/exportar.js`: regenera conocimiento_pgn.md desde academia/data y mi_diagnostico.md desde el perfil del script 28
│   └── conocimiento_pgn.md    ← lecciones y banco oral exportados (mi_diagnostico.md no se versiona: datos personales)
├── Recursos estudio/          ← PDFs fuente (PGN: DL 262, PETI, PEI, PGD, manuales, protocolos, diccionario…) — no versionados
├── *.pdf, *.docx (raíz)       ← convocatoria, resoluciones, guía del aspirante, cuadernillo CGR — no versionados
├── .claude/launch.json        ← servidor local para la vista previa
└── .impeccable/config.json    ← configuración del detector de diseño (supresión documentada de un falso positivo de contraste)
```

## 4. Cómo correrlo y desplegarlo

- **Local:** desde la raíz, `python -m http.server 8765 --bind 127.0.0.1 --directory academia` y abrir `http://127.0.0.1:8765`. Abrir `index.html` con `file://` también funciona, salvo el guardado remoto, el Tutor y la voz de claude.ai.
- **Validar sintaxis:** `node --check academia/app.js` y `node --check` sobre cada archivo de `academia/data/`.
- **Despliegue:** la app se publica como **artifact de claude.ai** (público, «Procuraduría Master Academy», https://claude.ai/artifact/EL6fG33B1FPhfRSqdiXi7H). Solo Claude Code tiene las herramientas para republicarlo; los detalles están en `CLAUDE.md`. Si trabajas con otro agente, deja anotado en `PROGRESS.md` que hay cambios pendientes de publicar.
- **No hay pruebas automatizadas.** La verificación es manual en el navegador (escritorio y 375 px de ancho) más un script de validación de datos que revisa formato de preguntas, lecciones, pesos y calendario. Si lo recreas, comprueba lo mismo: cada pregunta con 4 opciones y 3 razones, `lv` 1–4, `t` en `c/n/k/s`, lección existente, grupo existente; pesos de módulos que sumen 100; 22 semanas.

## 5. Modelo de datos y convenciones

Todos los archivos de datos hacen `window.PGN = window.PGN || {}` y agregan a arreglos globales (`PGN.lecciones.push(...)`, `PGN.preguntas.push(...)`).

**Lección** (`PGN.lecciones`): `{ id:"m6l1", mod:6, num:"6.1", titulo, funcs:[n° de funciones del cargo], horas, objetivo, explicacion:[párrafos HTML], marco:[{tag, ref, txt}], definiciones:[[término, definición]], aplicacion, casos:[{t, s, r}], errores:[{a, b, x}], resumen:[…], diagrama:{tipo:"flujo"|"tabla"|"arbol"|"ciclo"|"capas", …}, flash:[[pregunta, respuesta]] }`. Son las 10 secciones que exige la especificación.

**Pregunta** (`PGN.preguntas`): `{ l:"m6l1", lv:1-4, t:"c"|"n"|"k"|"s", q, o:[4 opciones], w:[3 razones], j, s, u?, g? }`.
- **`o[0]` es siempre la respuesta correcta**; la app baraja las opciones.
- **Longitud pareja:** las opciones deben medir parecido. La correcta no puede ser siempre la más larga; el detalle va en `j`. Aplica también a `PGN.sjt`.
- `w` explica por qué fallan las otras tres, en orden.
- `j` es la justificación, `s` la fuente.
- `t`: `c` conceptual, `n` normativa, `k` caso de asesoría, `s` situación administrativa; `k` y `s` cuentan como situacionales.
- `u:1` marca las preguntas en estilo del operador; `g` es el id de un bloque de caso en `PGN.grupos`, con su `{titulo, ctx}`.

**Juicio situacional** (`PGN.sjt`): `{ c:competencia, q, o:[3], p:[3,2,1], j }`. La opción de 3 puntos va primero en los datos y la app baraja.

**Orden de carga de scripts: NO alterar el orden existente.**
- **Por qué:** los ids de las preguntas se asignan en tiempo de carga como `<lección>.<contador>` (por ejemplo `m1l3.4`), y el progreso guardado del usuario está indexado por esos ids.
- **Cómo agregar contenido:** pon los archivos nuevos **al final** de su grupo. Las lecciones van después de `m9c.js`; las preguntas, después de `q_m1d.js`; y siempre antes de `audio.js`, `organigrama.js` y `app.js`.
- **Qué no hacer:** nunca insertes ni reordenes preguntas dentro de una lección que ya existe; agrega al final.

**Claves del estado** (`st` en `app.js`):
- `q`: respuestas por pregunta.
- `exams`: historial de evaluaciones.
- `srs`: repaso de preguntas falladas, intervalos 1, 3, 7, 14 y 30 días.
- `anki`: tarjetas SM-2. Claves `f:<lección>:<i>`, `d:<lección>:<i>` y `o:<nodo>:<m|p|l|r>`.
- `alog`: registro diario de tarjetas.
- `org`: dominio del organigrama.
- `sj`: juicio situacional.
- `cal`: calendario.
- `settings`: ajustes.
- `perfil`: perfil personal importado en «Mi diagnóstico» (esquema `perfil_estudio 1.0`, lo genera `scripts/28_perfil_estudio.ps1` del Observatorio del Mérito). **Solo en el progreso privado:** nunca en `data/*.js`, porque el artifact es público.
- `diag`: `{meta, A}`, la meta en conocimientos y los antecedentes que el usuario ajusta en «Mi diagnóstico».
- `gen`: marca de la última vez que se borró o importó el progreso; al sincronizar, la más nueva reemplaza todo en vez de combinarse.

Si agregas campos, añádelos en `blank()` y decide en `mergeState()` cómo se combinan entre equipos; `migrateAnki()` muestra cómo migrar sin romper el progreso existente.

**Estilo de código:**
- JS compacto, en el estilo de `app.js`: funciones `vNombre()` que devuelven HTML como template string, y `AFTER.nombre` para enlazar eventos.
- Helpers existentes: `$`, `$$`, `esc`, `tagify`, `toast`, `modal`, `touch()` para marcar cambios y guardar, y `render()`.
- **Siempre `esc()` al interpolar texto en HTML.**
- Nombres de variables en inglés o español abreviado, como ya está; el texto de la interfaz, en español.

**Diseño:**
- Azul marino, blanco y dorado; tokens CSS en `:root`, con tema claro y oscuro.
- Componentes reutilizables: `.card`, `.btn`, `.pill`, `.opt`, `.kpi`, `.tree`, `.note`, `.grid g2/g3`.
- Debe funcionar sin desbordamiento horizontal a 375 px (uso principal en un Android, el Honor 200 Pro, con Chrome).

**Etiquetas de fuente** visibles en el contenido:
- `[MANUAL]`: convocatoria o documentos propios de la PGN.
- `[NORMA]`: con número y artículo.
- `[ESTÁNDAR]`: ISO, NIST, OWASP.
- `[COMPLEMENTO]`: no confirmado como tema de examen, o jurisprudencia sin cita exacta.
- `[EJEMPLO]`.

## 6. Reglas y límites

1. **Nunca inventes** normas, artículos, controles, competencias, funciones ni preguntas «oficiales». Si no puedes verificar la vigencia o el número de un artículo, dilo en el contenido (por ejemplo, «verifica el texto vigente»). Nunca afirmes que una pregunta es oficial: la interfaz las marca como «Pregunta original, no oficial».
2. **No copies las preguntas del cuadernillo de la CGR** ni de ningún examen real; úsalas solo para calibrar estilo y temas.
3. **No confundas** las funciones del cargo (16, en `meta.js`) con las funciones de la PGN ni con las de la Oficina de Tecnología (DL 262, art. 16).
4. **Organigrama:**
   - Se muestran **cargos, no nombres de personas**.
   - Solo se pregunta «¿de quién depende?» cuando la dependencia es expresa en la norma o en la estructura del art. 2 del DL 262. Por eso las Salas Disciplinarias, la Veeduría y las procuradurías judiciales están marcadas `expresa:false`.
5. **Niveles del usuario:** se calculan solo con evaluaciones, nunca por haber leído una lección.
   - **Lecciones informativas** (`INFO_LES` en `app.js`, hoy solo `m9l6`, reglas del concurso): sus preguntas no entran en el quiz diario, los exámenes por módulo, los simulacros ni el final, y no cuentan en la preparación global, el dominio del módulo, los aciertos por núcleo ni las fortalezas y debilidades. Se practican solo con su evaluación de dominio.
6. **Calendario:**
   - 22 semanas, del 16-nov-2026 al 18-abr-2027.
   - Si se registra la fecha de la prueba, se recalcula conservando las últimas 4 semanas para la fase final.
   - No cambies la cantidad de tareas de semanas pasadas: las casillas marcadas se guardan por índice (`semana-tarea`).
7. **Pesos de los módulos** (suman 100): M1 18, M6 12, M9 9, M8 8, M13 8, M10 7, M12 7, M2 6, M3 6, M4 5, M7 5, M11 5, M5 4. Se ajustaron con la referencia del examen de la CGR (bloque general ≈ 1/3; contratación con peso alto). No los cambies sin motivo documentado.
8. **Formato del simulacro completo:** 90 preguntas funcionales (30 generales + 60 específicas) + 40 de juicio situacional, en 240 minutos. Es una réplica del formato UdeA; la estructura real de la prueba de la PGN aún no se conoce.
9. **Privacidad:** no envíes datos personales del usuario a servicios externos. Los PDFs fuente y el cuadernillo de la CGR no se versionan ni se publican.
10. **No toques sin necesidad:** el orden de scripts (ver §5), las claves de `localStorage` y de la base de datos, y la supresión documentada en `.impeccable/config.json`.
11. **Fechas:** usa `todayKey()`, que da la fecha local de Colombia, no UTC.

## 7. Estado actual (13-dic-2026)

**Hecho:**
- **Arquitectura completa:**
  - tablero con niveles N1–N5, fortalezas y debilidades, y KPI por núcleo y de juicio situacional;
  - convocatoria con calculadora de puntaje;
  - plan de 13 módulos;
  - lecciones de 10 secciones;
  - motor de exámenes: diario 10, lección, módulo 20, simulacros 50 y 100, simulacro UdeA 90 + 40, final, competencias y personalizado;
  - repaso espaciado de preguntas falladas;
  - Tutor con IA;
  - modo carro: podcast, clase larga por partes y preguntas orales con voz;
  - calendario recalculable, recursos visuales, y exportar e importar JSON.
- **Módulos listos:**

  | Módulo | Contenido |
  |---|---|
  | M1 Seguridad | 13 lecciones |
  | M9 PGN | 11 lecciones (9.6 es informativa) |
  | M6 Contratación TI, proyectos e indicadores | 5 lecciones |
  | M13 Competencias | 2 lecciones y 40 ítems de juicio situacional |
  | M11 Gestión documental | 2 lecciones, primera entrega |
  | M12 Atención y ofimática | 3 lecciones, primera entrega |

- **Banco:** 394 preguntas (M1 177, M9 147, M6 46, M12 14, M11 10), con 4 bloques de caso: portal, ransomware, continuidad y SOC.
- **Tarjetas tipo Anki (SM-2):**
  - 460 tarjetas en mazos por módulo más el del organigrama;
  - calificación de 4 niveles, límite de nuevas por día y atajos de teclado;
  - pronóstico y retención.
- **Organigrama PGN interactivo:** 42 dependencias según el DL 262, art. 2, y el organigrama de diciembre de 2025. Tiene una vista para explorar (con buscador) y rondas de práctica de 5 tipos. Los fallos pasan al mazo de tarjetas.
- **Publicado** en el artifact público.

**Pendiente** (orden sugerido):
1. Módulo 8: Constitución y estructura del Estado (núcleo general).
2. Módulo 10: Gestión pública y sistemas de gestión.
3. Módulos 2 Redes, 3 Linux/Windows Server, 4 Nube, 5 Arquitectura y 7 Gobierno Digital. El temario de cada uno está en `PGN.temarioPendiente` (`meta.js`).
4. Resto de M11 (expediente electrónico, preservación digital) y de M12 (GTC 185, recursos del CPACA arts. 74–82, lenguaje claro).
5. Podcasts y preguntas orales para los módulos que no los tienen; hoy los tienen M1, M6 y M9.
6. Cuando la Universidad de Antioquia publique los ejes temáticos y la guía de la prueba escrita, validar el temario contra ellos.

**Por verificar en el texto vigente** (está marcado así en el contenido):
- Ley 1755: números de artículo citados de memoria.
- Año de la Res. 444 (Código de Integridad).
- Umbral en dólares de las convocatorias limitadas a mipymes.
- Plazos del proyecto de pliego (10 y 5 días hábiles).
- Texto del art. 11 de la Ley 1150 (liquidación).
