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
