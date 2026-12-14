@AGENTS.md

## Exclusivo de Claude Code

- **Publicar la app:** se republica el artifact con `publish_files`.
  - Parámetros: slug `6bf16c0d-f69a-4897-ba10-41d8db212570`, `shared_live: "public"`, `artifact_title: "Procuraduría Master Academy"`.
  - Mapea cada archivo cambiado de `academia/` a su ruta servida: `index.html`, `app.js`, `data/<archivo>.js`.
  - Antes de publicar, toma la versión base con `get_artifact` o `list_files`.
  - Capacidades declaradas: db, user, sample, tts y downloads; se conservan al republicar.
- **Vista previa:** `.claude/launch.json` define el servidor `academia` (puerto 8765) para el navegador integrado.
