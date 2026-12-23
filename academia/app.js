/* Procuraduría Master Academy — aplicación (vanilla JS). */
(function(){
"use strict";
const P = window.PGN;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tagify = s => String(s).replace(/\[(MANUAL|NORMA|ESTÁNDAR|COMPLEMENTO|EJEMPLO)\]/g, (m,t) => tagHtml(t));
const tagHtml = t => `<span class="tag ${t==="ESTÁNDAR"?"ESTANDAR":t}">${t}</span>`;
const pct = (a,b) => b ? Math.round(a*1000/b)/10 : 0;
const fmtPct = v => (v==null||isNaN(v)) ? "—" : (Math.round(v*10)/10).toString().replace(".",",")+" %";
const todayKey = (d=new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; /* fecha local (Colombia), no UTC */
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const shuffle = a => { const b=a.slice(); for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };
const LEVELS = ["Principiante","En formación","Competente","Avanzado","Dominio experto"];
const TIPOS = {c:"Conceptual",n:"Interpretación normativa",k:"Caso de asesoría",s:"Situación administrativa"};
const NIV = ["","Básico","Intermedio","Avanzado","Experto"];

/* ---------- Índices de contenido ---------- */
const LES = P.lecciones.slice().sort((a,b)=> a.mod-b.mod || parseFloat(a.num.split(".")[1]) - parseFloat(b.num.split(".")[1]));
const LBY = Object.fromEntries(LES.map(l=>[l.id,l]));
const MBY = Object.fromEntries(P.modulos.map(m=>[m.n,m]));
const cnt = {};
P.preguntas.forEach(q => { cnt[q.l]=(cnt[q.l]||0)+1; q.id = q.l+"."+cnt[q.l]; const L=LBY[q.l]; q.mod=L.mod; q.nuc = MBY[L.mod].nucleo==="G"?"G":"E"; });
const QBY = Object.fromEntries(P.preguntas.map(q=>[q.id,q]));
/* Juicio situacional (comportamental): 3 opciones con 3, 2 y 1 punto */
(P.sjt||[]).forEach((s,i)=>{ s.id="sjt."+(i+1); s.sjt=true; s.l = s.l || "m13l2"; s.mod=13; s.nuc="C"; });
const SBY = Object.fromEntries((P.sjt||[]).map(s=>[s.id,s]));
const ITEM = id => QBY[id] || SBY[id];
const isSit = q => q.t==="k" || q.t==="s";
const GR = P.grupos || {};
const lessonsOf = n => LES.filter(l=>l.mod===n);
const qsOfLesson = id => P.preguntas.filter(q=>q.l===id);
/* Lecciones informativas: se estudian y se evalúan solas, pero no entran en exámenes mixtos ni en las métricas de preparación */
const INFO_LES = new Set(["m9l6"]);
const isInfo = q => INFO_LES.has(q.l);
const EXQ = P.preguntas.filter(q=>!isInfo(q));
const qsOfMod = n => EXQ.filter(q=>q.mod===n);

/* ---------- Estado y persistencia ---------- */
const LSKEY = "pgnAcademy.v1";
const blank = () => ({ v:1, created:Date.now(), updatedAt:0, lessons:{}, q:{}, exams:[], srs:{}, time:{}, days:{},
  cal:{ testDate:"", checks:{}, notes:{}, custom:{} }, settings:{ pause:7, rate:1, simMin:150, finalMin:240, udeaMin:240, ankiNew:20, ankiOpened:false }, active:null, saved:[], sj:{}, anki:{}, alog:{}, org:{},
  perfil:null, diag:{ meta:null, A:null }, gen:0 });
function hydrate(o){
  const b = blank();
  const s = Object.assign(b, o || {});
  s.settings = Object.assign(blank().settings, (o && o.settings) || {});
  s.cal = Object.assign(blank().cal, (o && o.cal) || {});
  s.diag = Object.assign(blank().diag, (o && o.diag) || {});
  return s;
}
let st = blank();
try { const raw = localStorage.getItem(LSKEY); if (raw) { const o = JSON.parse(raw); if (o && o.v===1) st = hydrate(o); } } catch(e) {}
let persist = { mode:"local", msg:"Guardado solo en este navegador" };
let docRef = null, remoteTimer = null, localTimer = null, saving = false, pendingRemote = false;
let dirty = false, synced = false; /* dirty: hay cambios sin subir · synced: esta sesión ya leyó o escribió la cuenta */
/* Última versión común con la cuenta. Sirve para saber si otro equipo guardó algo y qué cambió aquí. */
const WHOLE = ["cal","settings","perfil","diag","active","saved"];
const ser = v => JSON.stringify(v ?? null, (k,x) => k==="spent" ? undefined : x);
const mkBase = o0 => { const o = hydrate(o0); return ({ at:o.updatedAt||0, f:Object.fromEntries(WHOLE.map(k=>[k, ser(o[k])])) }); };
let base = mkBase(st);

function touch(){ st.updatedAt = Date.now(); dirty = true; scheduleSave(); }
/* minor: solo avanzó el reloj de estudio; se sube cada minuto para no escribir de más */
function scheduleSave(minor){
  clearTimeout(localTimer); localTimer = setTimeout(saveLocal, 600);
  if (!docRef || (minor && remoteTimer)) return;
  clearTimeout(remoteTimer); remoteTimer = setTimeout(syncRemote, minor ? 60000 : 6000);
}
function saveLocal(){ try { localStorage.setItem(LSKEY, JSON.stringify(st)); } catch(e) {} }
async function readRemote(){
  const snap = await Promise.race([ docRef.get(), new Promise((_,rej)=>setTimeout(()=>rej({code:"timeout"}),10000)) ]);
  if (!snap.exists) return null;
  try { const r = JSON.parse(snap.data().json); return r && r.v===1 ? r : null; } catch(e) { return null; }
}
/* Lee la cuenta, combina si otro equipo guardó algo y sube solo si hay cambios. Nunca escribe sin leer antes. */
async function syncRemote(){
  clearTimeout(remoteTimer); remoteTimer = null;
  if (!docRef) return;
  if (saving){ pendingRemote = true; return; }
  saving = true;
  try {
    const r = await readRemote();
    if (r && (r.updatedAt||0) !== base.at) absorb(r); else if (!r && st.updatedAt) dirty = true;
    synced = true;
    if (dirty){
      trimState(); const json = JSON.stringify(st); dirty = false;
      try { await docRef.set({ json, updatedAt: st.updatedAt }); } catch(e) { dirty = true; throw e; }
      base = mkBase(JSON.parse(json));
    }
    setPersist("remote", "Guardado en tu cuenta de claude.ai (privado)");
  } catch(e) {
    setPersist("local", "No se pudo sincronizar con tu cuenta ("+(e && e.code || "error")+"); queda en este navegador");
    if (!remoteTimer) remoteTimer = setTimeout(syncRemote, 30000);
  }
  saving = false;
  if (pendingRemote){ pendingRemote = false; syncRemote(); }
}
/* Incorpora lo que guardó otro equipo */
function absorb(r){
  exClock(false);
  const gl = st.gen||0, gr = r.gen||0; /* gen cambia al borrar o importar: la generación más nueva reemplaza todo */
  if (gl > gr){ base = mkBase(r); dirty = true; return; }
  if (gr > gl || !st.updatedAt || (synced && !dirty)){ st = hydrate(r); dirty = false; }
  else { st = mergeState(st, hydrate(r)); st.updatedAt = Date.now(); dirty = true; }
  base = mkBase(r); migrateAnki(); saveLocal();
  if (!["#tutor","#carro"].includes(location.hash)){ keepScroll = true; render(); }
}
/* Combina dos progresos sin perder respuestas: a = este equipo, b = la cuenta */
function mergeState(a, b){
  const bNew = (b.updatedAt||0) > base.at, m = {...b, ...a};
  WHOLE.forEach(k=>{ m[k] = ser(a[k])!==base.f[k] || !bNew ? a[k] : b[k]; });
  const join = (x={}, y={}, win) => { const o={}; new Set([...Object.keys(x), ...Object.keys(y)]).forEach(k=>{ o[k] = !(k in y) ? x[k] : !(k in x) ? y[k] : win(x[k], y[k]); }); return o; };
  const most = f => (x,y) => (x[f]||0)!==(y[f]||0) ? ((x[f]||0)>(y[f]||0) ? x : y) : (x.last||0)!==(y.last||0) ? ((x.last||0)>(y.last||0) ? x : y) : (bNew ? y : x);
  m.q = join(a.q, b.q, most("a")); m.sj = join(a.sj, b.sj, most("a")); m.org = join(a.org, b.org, most("a"));
  m.anki = join(a.anki, b.anki, most("r")); m.alog = join(a.alog, b.alog, most("r"));
  m.time = join(a.time, b.time, Math.max); m.days = {...a.days, ...b.days};
  m.lessons = join(a.lessons, b.lessons, (x,y)=>{ const o={...x,...y}; if (x.opened && y.opened) o.opened = Math.min(x.opened, y.opened); if (x.best!=null || y.best!=null) o.best = Math.max(x.best??0, y.best??0); if (x.evals || y.evals) o.evals = Math.max(x.evals||0, y.evals||0); return o; });
  /* el repaso programado sigue a la respuesta que ganó: así no revive lo que ya salió del repaso */
  m.srs = {}; new Set([...Object.keys(a.srs), ...Object.keys(b.srs)]).forEach(k=>{ const id=k.slice(2), src = m.q[id]===a.q[id] ? a : b; if (src.srs[k]) m.srs[k] = src.srs[k]; });
  const ex = new Map(); [...b.exams, ...a.exams].forEach(e=>ex.set(e.id, e)); m.exams = [...ex.values()].sort((x,y)=>x.ts-y.ts);
  return m;
}
function trimState(){
  if (st.exams.length > 300) st.exams = st.exams.slice(-300);
  const keys = Object.keys(st.time).sort(); if (keys.length > 400) keys.slice(0, keys.length-400).forEach(k=>delete st.time[k]);
}
function setPersist(mode, msg){ persist = {mode,msg}; const f=$("#sideFoot"); if(f) f.innerHTML = `<span class="dot ${mode==="remote"?"ok":""}"></span>${esc(msg)}`; }
async function initRemote(){
  const cl = window.claude; if (!cl || !cl.use){ setPersist("local","Guardado solo en este navegador"); return; }
  try {
    const [db, user] = await Promise.all([cl.use("db"), cl.use("user")]);
    if (!db || !user){ setPersist("local","Guardado solo en este navegador (inicia sesión en claude.ai para guardarlo en tu cuenta)"); return; }
    const id = await user.id();
    docRef = db.collection("data/users/"+id).doc("estado");
    await syncRemote();
  } catch(e) { setPersist("local","Sin conexión con tu cuenta ("+(e&&e.code||"error")+"); guardado en este navegador"); }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState==="hidden"){ exClock(false); if (dirty){ saveLocal(); syncRemote(); } }
  else { exClock(onExam()); syncRemote(); } /* al volver, trae lo que se hizo en otro equipo */
});

/* ---------- Tiempo de estudio y racha ---------- */
let lastInput = Date.now(), carActive = false;
["pointerdown","keydown","scroll","touchstart"].forEach(ev => addEventListener(ev, ()=>{ lastInput = Date.now(); }, {passive:true}));
setInterval(() => {
  if (document.visibilityState !== "visible" && !carActive) return;
  if (!carActive && Date.now() - lastInput > 120000) return;
  const k = todayKey(); st.time[k] = (st.time[k]||0) + 15;
  if (st.time[k] >= 600) st.days[k] = true;
  st.updatedAt = Date.now(); dirty = true; scheduleSave(true);
}, 15000);

/* ---------- Métricas ---------- */
function qAcc(ids){ let a=0,c=0; ids.forEach(id=>{ const r=st.q[id]; if(r&&r.h){ const h=r.h.slice(-10); a+=h.length; c+=[...h].filter(x=>x==="1").length; } }); return {a,c,p: a? c/a*100 : null}; }
function sjAcc(){ let a=0,pts=0; Object.values(st.sj||{}).forEach(r=>{ a+=r.a; pts+=r.pts; }); return {a, pts, p: a? pts/(3*a)*100 : null}; }
function lessonAcc(id){ if (LBY[id] && LBY[id].mod===13){ const r=sjAcc(); return {a:r.a, c:null, p:r.p}; } return qAcc(qsOfLesson(id).map(q=>q.id)); }
function lessonMastery(id){ const r=lessonAcc(id); const minA = LBY[id] && LBY[id].mod===13 ? 5 : Math.min(5, qsOfLesson(id).length || 5); return r.a>=minA ? r.p : 0; }
function modMastery(n){ const ls=lessonsOf(n).filter(l=>!INFO_LES.has(l.id)); if(!ls.length) return 0; return ls.reduce((s,l)=>s+lessonMastery(l.id),0)/ls.length; }
function globalPrep(){ const W=P.modulos.reduce((s,m)=>s+m.weight,0); return P.modulos.reduce((s,m)=>s+m.weight*modMastery(m.n),0)/W; }
function totals(){ let a=0,c=0,G=[0,0],E=[0,0]; Object.entries(st.q).forEach(([id,r])=>{ const q=QBY[id]; if(!q || isInfo(q)) return; a+=r.a; c+=r.c; const t=q.nuc==="G"?G:E; t[0]+=r.c; t[1]+=r.a; }); return {a,c,G,E}; }
function hours(){ return Object.values(st.time).reduce((s,v)=>s+v,0)/3600; }
function streak(){ let n=0, d=new Date(); if(!st.days[todayKey(d)]) d=addDays(d,-1); while(st.days[todayKey(d)]){ n++; d=addDays(d,-1); } return n; }
/* Evaluaciones que cuentan para nivel y promedios: 10 o más preguntas y no solo de lecciones informativas */
const isInfoExam = e => (e.items||[]).length>0 && e.items.every(([id])=>QBY[id] && isInfo(QBY[id]));
const ratedExams = () => st.exams.filter(e=>e.n>=10 && e.pct!=null && !isInfoExam(e));
function level(){
  const ex = ratedExams();
  if (!ex.length) return 1;
  const full = ex.filter(e=>["sim50","sim100","final","udea"].includes(e.type));
  const l2 = full.slice(-2);
  if (l2.length===2 && l2.every(e=>e.pct>=90)) return 5;
  const big = ex.filter(e=>e.n>=20).slice(-5);
  if (big.length>=2 && big.reduce((s,e)=>s+e.pct,0)/big.length>=80) return 4;
  const l3 = ex.slice(-3);
  if (l3.length>=3 && l3.reduce((s,e)=>s+e.pct,0)/3>=65) return 3;
  return 2;
}
function lessonStatus(id){
  const L=st.lessons[id]||{};
  if (L.best!=null && L.best>=80) return {k:"ok",t:"Dominada · "+fmtPct(L.best)};
  if (L.best!=null && L.best>=65) return {k:"gold",t:"Aprobada · "+fmtPct(L.best)};
  if (L.best!=null) return {k:"bad",t:"Por reforzar · "+fmtPct(L.best)};
  if (L.opened) return {k:"",t:"Leída, sin evaluar"};
  return {k:"",t:"Pendiente"};
}
function strengthsWeak(){
  const arr = LES.filter(l=>l.mod!==13 && !INFO_LES.has(l.id)).map(l=>({l, r:lessonAcc(l.id), min:Math.min(5, qsOfLesson(l.id).length || 5)})).filter(x=>x.r.a>=x.min);
  const s = arr.filter(x=>x.r.p>=75).sort((a,b)=>b.r.p-a.r.p).slice(0,4);
  const w = arr.filter(x=>x.r.p<65).sort((a,b)=>a.r.p-b.r.p).slice(0,4);
  return {s,w};
}

/* ---------- Repetición espaciada ---------- */
const INTERVALS = [1,3,7,14,30];
function srsGrade(key, ok, hard){
  const cur = st.srs[key];
  if (!ok){ st.srs[key] = {b:0, d:todayKey(addDays(new Date(),1))}; return; }
  if (!cur) return; // solo se programa lo fallado o lo marcado
  if (cur.d > todayKey()) return; // aún no vence: acertar antes de tiempo no alarga el intervalo
  if (hard){ cur.d = todayKey(addDays(new Date(),1)); return; }
  const b = cur.b+1;
  if (b >= INTERVALS.length){ delete st.srs[key]; return; }
  st.srs[key] = {b, d: todayKey(addDays(new Date(), INTERVALS[b]))};
}
function dueKeys(prefix){ const t=todayKey(); return Object.entries(st.srs).filter(([k,v])=>k.startsWith(prefix)&&v.d<=t).map(([k])=>k); }

/* ---------- Calendario ---------- */
function weeks(){
  const start = new Date(P.calendarioInicio+"T00:00:00");
  const base = P.calendarioBase;
  let model;
  if (st.cal.testDate){
    const td = new Date(st.cal.testDate+"T00:00:00");
    let N = Math.ceil(((td - start)/86400000 + 1)/7);
    if (N < 6) N = 6;
    const ph1 = base.filter(w=>w.fase===1), ph2 = base.filter(w=>w.fase===2);
    const n1 = N - 4;
    let w1 = [];
    if (n1 >= ph1.length){ w1 = ph1.map(x=>({...x})); for(let i=ph1.length;i<n1;i++) w1.push({fase:1,titulo:"Refuerzo y repaso espaciado",mod:null,tareas:["Repaso espaciado de fallos","Quiz diario","Repasar el tema más débil del tablero"]}); }
    else { const per = ph1.length / n1; for(let i=0;i<n1;i++){ const a=Math.floor(i*per), b=Math.floor((i+1)*per); const grp=ph1.slice(a,Math.max(b,a+1)); w1.push({fase:1,titulo:grp.map(g=>g.titulo).join(" + "),mod:grp[0].mod,simulacro:grp.some(g=>g.simulacro),tareas:grp.flatMap(g=>g.tareas)}); } }
    const w2 = [
      {fase:2,titulo:ph2[0].titulo+" y "+ph2[1].titulo.toLowerCase(),tareas:[...ph2[0].tareas,...ph2[1].tareas],simulacro:true},
      ph2[2], ph2[3], ph2[4] ].map(x=>({...x}));
    model = [...w1, ...w2];
  } else model = base.map(x=>({...x}));
  return model.map((w,i)=>{ const s=addDays(start,i*7), e=addDays(s,6); return {...w, i, start:s, end:e, tareas: st.cal.custom[i] || w.tareas}; });
}
function currentWeek(ws){ const t=new Date(); t.setHours(0,0,0,0); return ws.find(w=>t>=w.start && t<=w.end) || (t<ws[0].start?ws[0]:null); }
const fmtD = d => d.toLocaleDateString("es-CO",{day:"numeric",month:"short"});
function nextActivity(){
  const dueQ = dueKeys("q:").length, dueF = ankiDue();
  if (dueQ) return {t:`Repaso espaciado: ${dueQ} pregunta${dueQ>1?"s":""} fallada${dueQ>1?"s":""} pendiente${dueQ>1?"s":""}`, h:"#repaso"};
  const ws = weeks(), w = currentWeek(ws);
  if (w){ const idx = w.tareas.findIndex((_,j)=>!st.cal.checks[w.i+"-"+j]); if (idx>=0) return {t:`Semana ${w.i+1}: ${w.tareas[idx]}`, h:"#calendario"}; }
  const nl = LES.find(l=>!(st.lessons[l.id]||{}).opened); if (nl) return {t:`Estudiar la lección ${nl.num}: ${nl.titulo}`, h:"#leccion-"+nl.id};
  if (dueF) return {t:`Tarjetas: ${dueF} para estudiar hoy`, h:"#tarjetas"};
  return {t:"Quiz diario de 10 preguntas", h:"#examenes"};
}

/* ---------- UI helpers ---------- */
function toast(m){ const t=document.createElement("div"); t.className="toast"; t.textContent=m; document.body.appendChild(t); setTimeout(()=>t.remove(),2600); }
function modal(title, html, actions){
  const bg=document.createElement("div"); bg.className="modal-bg";
  bg.innerHTML=`<div class="modal" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><div>${html}</div><div class="row" style="justify-content:flex-end"></div></div>`;
  const row=bg.querySelector(".row");
  actions.forEach(a=>{ const b=document.createElement("button"); b.className="btn "+(a.pri?"pri":""); b.textContent=a.label; b.onclick=()=>{ bg.remove(); a.fn&&a.fn(); }; row.appendChild(b); });
  bg.addEventListener("click",e=>{ if(e.target===bg) bg.remove(); });
  document.body.appendChild(bg); row.lastChild && row.lastChild.focus();
}
const bar = (v, cls="") => `<div class="bar ${cls}"><i style="width:${Math.max(0,Math.min(100,v||0))}%"></i></div>`;
function chartLine(exs, hi=80, hiLab="avanzado 80"){
  const W=640,H=220,L=36,R=12,T=14,B=28; const n=exs.length;
  if (!n) return `<div class="empty">Aún no hay evaluaciones. Presenta un quiz o una evaluación de dominio para ver tu evolución.</div>`;
  const x=i=> L + (n===1? (W-L-R)/2 : i*(W-L-R)/(n-1)); const y=v=> T + (100-v)*(H-T-B)/100;
  let g=""; [0,25,50,65,hi,100].forEach(v=>{ const c = v===65?"var(--bad)":v===hi?"var(--ok)":"var(--line)"; g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" style="stroke:${c};stroke-dasharray:${v===65||v===hi?"5 4":"0"}"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" style="fill:var(--muted);font:11px var(--f-mono)">${v}</text>`; });
  const pts = exs.map((e,i)=>`${x(i)},${y(e.pct)}`).join(" ");
  const area = `${x(0)},${y(0)} ${pts} ${x(n-1)},${y(0)}`;
  const dots = exs.map((e,i)=>`<circle cx="${x(i)}" cy="${y(e.pct)}" r="${i===n-1?5:3}" style="fill:${e.pct>=65?"var(--ok)":"var(--bad)"};stroke:var(--card);stroke-width:1.5"><title>${esc(e.title)}: ${fmtPct(e.pct)}</title></circle>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de resultados">${g}<polygon points="${area}" style="fill:var(--gold-soft);opacity:.6"/><polyline points="${pts}" style="fill:none;stroke:var(--gold);stroke-width:2"/>${dots}<text x="${W-R}" y="${y(65)-5}" text-anchor="end" style="fill:var(--bad);font:11px var(--f-mono)">mínimo 65</text><text x="${W-R}" y="${y(hi)-5}" text-anchor="end" style="fill:var(--ok);font:11px var(--f-mono)">${esc(hiLab)}</text></svg>`;
}

/* ---------- Diagramas ---------- */
function diagram(d){
  if (!d) return "";
  let body="";
  if (d.tipo==="arbol"){ const nd = n => `<li><span class="nd ${n.destacado?"hi":""}">${esc(n.t)}${n.d?`<small>${esc(n.d)}</small>`:""}</span>${n.hijos?`<ul>${n.hijos.map(nd).join("")}</ul>`:""}</li>`; body=`<ul class="tree">${nd(d.raiz)}</ul>`; }
  else if (d.tipo==="flujo"){ body=`<div class="flow">${d.pasos.map((p,i)=>`${i?'<span class="ar" aria-hidden="true">→</span>':""}<div class="st"><b>${esc(p.t)}</b><span>${esc(p.d||"")}</span></div>`).join("")}</div>`; }
  else if (d.tipo==="ciclo"){ body=`<div class="cycle">${d.pasos.map(p=>`<div class="st"><b>${esc(p.t)}</b><span>${esc(p.d||"")}</span></div>`).join("")}</div><div class="cycle-foot">↻ El ciclo se repite: la última etapa alimenta la primera.</div>`; }
  else if (d.tipo==="tabla"){ body=`<div class="scroll"><table class="t"><thead><tr>${d.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${d.filas.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
  else if (d.tipo==="capas"){ body=`<div class="layers">${d.items.map(it=>`<div class="ly"><b>${esc(it.t)}</b><span>${esc(it.d)}</span></div>`).join("")}</div>`; }
  return `<div class="dg"><div class="dt">${esc(d.titulo||"Diagrama")}</div>${body}</div>`;
}
const EXTRA_DIAGRAMS = [
  { tag:"ESTÁNDAR", src:"Modelo OSI (ISO/IEC 7498-1) y suite TCP/IP (RFC 1122). Avance del Módulo 2.", d:{tipo:"tabla",titulo:"Capas OSI frente a TCP/IP",cols:["OSI","TCP/IP","Unidad","Ejemplos"],filas:[
    ["7 Aplicación","Aplicación","Datos","HTTP/S, DNS, SMTP, LDAP"],["6 Presentación","Aplicación","Datos","TLS (cifrado y formato), codificación"],["5 Sesión","Aplicación","Datos","Establecimiento de sesiones, RPC"],
    ["4 Transporte","Transporte","Segmento / datagrama","TCP, UDP"],["3 Red","Internet","Paquete","IPv4, IPv6, ICMP, IPsec"],["2 Enlace de datos","Acceso a la red","Trama","Ethernet, 802.11, VLAN 802.1Q, ARP"],["1 Física","Acceso a la red","Bits","Cable, fibra, radio"]]} },
  { tag:"ESTÁNDAR", src:"NIST SP 800-145 y modelos de responsabilidad compartida de los proveedores. Avance del Módulo 4.", d:{tipo:"tabla",titulo:"Responsabilidad compartida en la nube",cols:["Responsabilidad","On-premises","IaaS","PaaS","SaaS"],filas:[
    ["Datos e información","Entidad","Entidad","Entidad","Entidad"],["Cuentas, identidades y dispositivos","Entidad","Entidad","Entidad","Entidad"],["Aplicaciones","Entidad","Entidad","Compartida","Proveedor"],["Controles de red","Entidad","Entidad","Compartida","Proveedor"],["Sistema operativo","Entidad","Entidad","Proveedor","Proveedor"],["Hosts y virtualización","Entidad","Proveedor","Proveedor","Proveedor"],["Red física y centro de datos","Entidad","Proveedor","Proveedor","Proveedor"]]} },
  { tag:"ESTÁNDAR", src:"Documentación de Microsoft Azure y Amazon Web Services. Avance del Módulo 4.", d:{tipo:"tabla",titulo:"Equivalencias de almacenamiento Azure y AWS",cols:["Necesidad","Azure","AWS"],filas:[
    ["Objetos","Blob Storage (niveles Hot, Cool, Cold, Archive)","Amazon S3 (clases Standard, IA, Glacier)"],["Bloques para máquinas virtuales","Managed Disks","Amazon EBS"],["Archivos compartidos","Azure Files (SMB y NFS)","Amazon EFS (NFS) y FSx (SMB y otros)"],
    ["Redundancia","LRS, ZRS, GRS, GZRS","Multi-AZ en S3 por defecto; replicación entre regiones (CRR)"],["Claves de cifrado","Azure Key Vault","AWS KMS"],["Respaldo gestionado","Azure Backup","AWS Backup"],["Inmutabilidad","Políticas de inmutabilidad (WORM) en Blob","S3 Object Lock"]]} },
  { tag:"NORMA", src:"Ley 594 de 2000, art. 23 (archivos de gestión, central e histórico). Complemento visual del Módulo 11.", d:{tipo:"flujo",titulo:"Ciclo vital del documento",pasos:[
    {t:"Producción o recepción",d:"Nace el documento en el trámite"},{t:"Archivo de gestión",d:"Uso frecuente por la oficina productora"},{t:"Transferencia primaria",d:"Según la TRD"},{t:"Archivo central",d:"Consulta esporádica; se cumplen tiempos de retención"},{t:"Disposición final",d:"Conservación total, selección o eliminación"},{t:"Archivo histórico",d:"Conservación permanente por valor histórico"}]} },
  { tag:"NORMA", src:"Ley 1437 de 2011, arts. 14 y 21, sustituidos por la Ley 1755 de 2015. Complemento visual del Módulo 12.", d:{tipo:"tabla",titulo:"Términos del derecho de petición",cols:["Tipo de petición","Término para resolver"],filas:[
    ["Regla general","15 días hábiles siguientes a la recepción"],["Documentos e información","10 días hábiles; si no se responde, se entiende aceptada y se entregan las copias dentro de los 3 días siguientes"],["Consultas","30 días hábiles"],["Entre autoridades","10 días"],["Imposible responder en término","Informar antes del vencimiento, con motivos y nuevo plazo que no exceda el doble del inicial"],["Falta de competencia","Remitir a la autoridad competente dentro de los 5 días siguientes a la recepción e informar al peticionario"]]} }
];
function functionsDiagram(){
  const g=P.manual.gruposFunciones;
  return `<div class="dg"><div class="dt">Funciones del cargo agrupadas por proceso (agrupación pedagógica)</div><div class="grid g3">${g.map(x=>`<div class="card flat"><b>${esc(x.grupo)}</b><div class="row" style="gap:4px;margin-top:6px">${x.funcs.map(f=>`<span class="pill gold" title="${esc(P.manual.funciones[f-1])}">F${f}</span>`).join("")}</div><div class="small muted" style="margin-top:6px">Módulos: ${x.modulos.map(m=>`<a href="#modulo-${m}">${m}</a>`).join(", ")}</div></div>`).join("")}</div></div>`;
}

/* ---------- Navegación ---------- */
const NAV = [
  ["inicio","◆","Tablero"],["diagnostico","◎","Mi diagnóstico"],["convocatoria","§","Convocatoria 51-2026"],["plan","≡","Plan de estudios"],
  ["sep","","Practicar"],["examenes","✓","Exámenes y simulacros"],["repaso","↻","Repaso espaciado"],["tarjetas","▤","Tarjetas (Anki)"],["organigrama","⌂","Organigrama PGN"],["tutor","?","Tutor"],["carro","♪","Modo carro"],
  ["sep","","Organizar"],["calendario","▦","Calendario"],["recursos","◫","Recursos visuales"],["datos","⇅","Datos y respaldo"]
];
function renderNav(){
  const cur = (location.hash.slice(1)||"inicio").split("-")[0];
  const map = {leccion:"plan",modulo:"plan",examen:"examenes",resultado:"examenes"};
  const on = map[cur]||cur;
  $("#nav").innerHTML = NAV.map(([h,i,t])=> h==="sep" ? `<div class="sep">${t}</div>` : `<a href="#${h}" class="${on===h?"on":""}"><span class="ico">${i}</span>${t}</a>`).join("");
}
function closeMenu(){ $("#side").classList.remove("open"); $("#scrim").classList.remove("open"); }
$("#menuBtn").onclick = () => { $("#side").classList.add("open"); $("#scrim").classList.add("open"); };
$("#scrim").onclick = closeMenu;

function render(){
  renderNav(); closeMenu();
  const h = location.hash.slice(1) || "inicio";
  const [r, ...rest] = h.split("-"); const arg = rest.join("-");
  const V = { inicio:vInicio, diagnostico:vDiagnostico, convocatoria:vConvocatoria, plan:vPlan, modulo:()=>vModulo(+arg), leccion:()=>vLeccion(arg), examenes:vExamenes,
    examen:vExamen, resultado:()=>vResultado(arg), repaso:vRepaso, tarjetas:vTarjetas, organigrama:vOrganigrama, tutor:vTutor, carro:vCarro, calendario:vCalendario, recursos:vRecursos, datos:vDatos };
  if (r!=="carro") stopAudio();
  const view = $("#view");
  view.innerHTML = (V[r]||vInicio)();
  exClock(onExam());
  const after = AFTER[r]; if (after) after(arg);
  if (!keepScroll) window.scrollTo(0,0); keepScroll=false;
}
let keepScroll=false;
const AFTER = {};
addEventListener("hashchange", render);

/* ---------- Vista: Tablero ---------- */
function vInicio(){
  const T = totals(), lv = level(), gp = globalPrep(), ex = ratedExams(), SJ = sjAcc();
  const avg = ex.length ? ex.reduce((s,e)=>s+e.pct,0)/ex.length : null;
  const done = LES.filter(l=>(st.lessons[l.id]||{}).best>=65).length;
  const pendMods = P.modulos.filter(m=>m.estado!=="listo").length;
  const sw = strengthsWeak(), na = nextActivity();
  const pG = T.G[1]? T.G[0]/T.G[1]*100:null, pE = T.E[1]? T.E[0]/T.E[1]*100:null;
  const days = st.cal.testDate ? Math.ceil((new Date(st.cal.testDate+"T00:00:00")-new Date())/86400000) : null;
  const k = (v,l,s) => `<div class="card kpi"><div class="v">${v}</div><div class="l">${l}</div>${s?`<div class="s">${s}</div>`:""}</div>`;
  return `<div class="stack">
  <div class="head"><div><div class="eyebrow">Asesor 1AS-19 · Oficina de Tecnología, Innovación y Transformación Digital</div><h1>Tu preparación</h1>
  <p class="lead">${days!=null?`Faltan <b>${days}</b> días para la prueba (${esc(st.cal.testDate)}).`:"La fecha de la prueba escrita aún no está anunciada; regístrala en el calendario cuando se publique."} Meta: superar con amplitud el mínimo de 65 y quedar arriba en la lista de elegibles.</p></div>
  <a class="btn pri" href="${na.h}">Siguiente: ${esc(na.t.length>48?na.t.slice(0,46)+"…":na.t)}</a></div>
  ${st.perfil ? (()=>{ const de=diagEstimate(), m=diagMeta(); return `<div class="note">Tu meta en conocimientos es <b>${fmtN(m)}</b>${de?` y tu estimación actual es <b>${fmtPct(de.p)}</b> (${de.p>=m?"meta alcanzada":"faltan "+fmtN(Math.round((m-de.p)*10)/10)+" puntos"})`:""}. <a href="#diagnostico">Ver Mi diagnóstico</a></div>`; })() : ""}
  <div class="grid g3">
    ${k(fmtPct(gp),"Preparación global","Solo cuenta lo evaluado, ponderado por módulo")}
    ${k(`N${lv}`,`Nivel: ${LEVELS[lv-1]}`,lv<3?"Competente = ≥ 65 % sostenido":lv<4?"Avanzado = ≥ 80 % en evaluaciones de 20+":lv<5?"Experto = ≥ 90 % en 2 simulacros completos":"Mantén el ritmo")}
    ${k(fmtPct(avg),"Promedio de exámenes",`${ex.length} ${ex.length===1?"evaluación":"evaluaciones"}`)}
    ${k(fmtPct(T.a?T.c/T.a*100:null),"Aciertos totales",`${T.c} de ${T.a} respuestas`)}
    ${k(hours().toFixed(1).replace(".",","),"Horas de estudio","Tiempo activo en la plataforma y modo carro")}
    ${k(streak(),"Días de racha","Días con 10+ min o una evaluación")}
    ${k(fmtPct(SJ.p),"Juicio situacional",`${SJ.a} ítems · % de los puntos posibles (prueba del 20 %)`)}
  </div>
  <div class="grid g2">
    <div class="card"><h3>Aciertos por núcleo</h3>
      <div class="stack" style="gap:12px">
        <div><div class="row" style="justify-content:space-between"><span>Núcleo general</span><span class="mono">${fmtPct(pG)} · ${T.G[1]} resp.</span></div>${bar(pG, pG==null?"":pG>=65?"ok":"bad")}</div>
        <div><div class="row" style="justify-content:space-between"><span>Núcleo específico</span><span class="mono">${fmtPct(pE)} · ${T.E[1]} resp.</span></div>${bar(pE, pE==null?"":pE>=65?"ok":"bad")}</div>
        <p class="small muted">El examen oficial tiene ambos núcleos y se califica con puntaje estandarizado (art. 18 Res. 076). Un núcleo débil puede dejarte por debajo de 65.</p>
      </div></div>
    <div class="card"><h3>Temas</h3>
      <div class="grid g2" style="gap:10px"><div class="kpi"><div class="v">${done}</div><div class="l">lecciones aprobadas con evaluación (≥ 65 %)</div></div><div class="kpi"><div class="v">${LES.length-done}</div><div class="l">lecciones disponibles por aprobar</div></div></div>
      <p class="small muted" style="margin-top:10px">${pendMods} módulos del temario se cargarán en próximas entregas. Leer no cuenta como completado: solo la evaluación de dominio.</p></div>
  </div>
  <div class="card chart"><div class="head"><h3>Evolución de resultados</h3><span class="small muted">Últimas ${Math.min(20,ex.length)} evaluaciones</span></div>${chartLine(ex.slice(-20))}</div>
  <div class="grid g2">
    <div class="card"><h3>Fortalezas</h3>${sw.s.length?`<ul class="stack" style="gap:6px;padding-left:18px;margin:0">${sw.s.map(x=>`<li><a href="#leccion-${x.l.id}">${esc(x.l.num)} ${esc(x.l.titulo)}</a> <span class="pill ok">${fmtPct(x.r.p)}</span></li>`).join("")}</ul>`:`<p class="muted small">Se calculan con al menos 5 respuestas por lección y 75 % o más.</p>`}</div>
    <div class="card"><h3>Debilidades</h3>${sw.w.length?`<ul class="stack" style="gap:6px;padding-left:18px;margin:0">${sw.w.map(x=>`<li><a href="#leccion-${x.l.id}">${esc(x.l.num)} ${esc(x.l.titulo)}</a> <span class="pill bad">${fmtPct(x.r.p)}</span></li>`).join("")}</ul>`:`<p class="muted small">Aparecen las lecciones con menos de 65 % (mínimo 5 respuestas).</p>`}</div>
  </div>
  <div class="card"><h3>Dominio por módulo</h3><div class="stack" style="gap:10px">${P.modulos.map(m=>{ const v=modMastery(m.n); return `<div><div class="row" style="justify-content:space-between"><a href="#modulo-${m.n}">M${m.n} · ${esc(m.titulo)}</a><span class="row" style="gap:6px"><span class="pill">${m.nucleo==="G"?"General":m.nucleo==="E"?"Específico":"Competencias"}</span>${m.estado==="listo"?`<span class="mono small">${fmtPct(v)}</span>`:`<span class="pill">próxima entrega</span>`}</span></div>${bar(v)}</div>`; }).join("")}</div></div>
  <p class="small muted">Cómo se calcula: el dominio de una lección es tu porcentaje de aciertos en sus últimas respuestas (mínimo 5); la preparación global pondera cada módulo por su peso en el plan. El nivel usa únicamente resultados de evaluaciones, nunca la lectura.</p>
  </div>`;
}

/* ---------- Vista: Mi diagnóstico ----------
   Perfil personal importado desde el Observatorio del Mérito (scripts/28_perfil_estudio.ps1). Se guarda solo en el
   progreso privado (st.perfil): nunca va en data/*.js, porque el artifact es público. st.diag guarda la meta y los
   antecedentes que el usuario ajusta. El reparto del tiempo es una sugerencia: no cambia los pesos del plan (meta.js). */
const fmtN = v => v==null||isNaN(v) ? "—" : (Math.round(v*100)/100).toString().replace(".",",");
function diagEstimate(){
  const ex = ratedExams().filter(e=>e.n>=20).slice(-3); if (!ex.length) return null;
  const G=[0,0],E=[0,0]; ex.forEach(e=>{ G[0]+=e.G[0]; G[1]+=e.G[1]; E[0]+=e.E[0]; E[1]+=e.E[1]; });
  return { n:ex.length, p: ex.reduce((s,e)=>s+e.pct,0)/ex.length, pG: G[1]? G[0]/G[1]*100 : null, pE: E[1]? E[0]/E[1]*100 : null };
}
const diagMeta = () => st.diag.meta ?? (st.perfil && st.perfil.meta && st.perfil.meta.conocimientos) ?? 80;
const diagAnte = () => st.diag.A ?? 40;
function diagComp(){ const m = st.perfil && st.perfil.resumen.comportamental.mediana; if (m!=null) return m; const sj=sjAcc(); return sj.a>=20 ? sj.p : 70; }
function diagShares(){
  const meta = diagMeta(), pf = st.perfil, sj = sjAcc();
  const fuerte = !!(pf && pf.resumen.comportamental.mediana>=85) && !(sj.a>=20 && sj.p<70);
  const s13 = fuerte ? 5 : 10;
  const mods = P.modulos.filter(m=>m.estado==="listo" && m.n!==13).map(m=>{ const d=modMastery(m.n); return {m, d, need: m.weight*Math.max(.15,(meta-d)/100)}; });
  const tot = mods.reduce((s,x)=>s+x.need,0) || 1;
  mods.forEach(x=>{ x.share = (100-s13)*x.need/tot; });
  return { s13, fuerte, mods: mods.sort((a,b)=>b.share-a.share) };
}
function diagInsights(pf){
  const R=pf.resumen, O=pf.objetivo, C=O.competencia, ins=[];
  const casos = a => a.map(c=>`${esc(c.entidad)} ${c.anio}: ${fmtN(c.funcional)} con mínimo ${fmtN(c.min)}`).join("; ");
  if (R.conocimientos.n && R.comportamental.n) ins.push(`<b>Lo que decide es conocimientos.</b> Tu mediana es ${fmtN(R.conocimientos.mediana)} en conocimientos y ${fmtN(R.comportamental.mediana)} en la comportamental. En la PGN, 1 punto de conocimientos vale lo mismo que 3,5 de la comportamental o 7 de antecedentes.`);
  if (R.cercaDelCorte.n) ins.push(`<b>${R.cercaDelCorte.n} veces quedaste a menos de ${fmtN(R.cercaDelCorte.umbral)} puntos del mínimo</b> (${casos(R.cercaDelCorte.casos)})${R.eliminadoEnConocimientos.n?`, y ${R.eliminadoEnConocimientos.n===1?"una vez quedaste eliminado":R.eliminadoEnConocimientos.n+" veces quedaste eliminado"} (${casos(R.eliminadoEnConocimientos.casos)})`:""}.`);
  if (R.primerosPuestos.n) ins.push(`<b>Ganaste ${R.primerosPuestos.n} veces el 1.er puesto</b> con ${fmtN(R.primerosPuestos.conocimientos.min)} a ${fmtN(R.primerosPuestos.conocimientos.max)} en conocimientos (mediana ${fmtN(R.primerosPuestos.conocimientos.mediana)}), en concursos con una mediana de ${fmtN(R.primerosPuestos.admitidosPorVacante.mediana)} admitidos por vacante.`);
  if (R.recientes.n) ins.push(`<b>Vas mejorando:</b> desde ${R.recientes.desde} tu promedio en conocimientos es ${fmtN(R.recientes.promedio)} (${R.recientes.n} pruebas), frente a ${fmtN(R.conocimientos.promedio)} en todo tu historial.`);
  if (C) ins.push(`<b>Tu convocatoria:</b> ${C.admitidos} admitidos para ${C.vacantes} vacantes (${fmtN(C.admitidosPorVacante)} por vacante).${C.aprobaranEstimado!=null?` Si aprueba la prueba escrita la misma proporción que en tus concursos (${fmtN(C.tasaAprobacionUsada)} %), pasarían unas ${C.aprobaranEstimado} personas, para ${C.vacantes} vacantes.`:""}`);
  if (R.conOperador && R.conOperador.n) ins.push(`<b>Con ${esc(O.operador)}</b> (${O.operadorCerteza==="confirmado"?"operador confirmado de la PGN":"operador probable de la PGN"}): ${R.conOperador.casos.map(c=>`${esc(c.entidad)} ${c.anio}, ${fmtN(c.funcional)} en conocimientos y puesto ${c.puesto??"—"}`).join("; ")}. Es tu referencia directa del estilo de preguntas.`);
  if (R.noAsistio.n) ins.push(`<b>No asististe a la prueba en ${R.noAsistio.n} de tus ${R.noAsistio.inscripciones} inscripciones.</b> La PGN no reprograma la fecha por ningún motivo. ${st.cal.testDate?`Tu prueba está registrada para el ${esc(st.cal.testDate)}.`:`Registra la fecha en el <a href="#calendario">calendario</a> apenas la publiquen.`}`);
  return ins;
}
function vDiagnostico(){
  const pf = st.perfil, meta = diagMeta(), est = diagEstimate(), sh = diagShares(), sj = sjAcc();
  const days = st.cal.testDate ? Math.ceil((new Date(st.cal.testDate+"T00:00:00")-new Date())/86400000) : null;
  const k = (v,l,s) => `<div class="card kpi"><div class="v">${v}</div><div class="l">${l}</div>${s?`<div class="s">${s}</div>`:""}</div>`;
  const C = pf && pf.objetivo.competencia;
  const gap = est ? meta - est.p : null;
  const imp = `<div class="row"><label class="btn ${pf?"":"pri"}" for="pfF">${pf?"Actualizar el perfil (JSON)":"Importar el perfil (JSON)"}</label><input type="file" id="pfF" accept="application/json,.json" hidden>${pf?`<button class="btn ghost" id="pfDel">Quitar el perfil</button>`:""}</div>`;
  const privacy = `El perfil queda solo en tu progreso privado (este navegador y tu cuenta de claude.ai). No se publica con la plataforma.`;
  const kDef = Math.round(est ? est.p : meta), cDef = Math.round(diagComp());
  const sim = `<div class="card stack" style="gap:10px"><h3 style="margin:0">Simulador de puntaje final</h3>
    <p class="small muted" style="margin:0">Conocimientos × 70 % + comportamental × 20 % + antecedentes × 10 %. Valores iniciales: ${est?"tu estimación actual":"tu meta"}, ${pf?"la mediana de tu historial en la comportamental":"tu juicio situacional"} y tus antecedentes (los guardo cuando los cambias).</p>
    <div class="row"><label class="f">Conocimientos<input id="dK" type="number" min="0" max="100" step="0.5" value="${kDef}"></label><label class="f">Comportamental<input id="dC" type="number" min="0" max="100" step="0.5" value="${cDef}"></label><label class="f">Antecedentes<input id="dA" type="number" min="0" max="100" step="1" value="${diagAnte()}"></label></div>
    <div id="dOut" class="note"></div></div>`;
  const shares = `<div class="card stack" style="gap:10px"><h3 style="margin:0">Cómo repartir tu tiempo de estudio</h3>
    <p class="small muted" style="margin:0">Sugerencia según la brecha entre tu dominio de cada módulo y tu meta de ${fmtN(meta)}, ponderada por el peso del plan. No cambia los pesos del plan; los módulos que faltan se suman cuando se carguen.</p>
    <div class="scroll"><table class="t"><thead><tr><th>Módulo</th><th>Peso del plan</th><th>Tu dominio</th><th>Tiempo sugerido</th></tr></thead><tbody>
    ${sh.mods.map(x=>`<tr><td><a href="#modulo-${x.m.n}">M${x.m.n} · ${esc(x.m.corto||x.m.titulo)}</a></td><td class="mono">${x.m.weight} %</td><td class="mono">${fmtPct(x.d)}</td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><span class="mono">${Math.round(x.share)} %</span><span style="flex:1;min-width:60px">${bar(x.share*2.5)}</span></div></td></tr>`).join("")}
    <tr><td><a href="#modulo-13">M13 · Competencias</a></td><td class="mono">${MBY[13]?MBY[13].weight:"—"} %</td><td class="mono">${fmtPct(sj.p)}</td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><span class="mono">${sh.s13} %</span><span style="flex:1;min-width:60px">${bar(sh.s13*2.5)}</span></div></td></tr>
    </tbody></table></div>
    <p class="small" style="margin:0">${sh.fuerte?`La comportamental es tu fuerte: basta con mantenerla, con un simulacro comportamental de 40 cada 3 o 4 semanas.`:`Dale un 10 % a la comportamental hasta tener un historial fuerte (mediana de 85 o más).`}</p></div>`;
  const head = `<div class="head"><div><div class="eyebrow">Personalización con tu historial de concursos</div><h1>Mi diagnóstico</h1>
    <p class="lead">${pf?`Perfil generado el ${esc(pf.generado)} para ${esc(pf.objetivo.empleo)}.`:"Importa tu perfil para ver qué dicen tus concursos anteriores sobre cómo estudiar."}</p></div></div>`;
  const kpis = `<div class="grid g3">
    <div class="card kpi"><div class="v"><input id="dMeta" type="number" min="65" max="100" step="0.5" value="${meta}" aria-label="Meta en conocimientos" style="width:5.2ch;font:inherit;color:inherit;background:transparent;border:0;border-bottom:1px dashed var(--line);padding:0"></div><div class="l">Meta en conocimientos</div><div class="s">${pf&&st.diag.meta==null?"Sugerida por el perfil":"Puedes cambiarla"}</div></div>
    ${k(est?fmtPct(est.p):"—","Estimación actual",est?`Promedio de tus últimas ${est.n} evaluaciones de 20+ preguntas`:"Presenta un examen de módulo o un simulacro")}
    ${k(gap==null?"—":gap<=0?"✓":"+"+fmtN(Math.round(gap*10)/10),gap!=null&&gap<=0?"Meta alcanzada":"Puntos que faltan para la meta",est&&est.pG!=null?`General ${fmtPct(est.pG)} · específico ${fmtPct(est.pE)}`:"")}
    ${C?k(fmtN(C.admitidosPorVacante),"Admitidos por vacante",`${C.admitidos} admitidos · ${C.vacantes} vacantes${C.aprobaranEstimado!=null?` · ~${C.aprobaranEstimado} aprobarían`:""}`):""}
    ${k(days!=null?days:"—","Días para la prueba",days!=null?esc(st.cal.testDate):`<a href="#calendario">Registrar la fecha</a>`)}
  </div>`;
  const winMin = pf && pf.resumen.primerosPuestos.n ? pf.resumen.primerosPuestos.conocimientos.min : null, cut = winMin ?? 75;
  const warn = est && est.n>=3 && est.p<cut ? `<div class="note warn"><b>Tu promedio de las últimas evaluaciones (${fmtPct(est.p)}) está por debajo de ${fmtN(cut)}.</b> ${winMin!=null?`Tu nota más baja en conocimientos cuando quedaste de primero fue ${fmtN(winMin)}.`:""} Refuerza los módulos de arriba en la tabla antes de seguir con lecciones nuevas.</div>` : "";
  const caveat = `<p class="small muted">El porcentaje de aciertos de la plataforma no es el puntaje estandarizado de la prueba: úsalo como tendencia, no como predicción exacta.</p>`;
  if (!pf) return `<div class="stack">${head}
    <div class="card stack" style="gap:10px"><h3 style="margin:0">Importa tu perfil</h3>
      <p>Lo genera el Observatorio del Mérito con <span class="mono">.\\scripts\\28_perfil_estudio.ps1</span> y queda en <span class="mono">reportes/perfil_estudio_PGN-ASESOR.json</span>.</p>
      <p class="small muted">${privacy}</p>${imp}</div>
    ${kpis}${warn}${sim}${shares}${caveat}</div>`;
  const H = pf.historial || [], HF = H.filter(h=>h.funcional!=null);
  const ins = diagInsights(pf);
  const hist = `<div class="card chart"><div class="head"><h3>Tus notas en conocimientos</h3><span class="small muted">${HF.length} pruebas, de la más antigua a la más reciente</span></div>${chartLine(HF.map(h=>({pct:h.funcional, title:`${h.entidad} ${h.anio}`})), Math.max(66, Math.min(100, Math.round(meta))), "meta "+fmtN(meta))}</div>
    <div class="card"><h3>Historial de concursos</h3><div class="scroll"><table class="t"><thead><tr><th>Concurso</th><th>Año</th><th>Conocimientos</th><th>Comportamental</th><th>Puesto</th><th>Admitidos por vacante</th><th>Resultado</th></tr></thead><tbody>
    ${H.slice().reverse().map(h=>`<tr><td>${esc(h.entidad)}<div class="small muted">${esc(h.empleo)}</div></td><td class="mono">${h.anio??"—"}</td><td class="mono">${h.funcional==null?"—":`${fmtN(h.funcional)}${h.margen!=null?` <span class="pill ${h.margen<0?"bad":h.margen<3?"warn":"ok"}">${h.margen<0?"":"+"}${fmtN(h.margen)}</span>`:""}`}</td><td class="mono">${fmtN(h.comportamental)}</td><td class="mono">${h.puesto?`${h.puesto}${h.vacantes?` · ${h.vacantes} vac.`:""}`:"—"}</td><td class="mono">${fmtN(h.porVacante)}</td><td class="small">${esc(h.resultado)}</td></tr>`).join("")}
    </tbody></table></div><p class="small muted" style="margin-top:8px">La etiqueta junto a la nota es el margen sobre el mínimo de esa prueba: rojo = eliminado, ámbar = menos de 3 puntos.</p></div>`;
  return `<div class="stack">${head}${kpis}${warn}
    <div class="card"><h3>Lo que dicen tus concursos</h3><ul class="stack" style="gap:8px;padding-left:18px;margin:0">${ins.map(t=>`<li>${t}</li>`).join("")}</ul>
      <div class="note" style="margin-top:12px"><b>Meta sugerida: ${fmtN(pf.meta.conocimientos)} en conocimientos.</b> ${esc(pf.meta.razon)}</div></div>
    ${shares}${sim}${hist}
    <div class="card stack" style="gap:8px"><h3 style="margin:0">Perfil</h3><p class="small muted" style="margin:0">${esc(pf.fuente)}. ${privacy}</p>${imp}</div>${caveat}</div>`;
}
AFTER.diagnostico = () => {
  $("#pfF") && $("#pfF").addEventListener("change", e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader();
    rd.onload=()=>{ try { const o=JSON.parse(rd.result);
      if (!o || o.esquema!=="perfil_estudio 1.0" || !o.resumen || !o.objetivo || !Array.isArray(o.historial)) throw 0;
      st.perfil=o; touch(); toast("Perfil importado"); render();
    } catch(err){ toast("El archivo no es un perfil de estudio válido (perfil_estudio 1.0)"); } }; rd.readAsText(f); });
  $("#pfDel") && $("#pfDel").addEventListener("click",()=>modal("Quitar el perfil","<p>Se borra el perfil importado de tu progreso. Tus evaluaciones no cambian.</p>",[{label:"Cancelar"},{label:"Quitar",pri:true,fn:()=>{ st.perfil=null; touch(); render(); }}]));
  $("#dMeta").addEventListener("change", e=>{ const v=+e.target.value; st.diag.meta = v>=65 && v<=100 ? v : null; touch(); keepScroll=true; render(); });
  const calc = () => { const K=+$("#dK").value||0, C=+$("#dC").value||0, A=+$("#dA").value||0, meta=diagMeta();
    const tot = Math.trunc((K*.7+C*.2+A*.1)*100)/100, need = Math.max(65, Math.ceil((70-C*.2-A*.1)/.7*10)/10);
    $("#dOut").innerHTML = K<65 ? `Con ${fmtN(K)} en conocimientos no superas la eliminatoria (mínimo 65): quedas fuera del concurso.` :
      `Puntaje final: <b class="mono">${fmtN(tot)}</b> → ${tot>=70?"integrarías la lista de elegibles (70 o más).":"no alcanzarías la lista de elegibles (menos de 70)."} Para entrar a la lista te bastan <b>${fmtN(need)}</b> en conocimientos; con tu meta de ${fmtN(meta)} el total sería <b class="mono">${fmtN(Math.trunc((meta*.7+C*.2+A*.1)*100)/100)}</b>. Cada punto en conocimientos suma 0,7 al total; subir la comportamental de ${fmtN(C)} a ${fmtN(Math.min(100,C+8))} suma ${fmtN(Math.round((Math.min(100,C+8)-C)*.2*100)/100)}.`; };
  ["dK","dC"].forEach(i=>$("#"+i).addEventListener("input",calc));
  $("#dA").addEventListener("input",()=>{ calc(); const v=+$("#dA").value; if (v>=0 && v<=100){ st.diag.A=v; touch(); } });
  calc();
};

/* ---------- Vista: Convocatoria ---------- */
function vConvocatoria(){
  const M = P.manual;
  return `<div class="stack">
  <div class="head"><div><div class="eyebrow">${tagHtml("MANUAL")} Fuente: formato de convocatoria y resoluciones aportadas</div><h1>Convocatoria No. 51-2026</h1><p class="lead">Extracto del Manual Específico de Funciones para tu cargo y reglas de la prueba. Es el documento rector del estudio.</p></div></div>
  <div class="note"><b>No confundas tres listas de funciones.</b><div class="scroll" style="margin-top:6px"><table class="t"><tbody>${M.noConfundir.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="grid g2">
    <div class="card"><h3>Identificación del empleo</h3><div class="scroll"><table class="t"><tbody>${M.identificacion.map(r=>`<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="card stack" style="gap:10px"><h3>Requisitos mínimos</h3><p><b>Estudio.</b> ${esc(M.requisitos.estudio)}</p><p><b>Experiencia.</b> ${esc(M.requisitos.experiencia)}</p><p><b>Equivalencias.</b> ${esc(M.requisitos.equivalencias)}</p><p class="small muted">${esc(M.requisitos.acreditacion)}</p></div>
  </div>
  <div class="card"><h3>Propósito principal</h3><p style="max-width:75ch">${esc(M.proposito)}</p></div>
  <div class="card"><h3>Las 16 funciones esenciales</h3><ol class="stack" style="gap:8px;padding-left:22px;margin:0">${M.funciones.map((f,i)=>`<li id="f${i+1}"><span>${esc(f)}</span> ${P.modulos.filter(m=>m.funcs.includes(i+1)&&m.estado==="listo").map(m=>`<a class="pill gold" href="#modulo-${m.n}">M${m.n}</a>`).join(" ")}</li>`).join("")}</ol></div>
  ${functionsDiagram()}
  <div class="grid g2">
    <div class="card"><h3>Conocimientos esenciales específicos</h3><ul style="margin:0;padding-left:18px">${M.conocimientosEspecificos.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
    <div class="card"><h3>Conocimientos esenciales comunes</h3><ul style="margin:0;padding-left:18px">${M.conocimientosComunes.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
  </div>
  <div class="card"><h3>Competencias comportamentales</h3><div class="scroll"><table class="t"><thead><tr><th>Competencia</th><th>Tipo</th><th>Nivel</th></tr></thead><tbody>${M.competencias.map(c=>`<tr><td>${esc(c.nombre)}</td><td>${esc(c.tipo)}</td><td class="mono">${esc(c.nivel)}</td></tr>`).join("")}</tbody></table></div><p class="small muted" style="margin-top:8px">${esc(M.notaCompetencias)}</p></div>
  <div class="card"><h3>Pruebas, carácter y peso</h3><div class="scroll"><table class="t"><thead><tr><th>Prueba</th><th>Carácter</th><th>Mínimo</th><th>Peso</th><th>Nota</th></tr></thead><tbody>${M.pruebas.map(p=>`<tr><td><b>${esc(p.prueba)}</b></td><td>${esc(p.caracter)}</td><td class="mono">${esc(p.minimo)}</td><td class="mono">${p.peso} %</td><td class="small">${esc(p.nota)}</td></tr>`).join("")}</tbody></table></div>
    <div class="stack" style="gap:8px;margin-top:12px"><b>Calculadora de puntaje final</b>
      <div class="row"><label class="f">Conocimientos<input id="cK" type="number" min="0" max="100" value="80"></label><label class="f">Competencias<input id="cC" type="number" min="0" max="100" value="70"></label><label class="f">Antecedentes<input id="cA" type="number" min="0" max="100" value="40"></label></div>
      <div id="cOut" class="note"></div></div></div>
  <div class="card"><h3>Reglas clave del proceso</h3><ul class="stack" style="gap:6px;padding-left:18px;margin:0">${M.reglas.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div>
  <div class="card"><h3>Análisis de antecedentes (nivel asesor, Res. 133 de 2026)</h3><div class="grid g2"><div class="scroll"><table class="t"><thead><tr><th>Educación formal adicional</th><th>Puntaje</th></tr></thead><tbody>${M.antecedentes.educacion.map(r=>`<tr><td>${esc(r[0])}</td><td class="mono">${esc(r[1])}</td></tr>`).join("")}</tbody></table></div><div class="scroll"><table class="t"><thead><tr><th>Experiencia adicional</th><th>Puntaje</th></tr></thead><tbody>${M.antecedentes.experiencia.map(r=>`<tr><td>${esc(r[0])}</td><td class="mono">${esc(r[1])}</td></tr>`).join("")}</tbody></table></div></div><ul class="small" style="margin:10px 0 0;padding-left:18px">${M.antecedentes.notas.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div>
  <div class="card flat small"><b>Fuentes aportadas.</b><ul style="margin:6px 0 0;padding-left:18px">${P.fuentes.map(f=>`<li>${esc(f.nombre)}</li>`).join("")}</ul><p class="muted" style="margin-top:6px">No se aportaron el texto completo de las Resoluciones 108 y 212 de 2026 ni los ejes temáticos del operador; cuando la Universidad de Antioquia los publique, se validará el temario contra ellos.</p></div>
  </div>`;
}
AFTER.convocatoria = () => {
  const calc = () => { const K=+$("#cK").value||0, C=+$("#cC").value||0, A=+$("#cA").value||0; const tot = Math.trunc((K*.7+C*.2+A*.1)*100)/100;
    $("#cOut").innerHTML = K<65 ? `Con ${K} en conocimientos no superas la prueba eliminatoria (mínimo 65): quedas fuera del concurso.` :
      `Puntaje final: <b class="mono">${tot.toFixed(2).replace(".",",")}</b> → ${tot>=70?"integrarías la lista de elegibles (≥ 70).":"no alcanzarías la lista de elegibles (< 70)."} Para llegar a 70 con esos valores necesitarías <b>${Math.max(65,Math.ceil((70-C*.2-A*.1)/.7))}</b> en conocimientos.`; };
  ["cK","cC","cA"].forEach(i=>$("#"+i).addEventListener("input",calc)); calc();
};

/* ---------- Vista: Plan y módulos ---------- */
function vPlan(){
  const card = m => { const ls=lessonsOf(m.n); const ready=m.estado==="listo";
    return `<a class="card" href="#modulo-${m.n}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:8px">
      <div class="row" style="justify-content:space-between"><span class="eyebrow">Módulo ${m.n}${m.n===1?" · principal":""}</span>${ready?`<span class="pill ok">${ls.length} lecciones</span>`:`<span class="pill">próxima entrega</span>`}</div>
      <h3 style="margin:0">${esc(m.titulo)}</h3>
      <div class="small muted">Peso sugerido en el plan: ${m.weight} %${m.funcs.length?` · Funciones ${m.funcs.join(", ")}`:""}</div>
      ${ready?bar(modMastery(m.n)):""}</a>`; };
  const grp = (t,f) => `<div class="stack" style="gap:10px"><h2>${t}</h2><div class="grid g3">${P.modulos.filter(f).map(card).join("")}</div></div>`;
  const readyMods = P.modulos.filter(m=>m.estado==="listo");
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Módulos · unidades · lecciones · actividades</div><h1>Plan de estudios</h1><p class="lead">Organizado según el manual de funciones. Hay ${readyMods.length} módulos disponibles (${readyMods.map(m=>"M"+m.n+(m.parcial?" parcial":"")).join(", ")}); los demás tienen su temario definido y se cargarán en próximas entregas.</p></div></div>
  ${grp("Núcleo específico", m=>m.nucleo==="E")}${grp("Núcleo general", m=>m.nucleo==="G")}${grp("Prueba de competencias (20 %)", m=>m.nucleo==="C")}</div>`;
}
function vModulo(n){
  const m = MBY[n]; if (!m) return vPlan();
  const ls = lessonsOf(n);
  if (m.estado!=="listo") return `<div class="stack"><a href="#plan" class="small">← Plan de estudios</a><div class="head"><div><div class="eyebrow">Módulo ${n} · próxima entrega${m.prioridad?" · prioridad alta":""}</div><h1>${esc(m.titulo)}</h1></div></div>
    <div class="card"><h3>Temario previsto</h3><ul style="margin:0;padding-left:18px">${(P.temarioPendiente[n]||[]).map(t=>`<li>${tagify(esc(t))}</li>`).join("")}</ul>
    <p class="small muted" style="margin-top:10px">La estructura está lista: cada lección tendrá los 10 componentes, banco de preguntas por nivel, guion de podcast y preguntas orales. Mientras tanto, revisa los avances visuales en <a href="#recursos">Recursos visuales</a>.</p></div></div>`;
  const nq = n===13 ? (P.sjt||[]).length : qsOfMod(n).length;
  const pend = m.parcial && (P.temarioPendiente[n]||[]).length ? `<div class="card flat"><h3>Pendiente para la siguiente entrega</h3><ul style="margin:0;padding-left:18px">${P.temarioPendiente[n].map(t=>`<li>${esc(t.replace(/^Pendiente: /,""))}</li>`).join("")}</ul></div>` : "";
  return `<div class="stack"><a href="#plan" class="small">← Plan de estudios</a>
  <div class="head"><div><div class="eyebrow">Módulo ${n} · ${m.nucleo==="G"?"núcleo general":m.nucleo==="E"?"núcleo específico":"prueba comportamental"} · ${nq} ${n===13?"ítems de juicio situacional":"preguntas en el banco"}${m.parcial?" · primera entrega":""}</div><h1>${esc(m.titulo)}</h1></div>
  <div class="row">${n===13?`<button class="btn pri" data-start="comp">Práctica comportamental (20)</button><button class="btn" data-start="comp40">Simulacro de 40</button>`:`<button class="btn pri" data-start="modulo" data-mod="${n}">Examen del módulo (20)</button>`}${P.audio[n]?`<a class="btn" href="#carro">Modo carro</a>`:""}</div></div>
  <div class="stack" style="gap:10px">${ls.map(l=>{ const s=lessonStatus(l.id); return `<a class="card les-row" href="#leccion-${l.id}">
    <span class="mono" style="font-size:1.1rem;color:var(--gold-ink)">${l.num}</span><div style="min-width:0"><b>${esc(l.titulo)}</b><div class="small muted">Funciones ${l.funcs.join(", ")} · ${l.horas} h · ${l.mod===13?"juicio situacional":qsOfLesson(l.id).length+" preguntas"}${INFO_LES.has(l.id)?" · informativa, fuera de los simulacros":""}</div></div><span class="pill ${s.k}">${esc(s.t)}</span></a>`; }).join("")}</div>${pend}</div>`;
}
AFTER.modulo = () => bindStart();

/* ---------- Vista: Lección ---------- */
function vLeccion(id){
  const l = LBY[id]; if (!l) return vPlan();
  const L = st.lessons[id] = st.lessons[id]||{}; if (!L.opened){ L.opened = Date.now(); touch(); }
  const ls = lessonsOf(l.mod), i = ls.indexOf(l), prev=ls[i-1], next=ls[i+1];
  const secs = ["Objetivo","Explicación","Marco normativo y estándares","Definiciones clave","Aplicación al cargo","Casos prácticos","Errores frecuentes","Resumen ejecutivo","Mapa conceptual","Repaso y evaluación"];
  const S = (k, inner) => `<section class="sec" id="s${k}"><div class="sh"><span class="n">${String(k).padStart(2,"0")}</span><h2>${secs[k-1]}</h2></div>${inner}</section>`;
  const st_ = lessonStatus(id);
  return `<div class="lesson"><div class="stack" style="gap:28px">
  <div><a href="#modulo-${l.mod}" class="small">← Módulo ${l.mod}: ${esc(MBY[l.mod].titulo)}</a>
    <div class="eyebrow" style="margin-top:12px">Lección ${l.num} · ${MBY[l.mod].nucleo==="G"?"núcleo general, desde cero":MBY[l.mod].nucleo==="E"?"núcleo específico, nivel experto aplicado":"prueba comportamental · 20 %"} · ${l.horas} h</div>
    <h1 style="margin-top:4px">${esc(l.titulo)}</h1>
    <div class="row" style="margin-top:10px"><span class="pill ${st_.k}">${esc(st_.t)}</span>${l.funcs.map(f=>`<a class="pill gold" href="#convocatoria" title="${esc(P.manual.funciones[f-1])}">Función ${f}</a>`).join("")}</div></div>
  ${INFO_LES.has(l.id)?`<p class="note warn"><b>Lección informativa.</b> Sirve para entender el concurso, pero es poco probable que la prueba escrita la evalúe: sus preguntas no entran en el quiz diario, los exámenes por módulo, los simulacros ni el examen final, y no cuentan en tu preparación global. Puedes practicarlas con su evaluación de dominio.</p>`:""}
  ${S(1, `<p class="note">${esc(l.objetivo)}</p>`)}
  ${S(2, `<div class="prose">${l.explicacion.map(p=>`<p>${tagify(p)}</p>`).join("")}</div>`)}
  ${S(3, `<div class="scroll"><table class="t"><tbody>${l.marco.map(m=>`<tr><td style="width:1%">${tagHtml(m.tag)}</td><td><b>${esc(m.ref)}</b><div class="small muted">${esc(m.txt)}</div></td></tr>`).join("")}</tbody></table></div><p class="small muted" style="margin-top:8px">Las normas marcadas como consultadas el 19-nov-2026 se verificaron en fuentes oficiales o normogramas. Las demás reflejan el texto conocido a la fecha de elaboración: confirma vigencia en SUIN-Juriscol o en el Gestor Normativo de Función Pública. Las normas ISO son de pago: confirma la redacción literal con tu ejemplar.</p>`)}
  ${S(4, `<div class="defs">${l.definiciones.map(d=>`<div>${esc(d[0])}</div><div>${esc(d[1])}</div>`).join("")}</div>`)}
  ${S(5, `<div class="stack" style="gap:10px"><div class="stack" style="gap:6px">${l.funcs.map(f=>`<div class="small">${tagHtml("MANUAL")}<b>Función ${f}.</b> ${esc(P.manual.funciones[f-1])}</div>`).join("")}</div><p class="prose">${esc(l.aplicacion)}</p></div>`)}
  ${S(6, `<div class="stack" style="gap:8px">${l.casos.map(c=>`<details class="case"><summary>${tagHtml("EJEMPLO")}${esc(c.t)}</summary><div class="body"><p>${esc(c.s)}</p><p><b>Análisis:</b> ${esc(c.r)}</p></div></details>`).join("")}</div><p class="small muted" style="margin-top:6px">Piensa tu respuesta antes de abrir el análisis.</p>`)}
  ${S(7, `<div class="stack" style="gap:12px">${l.errores.map(e=>`<div><div class="vs"><div class="side-a">${esc(e.a)}</div><span class="x">frente a</span><div class="side-b">${esc(e.b)}</div></div><p class="small" style="margin-top:6px">${esc(e.x)}</p></div>`).join("")}</div>`)}
  ${S(8, `<ul class="stack" style="gap:6px;padding-left:18px;margin:0">${l.resumen.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`)}
  ${S(9, diagram(l.diagrama))}
  ${S(10, `<div class="stack"><div class="row"><button class="btn pri" data-start="leccion" data-les="${l.id}">Evaluación de dominio (${l.mod===13?"10 ítems de juicio situacional":Math.min(10,qsOfLesson(l.id).length)+" preguntas"})</button><span class="small muted">Registra tu resultado. 80 % o más marca la lección como dominada.</span></div>
    <div><h3>Flashcards</h3><p class="small muted">Toca la tarjeta para voltearla. Si no la sabías, márcalo y entrará hoy a Tarjetas (Anki).</p>
    <div class="grid g2" id="fcGrid">${l.flash.map((f,j)=>`<div><div class="flash" data-fc="${j}"><div class="in"><div class="fa">${esc(f[0])}</div><div class="fb">${esc(f[1])}</div></div></div><div class="row" style="margin-top:6px;gap:6px"><button class="btn sm ghost" data-fk="f:${l.id}:${j}" data-ok="0">No la sabía</button><button class="btn sm ghost" data-fk="f:${l.id}:${j}" data-ok="1">La sabía</button></div></div>`).join("")}</div></div></div>`)}
  <div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:16px">${prev?`<a class="btn" href="#leccion-${prev.id}">← ${prev.num} ${esc(prev.titulo.slice(0,40))}</a>`:"<span></span>"}${next?`<a class="btn" href="#leccion-${next.id}">${next.num} ${esc(next.titulo.slice(0,40))} →</a>`:`<a class="btn" href="#modulo-${l.mod}">Volver al módulo</a>`}</div>
  </div>
  <nav class="toc" aria-label="Contenido de la lección">${secs.map((s,k)=>`<a href="#leccion-${id}" data-go="s${k+1}">${String(k+1).padStart(2,"0")} ${s}</a>`).join("")}</nav></div>`;
}
AFTER.leccion = () => {
  bindStart();
  $$("[data-go]").forEach(a=>a.addEventListener("click",e=>{ e.preventDefault(); const t=$("#"+a.dataset.go); t&&t.scrollIntoView({behavior:"smooth"}); }));
  $$(".flash").forEach(f=>f.addEventListener("click",()=>f.classList.toggle("flip")));
  $$("[data-fk]").forEach(b=>b.addEventListener("click",()=>{ const ok=b.dataset.ok==="1", k=b.dataset.fk;
    if (!ok){ ankiFail(k); toast("Agregada a Tarjetas para repasarla hoy"); } else { const added = ankiKnown(k); toast(added?"Bien: volverá en unos días":"Esta tarjeta ya está programada en Tarjetas"); } touch(); }));
};

/* ---------- Motor de exámenes ---------- */
const EX = {
  diario:{title:"Quiz diario",n:10,fb:"inm"}, leccion:{title:"Evaluación de dominio",n:10,fb:"inm"}, modulo:{title:"Examen por módulo",n:20,fb:"inm"},
  sim50:{title:"Simulacro funcional de 50",n:50,fb:"fin"}, sim100:{title:"Simulacro funcional de 100",n:100,fb:"fin",timer:"simMin"},
  udea:{title:"Simulacro completo 90 + 40",n:90,c:40,fb:"fin",timer:"udeaMin"},
  final:{title:"Examen final acumulativo 90 + 40",n:90,c:40,fb:"fin",timer:"finalMin"},
  comp:{title:"Práctica comportamental",c:20,fb:"inm"}, comp40:{title:"Simulacro comportamental de 40",c:40,fb:"fin"},
  repaso:{title:"Repaso de fallos",n:15,fb:"inm"}, custom:{title:"Práctica personalizada",n:15,fb:"inm"}
};
const G_SHARE = 1/3; /* referencia: examen de la Contraloría del mismo operador (30 de 90 en el bloque general) */
const DEF_MIN = { simMin:150, finalMin:240, udeaMin:240 };
function spread(pool, n){
  const by = {}; shuffle(pool).forEach(q=>{ (by[q.l]=by[q.l]||[]).push(q); });
  const lists = shuffle(Object.values(by)); const out=[];
  while(out.length<n && lists.some(x=>x.length)) for (const x of lists){ if(x.length && out.length<n) out.push(x.shift()); }
  return out;
}
/* Los bloques de caso (q.g) se mantienen juntos y en su orden. */
function asUnits(list){ const units=[], seen={}; list.forEach(q=>{ if(q.g){ if(!seen[q.g]){ seen[q.g]=[]; units.push(seen[q.g]); } seen[q.g].push(q); } else units.push([q]); }); return units; }
/* Primero lo menos respondido, al azar entre iguales: así los simulacros rotan todo el banco. */
function pickUnits(pool, n){
  const seen = q => (st.q[q.id]||{}).a||0;
  const units = asUnits(pool).map(u=>({u, k: u.reduce((s,q)=>s+seen(q),0)/u.length + Math.random()*.9})).sort((a,b)=>a.k-b.k).map(x=>x.u);
  const out=[]; for (const u of units){ if (out.length+u.length<=n) out.push(...u); if (out.length>=n) break; }
  return out;
}
const SIT_SHARE = .7; /* parte situacional de cada simulacro; el resto son conceptuales y normativas */
function pickFunctional(N){
  const nG = Math.round(N*G_SHARE);
  const take = (nuc,k) => {
    const pool = EXQ.filter(q=>q.nuc===nuc), sit = q => isSit(q) || !!q.g;
    const sel = pickUnits(pool.filter(sit), Math.round(k*SIT_SHARE));
    sel.push(...pickUnits(pool.filter(q=>!sit(q)), k-sel.length));
    if (sel.length<k){ const used=new Set(sel.map(q=>q.id)); sel.push(...pickUnits(pool.filter(q=>!used.has(q.id) && !q.g), k-sel.length)); }
    return sel;
  };
  const G = take("G", nG), E = take("E", N-G.length);
  return [...shuffle(asUnits(G)).flat(), ...shuffle(asUnits(E)).flat()];
}
const pickSJT = k => shuffle(P.sjt||[]).slice(0,k);
function pickQuestions(type, opt={}){
  const all = EXQ;
  if (type==="leccion") return LBY[opt.les].mod===13 ? pickSJT(10) : shuffle(qsOfLesson(opt.les)).slice(0,10);
  if (type==="modulo") return opt.mod===13 ? pickSJT(20) : spread(qsOfMod(opt.mod), 20);
  if (type==="comp") return pickSJT(20);
  if (type==="comp40") return pickSJT(40);
  if (type==="repaso"){
    if (opt.ids) return shuffle(opt.ids.map(id=>QBY[id]).filter(Boolean));
    let ids = dueKeys("q:").map(k=>k.slice(2)).filter(id=>QBY[id]).sort((a,b)=>st.srs["q:"+a].d.localeCompare(st.srs["q:"+b].d));
    if (!ids.length) ids = Object.entries(st.q).filter(([id,r])=>QBY[id] && r.a>r.c).sort((a,b)=>(b[1].a-b[1].c)-(a[1].a-a[1].c)).map(([id])=>id);
    return shuffle(ids.slice(0,15).map(id=>QBY[id])); }
  if (type==="custom"){ const p = all.filter(q=>(opt.nuc==="all"||q.nuc===opt.nuc) && (opt.lv==="all"||q.lv===+opt.lv) && (opt.t==="all"||(opt.t==="sit"?isSit(q):q.t===opt.t))); return spread(p, Math.min(+opt.n||15, p.length)); }
  if (type==="diario"){
    const due = dueKeys("q:").map(k=>QBY[k.slice(2)]).filter(q=>q && !isInfo(q)).slice(0,5);
    const ids = new Set(due.map(q=>q.id));
    const rest = all.filter(q=>!ids.has(q.id) && !q.g).map(q=>{ const r=st.q[q.id]; const w = (!r? 3 : (r.a-r.c)*2 + (r.h&&r.h.slice(-1)==="0"?3:0) + 1) * (isSit(q)?1.5:1); return {q, k: Math.random()*w}; }).sort((a,b)=>b.k-a.k).map(x=>x.q);
    return shuffle([...due, ...rest.slice(0, 10-due.length)]);
  }
  const cfg = EX[type];
  return [...pickFunctional(cfg.n), ...(cfg.c ? pickSJT(cfg.c) : [])];
}
function startExam(type, opt={}){
  const qs = pickQuestions(type, opt);
  if (!qs.length){ toast(type==="repaso"?"No tienes preguntas falladas pendientes. ¡Bien!":"No hay preguntas con esos filtros."); return; }
  const cfg = EX[type];
  let title = cfg.title; if (type==="leccion") title += " · "+LBY[opt.les].num; if (type==="modulo") title += " "+opt.mod;
  const mins = !opt.timed ? 0 : (cfg.timer ? (+st.settings[cfg.timer] || DEF_MIN[cfg.timer]) : (type==="sim50" ? 75 : 0));
  const parked = parkActive();
  st.active = { type, opt, title, fb: cfg.fb, ids: qs.map(q=>q.id), ord: qs.map(q=>shuffle(q.sjt?[0,1,2]:[0,1,2,3])), ans: qs.map(()=>null), done: qs.map(()=>false), flags: qs.map(()=>false), rev: qs.map(()=>false), i:0, start: Date.now(), deadline: mins? Date.now()+mins*60000 : 0 };
  touch(); if (parked) toast("El examen anterior quedó guardado en Exámenes y simulacros");
  if (location.hash==="#examen") render(); else location.hash = "#examen";
}
/* Exámenes en pausa: el que está en curso pasa a st.saved si ya tiene avance. */
const hasProgress = A => A && (A.i>0 || A.ans.some(x=>x!=null));
function parkActive(){
  exClock(false); const A = st.active; st.active = null; if (!hasProgress(A)) return false;
  st.saved = st.saved || []; A.paused = Date.now(); st.saved.unshift(A); if (st.saved.length>8) st.saved = st.saved.slice(0,8);
  return true;
}
function resumeSaved(k){
  const A = (st.saved||[])[k]; if (!A) return;
  st.saved.splice(k,1); parkActive(); st.active = A; touch(); location.hash = "#examen";
}
function bindStart(){ $$("[data-start]").forEach(b=>b.addEventListener("click",()=>startExam(b.dataset.start,{mod:+b.dataset.mod, les:b.dataset.les, timed:b.dataset.timed==="1"}))); }
let timerInt=null;
/* Tiempo real en el examen: solo corre con la vista abierta y visible */
let exRef=null, exT=0;
const onExam = () => location.hash==="#examen" && document.visibilityState==="visible";
function exClock(run){
  const now = Date.now(); if (exRef) exRef.spent = (exRef.spent||0) + now - exT;
  exRef = run ? st.active : null; exT = now;
}
function vExamen(){
  const A = st.active; if (!A) return `<div class="empty">No hay un examen en curso. <a href="#examenes">Elegir un examen</a></div>`;
  const q = ITEM(A.ids[A.i]); if (!q){ st.active=null; touch(); return `<div class="empty">El examen en curso usaba preguntas que ya no existen. <a href="#examenes">Elegir otro examen</a></div>`; }
  A.rev = A.rev || A.ids.map(()=>false);
  const ord = A.ord[A.i], n = A.ids.length, sel = A.ans[A.i], shown = (A.fb==="inm" && A.done[A.i]) || (A.fb==="fin" && A.rev[A.i]);
  const letters="ABCD";
  const opts = ord.map((oi,k)=>{ let cls = sel===oi?"sel":"";
    if (shown && !q.sjt){ if (oi===0) cls="right"; else if (sel===oi) cls="wrong"; }
    const badge = shown && q.sjt ? `<span class="pts p${q.p[oi]}">${q.p[oi]} pt${q.p[oi]>1?"s":""}</span>` : "";
    return `<button class="opt ${cls}" data-o="${oi}" ${shown?"disabled":""}><span class="k">${letters[k]}</span><span>${esc(q.o[oi])}</span>${badge}</button>`; }).join("");
  const answered = A.ans.filter(x=>x!=null).length;
  const nF = A.ids.filter(id=>!SBY[id]).length, mixed = nF>0 && nF<n;
  const sect = mixed ? (q.sjt ? `Bloque comportamental · ${A.i-nF+1} de ${n-nF}` : `Bloque funcional · ${A.i+1} de ${nF}`) : "";
  const pills = q.sjt
    ? `<span class="pill">Competencias comportamentales</span><span class="pill gold">${esc(q.c)}</span><span class="pill">Juicio situacional · 3, 2 o 1 punto</span><span class="pill">Ítem original, no oficial</span>`
    : `<span class="pill">${q.nuc==="G"?"Núcleo general":"Núcleo específico"}</span><span class="pill">${NIV[q.lv]}</span><span class="pill">${isSit(q)?"Situacional":"Conceptual"} · ${TIPOS[q.t]}</span><span class="pill">Lección ${LBY[q.l].num}</span><span class="pill">Pregunta original, no oficial</span>`;
  const ctx = q.g && GR[q.g] ? `<div class="ctx"><b>${esc(GR[q.g].titulo)}</b>${esc(GR[q.g].ctx)}</div>` : "";
  return `<div class="stack">
  <div class="head"><div><div class="eyebrow">${esc(A.title)}${sect?" · "+sect:""}</div><h2>Pregunta ${A.i+1} de ${n}</h2></div>
    <div class="row">${A.deadline?`<span class="timer mono" id="timer"></span><button class="btn sm ghost" id="exNoTime">Quitar tiempo</button>`:""}<span class="small muted">${answered} respondidas</span><button class="btn sm" id="exQuit">Salir</button><button class="btn sm pri" id="exEnd">Finalizar</button></div></div>
  ${bar((A.i+1)/n*100)}
  <div class="card qbox">
    <div class="row" style="gap:6px">${pills}</div>
    ${ctx}
    <p class="qtext">${esc(q.q)}</p><div class="opts">${opts}</div>
    ${shown?feedback(q, sel):""}
    <div class="row" style="justify-content:space-between">
      <div class="row">${A.i>0?`<button class="btn" id="exPrev">← Anterior</button>`:""}${A.fb==="fin" && !shown?`<button class="btn" id="exCheck" ${sel==null?"disabled":""}>Ver si quedó bien</button>`:""}${A.fb==="fin"?`<button class="btn ghost" id="exFlag">${A.flags[A.i]?"Quitar marca":"Marcar para revisar"}</button>`:""}</div>
      <div class="row">${A.fb==="inm" && !shown ? `<button class="btn pri" id="exAnswer" ${sel==null?"disabled":""}>Responder</button>` : (A.i<n-1?`<button class="btn pri" id="exNext">Siguiente →</button>`:`<button class="btn pri" id="exEnd2">Ver resultados</button>`)}</div>
    </div></div>
  ${A.fb==="fin"?`<div class="card"><div class="small muted" style="margin-bottom:8px">Navegación: azul = respondida, verde o rojo = ya revisada, borde naranja = marcada${mixed?` · las preguntas ${nF+1} a ${n} son comportamentales`:""}</div><div class="palette">${A.ids.map((_,k)=>`<button data-go="${k}" class="${A.ans[k]!=null?"ans":""} ${A.rev[k]?(ITEM(A.ids[k])&&ITEM(A.ids[k]).sjt?(ITEM(A.ids[k]).p[A.ans[k]]===3?"rok":"rbad"):(A.ans[k]===0?"rok":"rbad")):""} ${A.flags[k]?"flag":""} ${k===A.i?"cur":""}">${k+1}</button>`).join("")}</div></div>`:""}
  </div>`;
}
function srcTag(s){
  return /Convocatoria|Res\. 0?76|Res\. 133|PGN|TI-PO|PETI|PEI|DO-M|DO-PR|Protocolo|Código de Integridad|MIPG|Guía Función Pública/i.test(s) ? "MANUAL"
    : (/^(Ley|Decreto|Constitución|C\.P\.|DL |Res\.|Resolución|Acuerdo|Circular|CONPES|Sentencia|CPACA|CGD)/i.test(s) ? "NORMA"
    : (/ISO|NIST|OWASP|CVSS|FIRST|CISA|RFC|CIS|Buenas|MITRE|ITIL|SecOps|Microsoft|Criptografía|marco lógico|MGA|Evaluación financiera/i.test(s) ? "ESTÁNDAR" : "NORMA"));
}
function feedback(q, sel){
  if (q.sjt){
    const pts = sel==null||sel<0 ? 0 : q.p[sel];
    const rows = [0,1,2].sort((a,b)=>q.p[b]-q.p[a]).map(i=>`<li${i===sel?' style="font-weight:600"':''}><span class="pts p${q.p[i]}">${q.p[i]} pt${q.p[i]>1?"s":""}</span> ${esc(q.o[i])}${i===sel?" (tu elección)":""}</li>`).join("");
    return `<div class="fb-box ${pts===3?"ok":"bad"}"><b>Obtuviste ${pts} de 3 puntos.</b><p>${esc(q.j)}</p><div><b>Ajuste de cada opción</b><ul style="list-style:none;padding-left:0;display:flex;flex-direction:column;gap:6px">${rows}</ul></div><div class="small">${tagHtml("MANUAL")}Competencia evaluada: ${esc(q.c)} (Diccionario de Competencias de la PGN). ${tagHtml("COMPLEMENTO")}Puntajes según los patrones de la lección 13.2; no son claves oficiales.</div></div>`;
  }
  const ok = sel===0;
  const wrongs = [1,2,3].map(i=>`<li><b>${esc(q.o[i])}</b>: ${esc(q.w[i-1])}</li>`).join("");
  return `<div class="fb-box ${ok?"ok":"bad"}"><b>${ok?"Correcto.":"Incorrecto."} ${ok?"":"La respuesta correcta es: "+esc(q.o[0])}</b><p>${esc(q.j)}</p><div><b>Por qué fallan las otras opciones</b><ul>${wrongs}</ul></div><div class="small">${tagHtml(srcTag(q.s))}Fuente: ${esc(q.s)}</div></div>`;
}
AFTER.examen = () => {
  const A = st.active; if (!A) return;
  const go = i => { A.i=i; touch(); keepScroll=false; render(); };
  $$(".opt").forEach(b=>b.addEventListener("click",()=>{ if ((A.fb==="inm" && A.done[A.i]) || (A.fb==="fin" && A.rev[A.i])) return; A.ans[A.i]=+b.dataset.o; touch(); keepScroll=true; render(); }));
  $("#exAnswer") && $("#exAnswer").addEventListener("click",()=>{ A.done[A.i]=true; const id=A.ids[A.i]; if (SBY[id]) recordSJT(id, A.ans[A.i]); else recordAnswer(id, A.ans[A.i]===0); touch(); keepScroll=true; render(); });
  $("#exNext") && $("#exNext").addEventListener("click",()=>go(A.i+1));
  $("#exPrev") && $("#exPrev").addEventListener("click",()=>go(A.i-1));
  $("#exCheck") && $("#exCheck").addEventListener("click",()=>{ if (A.ans[A.i]==null) return; A.rev[A.i]=true; touch(); keepScroll=true; render(); const f=$(".fb-box"); f && f.scrollIntoView({behavior:"smooth",block:"nearest"}); });
  $("#exNoTime") && $("#exNoTime").addEventListener("click",()=>modal("Quitar el límite de tiempo","<p>El examen seguirá sin cronómetro y podrás terminarlo cuando quieras.</p>",[{label:"Cancelar"},{label:"Quitar tiempo",pri:true,fn:()=>{ A.deadline=0; clearInterval(timerInt); touch(); keepScroll=true; render(); }}]));
  $("#exFlag") && $("#exFlag").addEventListener("click",()=>{ A.flags[A.i]=!A.flags[A.i]; touch(); keepScroll=true; render(); });
  $$(".palette [data-go]").forEach(b=>b.addEventListener("click",()=>go(+b.dataset.go)));
  const end = () => { const un = A.ids.length - A.ans.filter(x=>x!=null).length;
    if (A.fb==="inm"){ const pend = A.done.filter(x=>!x).length; if (pend) modal("Finalizar", `<p>Quedan ${pend} preguntas sin responder; contarán como incorrectas o con 0 puntos.</p>`, [{label:"Seguir respondiendo"},{label:"Finalizar",pri:true,fn:finishExam}]); else finishExam(); return; }
    modal("Finalizar examen", un?`<p>Tienes ${un} pregunta${un>1?"s":""} sin responder. Contarán como incorrectas o con 0 puntos.</p>`:`<p>Respondiste todas las preguntas.</p>`, [{label:"Seguir revisando"},{label:"Calificar",pri:true,fn:finishExam}]); };
  $("#exEnd") && $("#exEnd").addEventListener("click",end); $("#exEnd2") && $("#exEnd2").addEventListener("click",end);
  $("#exQuit").addEventListener("click",()=>modal("Salir del examen",`<p>El examen quedará guardado en la pregunta ${A.i+1} y podrás retomarlo desde Exámenes y simulacros.${A.deadline?" El cronómetro sigue corriendo mientras no estés; si no lo quieres, usa «Quitar tiempo».":""}</p>`,[{label:"Cancelar"},{label:"Salir",pri:true,fn:()=>{ location.hash="#examenes"; }}]));
  clearInterval(timerInt);
  if (A.deadline){ const tick=()=>{ const t=$("#timer"); if(!t){clearInterval(timerInt);return;} const s=Math.max(0,Math.round((A.deadline-Date.now())/1000)); t.textContent=`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; t.classList.toggle("low",s<600); if(s<=0){ clearInterval(timerInt); toast("Se acabó el tiempo"); finishExam(); } }; tick(); timerInt=setInterval(tick,1000); }
};
function recordAnswer(id, ok){
  const r = st.q[id] = st.q[id] || {a:0,c:0,h:""}; r.a++; if(ok) r.c++; r.h=(r.h+(ok?"1":"0")).slice(-20); r.last=Date.now();
  srsGrade("q:"+id, ok);
}
function recordSJT(id, sel){
  const q = SBY[id]; const pts = sel==null||sel<0 ? 0 : q.p[sel];
  st.sj = st.sj || {}; const r = st.sj[id] = st.sj[id] || {a:0,pts:0}; r.a++; r.pts += pts; r.last = Date.now();
}
function finishExam(){
  const A = st.active; if (!A) return; clearInterval(timerInt); exClock(false);
  const items = A.ids.map((id,k)=>{ const q=ITEM(id); const sel=A.ans[k]; return {id, q, sel, done:!!A.done[k], ok: q && !q.sjt && sel===0, pts: q && q.sjt ? (sel==null?0:q.p[sel]) : null}; }).filter(it=>it.q);
  items.forEach(it=>{ if (A.fb==="inm" && it.done) return; if (it.q.sjt) recordSJT(it.id, it.sel); else recordAnswer(it.id, it.ok); });
  const F = items.filter(i=>!i.q.sjt), S = items.filter(i=>i.q.sjt);
  const ok = F.filter(x=>x.ok).length, n=F.length;
  const G=[0,0],E=[0,0]; F.forEach(it=>{ const t=it.q.nuc==="G"?G:E; t[1]++; if(it.ok) t[0]++; });
  const cp = S.length ? [S.reduce((s,i)=>s+i.pts,0), 3*S.length] : null;
  const rec = { id: "e"+Date.now(), ts: Date.now(), type: A.type, title: A.title, n, ok, pct: n? pct(ok,n) : null, G, E, cp, dur: Math.round((A.spent ?? Date.now()-A.start)/1000), items: items.map(x=>[x.id, x.sel==null?-1:x.sel]), ord: A.ord };
  st.exams.push(rec);
  if (A.type==="leccion"){ const L=st.lessons[A.opt.les]=st.lessons[A.opt.les]||{}; const v = rec.pct!=null ? rec.pct : pct(cp[0],cp[1]); L.best=Math.max(L.best??0, v); L.evals=(L.evals||0)+1; }
  st.days[todayKey()] = true; st.active = null; touch();
  location.hash = "#resultado-"+rec.id;
}
/* Fallos de una evaluación: primero los respondidos mal y luego los que quedaron en blanco; máximo 30 */
const examFails = e => ((e&&e.items)||[]).filter(([id,sel])=>QBY[id] && sel!==0).sort((a,b)=>(a[1]<0)-(b[1]<0)).slice(0,30).map(([id])=>id);
function vResultado(id){
  const e = st.exams.find(x=>x.id===id); if (!e) return `<div class="empty">Resultado no encontrado. <a href="#examenes">Volver</a></div>`;
  const hasF = e.pct!=null, cpp = e.cp ? pct(e.cp[0], e.cp[1]) : null;
  const pass = hasF && e.pct>=65;
  const byL = {}; e.items.forEach(([qid,sel])=>{ const q=QBY[qid]; if(!q) return; const b=byL[q.l]=byL[q.l]||[0,0]; b[1]++; if(sel===0) b[0]++; });
  const review = (e.items||[]).map(([qid,sel],k)=>{ const q=ITEM(qid); if(!q) return "";
    const lab = q.sjt ? `<span class="pill ${q.p[sel]===3?"ok":"bad"}">${sel<0?0:q.p[sel]} de 3</span>` : `<span class="pill ${sel===0?"ok":"bad"}">${sel===0?"Acierto":"Fallo"}</span>`;
    const ctx = q.g && GR[q.g] ? `<div class="ctx"><b>${esc(GR[q.g].titulo)}</b>${esc(GR[q.g].ctx)}</div>` : "";
    return `<details class="case"><summary>${lab} ${k+1}. ${esc(q.q.length>110?q.q.slice(0,108)+"…":q.q)}</summary><div class="body">${ctx}<p>${esc(q.q)}</p><p><b>Tu respuesta:</b> ${sel<0?"Sin responder":esc(q.o[sel])}</p>${feedback(q, sel)}</div></details>`; }).join("");
  const est = hasF && e.cp ? `<div class="card small"><b>Lectura tipo prueba real.</b> Conocimientos ${fmtPct(e.pct)} (${e.pct>=65?"superaría":"no superaría"} la eliminatoria si el puntaje estandarizado se pareciera al porcentaje de aciertos) y comportamental ${fmtPct(cpp)} de los puntos posibles. Con ${st.diag.A ?? 60} en antecedentes, el total ponderado aproximado sería ${(e.pct*.7+cpp*.2+(st.diag.A ?? 60)*.1).toFixed(1).replace(".",",")} (lista de elegibles: 70 o más).</div>` : "";
  return `<div class="stack"><a href="#examenes" class="small">← Exámenes y simulacros</a>
  <div class="head"><div><div class="eyebrow">${new Date(e.ts).toLocaleString("es-CO")} · ${Math.round(e.dur/60)} min</div><h1>${esc(e.title)}</h1></div>
  <div class="row">${examFails(e).length?`<button class="btn" id="reRepaso">Repasar fallos (${examFails(e).length})</button>`:""}<a class="btn pri" href="#examenes">Otro examen</a></div></div>
  <div class="grid g3">
    ${hasF?`<div class="card kpi"><div class="v" style="color:${pass?"var(--ok)":"var(--bad)"}">${fmtPct(e.pct)}</div><div class="l">${e.ok} de ${e.n} correctas (funcional)</div><div class="s">${pass?"Por encima del mínimo de 65":"Por debajo del mínimo de 65"}</div></div>`:""}
    ${e.cp?`<div class="card kpi"><div class="v">${fmtPct(cpp)}</div><div class="l">${e.cp[0]} de ${e.cp[1]} puntos (comportamental)</div><div class="s">Ítems de 3, 2 y 1 punto</div></div>`:""}
    ${hasF?`<div class="card"><div class="row" style="justify-content:space-between"><span>Núcleo general</span><span class="mono">${e.G[1]?fmtPct(pct(e.G[0],e.G[1])):"—"}</span></div>${bar(e.G[1]?pct(e.G[0],e.G[1]):0, e.G[1]&&pct(e.G[0],e.G[1])>=65?"ok":"bad")}
      <div class="row" style="justify-content:space-between;margin-top:10px"><span>Núcleo específico</span><span class="mono">${e.E[1]?fmtPct(pct(e.E[0],e.E[1])):"—"}</span></div>${bar(e.E[1]?pct(e.E[0],e.E[1]):0, e.E[1]&&pct(e.E[0],e.E[1])>=65?"ok":"bad")}</div>`:""}
    ${hasF && !e.cp?`<div class="card small"><b>Contra el mínimo de 65/100.</b> ${pass?`Superas el mínimo por ${(e.pct-65).toFixed(1).replace(".",",")} puntos porcentuales.`:`Te faltan ${(65-e.pct).toFixed(1).replace(".",",")} puntos porcentuales.`} El puntaje oficial es estandarizado respecto al grupo: apunta a 80 % o más en simulacros.</div>`:""}
  </div>
  ${est}
  ${Object.keys(byL).length?`<div class="card"><h3>Resultado por lección</h3><div class="scroll"><table class="t"><thead><tr><th>Lección</th><th>Aciertos</th><th></th></tr></thead><tbody>${Object.entries(byL).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([l,[c,t]])=>`<tr><td><a href="#leccion-${l}">${LBY[l].num} ${esc(LBY[l].titulo)}</a></td><td class="mono">${c}/${t}</td><td style="width:30%">${bar(c/t*100, c/t>=.65?"ok":"bad")}</td></tr>`).join("")}</tbody></table></div></div>`:""}
  <div class="stack" style="gap:8px"><h3>Revisión pregunta por pregunta</h3>${review}</div></div>`;
}
AFTER.resultado = id => { $("#reRepaso") && $("#reRepaso").addEventListener("click",()=>startExam("repaso",{ids:examFails(st.exams.find(x=>x.id===id))})); };

/* ---------- Vista: Exámenes ---------- */
function vExamenes(){
  const A = st.active;
  const c = (type, desc, extra="") => `<div class="card stack" style="gap:8px"><h3 style="margin:0">${EX[type].title}</h3><p class="small muted">${desc}</p>${extra}</div>`;
  const hist = st.exams.slice().reverse().slice(0,30);
  const pend = (S, btns) => `<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:8px"><div><b>${esc(S.title)}</b><div class="small muted">Vas en la pregunta ${S.i+1} de ${S.ids.length} · ${S.ans.filter(x=>x!=null).length} respondidas${S.deadline?" · con cronómetro":""}${S.paused?" · pausado el "+new Date(S.paused).toLocaleDateString("es-CO"):""}</div></div><div class="row">${btns}</div></div>`;
  const nSit = EXQ.filter(isSit).length, nSitG = EXQ.filter(q=>isSit(q)&&q.nuc==="G").length, nS=(P.sjt||[]).length;
  const res = e => e.pct!=null ? `<span class="pill ${e.pct>=65?"ok":"bad"}">${fmtPct(e.pct)}</span> <span class="small muted">${e.ok}/${e.n}</span>${e.cp?` <span class="pill">${fmtPct(pct(e.cp[0],e.cp[1]))} comp.</span>`:""}` : (e.cp?`<span class="pill">${fmtPct(pct(e.cp[0],e.cp[1]))} de puntos</span>`:"—");
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Banco: ${EXQ.length} preguntas funcionales (${nSit} situacionales, ${nSitG} del núcleo general) · ${nS} ítems comportamentales</div><h1>Exámenes y simulacros</h1>
  <p class="lead">Funcionales: cuatro opciones y una correcta. Comportamentales: tres opciones de 3, 2 y 1 punto. En los simulacros, cerca del 70 % son situacionales, como las del operador, y salen primero las que menos has respondido. Ninguna pregunta es oficial.</p></div></div>
  ${A||(st.saved||[]).length?`<div class="card stack" style="gap:8px"><h3 style="margin:0">Exámenes sin terminar</h3>
    ${A?pend(A, `<a class="btn sm pri" href="#examen">Retomar</a><button class="btn sm ghost" id="discard">Descartar</button>`):""}
    ${(st.saved||[]).map((S,k)=>pend(S, `<button class="btn sm pri" data-resume="${k}">Retomar</button><button class="btn sm ghost" data-drop="${k}">Descartar</button>`)).join("")}</div>`:""}
  <div class="grid g3">
    ${c("udea",`Formato de referencia del operador: 90 funcionales (un tercio del núcleo general, bloques de caso juntos) y luego 40 comportamentales. Puedes ver si acertaste en cada pregunta y continuar otro día.`,`<div class="row"><button class="btn pri" data-start="udea">Sin tiempo</button><button class="btn" data-start="udea" data-timed="1">Con ${st.settings.udeaMin||DEF_MIN.udeaMin} min</button></div>`)}
    ${c("diario","10 preguntas con retroalimentación inmediata. Prioriza tus fallos pendientes, tus temas débiles y las situacionales.",`<button class="btn pri" data-start="diario">Empezar</button>`)}
    ${c("comp","20 ítems de juicio situacional con retroalimentación: ves cuántos puntos vale cada opción y por qué.",`<button class="btn pri" data-start="comp">Empezar</button>`)}
    ${c("modulo","20 preguntas de un módulo, repartidas entre sus lecciones.",`<div class="row"><select id="modSel">${P.modulos.filter(m=>m.estado==="listo").map(m=>`<option value="${m.n}">M${m.n} · ${esc(m.corto)}</option>`).join("")}</select><button class="btn pri" id="modGo">Empezar</button></div>`)}
    ${c("sim50","50 funcionales (un tercio general). Calificación al final; puedes revisar cada pregunta si quieres.",`<div class="row"><button class="btn pri" data-start="sim50">Sin tiempo</button><button class="btn" data-start="sim50" data-timed="1">Con 75 min</button></div>`)}
    ${c("sim100",`100 funcionales, un tercio del núcleo general.`,`<div class="row"><button class="btn pri" data-start="sim100">Sin tiempo</button><button class="btn" data-start="sim100" data-timed="1">Con ${st.settings.simMin||DEF_MIN.simMin} min</button></div>`)}
    ${c("comp40","Los 40 ítems comportamentales con calificación al final, como en la prueba.",`<button class="btn pri" data-start="comp40">Empezar</button>`)}
    ${c("final",`90 + 40 de todos los módulos disponibles.`,`<div class="row"><button class="btn pri" data-start="final">Sin tiempo</button><button class="btn" data-start="final" data-timed="1">Con ${st.settings.finalMin||DEF_MIN.finalMin} min</button></div>`)}
    ${c("repaso","Solo preguntas que fallaste y que el repaso espaciado programó para hoy.",`<button class="btn pri" data-start="repaso">Empezar</button>`)}
  </div>
  <div class="card stack" style="gap:10px"><h3 style="margin:0">Práctica personalizada</h3><div class="row">
    <label class="f">Núcleo<select id="pNuc"><option value="all">Ambos</option><option value="G">General</option><option value="E">Específico</option></select></label>
    <label class="f">Nivel<select id="pLv"><option value="all">Todos</option><option value="1">Básico</option><option value="2">Intermedio</option><option value="3">Avanzado</option><option value="4">Experto</option></select></label>
    <label class="f">Tipo<select id="pT"><option value="sit">Situacionales (estilo operador)</option><option value="all">Todos</option><option value="n">Interpretación normativa</option><option value="c">Conceptual</option></select></label>
    <label class="f">Preguntas<input id="pN" type="number" min="5" max="60" value="15"></label><button class="btn pri" id="pGo" style="align-self:flex-end">Empezar</button></div></div>
  <div class="card"><h3>Historial</h3>${hist.length?`<div class="scroll"><table class="t"><thead><tr><th>Fecha</th><th>Evaluación</th><th>Resultado</th><th>General</th><th>Específico</th></tr></thead><tbody>${hist.map(e=>`<tr><td class="mono small">${new Date(e.ts).toLocaleDateString("es-CO")}</td><td><a href="#resultado-${e.id}">${esc(e.title)}</a></td><td>${res(e)}</td><td class="mono small">${e.G&&e.G[1]?fmtPct(pct(e.G[0],e.G[1])):"—"}</td><td class="mono small">${e.E&&e.E[1]?fmtPct(pct(e.E[0],e.E[1])):"—"}</td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Aún no has presentado evaluaciones.</div>`}</div>
  <p class="small muted">La duración y la estructura reales de la prueba de la PGN aún no se conocen; el formato 90 + 40 replica el examen de la Contraloría del mismo operador. Los tiempos se ajustan en <a href="#datos">Datos y respaldo</a>.</p></div>`;
}
AFTER.examenes = () => {
  bindStart();
  $("#modGo").addEventListener("click",()=>startExam("modulo",{mod:+$("#modSel").value}));
  $("#pGo").addEventListener("click",()=>startExam("custom",{nuc:$("#pNuc").value,lv:$("#pLv").value,t:$("#pT").value,n:$("#pN").value}));
  $$("[data-resume]").forEach(b=>b.addEventListener("click",()=>resumeSaved(+b.dataset.resume)));
  $$("[data-drop]").forEach(b=>b.addEventListener("click",()=>modal("Descartar examen","<p>Se perderán las respuestas de este examen sin terminar.</p>",[{label:"Cancelar"},{label:"Descartar",pri:true,fn:()=>{ st.saved.splice(+b.dataset.drop,1); touch(); render(); }}])));
  $("#discard") && $("#discard").addEventListener("click",e=>{ e.preventDefault(); modal("Descartar examen","<p>Se perderán las respuestas de este examen en curso.</p>",[{label:"Cancelar"},{label:"Descartar",pri:true,fn:()=>{ st.active=null; touch(); render(); }}]); });
};

/* ---------- Vista: Repaso espaciado ---------- */
function vRepaso(){
  const dq = dueKeys("q:").length, df = ankiDue();
  const failed = Object.entries(st.q).filter(([,r])=>r.a>r.c).map(([id,r])=>({q:QBY[id],r})).filter(x=>x.q).sort((a,b)=>(b.r.a-b.r.c)-(a.r.a-a.r.c)).slice(0,10);
  const sched = Object.values(st.srs).length;
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Repetición espaciada · intervalos de 1, 3, 7, 14 y 30 días</div><h1>Repaso espaciado</h1><p class="lead">Cada pregunta de examen que fallas vuelve en el momento justo. Al acertar, el intervalo se alarga; al fallar, vuelve a empezar.</p></div></div>
  <div class="grid g3">
    <div class="card kpi"><div class="v">${dq}</div><div class="l">Preguntas falladas para hoy</div><div class="row" style="margin-top:10px"><button class="btn pri" data-start="repaso" ${dq?"":"disabled"}>Repasar ahora</button></div></div>
    <div class="card kpi"><div class="v">${df}</div><div class="l">Tarjetas para hoy</div><div class="row" style="margin-top:10px"><a class="btn pri" href="#tarjetas">Ir a Tarjetas</a></div></div>
    <div class="card kpi"><div class="v">${sched}</div><div class="l">Elementos en seguimiento</div><div class="s">Salen al superar el intervalo de 30 días</div></div>
  </div>
  <div class="note">Las flashcards ahora se estudian en <a href="#tarjetas">Tarjetas (Anki)</a>, con calificación de cuatro niveles. Aquí quedan las preguntas de examen que fallaste.</div>
  <div class="card"><h3>Conceptos por reforzar</h3>${failed.length?`<div class="scroll"><table class="t"><thead><tr><th>Pregunta</th><th>Fallos</th><th>Lección</th></tr></thead><tbody>${failed.map(x=>`<tr><td>${esc(x.q.q.slice(0,120))}${x.q.q.length>120?"…":""}</td><td class="mono">${x.r.a-x.r.c}/${x.r.a}</td><td><a href="#leccion-${x.q.l}">${LBY[x.q.l].num}</a></td></tr>`).join("")}</tbody></table></div>`:`<div class="empty">Sin fallos registrados todavía.</div>`}</div></div>`;
}
AFTER.repaso = () => bindStart();

/* ---------- Tarjetas tipo Anki (algoritmo SM-2) ---------- */
const ORG = (P.organigrama && P.organigrama.nodos) || [];
const OBY = Object.fromEntries(ORG.map(n=>[n.id,n]));
const kidsOf = id => ORG.filter(n=>n.padre===id);
const normTxt = s => String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const MOD_ORDER = (()=>{ const o=[]; (P.calendarioBase||[]).forEach(w=>{ if(w.mod && !o.includes(w.mod)) o.push(w.mod); }); P.modulos.forEach(m=>{ if(!o.includes(m.n)) o.push(m.n); }); return o; })();
/* Solo se pregunta "quién está al frente" donde el cargo no se deduce del nombre de la dependencia */
const LID_OK = new Set(["pg","vice","salas","sinst","sord","selec","iemp","sg","veed","dnie","dae","coord"]);
const leaderTrivial = n => !LID_OK.has(n.id);
const CARDS = [];
MOD_ORDER.forEach((m,mi)=>{
  lessonsOf(m).forEach((l,li)=>{
    l.flash.forEach((f,j)=>CARDS.push({k:`f:${l.id}:${j}`, deck:"m"+m, front:f[0], back:f[1], src:`Lección ${l.num}`, les:l.id, o:mi*10000+li*100+j}));
    (l.definiciones||[]).forEach((d,j)=>CARDS.push({k:`d:${l.id}:${j}`, deck:"m"+m, front:`¿Qué es «${d[0]}»?`, back:d[1], src:`Lección ${l.num} · definición`, les:l.id, o:mi*10000+li*100+50+j}));
  });
  if (m===9) ORG.forEach((n,j)=>{
    const base = mi*10000+9000+j*4, src = "Organigrama · "+n.norma;
    CARDS.push({k:`o:${n.id}:m`, deck:"org", front:`¿Cuál es la misión de «${n.nombre}»?`, back:n.mision, src, org:n.id, o:base});
    if (n.padre && n.expresa) CARDS.push({k:`o:${n.id}:p`, deck:"org", front:`¿De quién depende «${n.nombre}»?`, back:`${OBY[n.padre].nombre}. ${n.dep}`, src, org:n.id, o:base+1});
    if (!leaderTrivial(n)) CARDS.push({k:`o:${n.id}:l`, deck:"org", front:`¿Quién está al frente de «${n.nombre}»?`, back:n.lider, src, org:n.id, o:base+2});
    CARDS.push({k:`o:${n.id}:r`, deck:"org", front:`¿Qué dependencia de la PGN tiene esta misión?\n\n${n.mision}`, back:n.nombre, src, org:n.id, o:base+3});
  });
});
const CBY = Object.fromEntries(CARDS.map(c=>[c.k,c]));
const ANKI_DECKS = () => [["all","Todas las tarjetas"], ...MOD_ORDER.filter(m=>CARDS.some(c=>c.deck==="m"+m)).map(m=>["m"+m,`M${m} · ${MBY[m].corto}`]), ["org","Organigrama PGN"]];
const deckCards = dk => dk==="all" ? CARDS : CARDS.filter(c=>c.deck===dk);
const aLog = () => { const t=todayKey(); return st.alog[t] || (st.alog[t]={n:0,r:0,ok:0}); };
const newLimit = () => Math.max(0, +(st.settings.ankiNew ?? 20));
const newLeft = () => Math.max(0, newLimit() - ((st.alog[todayKey()]||{}).n||0));
const canBeNew = c => !st.anki[c.k] && !(st.settings.ankiOpened && c.les && !(st.lessons[c.les]||{}).opened);
function deckStats(dk){
  const t=todayKey(); const r={nu:0,lr:0,due:0,young:0,mature:0,total:0,seen:0};
  deckCards(dk).forEach(c=>{ r.total++; const s=st.anki[c.k]; if(!s){ if(canBeNew(c)) r.nu++; return; } r.seen++;
    if (s.q===1){ if(s.d<=t) r.lr++; } else { if(s.d<=t) r.due++; if(s.i>=21) r.mature++; else r.young++; } });
  r.nuToday = Math.min(r.nu, newLeft()); return r;
}
function ankiDue(){ const s=deckStats("all"); return s.lr+s.due+s.nuToday; }
function migrateAnki(){
  if (!st.anki) st.anki = {}; if (!st.alog) st.alog = {}; if (!st.org) st.org = {};
  Object.keys(st.srs).filter(k=>k.startsWith("f:")).forEach(k=>{ const v=st.srs[k];
    if (!st.anki[k] && CBY[k]) st.anki[k] = v.b>0 ? {q:2,d:v.d,i:INTERVALS[v.b]||1,e:2.5,r:v.b,l:0,s:0} : {q:1,d:v.d,i:0,e:2.5,r:0,l:0,s:0};
    delete st.srs[k]; });
  Object.keys(st.anki).forEach(k=>{ if (!CBY[k]) delete st.anki[k]; });
  const ks = Object.keys(st.alog).sort(); if (ks.length>120) ks.slice(0,ks.length-120).forEach(k=>delete st.alog[k]);
}
function schedule(c0, g){
  const c = c0 ? {...c0} : {q:0,i:0,e:2.5,r:0,l:0,s:0};
  const t = new Date(); let req = 0;
  const grad = i => { c.q=2; c.i=Math.min(3650,Math.max(1,Math.round(i))); c.d=todayKey(addDays(t,c.i)); c.s=0; delete c.ri; };
  c.r = (c.r||0)+1;
  if (c.q!==2){
    if (g===1){ c.q=1; c.s=0; req=3; c.d=todayKey(t); }
    else if (g===2){ c.q=1; req=6; c.d=todayKey(t); }
    else if (g===3){ if (!c.ri && (c.s||0)===0){ c.q=1; c.s=1; req=10; c.d=todayKey(t); } else grad(c.ri||1); }
    else grad(c.ri ? Math.max(c.ri+1,4) : 4);
  } else {
    if (g===1){ c.l=(c.l||0)+1; c.e=Math.max(1.3,c.e-0.2); c.q=1; c.s=0; c.ri=1; req=3; c.d=todayKey(t); }
    else if (g===2){ c.e=Math.max(1.3,c.e-0.15); grad(Math.max(c.i+1, c.i*1.2)); }
    else if (g===3){ grad(Math.max(c.i+1, c.i*c.e)); }
    else { c.e=c.e+0.15; grad(Math.max(c.i+1, c.i*c.e*1.3)); }
  }
  return {c, req};
}
function ivlLabel(k, g){
  const {c, req} = schedule(st.anki[k], g);
  if (req) return req<=3 ? "< 1 min" : req<=6 ? "< 6 min" : "< 10 min";
  const i=c.i;
  if (i<30) return i+" d";
  if (i<365){ const m = Math.round(i/3)/10; return m.toString().replace(".",",")+" mes"+(m===1?"":"es"); }
  const y = Math.round(i/36.5)/10; return y.toString().replace(".",",")+" año"+(y===1?"":"s");
}
/* Llevar al mazo una tarjeta que se falló en otra parte (lección, organigrama) */
function ankiFail(k){
  if (!CBY[k]) return; const s = st.anki[k], t=todayKey();
  st.anki[k] = s && s.q===2 ? {...s, q:1, s:0, ri:1, l:(s.l||0)+1, e:Math.max(1.3,s.e-0.2), d:t} : {...(s||{i:0,e:2.5,r:0,l:0}), q:1, s:0, d:t};
  if (ses && (ses.dk==="all" || ses.dk===CBY[k].deck) && !ses.q.includes(k)) ses.q.splice(Math.min(1, ses.q.length), 0, k);
}
function ankiKnown(k){
  if (!CBY[k] || st.anki[k]) return false;
  st.anki[k] = {q:2,i:3,e:2.5,r:1,l:0,s:0,d:todayKey(addDays(new Date(),3))};
  if (ses){ const idx = ses.q.indexOf(k); if (idx>0) ses.q.splice(idx, 1); }
  return true;
}

let ses = null, ankiDeck = "all";
function buildSession(dk){
  const t=todayKey(), learn=[], rev=[], nw=[];
  deckCards(dk).forEach(c=>{ const s=st.anki[c.k]; if(!s){ if(canBeNew(c)) nw.push(c); } else if (s.d<=t) (s.q===1?learn:rev).push(c); });
  rev.sort((a,b)=>st.anki[a.k].d.localeCompare(st.anki[b.k].d) || a.o-b.o); nw.sort((a,b)=>a.o-b.o);
  const news = nw.slice(0,newLeft()).map(c=>c.k), revs = rev.slice(0,+(st.settings.ankiRev ?? 200)).map(c=>c.k);
  const q = learn.map(c=>c.k); let ri=0, ni=0;
  while (ri<revs.length || ni<news.length){ for(let x=0;x<3 && ri<revs.length;x++) q.push(revs[ri++]); if (ni<news.length) q.push(news[ni++]); }
  ses = {dk, day:t, q, done:0, ok:0, shown:false, undo:[]}; ankiDeck = dk;
}
function ankiAnswer(g){
  if (!ses || !ses.q.length || !ses.shown) return;
  const k = ses.q[0], t = todayKey(), wasNew = !st.anki[k];
  ses.undo.push({k, prev: st.anki[k] ? {...st.anki[k]} : null, log: {...aLog()}, q: ses.q.slice(), done: ses.done, ok: ses.ok}); if (ses.undo.length>30) ses.undo.shift();
  const {c, req} = schedule(st.anki[k], g); st.anki[k] = c;
  const L = aLog(); if (wasNew) L.n++; L.r++; if (g>1) L.ok++;
  ses.q.shift(); if (req) ses.q.splice(Math.min(req, ses.q.length), 0, k);
  ses.done++; if (g>1) ses.ok++; ses.shown=false;
  if (L.r>=20) st.days[t] = true;
  touch(); if (ses.q.length) drawStudy(); else { keepScroll=true; render(); }
}
function ankiUndo(){
  if (!ses || !ses.undo.length) return; const u = ses.undo.pop();
  if (u.prev) st.anki[u.k]=u.prev; else delete st.anki[u.k];
  st.alog[todayKey()] = u.log; ses.q=u.q; ses.done=u.done; ses.ok=u.ok; ses.shown=true; touch(); keepScroll=true; render(); toast("Respuesta deshecha");
}
const cardHtml = s => esc(s).replace(/\n/g,"<br>");
function drawStudy(){
  const box = $("#study"); if (!box) return;
  if (!ses){ box.innerHTML = `<div class="empty">Elige un mazo y pulsa <b>Estudiar</b>. Atajos: <span class="mono">Espacio</span> muestra la respuesta, <span class="mono">1 2 3 4</span> califican, <span class="mono">Ctrl+Z</span> deshace.</div>`; return; }
  const deckName = (ANKI_DECKS().find(d=>d[0]===ses.dk)||[,""])[1];
  if (!ses.q.length){
    box.innerHTML = `<div class="empty"><b>¡Listo por hoy en ${esc(deckName)}!</b><br>${ses.done} respuestas · ${fmtPct(pct(ses.ok,ses.done))} sin «Otra vez». Vuelve mañana: las tarjetas regresan justo antes de que las olvides.</div>
     <div class="row" style="justify-content:center">${ses.undo.length?`<button class="btn ghost" id="akUndo">Deshacer la última</button>`:""}</div>`;
    const u=$("#akUndo"); u && u.addEventListener("click",ankiUndo); return;
  }
  const k = ses.q[0], c = CBY[k], s = st.anki[k];
  let nN=0,nL=0,nR=0; ses.q.forEach(x=>{ const y=st.anki[x]; if(!y) nN++; else if (y.q===1) nL++; else nR++; });
  const kind = !s ? ["Nueva","gold"] : s.q===1 ? ["Aprendiendo","bad"] : ["Repaso","ok"];
  const link = c.les ? `<a href="#leccion-${c.les}" class="small">Ver la lección</a>` : c.org ? `<a href="#organigrama" data-orgsel="${c.org}" class="small">Ver en el organigrama</a>` : "";
  box.innerHTML = `<div class="row" style="justify-content:space-between"><div class="row" style="gap:6px"><span class="pill gold" title="Nuevas">${nN} nuevas</span><span class="pill bad" title="Aprendiendo">${nL} aprendiendo</span><span class="pill ok" title="Repaso">${nR} repaso</span></div><span class="small muted mono">${esc(deckName)} · ${ses.done} respondidas</span></div>
   <div class="ak" aria-live="polite"><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="pill ${kind[1]}">${kind[0]}</span><span class="small muted">${esc(c.src)}</span></div>
     <div class="akf">${cardHtml(c.front)}</div>
     ${ses.shown?`<div class="akb">${cardHtml(c.back)}</div><div class="small" style="margin-top:12px">${link}</div>`:""}</div>
   ${ses.shown
     ? `<div class="akg">${[[1,"Otra vez","again"],[2,"Difícil","hard"],[3,"Bien","good"],[4,"Fácil","easy"]].map(([g,t,cl])=>`<button class="btn ${cl}" data-ag="${g}"><span>${t}</span><small>${ivlLabel(k,g)} · ${g}</small></button>`).join("")}</div>`
     : `<div class="row" style="justify-content:center"><button class="btn pri" id="akShow" style="min-width:260px;justify-content:center">Mostrar respuesta <span class="mono small">(Espacio)</span></button></div>`}
   <div class="row" style="justify-content:space-between"><button class="btn ghost sm" id="akUndo" ${ses.undo.length?"":"disabled"}>Deshacer</button><button class="btn ghost sm" id="akEnd">Terminar sesión</button></div>`;
  const sh=$("#akShow"); sh && sh.addEventListener("click",()=>{ ses.shown=true; drawStudy(); });
  const akc=$(".ak",box); if (akc && !ses.shown){ akc.style.cursor="pointer"; akc.addEventListener("click",()=>{ ses.shown=true; drawStudy(); }); }
  $$("[data-ag]",box).forEach(b=>b.addEventListener("click",()=>ankiAnswer(+b.dataset.ag)));
  $("#akUndo").addEventListener("click",ankiUndo);
  $("#akEnd").addEventListener("click",()=>{ ses=null; render(); });
  $$("[data-orgsel]",box).forEach(a=>a.addEventListener("click",()=>{ orgSel=a.dataset.orgsel; orgTab="explorar"; }));
}
document.addEventListener("keydown", e=>{
  if (!location.hash.startsWith("#tarjetas") || !ses) return;
  const tg = e.target; if (tg && (tg.tagName==="INPUT"||tg.tagName==="SELECT"||tg.tagName==="TEXTAREA")) return;
  if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="z"){ if (ses.undo.length){ e.preventDefault(); ankiUndo(); } return; }
  if (!ses.q.length) return;
  if (tg && (tg.tagName==="BUTTON"||tg.tagName==="A")) return;
  if (e.key===" " || e.key==="Enter"){ e.preventDefault(); if (!ses.shown){ ses.shown=true; drawStudy(); } else ankiAnswer(3); return; }
  if (ses.shown && ["1","2","3","4"].includes(e.key)){ e.preventDefault(); ankiAnswer(+e.key); }
});
function vTarjetas(){
  if (ses && ses.day!==todayKey()) ses=null;
  const L = st.alog[todayKey()]||{n:0,r:0,ok:0}, all = deckStats("all");
  let r30=0, ok30=0; for (let i=0;i<30;i++){ const x=st.alog[todayKey(addDays(new Date(),-i))]; if(x){ r30+=x.r; ok30+=x.ok; } }
  const fc = []; for (let i=0;i<14;i++){ const d=todayKey(addDays(new Date(),i)); fc.push({d, n:Object.values(st.anki).filter(s=>i===0? s.d<=d : s.d===d).length}); }
  const mx = Math.max(1,...fc.map(x=>x.n));
  const decks = ANKI_DECKS().map(([dk,name])=>({dk,name,s:deckStats(dk)}));
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Repetición espaciada tipo Anki · algoritmo SM-2</div><h1>Tarjetas</h1><p class="lead">Las flashcards y definiciones de todas las lecciones y el organigrama de la PGN, en mazos. Respondes de memoria, ves la respuesta y calificas qué tan fácil te fue: el intervalo crece con cada acierto y se reinicia cuando olvidas.</p></div></div>
  <div class="grid g3">
    <div class="card kpi"><div class="v">${all.lr+all.due+all.nuToday}</div><div class="l">Para estudiar hoy</div><div class="s">${all.due} repaso · ${all.lr} aprendiendo · ${all.nuToday} nuevas</div></div>
    <div class="card kpi"><div class="v">${L.r}</div><div class="l">Respuestas hoy</div><div class="s">${L.n} nuevas de ${newLimit()} · ${L.r?fmtPct(pct(L.ok,L.r))+" sin «Otra vez»":"sin respuestas"}</div></div>
    <div class="card kpi"><div class="v">${r30?fmtPct(pct(ok30,r30)):"—"}</div><div class="l">Retención (30 días)</div><div class="s">${all.mature} maduras · ${all.young} jóvenes · ${all.total-all.seen} sin ver</div></div>
  </div>
  <div class="card stack" style="gap:14px" id="studyCard"><h3 style="margin:0">Sesión de estudio</h3><div id="study" class="stack" style="gap:14px"></div></div>
  <div class="card"><h3>Mazos</h3><div class="scroll"><table class="t"><thead><tr><th>Mazo</th><th>Nuevas hoy</th><th>Aprendiendo</th><th>Repaso</th><th>Total</th><th></th></tr></thead><tbody>
    ${decks.map(d=>`<tr><td>${esc(d.name)}</td><td class="mono" style="color:var(--gold-ink)">${d.s.nuToday}</td><td class="mono" style="color:var(--bad)">${d.s.lr}</td><td class="mono" style="color:var(--ok)">${d.s.due}</td><td class="mono small">${d.s.total}</td><td><button class="btn sm ${d.dk===ankiDeck&&ses?"pri":""}" data-deck="${d.dk}" ${d.s.nuToday+d.s.lr+d.s.due?"":"disabled"}>Estudiar</button></td></tr>`).join("")}
  </tbody></table></div></div>
  <div class="grid g2">
    <div class="card"><h3>Pronóstico de repasos (14 días)</h3><div class="fc" role="img" aria-label="Tarjetas que vencen cada día en las próximas dos semanas">${fc.map((x,i)=>`<div title="${x.d}: ${x.n}"><i style="height:${Math.round(x.n*100/mx)}%"></i><span>${i===0?"hoy":new Date(x.d+"T00:00:00").getDate()}</span></div>`).join("")}</div><p class="small muted" style="margin-top:8px">Hoy incluye las atrasadas.</p></div>
    <div class="card stack" style="gap:10px"><h3 style="margin:0">Ajustes</h3>
      <label class="f">Tarjetas nuevas por día<input id="akNew" type="number" min="0" max="200" value="${newLimit()}"></label>
      <label class="row small" style="gap:8px"><input type="checkbox" id="akOpened" ${st.settings.ankiOpened?"checked":""}> Introducir nuevas solo de lecciones que ya abrí</label>
      <p class="small muted">Las nuevas siguen el orden del calendario. Calificar: <b>Otra vez</b> (la olvidaste: vuelve en minutos), <b>Difícil</b>, <b>Bien</b> y <b>Fácil</b>. Las preguntas que fallas en el organigrama y las flashcards que marcas «No la sabía» en una lección entran aquí automáticamente.</p></div>
  </div></div>`;
}
AFTER.tarjetas = () => {
  $$("[data-deck]").forEach(b=>b.addEventListener("click",()=>{ buildSession(b.dataset.deck); keepScroll=true; render(); const sc=$("#studyCard"); sc && sc.scrollIntoView({behavior:"smooth"}); }));
  $("#akNew").addEventListener("change",e=>{ st.settings.ankiNew = Math.max(0,Math.min(200,+e.target.value||0)); touch(); if(ses) buildSession(ses.dk); keepScroll=true; render(); });
  $("#akOpened").addEventListener("change",e=>{ st.settings.ankiOpened = e.target.checked; touch(); if(ses) buildSession(ses.dk); keepScroll=true; render(); });
  drawStudy();
};

/* ---------- Vista: Organigrama interactivo ---------- */
let orgSel = "otitd", orgTab = "explorar", orgQuery = "", orgR = null, orgOpt = {tipo:"mix", alc:"all", n:10};
const nodeLabel = n => `${esc(n.nombre)}${n.nivel==="territorial"?` <small>territorial</small>`:""}`;
function orgTree(id){
  const n=OBY[id], ks=kidsOf(id), sc=st.org[id];
  const mark = sc&&sc.a ? `<small>${sc.c}/${sc.a}</small>` : "";
  return `<li><button class="nd ${id===orgSel?"hi":""} ${n.tuya?"mine":""}" data-sel="${id}">${nodeLabel(n)}${mark}</button>${ks.length?`<ul>${ks.map(k=>orgTree(k.id)).join("")}</ul>`:""}</li>`;
}
function orgDetail(){
  const n = OBY[orgSel] || ORG[0]; const par = n.padre && OBY[n.padre], ks = kidsOf(n.id), sc = st.org[n.id];
  return `<div class="stack" style="gap:12px"><div><div class="eyebrow">${n.nivel==="territorial"?"Nivel territorial":"Nivel central"}${n.tuya?" · tu dependencia":""}</div><h2 style="margin-top:4px">${esc(n.nombre)}</h2></div>
    <div class="og-kv"><b>Al frente</b><span>${esc(n.lider)}</span><b>Depende de</b><span>${par?`<a href="#organigrama" data-sel="${par.id}">${esc(par.nombre)}</a>`:"Ninguna: es la cabeza de la entidad"}</span></div>
    <p class="small">${esc(n.dep)}</p>
    <div><h3>Misión</h3><p>${esc(n.mision)}</p></div>
    <div><h3>Funciones clave</h3><ul style="margin:0;padding-left:18px">${n.funciones.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>
    ${n.lista?`<div><h3>Delegadas que la integran</h3><ul style="margin:0;padding-left:18px" class="small">${n.lista.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>`:""}
    ${n.cantidad?`<p class="small"><b>Cantidad:</b> ${esc(n.cantidad)}</p>`:""}
    ${ks.length?`<div><h3>Tiene a cargo</h3><div class="row" style="gap:6px">${ks.map(k=>`<button class="btn sm ghost" data-sel="${k.id}">${esc(k.corto)}</button>`).join("")}</div></div>`:""}
    <div class="row small muted" style="justify-content:space-between">${tagHtml("NORMA")} <span style="flex:1">${esc(n.norma)}</span><span class="mono">${sc&&sc.a?`Tu dominio: ${sc.c}/${sc.a}`:"Sin practicar"}</span></div></div>`;
}
function orgPool(){ return ORG.filter(n=> orgOpt.alc==="all" || n.nivel===orgOpt.alc); }
function pick3(arr, not){ return shuffle([...new Set(arr)].filter(x=>!not.includes(x))).slice(0,3); }
function orgQuestion(type){
  const pool = orgPool(), parents = [...new Set(ORG.filter(n=>n.padre).map(n=>n.padre))].map(id=>OBY[id]);
  const T = {
    dep: ()=>{ const c=pool.filter(n=>n.padre&&n.expresa); if(!c.length) return null; const n=c[Math.floor(Math.random()*c.length)], ok=OBY[n.padre].nombre;
      return {n, type, stem:`¿De quién depende directamente «${n.nombre}»?`, ok, opts:[ok,...pick3(parents.filter(p=>p.id!==n.id).map(p=>p.nombre),[ok])], card:`o:${n.id}:p`}; },
    sup: ()=>{ const c=pool.filter(n=>n.padre&&n.expresa&&!OBY[n.padre].grupo); if(!c.length) return null; const n=c[Math.floor(Math.random()*c.length)], ok=OBY[n.padre].lider;
      return {n, type, stem:`¿Quién es el superior jerárquico inmediato del cargo «${n.lider}»?`, ok, opts:[ok,...pick3(parents.filter(p=>!p.grupo&&p.id!==n.id).map(p=>p.lider),[ok,n.lider])], card:`o:${n.id}:p`}; },
    lid: ()=>{ const c=pool.filter(n=>!leaderTrivial(n)); if(!c.length) return null; const n=c[Math.floor(Math.random()*c.length)], ok=n.lider;
      return {n, type, stem:`¿Quién está al frente de «${n.nombre}»?`, ok, opts:[ok,...pick3(ORG.map(x=>x.lider).filter(x=>!(normTxt(ok).includes("procuradores delegados") && normTxt(x).includes("procuradores delegados"))),[ok])], card:`o:${n.id}:l`}; },
    mis: ()=>{ const n=pool[Math.floor(Math.random()*pool.length)], ok=n.nombre; const near=ORG.filter(x=>x.id!==n.id && (x.padre===n.padre || x.nivel===n.nivel));
      return {n, type, stem:`¿Qué dependencia tiene esta misión? «${n.mision}»`, ok, opts:[ok,...pick3(near.map(x=>x.nombre),[ok])], card:`o:${n.id}:r`}; },
    fun: ()=>{ const n=pool[Math.floor(Math.random()*pool.length)], f=n.funciones[Math.floor(Math.random()*n.funciones.length)], ok=n.nombre; const near=ORG.filter(x=>x.id!==n.id && (x.padre===n.padre || x.nivel===n.nivel));
      return {n, type, stem:`¿A qué dependencia le corresponde esta función? «${f}»`, ok, opts:[ok,...pick3(near.map(x=>x.nombre),[ok])], card:`o:${n.id}:r`}; }
  };
  const q = T[type](); if (!q || q.opts.length<4) return null; q.opts = shuffle(q.opts); return q;
}
function startOrgRound(){
  const types = orgOpt.tipo==="mix" ? ["dep","sup","lid","mis","fun"] : [orgOpt.tipo];
  const qs=[], seen=new Set(); let guard=0, ti=0;
  while (qs.length<orgOpt.n && guard++<400){ const q=orgQuestion(types[ti++%types.length]); if(!q) continue; const key=q.type+q.n.id+q.stem; if(seen.has(key)) continue; seen.add(key); qs.push(q); }
  orgR = {qs, i:0, ans:[], done:false};
}
function orgPractice(){
  if (!orgR) return `<div class="card stack" style="gap:12px"><h3 style="margin:0">Ronda de práctica</h3>
    <div class="row"><label class="f">Tipo de pregunta<select id="oTipo">${[["mix","Mixto"],["dep","¿De quién depende?"],["sup","¿Quién es el superior del cargo?"],["lid","¿Quién está al frente?"],["mis","¿Qué dependencia tiene esta misión?"],["fun","¿A quién le corresponde esta función?"]].map(([v,t])=>`<option value="${v}" ${orgOpt.tipo===v?"selected":""}>${t}</option>`).join("")}</select></label>
    <label class="f">Alcance<select id="oAlc">${[["all","Toda la entidad"],["central","Nivel central"],["territorial","Nivel territorial"]].map(([v,t])=>`<option value="${v}" ${orgOpt.alc===v?"selected":""}>${t}</option>`).join("")}</select></label>
    <label class="f">Preguntas<select id="oN">${[10,20,30].map(v=>`<option ${orgOpt.n===v?"selected":""}>${v}</option>`).join("")}</select></label></div>
    <div class="row"><button class="btn pri" id="oStart">Empezar ronda</button><span class="small muted">Cada fallo agrega la tarjeta correspondiente al mazo «Organigrama PGN» para repasarla hoy.</span></div></div>`;
  if (!orgR.qs.length) return `<div class="card stack" style="gap:12px"><div class="empty">No hay preguntas disponibles para esa combinación de tipo y alcance.</div><div class="row"><button class="btn pri" id="oAgain">Cambiar filtros</button></div></div>`;
  if (orgR.done){ const ok=orgR.ans.filter(a=>a.ok).length, bad=orgR.ans.filter(a=>!a.ok);
    return `<div class="card stack" style="gap:12px"><div class="kpi"><div class="v">${ok}/${orgR.qs.length}</div><div class="l">Aciertos en la ronda (${fmtPct(pct(ok,orgR.qs.length))})</div></div>
      ${bad.length?`<div><h3>Para reforzar</h3><ul style="margin:0;padding-left:18px">${bad.map(a=>`<li><a href="#organigrama" data-sel="${a.q.n.id}" data-tab="explorar">${esc(a.q.n.nombre)}</a>: ${esc(a.q.ok)}</li>`).join("")}</ul></div>`:`<div class="note">Ronda perfecta.</div>`}
      <div class="row"><button class="btn pri" id="oAgain">Otra ronda</button><a class="btn" href="#tarjetas">Ir a Tarjetas</a></div></div>`; }
  const q = orgR.qs[orgR.i], a = orgR.ans[orgR.i];
  return `<div class="card stack" style="gap:14px"><div class="row" style="justify-content:space-between"><span class="small muted mono">Pregunta ${orgR.i+1} de ${orgR.qs.length}</span><span class="small muted mono">${orgR.ans.filter(x=>x.ok).length} aciertos</span></div>
    <p style="font-size:1.05rem;margin:0">${esc(q.stem)}</p>
    <div class="opts">${q.opts.map((o,j)=>{ const cls = a ? (o===q.ok?"right":(o===a.sel?"wrong":"")) : ""; return `<button class="opt ${cls}" data-oi="${j}" ${a?"disabled":""}><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`; }).join("")}</div>
    ${a?`<div class="note"><b>${a.ok?"Correcto.":"Incorrecto."}</b> ${esc(q.n.nombre)}. ${esc(q.type==="dep"||q.type==="sup"?q.n.dep:q.type==="lid"?"Al frente: "+q.n.lider+".":"Misión: "+q.n.mision)} <span class="small muted">(${esc(q.n.norma)})</span></div>
      <div class="row"><button class="btn pri" id="oNext">${orgR.i+1<orgR.qs.length?"Siguiente →":"Ver resultado"}</button></div>`:""}</div>`;
}
function orgHitsHtml(){
  const qn = normTxt(orgQuery.trim());
  if (!qn) return "";
  const hits = ORG.filter(n=>normTxt([n.nombre,n.lider,n.mision,...n.funciones,...(n.lista||[])].join(" ")).includes(qn));
  return `<div class="small muted">${hits.length} resultado${hits.length===1?"":"s"}</div><div class="row" style="gap:6px;margin-top:6px">${hits.map(n=>`<button class="btn sm ${n.id===orgSel?"pri":"ghost"}" data-sel="${n.id}">${esc(n.corto)}</button>`).join("")}</div>`;
}
function vOrganigrama(){
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Estructura orgánica · ${esc((P.organigrama||{}).fuente||"")}</div><h1>Organigrama PGN</h1><p class="lead">Explora qué hace cada dependencia, quién está al frente y de quién depende, y ponte a prueba. Se muestran cargos, no nombres de personas, porque los titulares cambian.</p></div></div>
  <div class="row" role="tablist">${[["explorar","Explorar"],["practicar","Practicar"]].map(([k,t])=>`<button class="btn ${orgTab===k?"pri":""}" data-tab="${k}" role="tab" aria-selected="${orgTab===k}">${t}</button>`).join("")}</div>
  ${orgTab==="explorar" ? `<div class="og-grid"><div class="card stack" style="gap:12px">
      <label class="f">Buscar por nombre, cargo o función<input id="oQ" type="search" value="${esc(orgQuery)}" placeholder="Ej.: antecedentes, contratos, segunda instancia"></label>
      <div id="oHits">${orgHitsHtml()}</div>
      <ul class="tree og">${orgTree("pg")}</ul></div>
    <div class="card og-side">${orgDetail()}</div></div>`
  : orgPractice()}</div>`;
}
AFTER.organigrama = () => {
  const bindSel = (root=document) => $$("[data-sel]", root).forEach(b=>b.addEventListener("click",e=>{ if(b.dataset.tab) return; e.preventDefault(); orgSel=b.dataset.sel; keepScroll=true; render(); const s=$(".og-side"); if (s && window.innerWidth<900) s.scrollIntoView({behavior:"smooth"}); }));
  $$("[data-tab]").forEach(b=>b.addEventListener("click",e=>{ e.preventDefault(); orgTab=b.dataset.tab; if(b.dataset.sel) orgSel=b.dataset.sel; keepScroll=true; render(); }));
  bindSel();
  const qi=$("#oQ"); if (qi){ qi.addEventListener("input",e=>{ orgQuery=e.target.value; const box=$("#oHits"); if(box){ box.innerHTML=orgHitsHtml(); bindSel(box); } }); }
  const st0=$("#oStart"); if (st0){ $("#oTipo").addEventListener("change",e=>orgOpt.tipo=e.target.value); $("#oAlc").addEventListener("change",e=>orgOpt.alc=e.target.value); $("#oN").addEventListener("change",e=>orgOpt.n=+e.target.value); st0.addEventListener("click",()=>{ startOrgRound(); render(); }); }
  $$("[data-oi]").forEach(b=>b.addEventListener("click",()=>{ const q=orgR.qs[orgR.i], sel=q.opts[+b.dataset.oi], ok=sel===q.ok;
    orgR.ans[orgR.i]={sel,ok,q}; const r=st.org[q.n.id]||(st.org[q.n.id]={a:0,c:0}); r.a++; if(ok) r.c++; else ankiFail(q.card); touch(); keepScroll=true; render(); }));
  const nx=$("#oNext"); nx && nx.addEventListener("click",()=>{ orgR.i++; if(orgR.i>=orgR.qs.length) orgR.done=true; render(); });
  const ag=$("#oAgain"); ag && ag.addEventListener("click",()=>{ orgR=null; render(); });
};

migrateAnki();

/* ---------- Vista: Tutor ---------- */
let chat = [], tutorBusy = false, tutorAbort = null, tutorCtx = "general";
function tutorPreamble(){
  const sw = strengthsWeak();
  const L = tutorCtx!=="general" ? LBY[tutorCtx] : null;
  return `Eres el tutor de la "Procuraduría Master Academy", exigente y pedagógico, que prepara a un aspirante para la prueba escrita del concurso de méritos de la Procuraduría General de la Nación de Colombia (convocatoria 51-2026, cargo Asesor 1AS-19, Oficina de Tecnología, Innovación y Transformación Digital, proceso Tecnología de la Información).
Perfil del estudiante: ingeniero de sistemas con dos especializaciones en seguridad informática y maestría en ciberseguridad, auditor ISO. En seguridad no expliques lo básico: llévalo a la aplicación en una entidad pública colombiana, normativa vigente y casos de asesoría. En derecho público, estructura de la PGN, gestión pública, gestión documental y atención al usuario explica desde cero.
Reglas: responde en español claro y directo; usa párrafos cortos y viñetas cuando ayuden; sin tablas. Distingue tus fuentes con etiquetas [MANUAL] (convocatoria 51-2026), [NORMA] (con número y artículo), [ESTÁNDAR] (ISO, NIST, OWASP), [COMPLEMENTO] y [EJEMPLO]. Nunca inventes normas, artículos, controles, funciones ni preguntas oficiales; si no estás seguro de la vigencia o del número de un artículo, dilo y sugiere verificar en SUIN-Juriscol o el Gestor Normativo. Cuando hagas una pregunta, no reveles la respuesta hasta que el estudiante conteste. Al evaluar una respuesta abierta, califícala de 0 a 5, señala aciertos, errores y omisiones, y da la respuesta modelo. Si detectas un error conceptual, reexplica de otra forma (analogía, caso, contraste). Termina recomendando qué estudiar después cuando sea pertinente.
Funciones del cargo (convocatoria): ${P.manual.funciones.map((f,i)=>(i+1)+". "+f).join(" ")}
${L?`Contexto: lección ${L.num} "${L.titulo}". Objetivo: ${L.objetivo} Resumen: ${L.resumen.join(" ")} Fuentes de la lección: ${L.marco.map(m=>m.ref).join("; ")}.`:"Contexto: preparación general (módulos disponibles: "+P.modulos.filter(m=>m.estado==="listo").map(m=>m.n+" "+m.corto).join(", ")+")."}
Referencia del operador (examen de la Contraloría 2024-2026, Universidad de Antioquia): enunciados situacionales largos que terminan en 'el funcionario debe'; la clave sigue la fase o proceso nombrado en el enunciado y prefiere la solución estructural; en comportamentales, opciones de 3, 2 y 1 punto donde gana asumir, analizar, proponer y vincular al equipo. Cuando generes preguntas de práctica, imita ese estilo sin decir que son oficiales.
Estado del estudiante: nivel ${level()} (${LEVELS[level()-1]}); debilidades: ${sw.w.map(x=>x.l.num+" "+x.l.titulo).join("; ")||"sin datos suficientes"}; fortalezas: ${sw.s.map(x=>x.l.num).join(", ")||"sin datos suficientes"}.`;
}
function mdLite(t){
  const lines = esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\[(MANUAL|NORMA|ESTÁNDAR|COMPLEMENTO|EJEMPLO)\]/g,(m,x)=>tagHtml(x)).split(/\n/);
  let html="", inList=false;
  lines.forEach(l=>{ const m=l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/); if (m){ if(!inList){html+="<ul>";inList=true;} html+=`<li>${m[1]}</li>`; } else { if(inList){html+="</ul>";inList=false;} if(l.trim()) html+=`<p>${l.replace(/^#+\s*/,"")}</p>`; } });
  if (inList) html+="</ul>"; return html;
}
function vTutor(){
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Explica · pregunta · corrige · reexplica · recomienda</div><h1>Tutor</h1><p class="lead">Un tutor exigente con el contexto de tu cargo y de tus resultados. Pídele un caso de asesoría, que te evalúe una respuesta abierta o que te explique de otra forma.</p></div></div>
  <div class="card stack" style="gap:12px">
    <div class="row"><label class="f">Contexto<select id="tCtx"><option value="general">General</option>${LES.map(l=>`<option value="${l.id}" ${tutorCtx===l.id?"selected":""}>${l.num} ${esc(l.titulo.slice(0,60))}</option>`).join("")}</select></label>
      <button class="btn sm" data-qp="Hazme una pregunta abierta exigente sobre este tema, como en la prueba. No me des la respuesta hasta que conteste.">Pregunta abierta</button>
      <button class="btn sm" data-qp="Plantéame un caso real de asesoría en seguridad de la información para la Oficina de Tecnología de la PGN, vinculado a una función del cargo. Espera mi propuesta antes de dar la solución.">Caso de asesoría</button>
      <button class="btn sm" data-qp="Explícame este tema de otra forma, con una analogía y un contraste entre los conceptos que más se confunden.">Reexplicar</button>
      <button class="btn sm" data-qp="Con base en mi estado y debilidades, dime qué estudiar en las próximas 3 sesiones y por qué.">¿Qué estudio?</button>
      <button class="btn sm ghost" id="tClear">Nueva conversación</button></div>
    <div class="chat" id="chat">${chat.length?"":`<div class="empty">Escribe tu duda o usa uno de los botones.</div>`}</div>
    <div id="tStatus" class="small muted"></div>
    <form id="tForm" class="stack" style="gap:8px"><textarea id="tIn" placeholder="Tu pregunta o tu respuesta para evaluar…"></textarea><div class="row" style="justify-content:flex-end"><button class="btn" type="button" id="tStop" hidden>Detener</button><button class="btn pri" type="submit" id="tSend">Enviar</button></div></form>
  </div>
  <div class="card flat small" id="tFallback" hidden></div></div>`;
}
function drawChat(){ const c=$("#chat"); if(!c) return; c.innerHTML = chat.map(m=>`<div class="msg ${m.role==="user"?"u":"a"}">${m.role==="user"?`<p>${esc(m.content)}</p>`:mdLite(m.content||"Pensando…")}</div>`).join("") || `<div class="empty">Escribe tu duda o usa uno de los botones.</div>`; c.scrollTop=c.scrollHeight; }
const tutorStatus = t => { const s=$("#tStatus"); if (s) s.textContent=t; };
function tutorButtons(){ const s=$("#tSend"), x=$("#tStop"); if (s) s.disabled=tutorBusy; if (x) x.hidden=!tutorBusy; }
async function tutorSend(text){
  if (tutorBusy || !text.trim()) return;
  tutorBusy = true; tutorButtons();
  const ctl = tutorAbort = new AbortController();
  /* Si se empieza otra conversación, esta respuesta queda huérfana y no toca el chat nuevo */
  const mine = () => tutorAbort===ctl;
  const reply = {role:"assistant",content:""};
  try {
    const cl = window.claude; const sample = cl && cl.use ? await cl.use("sample") : null;
    if (!mine()) return;
    if (!sample){ showTutorFallback(); return; }
    chat.push({role:"user",content:text.trim()}, reply); drawChat(); tutorStatus("El tutor está respondiendo…");
    const hist = chat.slice(0,-1).slice(-12);
    const msgs = hist.map((m,i)=>({role:m.role, content: i===0 && m.role==="user" ? tutorPreamble()+"\n\nMensaje del estudiante: "+m.content : m.content}));
    if (msgs[0].role!=="user") msgs.unshift({role:"user",content:tutorPreamble()+"\n\n(Continuación de la conversación.)"});
    const r = await sample(msgs, { cache:false, signal: ctl.signal, onText: ({text}) => { if (!mine()) return; reply.content = text; drawChat(); } });
    if (!mine()) return;
    reply.content = r.text || reply.content; tutorStatus(r.truncated?"La respuesta se cortó por longitud; pide que continúe.":"");
  } catch(e){
    if (!mine()) return;
    const code = e && e.code;
    reply.content = (e && e.text) || "";
    if (!reply.content) chat = chat.filter(m=>m!==reply);
    tutorStatus(code==="not_granted" ? "No se concedió permiso al tutor. Puedes habilitarlo desde el menú de permisos del artefacto." : code==="rate_limited" ? "Demasiadas solicitudes seguidas; espera un momento." : code==="cancelled"||(e&&e.name==="AbortError") ? "Respuesta detenida." : "El tutor no pudo responder ("+(code||"error")+").");
    if (code==="not_granted") showTutorFallback();
  } finally {
    if (mine()){ tutorBusy=false; tutorAbort=null; tutorButtons(); drawChat(); }
  }
}
function showTutorFallback(){
  const f=$("#tFallback"); if(!f) return; f.hidden=false;
  const l = tutorCtx!=="general"?LBY[tutorCtx]:LES[Math.floor(Math.random()*LES.length)]; const c = l.casos[Math.floor(Math.random()*l.casos.length)];
  f.innerHTML = `<b>El tutor con IA no está disponible en esta vista</b> (requiere abrir la plataforma en claude.ai con sesión iniciada y aceptar el permiso). Mientras tanto, practica con un caso: <p style="margin-top:8px">${tagHtml("EJEMPLO")}<b>${esc(c.t)}.</b> ${esc(c.s)}</p><details class="case" style="margin-top:8px"><summary>Escribe tu análisis y luego abre la respuesta modelo</summary><div class="body">${esc(c.r)}</div></details>`;
}
AFTER.tutor = () => {
  drawChat(); tutorButtons(); if (tutorBusy) tutorStatus("El tutor está respondiendo…");
  $("#tCtx").addEventListener("change",e=>{ tutorCtx=e.target.value; });
  $$("[data-qp]").forEach(b=>b.addEventListener("click",()=>tutorSend(b.dataset.qp)));
  $("#tForm").addEventListener("submit",e=>{ e.preventDefault(); const v=$("#tIn").value; $("#tIn").value=""; tutorSend(v); });
  $("#tIn").addEventListener("keydown",e=>{ if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); $("#tForm").requestSubmit(); } });
  $("#tStop").addEventListener("click",()=>tutorAbort&&tutorAbort.abort());
  $("#tClear").addEventListener("click",()=>{ const c=tutorAbort; tutorAbort=null; tutorBusy=false; c && c.abort(); chat=[]; drawChat(); tutorButtons(); tutorStatus(""); });
};

/* ---------- Vista: Modo carro ---------- */
let carMod = 9, carTab = "podcast", audioTok = 0, ttsNs = undefined;
function speechText(s){
  return String(s).replace(/<[^>]+>/g,"").replace(/\[(MANUAL|NORMA|ESTÁNDAR|COMPLEMENTO|EJEMPLO)\]\s*/g,"")
   .replace(/\bC\.P\./g,"Constitución").replace(/\barts\.\s?/g,"artículos ").replace(/\bart\.\s?/g,"artículo ").replace(/\bnums\.\s?/g,"numerales ").replace(/\bnum\.\s?/g,"numeral ").replace(/\blit\.\s?/g,"literal ")
   .replace(/\bRes\.\s?/g,"Resolución ").replace(/\bDL\b/g,"Decreto Ley").replace(/\bDD\. HH\./g,"derechos humanos").replace(/\bAmd\b/g,"enmienda").replace(/\bpar\.\s?/g,"parágrafo ")
   .replace(/≤/g," menor o igual que ").replace(/≥/g," mayor o igual que ").replace(/→/g,", luego, ").replace(/·/g,", ").replace(/%/g," por ciento").replace(/\s+/g," ").trim();
}
const CLASE_PARTES = { 1: [[0,4],[4,8],[8,13]], 6: [[0,2],[2,5]], 9: [[0,4],[4,8],[8,11]] };
let carPart = 0;
function claseLines(n){
  const parts = CLASE_PARTES[n] || [[0,99]]; const [a,b] = parts[Math.min(carPart, parts.length-1)];
  const sel = lessonsOf(n).slice(a,b);
  const out=[`Clase del Módulo ${n}: ${MBY[n].titulo}${parts.length>1?`, parte ${carPart+1} de ${parts.length}`:""}.`, `Esta clase recorre las lecciones ${sel[0].num} a ${sel[sel.length-1].num}. Escúchala con atención y luego repasa con las preguntas orales.`];
  sel.forEach(l=>{ out.push(`Lección ${l.num}. ${l.titulo}.`); out.push("Objetivo. "+l.objetivo); l.explicacion.forEach(p=>out.push(p));
    out.push("Errores frecuentes. "+l.errores.map(e=>`${e.a}, frente a, ${e.b}: ${e.x}`).join(" ")); out.push("En resumen. "+l.resumen.join(" ")); });
  out.push("Fin de la clase. Ahora pasa al banco de preguntas orales."); return out.map(speechText);
}
function podLines(n){ return P.audio[n].podcast.split(/\n\s*\n/).map(speechText); }
function words(lines){ return lines.join(" ").split(/\s+/).length; }
function vCarro(){
  const mods = Object.keys(P.audio).map(Number);
  const lines = carTab==="podcast"?podLines(carMod):carTab==="clase"?claseLines(carMod):null;
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Audio para tus trayectos · una mano libre, ojos en la vía</div><h1>Modo carro</h1><p class="lead">Podcast de 5 minutos, clase larga y preguntas orales con respuesta y corrección en voz alta. Inicia la reproducción antes de arrancar.</p></div></div>
  <div class="row"><label class="f">Módulo<select id="carMod">${mods.map(m=>`<option value="${m}" ${m===carMod?"selected":""}>M${m} · ${esc(MBY[m].corto)}</option>`).join("")}</select></label>
   <div class="row" role="tablist">${[["podcast","Podcast 5 min"],["clase","Clase larga"],["oral","Preguntas orales"]].map(([k,t])=>`<button class="btn ${carTab===k?"pri":""}" data-tab="${k}" role="tab" aria-selected="${carTab===k}">${t}</button>`).join("")}</div>
   ${carTab==="clase" && (CLASE_PARTES[carMod]||[]).length>1 ? `<label class="f">Parte<select id="carPart">${CLASE_PARTES[carMod].map(([a,b],i)=>`<option value="${i}" ${i===carPart?"selected":""}>Parte ${i+1}: lecciones ${lessonsOf(carMod)[a].num} a ${lessonsOf(carMod)[b-1].num}</option>`).join("")}</select></label>` : ""}</div>
  ${carTab!=="oral" ? `<div class="card stack" style="gap:12px"><div class="row" style="justify-content:space-between"><span class="small muted">≈ ${Math.round(words(lines)/140)} min a ritmo normal · ${words(lines)} palabras</span><div class="row"><label class="f">Velocidad<select id="rate">${[0.85,1,1.15,1.3].map(r=>`<option value="${r}" ${st.settings.rate==r?"selected":""}>${r}×</option>`).join("")}</select></label></div></div>
    <div class="car-big"><button class="btn pri" id="play">▶ Reproducir</button><button class="btn" id="stop">■ Detener</button><button class="btn ghost" id="copy">Copiar guion</button></div>
    <div class="script" id="script">${lines.map((p,i)=>`<p data-i="${i}">${esc(p)}</p>`).join("")}</div></div>`
  : `<div class="card stack" style="gap:14px"><div class="row"><label class="f">Pausa para pensar (s)<input id="pause" type="number" min="3" max="20" value="${st.settings.pause}"></label><label class="f">Velocidad<select id="rate">${[0.85,1,1.15,1.3].map(r=>`<option value="${r}" ${st.settings.rate==r?"selected":""}>${r}×</option>`).join("")}</select></label></div>
    <div class="car-big"><button class="btn pri" id="oralPlay">▶ Iniciar ronda manos libres</button><button class="btn" id="stop">■ Detener</button><button class="btn ghost" id="oralNext">Siguiente</button></div>
    <div class="card flat"><div class="small muted" id="oralN">${P.audio[carMod].oral.length} preguntas en el banco oral</div><p class="oral-q" id="oralQ">Pulsa iniciar. Escucharás la pregunta, tendrás unos segundos para responder en voz alta y luego oirás la respuesta y la corrección.</p><p id="oralA" class="muted"></p></div></div>`}
  <div class="small muted" id="ttsInfo"></div>
  <p class="small muted">Recursos externos: solo se enlazarán videos o recursos verificados; en esta entrega no se incluyen enlaces para no recomendar material sin verificar. Los guiones se pueden copiar para convertirlos en audio con otra herramienta.</p></div>`;
}
async function getTTS(){ if (ttsNs!==undefined) return ttsNs; const cl=window.claude; ttsNs = cl&&cl.use ? await cl.use("tts") : null; return ttsNs; }
function stopAudio(){ audioTok++; carActive=false; try{ ttsNs && ttsNs.stop(); }catch(e){} try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(e){} }
function speakOne(text, tok){
  return new Promise(async (res)=>{
    if (tok!==audioTok) return res(false);
    const t = await getTTS(); const rate = +st.settings.rate||1;
    if (t){ try { await t.speak(text.slice(0,2000), {language:"es", rate}); return res(tok===audioTok); }
      catch(e){ if (tok!==audioTok || (e && /stopped/.test(String(e.code||"")))) return res(false);
        ttsNs = null; const i=$("#ttsInfo"); if(i) i.textContent="La voz de claude.ai no está disponible ahora ("+(e&&e.code||"error")+"); se usa la voz del dispositivo."; } }
    if (!window.speechSynthesis){ $("#ttsInfo") && ($("#ttsInfo").textContent="Este navegador no puede leer en voz alta. Copia el guion para escucharlo en otra aplicación."); return res(false); }
    const u = new SpeechSynthesisUtterance(text); u.lang="es-CO"; u.rate=rate;
    const v = speechSynthesis.getVoices().find(v=>/^es(-|_)/i.test(v.lang)); if (v) u.voice=v;
    u.onend=()=>res(tok===audioTok); u.onerror=()=>res(false); speechSynthesis.speak(u);
  });
}
const wait = (ms,tok) => new Promise(r=>{ const t0=Date.now(); const iv=setInterval(()=>{ if(tok!==audioTok||Date.now()-t0>=ms){ clearInterval(iv); r(tok===audioTok); } },200); });
async function playLines(lines){
  stopAudio(); const tok = audioTok; carActive=true;
  for (let i=0;i<lines.length;i++){
    $$("#script p").forEach(p=>p.classList.toggle("cur", +p.dataset.i===i)); const cur=$(`#script p[data-i="${i}"]`); cur && cur.scrollIntoView({block:"nearest"});
    // dividir párrafos largos en trozos de 1.800 caracteres
    const chunks = lines[i].match(/.{1,1800}(\s|$)/g) || [lines[i]];
    for (const c of chunks){ const ok = await speakOne(c, tok); if (!ok) { carActive=false; return; } }
  }
  carActive=false;
}
let oralIdx = 0, oralOrder = [];
async function oralRound(){
  stopAudio(); const tok = audioTok; carActive=true;
  const bank = P.audio[carMod].oral; if (!oralOrder.length || oralIdx>=oralOrder.length){ oralOrder = shuffle(bank.map((_,i)=>i)); oralIdx=0; }
  while (tok===audioTok && oralIdx < oralOrder.length){
    const it = bank[oralOrder[oralIdx]];
    $("#oralN") && ($("#oralN").textContent = `Pregunta ${oralIdx+1} de ${oralOrder.length}`);
    $("#oralQ") && ($("#oralQ").textContent = it.q); $("#oralA") && ($("#oralA").textContent = "");
    if (!await speakOne(it.q, tok)) break;
    if (!await wait((+st.settings.pause||7)*1000, tok)) break;
    $("#oralA") && ($("#oralA").innerHTML = `<b>${esc(it.a)}</b> ${esc(it.c)}`);
    if (!await speakOne("Respuesta: "+it.a+" "+it.c, tok)) break;
    if (!await wait(1500, tok)) break;
    oralIdx++;
  }
  if (tok===audioTok) carActive=false;
}
AFTER.carro = () => {
  $("#carMod").addEventListener("change",e=>{ carMod=+e.target.value; carPart=0; oralOrder=[]; stopAudio(); render(); });
  $("#carPart") && $("#carPart").addEventListener("change",e=>{ carPart=+e.target.value; stopAudio(); render(); });
  $$("[data-tab]").forEach(b=>b.addEventListener("click",()=>{ carTab=b.dataset.tab; stopAudio(); render(); }));
  $("#rate") && $("#rate").addEventListener("change",e=>{ st.settings.rate=+e.target.value; touch(); });
  $("#stop") && $("#stop").addEventListener("click",stopAudio);
  if (carTab!=="oral"){
    const lines = carTab==="podcast"?podLines(carMod):claseLines(carMod);
    $("#play").addEventListener("click",()=>playLines(lines));
    $("#copy").addEventListener("click",()=>{ const txt=lines.join("\n\n"); navigator.clipboard.writeText(txt).then(()=>toast("Guion copiado"),()=>{ const r=document.createRange(); r.selectNodeContents($("#script")); const s=getSelection(); s.removeAllRanges(); s.addRange(r); toast("Texto seleccionado: cópialo con Ctrl+C"); }); });
  } else {
    $("#pause").addEventListener("change",e=>{ st.settings.pause=+e.target.value; touch(); });
    $("#oralPlay").addEventListener("click",oralRound);
    $("#oralNext").addEventListener("click",()=>{ oralIdx++; oralRound(); });
  }
  getTTS().then(t=>{ const i=$("#ttsInfo"); if(i) i.textContent = t ? "Voz: Claude (servicio de voz de claude.ai)." : (window.speechSynthesis ? "Voz: la del sistema de tu dispositivo." : ""); });
};

/* ---------- Vista: Calendario ---------- */
function vCalendario(){
  const ws = weeks(), cw = currentWeek(ws);
  const done = w => w.tareas.every((_,j)=>st.cal.checks[w.i+"-"+j]);
  return `<div class="stack"><div class="head"><div><div class="eyebrow">${ws.length} semanas · desde el 16 de noviembre de 2026 · 10 a 12 horas por semana + repaso oral</div><h1>Calendario</h1>
  <p class="lead">Semanas 1 a 17: módulos del manual con simulacro cada 4 semanas. Últimas semanas: ejes temáticos del operador, brechas, competencias y simulacros con tiempo real.</p></div></div>
  <div class="card stack" style="gap:8px"><div class="row"><label class="f">Fecha de la prueba escrita (cuando se anuncie)<input type="date" id="testDate" value="${esc(st.cal.testDate)}"></label><button class="btn" id="saveDate">Recalcular</button>${st.cal.testDate?`<button class="btn ghost" id="clearDate">Volver a la ruta base</button>`:""}</div>
  <p class="small muted">Al registrar la fecha, el calendario se recalcula y conserva el último mes para ejes temáticos y simulacros. Las tareas que hayas editado se reinician.</p></div>
  <div class="stack" style="gap:10px">${ws.map(w=>`<div class="wk ${cw&&cw.i===w.i?"now":""} ${done(w)?"done":""}"><div class="wh"><div><span class="mono small muted">S${w.i+1} · ${fmtD(w.start)} – ${fmtD(w.end)}</span><br><b>${esc(w.titulo)}</b></div><div class="row" style="gap:6px">${w.simulacro?`<span class="pill gold">Simulacro</span>`:""}${w.fase===2?`<span class="pill">Fase final</span>`:""}${cw&&cw.i===w.i?`<span class="pill ok">Esta semana</span>`:""}<button class="btn sm ghost" data-edit="${w.i}">Editar</button></div></div>
    <div class="wb">${w.tareas.map((t,j)=>`<label class="ck"><input type="checkbox" data-ck="${w.i}-${j}" ${st.cal.checks[w.i+"-"+j]?"checked":""}><span>${esc(t)}</span></label>`).join("")}
    <input class="small" data-note="${w.i}" placeholder="Nota de la semana" value="${esc(st.cal.notes[w.i]||"")}" style="margin-top:4px"></div></div>`).join("")}</div></div>`;
}
AFTER.calendario = () => {
  $$("[data-ck]").forEach(c=>c.addEventListener("change",()=>{ st.cal.checks[c.dataset.ck]=c.checked; touch(); keepScroll=true; render(); }));
  $$("[data-note]").forEach(c=>c.addEventListener("change",()=>{ st.cal.notes[c.dataset.note]=c.value; touch(); }));
  $("#saveDate").addEventListener("click",()=>{ const v=$("#testDate").value; if(!v){ toast("Elige una fecha"); return; } modal("Recalcular calendario",`<p>La ruta se reorganizará hasta el ${esc(v)}, conservando el último mes para ejes y simulacros. Se reiniciarán las casillas y tareas editadas.</p>`,[{label:"Cancelar"},{label:"Recalcular",pri:true,fn:()=>{ st.cal.testDate=v; st.cal.checks={}; st.cal.custom={}; st.cal.notes={}; touch(); render(); }}]); });
  $("#clearDate") && $("#clearDate").addEventListener("click",()=>{ modal("Volver a la ruta base","<p>Se restaurarán las 22 semanas originales y se reiniciarán las casillas, notas y tareas editadas.</p>",[{label:"Cancelar"},{label:"Restaurar",pri:true,fn:()=>{ st.cal.testDate=""; st.cal.checks={}; st.cal.custom={}; st.cal.notes={}; touch(); render(); }}]); });
  $$("[data-edit]").forEach(b=>b.addEventListener("click",()=>{ const i=+b.dataset.edit, w=weeks()[i];
    modal(`Editar semana ${i+1}`, `<label class="f">Una tarea por línea<textarea id="edT" style="min-height:160px">${esc(w.tareas.join("\n"))}</textarea></label>`, [{label:"Cancelar"},{label:"Guardar",pri:true,fn:()=>{}}]);
    const ta=$("#edT"); const btn=$$(".modal .btn.pri").pop(); btn.onclick=()=>{ const ts=ta.value.split("\n").map(s=>s.trim()).filter(Boolean); st.cal.custom[i]=ts.length?ts:undefined; if(!ts.length) delete st.cal.custom[i]; Object.keys(st.cal.checks).filter(k=>k.startsWith(i+"-")).forEach(k=>delete st.cal.checks[k]); touch(); $(".modal-bg").remove(); keepScroll=true; render(); }; }));
};

/* ---------- Vista: Recursos visuales ---------- */
function vRecursos(){
  const fromL = [["m9l1","NORMA"],["m9l4","NORMA"],["m9l5","NORMA"],["m1l1","ESTÁNDAR"],["m1l5","ESTÁNDAR"],["m1l8","ESTÁNDAR"],["m1l2","ESTÁNDAR"],["m1l7","ESTÁNDAR"],["m9l6","MANUAL"]];
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Mapas y diagramas</div><h1>Recursos visuales</h1><p class="lead">Los diagramas clave del temario en un solo lugar. Los de módulos aún no publicados se marcan como avance.</p></div></div>
  ${functionsDiagram()}
  ${fromL.map(([id,t])=>`<div class="stack" style="gap:6px"><div class="small">${tagHtml(t)}Lección <a href="#leccion-${id}">${LBY[id].num} ${esc(LBY[id].titulo)}</a></div>${diagram(LBY[id].diagrama)}</div>`).join("")}
  ${EXTRA_DIAGRAMS.map(x=>`<div class="stack" style="gap:6px"><div class="small">${tagHtml(x.tag)}${esc(x.src)}</div>${diagram(x.d)}</div>`).join("")}</div>`;
}

/* ---------- Vista: Datos y respaldo ---------- */
function vDatos(){
  const size = new Blob([JSON.stringify(st)]).size;
  return `<div class="stack"><div class="head"><div><div class="eyebrow">Dónde queda tu progreso</div><h1>Datos y respaldo</h1></div></div>
  <div class="card stack" style="gap:10px"><h3 style="margin:0">Cómo se guarda tu progreso</h3>
   <div class="note ${persist.mode==="remote"?"":"warn"}"><b>Estado actual:</b> ${esc(persist.msg)}.</div>
   <ul class="stack small" style="gap:6px;padding-left:18px;margin:0">
    <li><b>En tu cuenta de claude.ai</b>, cuando abres la plataforma con sesión iniciada: se guarda en una base de datos privada del artefacto, en una ruta que solo tú puedes leer (ni siquiera otros editores). Así sincroniza entre tu computador y tu celular Android.</li>
    <li><b>En este navegador</b>, siempre, como copia local. Si borras los datos del navegador o usas una ventana privada, esa copia se pierde.</li>
    <li><b>Exportar a JSON</b> es tu respaldo manual. Hazlo cada semana y después de cada simulacro.</li>
    <li>Las conversaciones del tutor no se guardan.</li></ul>
   <div class="row"><button class="btn pri" id="exp">Exportar progreso (JSON)</button><label class="btn" for="impF">Importar desde JSON</label><input type="file" id="impF" accept="application/json,.json" hidden></div>
   <div id="expBox"></div>
   <p class="small muted mono">Tamaño actual del progreso: ${(size/1024).toFixed(1)} KB · ${st.exams.length} evaluaciones · ${Object.keys(st.q).length} preguntas respondidas</p></div>
  <div class="card stack" style="gap:10px"><h3 style="margin:0">Ajustes de simulacros</h3><div class="row">
    <label class="f">Simulacro completo 90 + 40 (min)<input type="number" id="udeaMin" min="30" max="360" value="${st.settings.udeaMin||DEF_MIN.udeaMin}"></label>
    <label class="f">Simulacro de 100 (min)<input type="number" id="simMin" min="30" max="300" value="${st.settings.simMin||DEF_MIN.simMin}"></label>
    <label class="f">Examen final 90 + 40 (min)<input type="number" id="finalMin" min="30" max="360" value="${st.settings.finalMin||DEF_MIN.finalMin}"></label></div>
    <p class="small muted">Ajústalos cuando la guía de la prueba escrita publique la duración oficial.</p></div>
  <div class="card stack" style="gap:10px"><h3 style="margin:0">Reiniciar</h3><p class="small muted">Borra todo el progreso de esta plataforma (en este navegador y en tu cuenta). Exporta antes si quieres conservarlo.</p><div><button class="btn" id="reset">Borrar mi progreso</button></div></div></div>`;
}
AFTER.datos = () => {
  $("#exp").addEventListener("click", async ()=>{
    const data = JSON.stringify(st, null, 1), fn = `pgn-academy-progreso-${todayKey()}.json`;
    const cl = window.claude; const dl = cl&&cl.use ? await cl.use("downloads") : null;
    if (dl){ try { await dl.save({filename:fn, data}); toast("Archivo listo"); return; } catch(e){ if (e && e.code==="declined") return; } }
    $("#expBox").innerHTML = `<p class="small">No se pudo ofrecer la descarga en esta vista. Copia este texto y guárdalo como <span class="mono">${fn}</span>:</p><textarea readonly style="min-height:140px" class="mono small">${esc(data)}</textarea>`;
    const ta=$("#expBox textarea"); ta.focus(); ta.select();
  });
  $("#impF").addEventListener("change", e=>{ const f=e.target.files[0]; if(!f) return; const rd=new FileReader();
    rd.onload=()=>{ try { const o=JSON.parse(rd.result); if(!o||o.v!==1||!o.q||!o.exams) throw 0;
      modal("Importar progreso",`<p>El archivo tiene ${o.exams.length} evaluaciones y ${Object.keys(o.q).length} preguntas respondidas. Reemplazará el progreso actual.</p>`,[{label:"Cancelar"},{label:"Importar",pri:true,fn:()=>{ st=hydrate(o); st.gen=Date.now(); migrateAnki(); touch(); toast("Progreso importado"); render(); }}]);
    } catch(err){ toast("El archivo no es un respaldo válido de la plataforma"); } }; rd.readAsText(f); });
  $("#udeaMin").addEventListener("change",e=>{ st.settings.udeaMin=Math.max(30,Math.min(360,+e.target.value||DEF_MIN.udeaMin)); touch(); });
  $("#simMin").addEventListener("change",e=>{ st.settings.simMin=Math.max(30,Math.min(300,+e.target.value||DEF_MIN.simMin)); touch(); });
  $("#finalMin").addEventListener("change",e=>{ st.settings.finalMin=Math.max(30,Math.min(360,+e.target.value||DEF_MIN.finalMin)); touch(); });
  $("#reset").addEventListener("click",()=>modal("Borrar progreso","<p>Se borrarán evaluaciones, repaso, tiempo de estudio y calendario. No se puede deshacer.</p>",[{label:"Cancelar"},{label:"Borrar todo",pri:true,fn:()=>{ st=blank(); st.gen=Date.now(); touch(); toast("Progreso borrado"); location.hash="#inicio"; render(); }}]));
};

/* ---------- Arranque ---------- */
const boot = (data) => { render(); initRemote(); };
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) try { hot.snapshot(()=>({h:location.hash})); } catch(e){}
boot();
})();
