/* Exporta el contenido de la plataforma (academia/data) para el proyecto de claude.ai del tutor por voz.
   Uso, desde la raíz de EstudioPGN:
     node tutor_voz/exportar.js [ruta del perfil_estudio JSON]
   Escribe:
     tutor_voz/conocimiento_pgn.md  lecciones, marco normativo, errores típicos, casos, resúmenes y banco oral
     tutor_voz/mi_diagnostico.md    solo si encuentra el perfil (script 28 del Observatorio del Mérito); no se versiona
   Carga los datos en el mismo orden que academia/index.html, sin modificarlos. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), APP = path.join(ROOT, "academia"), OUT = __dirname;
const PERFIL = process.argv[2] || path.resolve(ROOT, "..", "observatorioMerito", "reportes", "perfil_estudio_PGN-ASESOR.json");

const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const html = fs.readFileSync(path.join(APP, "index.html"), "utf8");
const srcs = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]);
for (const s of srcs) vm.runInContext(fs.readFileSync(path.join(APP, s), "utf8"), ctx, { filename: s });
const P = ctx.PGN;

const txt = s => String(s ?? "").replace(/<br\s*\/?>/gi, " ").replace(/<\/(p|li|div)>/gi, " ").replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/\s+/g, " ").trim();
const num = l => parseFloat(l.num.split(".")[1]);
const MBY = Object.fromEntries(P.modulos.map(m => [m.n, m]));
const LES = P.lecciones.slice().sort((a, b) => a.mod - b.mod || num(a) - num(b));
const INFO = new Set(["m9l6"]);

const out = [];
const w = s => out.push(s);
w("# Conocimiento para el tutor por voz: Asesor 1AS-19, convocatoria 51-2026 de la PGN");
w("");
w(`Exportado de la plataforma Procuraduría Master Academy el ${new Date().toISOString().slice(0, 10)}. Son ${LES.length} lecciones originales con su marco normativo y ${Object.values(P.audio).reduce((s, a) => s + (a.oral || []).length, 0)} preguntas orales. Las etiquetas indican la fuente: [MANUAL] documentos de la PGN o de la convocatoria; [NORMA] ley o decreto con artículo; [ESTÁNDAR] ISO, NIST u OWASP; [COMPLEMENTO] no confirmado como tema de examen o sin cita exacta. Donde una lección dice «verifica el texto vigente», el dato no está confirmado.`);
w("");
w("## El cargo y la prueba");
w("");
w(`Propósito del empleo: ${P.manual.proposito}`);
w("");
w("Funciones esenciales del cargo:");
P.manual.funciones.forEach((f, i) => w(`${i + 1}. ${f}`));
w("");
w(`Conocimientos esenciales específicos: ${P.manual.conocimientosEspecificos.join(" ")}`);
w("");
w(`Conocimientos esenciales comunes: ${P.manual.conocimientosComunes.join(" ")}`);
w("");
w("Pruebas:");
P.manual.pruebas.forEach(p => w(`- ${p.prueba}: ${p.caracter}, mínimo ${p.minimo}, peso ${p.peso} %. ${p.nota}`));
P.manual.reglas.forEach(r => w(`- ${r}`));
w("");
w(`Competencias comportamentales: ${P.manual.competencias.map(c => `${c.nombre} (${c.tipo.toLowerCase()}, nivel ${c.nivel})`).join("; ")}. ${P.manual.notaCompetencias}`);
w("");
w("Pesos sugeridos del plan de estudio (no son oficiales):");
P.modulos.forEach(m => w(`- Módulo ${m.n}, ${m.titulo}: ${m.weight} %${m.estado === "listo" ? (m.parcial ? " (lecciones parciales)" : "") : " (sin lecciones todavía)"}.`));
w("");
w("Temario previsto de los módulos sin lecciones (usa conocimiento general y márcalo como complemento):");
Object.entries(P.temarioPendiente).filter(([, v]) => v.length).forEach(([k, v]) => w(`- Módulo ${k}, ${MBY[k].titulo}: ${v.join("; ")}.`));
w("");

let curMod = null;
for (const l of LES) {
  if (l.mod !== curMod) { curMod = l.mod; w(`## Módulo ${l.mod}: ${MBY[l.mod].titulo}`); w(""); }
  w(`### Lección ${l.num}. ${txt(l.titulo)}${INFO.has(l.id) ? " (informativa: reglas del concurso)" : ""}`);
  w("");
  if (l.objetivo) { w(`Objetivo: ${txt(l.objetivo)}`); w(""); }
  (l.explicacion || []).forEach(p => { w(txt(p)); w(""); });
  if ((l.marco || []).length) { w("Marco normativo y de referencia:"); l.marco.forEach(m => w(`- [${m.tag}] ${txt(m.ref)}: ${txt(m.txt)}`)); w(""); }
  if ((l.definiciones || []).length) { w("Definiciones:"); l.definiciones.forEach(([a, b]) => w(`- ${txt(a)}: ${txt(b)}`)); w(""); }
  if (l.aplicacion) { w(`Aplicación en la PGN: ${txt(l.aplicacion)}`); w(""); }
  if ((l.casos || []).length) { w("Casos:"); l.casos.forEach(c => w(`- ${txt(c.t)}. Situación: ${txt(c.s)} Respuesta: ${txt(c.r)}`)); w(""); }
  if ((l.errores || []).length) { w("Errores típicos (no confundir):"); l.errores.forEach(e => w(`- ${txt(e.a)} frente a ${txt(e.b)}: ${txt(e.x)}`)); w(""); }
  if ((l.resumen || []).length) { w("Para recordar:"); l.resumen.forEach(r => w(`- ${txt(r)}`)); w(""); }
  if ((l.flash || []).length) { w("Preguntas de repaso:"); l.flash.forEach(([q, a]) => w(`- ${txt(q)} Respuesta: ${txt(a)}`)); w(""); }
}

w("## Banco de preguntas orales (ya redactadas para voz)");
w("");
for (const [m, a] of Object.entries(P.audio)) {
  if (!(a.oral || []).length) continue;
  w(`### Módulo ${m}: ${MBY[m].titulo}`);
  a.oral.forEach(o => w(`- Pregunta: ${o.q} Respuesta: ${o.a} ${o.c}`));
  w("");
}
fs.writeFileSync(path.join(OUT, "conocimiento_pgn.md"), out.join("\n"), "utf8");
console.log(`conocimiento_pgn.md: ${LES.length} lecciones, ${(out.join("\n").length / 1024).toFixed(0)} KB`);

/* ---- Diagnóstico personal (solo agregados; no se versiona) ---- */
if (!fs.existsSync(PERFIL)) { console.log(`No encontré el perfil en ${PERFIL}: no se escribe mi_diagnostico.md. Corre scripts/28_perfil_estudio.ps1 en el Observatorio.`); process.exit(0); }
const pf = JSON.parse(fs.readFileSync(PERFIL, "utf8"));
if (pf.esquema !== "perfil_estudio 1.0") { console.log("El archivo no es un perfil_estudio 1.0: no se escribe mi_diagnostico.md."); process.exit(0); }
const R = pf.resumen, O = pf.objetivo, C = O.competencia || {};
const n = v => v == null ? "sin dato" : String(Math.round(v * 100) / 100).replace(".", ",");
const d = [];
d.push("# Mi diagnóstico para el tutor por voz");
d.push("");
d.push(`Generado el ${pf.generado} con mi historial de concursos (Observatorio del Mérito). Uso privado.`);
d.push("");
d.push("## Lo que dicen mis concursos anteriores");
d.push("");
d.push(`- Lo que decide mis concursos es la prueba de conocimientos. Mi mediana es ${n(R.conocimientos.mediana)} en conocimientos (de ${n(R.conocimientos.min)} a ${n(R.conocimientos.max)}, ${R.conocimientos.n} pruebas) y ${n(R.comportamental.mediana)} en la comportamental.`);
d.push(`- En la PGN, un punto de conocimientos vale lo mismo que tres coma cinco de la comportamental o siete de antecedentes.`);
d.push(`- ${R.cercaDelCorte.n} veces quedé a menos de ${n(R.cercaDelCorte.umbral)} puntos del mínimo y ${R.eliminadoEnConocimientos.n} vez quedé eliminado en conocimientos.`);
d.push(`- Gané el primer puesto ${R.primerosPuestos.n} veces, con ${n(R.primerosPuestos.conocimientos.min)} a ${n(R.primerosPuestos.conocimientos.max)} en conocimientos.`);
d.push(`- Desde ${R.recientes.desde} mi promedio en conocimientos es ${n(R.recientes.promedio)}: voy mejorando.`);
if (R.conOperador && R.conOperador.n) d.push(`- Con ${O.operador}, el operador probable de la PGN, saqué ${R.conOperador.casos.map(c => n(c.funcional)).join(" y ")} en conocimientos y quedé de primero.`);
if (C.admitidos) d.push(`- En mi convocatoria hay ${C.admitidos} admitidos para ${C.vacantes} vacantes (${n(C.admitidosPorVacante)} por vacante); pasarían la escrita unas ${C.aprobaranEstimado} personas.`);
d.push(`- No asistí a ${R.noAsistio.n} de mis ${R.noAsistio.inscripciones} inscripciones: la PGN no reprograma la fecha.`);
d.push("");
d.push("## Cómo quiero que me prepares");
d.push("");
d.push(`- Mi meta es ${n(pf.meta.conocimientos)} o más en conocimientos. Es una estimación: gané con una mediana de ${n(R.primerosPuestos.conocimientos.mediana)} en concursos con unos ${n(R.primerosPuestos.admitidosPorVacante.mediana)} admitidos por vacante, y en el nivel asesor la competencia puede ser más fuerte.`);
d.push("- La comportamental es mi fuerte: solo mantenla, con un caso de juicio situacional de vez en cuando.");
d.push("- Dale más tiempo a lo que más pesa y a lo que tengo menos dominado: seguridad, contratación de TI y Procuraduría primero; luego Constitución, gestión pública, atención al usuario y gestión documental.");
d.push("- En seguridad no me expliques lo básico: soy ingeniero de sistemas con dos especializaciones en seguridad, maestría en ciberseguridad y experiencia como auditor ISO. Llévame a cómo se aplica en una entidad pública colombiana y en la PGN.");
d.push("- En derecho público, estructura de la PGN, gestión pública, gestión documental y atención al usuario, explícame desde cero.");
fs.writeFileSync(path.join(OUT, "mi_diagnostico.md"), d.join("\n"), "utf8");
console.log("mi_diagnostico.md escrito");
