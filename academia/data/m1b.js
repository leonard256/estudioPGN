/* MÓDULO 1 — SEGURIDAD INFORMÁTICA Y CIBERSEGURIDAD, parte B. */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id: "m1l7", mod: 1, num: "1.7", titulo: "Continuidad y recuperación de desastres: BIA, RTO, RPO, ISO 22301 y NIST SP 800-34",
  funcs: [5, 8], horas: 3,
  objetivo: "Elaborar, probar y mantener el plan de recuperación de desastres (DRP) de la PGN derivado de un análisis de impacto (BIA), y distinguir sin errores los objetivos de tiempo y de punto de recuperación.",
  explicacion: [
    "<b>Niveles de planes.</b> Continuidad del negocio (BCP, toda la entidad: ¿cómo sigue funcionando la PGN?) → continuidad de TIC (ISO/IEC 27031; control 5.30 de ISO 27001) → DRP (recuperación de la infraestructura y los sistemas en un sitio alterno) → planes de contingencia por sistema y plan de respuesta a incidentes. Tus funciones 5 y 8 nombran el DRP, su plan de pruebas y las soluciones para la continuidad de los servicios.",
    "<b>BIA.</b> Determina, por proceso y servicio, el impacto de su interrupción en el tiempo (legal, misional, reputacional, económico) y de ahí los objetivos de recuperación. Salidas: procesos críticos, dependencias (sistemas, personas, proveedores, sitios), <b>MTPD/MTD</b>, <b>RTO</b>, <b>RPO</b> y recursos mínimos.",
    "<b>Métricas.</b> <b>RPO</b> (Recovery Point Objective): máxima pérdida de datos tolerable medida en tiempo hacia atrás; determina la frecuencia de respaldo o replicación. <b>RTO</b> (Recovery Time Objective): tiempo máximo para restablecer el sistema después de la interrupción. <b>MTD/MTPD</b>: tiempo máximo tolerable de interrupción del proceso antes de un impacto inaceptable. <b>WRT</b> (Work Recovery Time): tiempo para verificar datos y volver a operar después de recuperar el sistema. Regla: <b>RTO + WRT ≤ MTD</b>. Métricas operativas (no objetivos): MTBF y MTTR.",
    "<b>NIST SP 800-34 Rev. 1</b>, siete pasos del plan de contingencia: 1) política; 2) BIA; 3) controles preventivos; 4) estrategias de contingencia (respaldo, sitios alternos, equipos, roles); 5) plan de contingencia; 6) pruebas, entrenamiento y ejercicios; 7) mantenimiento. Fases del plan: activación y notificación, recuperación, reconstitución.",
    "<b>ISO 22301:2019</b> es el sistema de gestión de continuidad del negocio (SGCN): misma estructura armonizada que la 27001; su cláusula 8 incluye BIA y evaluación de riesgos (8.2), estrategias y soluciones (8.3), planes y procedimientos (8.4), programa de ejercicios (8.5) y evaluación de documentación y capacidades (8.6). La ISO 22313 es su guía.",
    "<b>Estrategias técnicas.</b> Sitio caliente (hot: replicación casi en línea, RTO de minutos u horas, más costoso), tibio (warm: infraestructura parcial, horas o días), frío (cold: espacio y energía, días o semanas); recuperación en nube (DRaaS). Respaldo: regla <b>3-2-1</b> (tres copias, dos medios, una fuera de sitio) y su variante 3-2-1-1-0 (una copia inmutable o fuera de línea y cero errores en la verificación de restauración). Contra ransomware, la copia inmutable y las pruebas de restauración son decisivas.",
    "<b>Pruebas.</b> De menor a mayor exigencia: revisión documental (checklist), ejercicio de mesa (tabletop), simulación o prueba funcional por componentes, prueba en paralelo, interrupción total. Cada prueba deja informe con objetivos, RTO y RPO alcanzados frente a los planeados, brechas y acciones de mejora."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "NIST SP 800-34 Rev. 1", txt: "Guía de planeación de contingencias para sistemas de información federales." },
    { tag: "ESTÁNDAR", ref: "ISO 22301:2019 e ISO 22313", txt: "Sistema de gestión de continuidad del negocio." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27031", txt: "Preparación de las TIC para la continuidad del negocio." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 5.29, 5.30, 8.13, 8.14", txt: "Seguridad durante la interrupción, preparación TIC, respaldo, redundancia." }
  ],
  definiciones: [
    ["RPO", "Pérdida máxima de datos tolerable, expresada como el tiempo entre el último punto recuperable y el incidente."],
    ["RTO", "Tiempo máximo aceptable para restablecer un sistema o servicio después de una interrupción."],
    ["MTD / MTPD", "Tiempo máximo tolerable de interrupción de un proceso antes de que el impacto sea inaceptable."],
    ["WRT", "Tiempo de recuperación del trabajo: verificación de datos y retorno a la operación."],
    ["BIA", "Análisis de impacto en el negocio que define criticidad y objetivos de recuperación."],
    ["DRP", "Plan para recuperar la infraestructura y los sistemas de TI tras un desastre."]
  ],
  aplicacion: "Función 5: elaboras, actualizas, implementas y haces seguimiento al DRP y a su plan de pruebas. Función 8: implementas y sigues las soluciones de continuidad (replicación, respaldo inmutable, sitio alterno o nube). En la PGN el BIA debe pesar los términos legales: un sistema que soporta términos disciplinarios o judiciales tiene un MTD dictado por la ley, no solo por la operación.",
  casos: [
    { t: "Respaldo nocturno", s: "El sistema de gestión disciplinaria se respalda cada noche a las 11 p. m. El BIA exige no perder más de 4 horas de actuaciones.", r: "El RPO real es de hasta 24 horas y no cumple el RPO objetivo de 4. Se requiere respaldo incremental o replicación con frecuencia ≤ 4 horas." },
    { t: "RTO imposible", s: "MTD del servicio de radicación: 8 horas. RTO del DRP: 6 horas. Verificar y cuadrar datos tarda 4 horas.", r: "RTO + WRT = 10 > 8 horas de MTD. Hay que reducir el RTO (estrategia más caliente) o el WRT (automatizar la verificación)." }
  ],
  errores: [
    { a: "RTO", b: "RPO", x: "RTO = cuánto tardo en volver (tiempo hacia adelante). RPO = cuántos datos puedo perder (tiempo hacia atrás)." },
    { a: "BCP", b: "DRP", x: "El BCP mantiene los procesos de la entidad; el DRP recupera la tecnología." },
    { a: "Respaldo", b: "Replicación", x: "La replicación copia también la corrupción o el cifrado del ransomware; el respaldo versionado e inmutable permite volver atrás." },
    { a: "MTBF/MTTR", b: "RTO/RPO", x: "MTBF y MTTR miden confiabilidad real; RTO y RPO son objetivos." }
  ],
  resumen: [
    "BIA → MTD, RTO, RPO, dependencias y recursos.",
    "RTO + WRT ≤ MTD.",
    "NIST SP 800-34: 7 pasos; ISO 22301: SGCN.",
    "Sitios caliente, tibio, frío; regla 3-2-1 (y 3-2-1-1-0).",
    "Probar: de checklist a interrupción total, con informe y mejoras."
  ],
  diagrama: { tipo: "tabla", titulo: "Línea de tiempo de una interrupción",
    cols: ["Antes del incidente", "Incidente", "Después del incidente"],
    filas: [
      ["Último respaldo válido ← RPO (datos que se pierden)", "Interrupción", "RTO: sistema recuperado → WRT: datos verificados"],
      ["Frecuencia de respaldo ≤ RPO", "Activación y notificación", "RTO + WRT ≤ MTD"]
    ] },
  flash: [
    ["¿Qué mide el RPO?", "La máxima pérdida de datos tolerable, medida en tiempo hacia atrás desde el incidente."],
    ["¿Qué relación deben cumplir RTO, WRT y MTD?", "RTO + WRT ≤ MTD."],
    ["¿Cuántos pasos tiene el proceso de NIST SP 800-34?", "Siete."],
    ["¿Qué es la regla 3-2-1?", "Tres copias, en dos medios distintos, una fuera del sitio."],
    ["¿Qué norma ISO es el sistema de gestión de continuidad?", "ISO 22301:2019."]
  ]
},
{
  id: "m1l8", mod: 1, num: "1.8", titulo: "Gestión de eventos e incidentes de seguridad: registro, respuesta e informes",
  funcs: [13, 8], horas: 2.5,
  objetivo: "Gestionar el ciclo de incidentes de seguridad en la PGN con NIST SP 800-61 e ISO/IEC 27035, incluyendo evidencia, reporte a autoridades y lecciones aprendidas.",
  explicacion: [
    "<b>Evento, incidente, brecha.</b> Un <b>evento</b> es cualquier ocurrencia observable (un inicio de sesión fallido). Un <b>incidente</b> es un evento o serie de eventos que compromete, o amenaza con comprometer, la confidencialidad, integridad o disponibilidad, o viola políticas. Una <b>brecha de datos personales</b> es un incidente que afecta datos personales y activa obligaciones de la Ley 1581. Tu función 13 dice 'eventos e incidentes', así que el registro empieza en el evento.",
    "<b>NIST SP 800-61.</b> La Rev. 2 (2012) definía el ciclo clásico: 1) preparación; 2) detección y análisis; 3) contención, erradicación y recuperación; 4) actividad posterior al incidente. La <b>Rev. 3 (abril de 2025)</b> lo reemplaza por un perfil de la comunidad del CSF 2.0: la preparación y la mejora se reparten en GOVERN, IDENTIFY y PROTECT, y la respuesta en DETECT, RESPOND y RECOVER. Los concursos aún preguntan las cuatro fases de la Rev. 2: conócelas y sabe que la Rev. 3 las integra al CSF.",
    "<b>ISO/IEC 27035-1:2023</b> define cinco fases: planificar y preparar; detección y reporte; evaluación y decisión; respuesta; lecciones aprendidas. En la 27001:2022 corresponden a los controles 5.24 (planificación y preparación), 5.25 (evaluación y decisión sobre eventos), 5.26 (respuesta), 5.27 (aprendizaje) y 5.28 (recolección de evidencia), más 6.8 (reporte de eventos por el personal).",
    "<b>Contención frente a erradicación.</b> Contener es limitar el daño (aislar el equipo, bloquear la cuenta, segmentar), idealmente preservando evidencia. Erradicar es eliminar la causa (malware, persistencia, cuentas creadas por el atacante, vulnerabilidad explotada). Recuperar es volver a operación normal y vigilar recurrencia. Apagar un servidor de inmediato puede destruir evidencia volátil (memoria).",
    "<b>Evidencia y cadena de custodia.</b> Orden de volatilidad (RFC 3227): registros de CPU y caché, memoria, estado de red y procesos, disco, registros remotos, medios de respaldo. Cada evidencia con hash, quién la recolectó, cuándo, dónde y cada transferencia. La PGN puede necesitarla para procesos disciplinarios y penales (ver lección 9.5 sobre concurrencia).",
    "<b>Reporte externo en Colombia.</b> Coordinación con el <b>colCERT</b> y el CSIRT de Gobierno según el esquema del Decreto 338 de 2022 y los lineamientos de MinTIC. Si hay datos personales: reporte a la <b>Superintendencia de Industria y Comercio</b> por el Registro Nacional de Bases de Datos; la Circular Única de la SIC fija <b>15 días hábiles</b> desde que el incidente se detecta y se pone en conocimiento del área encargada (verificado en el texto de la Circular Única que tienes en Recursos). Si hay delito: denuncia ante la Fiscalía. <b>Qué se reporta y a quién (Res. 500 de 2021, art. 9, y Lineamientos de Gestión de Incidentes de MinTIC, v5 de 2025):</b> la entidad clasifica cada incidente en cuatro niveles de prioridad (<b>Muy Grave, Grave, Menos Grave y Menor</b>). Los Muy Graves y Graves se reportan al <b>CSIRT Gobierno/colCERT</b> una vez identificados, para recibir apoyo y coordinación; los Menos Graves y Menores, por el formulario del colCERT una vez gestionados. Los lineamientos proponen tiempos máximos de atención del equipo de respuesta: 20 minutos (Muy Grave), 45 minutos (Grave), 1 hora (Menos Grave) y 2 horas (Menor). La Res. 500 (art. 17) organiza la gestión en etapas de <b>prevención; protección y detección; respuesta y comunicación; y recuperación y aprendizaje</b>, y exige llevar una bitácora de cada incidente (art. 9).",
    "<b>Registro e informes (función 13).</b> Cada incidente queda con: identificador, fecha y hora de detección y de reporte, fuente, categoría (taxonomía), severidad, activos afectados, acciones, responsables, tiempos (MTTD, MTTR), causa raíz, acciones de mejora y estado. Indicadores típicos: número por categoría y severidad, tiempo medio de detección, de contención y de resolución, porcentaje de incidentes reportados por usuarios, recurrencia."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "NIST SP 800-61 Rev. 2 (2012) y Rev. 3 (abril de 2025)", txt: "Respuesta a incidentes; la Rev. 3 se alinea a CSF 2.0." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27035-1:2023 y 27035-2", txt: "Gestión de incidentes de seguridad de la información." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 5.24 a 5.28 y 6.8", txt: "Controles de gestión de incidentes y reporte de eventos." },
    { tag: "NORMA", ref: "Decreto 338 de 2022; Ley 1581 de 2012, art. 17 lit. n", txt: "Gobernanza y equipos de respuesta; deber del responsable de informar a la SIC violaciones a los códigos de seguridad." }
  ],
  definiciones: [
    ["Evento de seguridad", "Ocurrencia identificada de un sistema, servicio o red que indica una posible violación de la política o una falla de controles."],
    ["Incidente de seguridad", "Uno o varios eventos no deseados con probabilidad significativa de comprometer las operaciones o amenazar la seguridad."],
    ["Contención", "Acciones para limitar la extensión y el daño de un incidente."],
    ["Cadena de custodia", "Registro documentado de la recolección, manejo y transferencia de la evidencia."],
    ["MTTD / MTTR", "Tiempo medio de detección / de respuesta o resolución."]
  ],
  aplicacion: "Función 13: gestionas el registro de actuaciones, eventos e incidentes, fallas y soluciones, y presentas informes e indicadores. Función 8: la fase de recuperación conecta con el DRP. En la PGN el informe de incidente debe servir a tres públicos: la dirección (impacto y decisiones), los equipos técnicos (causa y acciones) y las autoridades (colCERT, SIC, Fiscalía, control disciplinario).",
  casos: [
    { t: "Ransomware en una regional", s: "Una procuraduría regional reporta archivos cifrados en un servidor de archivos a las 7 a. m.", r: "Contener: aislar el servidor y los equipos con indicadores, deshabilitar cuentas comprometidas, sin apagar antes de capturar memoria si es viable. Evaluar alcance y si hay exfiltración (datos personales → SIC). Erradicar persistencia, recuperar desde respaldo inmutable verificado, reportar a colCERT, documentar evidencia con cadena de custodia y hacer lecciones aprendidas." },
    { t: "¿Evento o incidente?", s: "El SIEM registra 500 intentos fallidos contra una cuenta de administrador desde una IP externa, sin acceso exitoso.", r: "Es un evento (o un intento) que debe registrarse, analizarse y quizá escalarse; si hay acceso exitoso o bloqueo del servicio, es un incidente. La política debe definir umbrales." }
  ],
  errores: [
    { a: "Evento", b: "Incidente", x: "Todo incidente es evento; no todo evento es incidente." },
    { a: "Contención", b: "Erradicación", x: "Contener limita el daño; erradicar elimina la causa." },
    { a: "SP 800-61 Rev. 2", b: "Rev. 3", x: "Rev. 2: ciclo de 4 fases. Rev. 3 (2025): alineada a funciones del CSF 2.0." }
  ],
  resumen: [
    "Evento ≠ incidente; brecha de datos personales activa la Ley 1581.",
    "NIST 800-61 Rev. 2: preparación; detección y análisis; contención, erradicación y recuperación; post-incidente.",
    "ISO/IEC 27035: 5 fases; Anexo A 5.24-5.28 y 6.8.",
    "Evidencia por orden de volatilidad y con cadena de custodia.",
    "Reportes: colCERT, SIC (datos personales), Fiscalía (delitos)."
  ],
  diagrama: { tipo: "ciclo", titulo: "Ciclo de respuesta a incidentes (NIST SP 800-61 Rev. 2)",
    pasos: [
      { t: "Preparación", d: "Política, equipo, herramientas, playbooks" },
      { t: "Detección y análisis", d: "Alertas, triage, severidad" },
      { t: "Contención, erradicación y recuperación", d: "Limitar, eliminar causa, restablecer" },
      { t: "Actividad post-incidente", d: "Lecciones aprendidas, indicadores, mejora" }
    ] },
  flash: [
    ["¿Fases de NIST SP 800-61 Rev. 2?", "Preparación; detección y análisis; contención, erradicación y recuperación; actividad posterior al incidente."],
    ["¿Con qué se alinea la SP 800-61 Rev. 3?", "Con las funciones del NIST CSF 2.0 (es un perfil de la comunidad)."],
    ["¿Qué control del Anexo A trata la recolección de evidencia?", "5.28."],
    ["¿A qué entidad se reporta un incidente que afecta datos personales?", "A la Superintendencia de Industria y Comercio."],
    ["¿Qué se recolecta primero según el orden de volatilidad?", "Lo más volátil: registros y caché, luego memoria, antes que el disco."]
  ]
},
{
  id: "m1l9", mod: 1, num: "1.9", titulo: "Plataforma de seguridad: firewall, IDS/IPS, EDR, SIEM, DLP, IAM y confianza cero",
  funcs: [3, 7, 9], horas: 3,
  objetivo: "Asesorar la evaluación, selección, implementación y operación de la plataforma de seguridad de la PGN, y estructurar su adquisición.",
  explicacion: [
    "<b>Capas de la plataforma.</b> Perímetro y red: firewall de nueva generación (NGFW, inspección por aplicación e identidad), IPS, WAF para aplicaciones web, gateway de correo, proxy y filtrado web (control 8.23), VPN o ZTNA, NAC. Endpoint: antimalware/EPP, <b>EDR</b> (detección y respuesta en el punto final con telemetría y aislamiento), XDR (correlación entre fuentes). Datos: <b>DLP</b> (en reposo, en tránsito y en uso), clasificación, cifrado, CASB para nube. Identidad: <b>IAM</b> (ciclo de vida de identidades), <b>MFA</b>, SSO, <b>PAM</b> (cuentas privilegiadas, bóveda, sesiones grabadas, acceso justo a tiempo). Monitoreo: <b>SIEM</b> (recolección, normalización, correlación, retención de registros), <b>SOAR</b> (orquestación y automatización de respuesta), SOC propio o tercerizado.",
    "<b>IDS frente a IPS.</b> El IDS detecta y alerta (pasivo, fuera de banda); el IPS se ubica en línea y bloquea. Métodos: firmas (precisos con lo conocido, ciegos a lo nuevo) y anomalías o comportamiento (detectan lo nuevo, más falsos positivos). Falso positivo: alerta sin ataque; falso negativo: ataque sin alerta (el más peligroso).",
    "<b>Confianza cero (NIST SP 800-207).</b> Ninguna confianza implícita por ubicación en la red; cada acceso se autentica, autoriza y evalúa dinámicamente con identidad, estado del dispositivo y contexto. Componentes lógicos: <b>Policy Engine</b> (decide), <b>Policy Administrator</b> (ejecuta la decisión estableciendo o cerrando la sesión), juntos el Policy Decision Point; y el <b>Policy Enforcement Point</b> (aplica en el camino de datos). Microsegmentación, mínimo privilegio y monitoreo continuo.",
    "<b>Gestión de identidades y accesos.</b> Ciclo alta-modificación-baja ligado a novedades de personal (Secretaría General y Gestión Humana): el retiro de un servidor debe deshabilitar accesos el mismo día. Revisiones periódicas de accesos por los propietarios. Segregación de funciones (5.3). Derechos de acceso privilegiado (8.2). Autenticación segura (8.5). MFA resistente a phishing (FIDO2 o passkeys) para administradores y acceso remoto.",
    "<b>Registros y SIEM.</b> Define fuentes por riesgo (controladores de dominio, firewalls, VPN, EDR, aplicaciones misionales, nube), sincronización horaria (8.17), retención según requisitos legales y forenses, protección de integridad de los registros (8.15) y casos de uso priorizados (por ejemplo, acceso masivo a expedientes reservados, creación de cuentas privilegiadas fuera de horario).",
    "<b>Evaluación y selección (función 3).</b> Criterios: cobertura de riesgos priorizados, integración con lo existente (directorio, SIEM), capacidad operativa del equipo (una herramienta sin quien la opere es riesgo, no control), costo total de propiedad a varios años, soporte local, cumplimiento de requisitos de datos (ubicación, cifrado, ISO/IEC 27001, 27017 y 27018 en servicios nube), madurez del fabricante. Prueba de concepto con criterios definidos antes.",
    "<b>Adquisición (función 9).</b> Se rige por el Estatuto General de Contratación (Ley 80 de 1993, Ley 1150 de 2007, Decreto 1082 de 2015). Pasos del asesor: identificar la necesidad en el plan anual de adquisiciones, elaborar el análisis del sector y el estudio de mercado, la ficha técnica y los requisitos habilitantes técnicos, verificar si existe <b>Acuerdo Marco de Precios</b> o Instrumento de Agregación de Demanda en la Tienda Virtual del Estado Colombiano (Colombia Compra Eficiente), apoyar la evaluación técnica de ofertas y, luego, la supervisión. Profundización en el Módulo 6."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "NIST SP 800-207 (2020)", txt: "Arquitectura de confianza cero." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 5.15-5.18, 8.2, 8.5, 8.7, 8.12, 8.15, 8.16, 8.20-8.23", txt: "Acceso, identidades, privilegios, autenticación, malware, DLP, registro, monitoreo, redes y filtrado web." },
    { tag: "ESTÁNDAR", ref: "CIS Critical Security Controls v8.1", txt: "Controles priorizados (inventario, configuración segura, gestión de accesos, auditoría de registros)." },
    { tag: "NORMA", ref: "Ley 80 de 1993, Ley 1150 de 2007, Decreto 1082 de 2015", txt: "Contratación estatal (desarrollo en el Módulo 6)." }
  ],
  definiciones: [
    ["NGFW", "Firewall con inspección de aplicaciones, identidad de usuario e IPS integrados."],
    ["EDR", "Herramienta que registra la actividad del endpoint, detecta comportamientos maliciosos y permite responder (aislar, matar procesos)."],
    ["SIEM", "Plataforma de recolección, correlación, alerta y retención de eventos de seguridad."],
    ["DLP", "Control que detecta y previene la salida no autorizada de información sensible."],
    ["PAM", "Gestión de accesos privilegiados: bóveda de credenciales, control y grabación de sesiones."],
    ["PEP", "Punto de aplicación de política en confianza cero; habilita o corta la conexión."]
  ],
  aplicacion: "Función 7: gestionas la infraestructura de la plataforma de seguridad con criterios de calidad, seguridad y oportunidad (disponibilidad de las herramientas, actualización de firmas y versiones, capacidad, licenciamiento). Función 3: asesoras la evaluación y selección. Función 9: identificas necesidades y apoyas la contratación. Vincula cada componente a riesgos de la matriz: así justificas el presupuesto ante Planeación y la Secretaría General.",
  casos: [
    { t: "Comprar un SIEM", s: "La dirección quiere comprar un SIEM porque 'todas las entidades lo tienen'. El equipo de seguridad son dos personas.", r: "Antes del bien, definir el servicio: casos de uso, fuentes, quién monitorea 24/7. Con dos personas, evaluar SOC administrado o SIEM como servicio; comparar costo total de propiedad a 3-5 años; revisar acuerdos marco disponibles." },
    { t: "Exfiltración interna", s: "Un contratista descarga 3.000 expedientes a una USB el último día de su contrato.", r: "Fallaron varios controles: DLP en endpoint (8.12), control de medios removibles (7.10), mínimo privilegio y revisión de accesos (5.15, 5.18), monitoreo de comportamiento anómalo (8.16) y baja oportuna de accesos al terminar el contrato." }
  ],
  errores: [
    { a: "IDS", b: "IPS", x: "IDS detecta y alerta; IPS bloquea en línea." },
    { a: "Antivirus/EPP", b: "EDR", x: "EPP previene con firmas y heurística; EDR registra, detecta comportamiento y permite responder." },
    { a: "SIEM", b: "SOAR", x: "SIEM correlaciona y alerta; SOAR automatiza y orquesta la respuesta." },
    { a: "Falso positivo", b: "Falso negativo", x: "El falso negativo (ataque no detectado) es el más peligroso." }
  ],
  resumen: [
    "Capas: red, endpoint, datos, identidad, monitoreo.",
    "Confianza cero: PE + PA (PDP) y PEP; sin confianza implícita.",
    "IAM ligado a novedades de personal; MFA resistente a phishing; PAM.",
    "Seleccionar por riesgo, integración, capacidad operativa y costo total.",
    "Adquirir con Ley 80, Ley 1150, Decreto 1082 y acuerdos marco."
  ],
  diagrama: { tipo: "capas", titulo: "Arquitectura de referencia de la plataforma",
    items: [
      { t: "Gobierno y monitoreo", d: "SIEM · SOAR · SOC · inteligencia de amenazas" },
      { t: "Identidad", d: "IAM · MFA · SSO · PAM" },
      { t: "Datos", d: "Clasificación · DLP · cifrado · CASB · respaldo" },
      { t: "Aplicaciones", d: "WAF · desarrollo seguro · pruebas" },
      { t: "Endpoint", d: "EPP · EDR/XDR · gestión de parches · líneas base" },
      { t: "Red", d: "NGFW · IPS · segmentación · ZTNA/VPN · NAC · filtrado web" }
    ] },
  flash: [
    ["¿Qué componentes forman el Policy Decision Point en NIST SP 800-207?", "El Policy Engine y el Policy Administrator."],
    ["¿Diferencia entre IDS e IPS?", "El IDS detecta y alerta; el IPS está en línea y bloquea."],
    ["¿Qué control del Anexo A es la prevención de fuga de datos?", "8.12."],
    ["¿Qué hace un PAM?", "Gestiona y controla el acceso privilegiado: bóveda de credenciales, sesiones controladas y grabadas."],
    ["¿Qué tipo de MFA se recomienda para administradores?", "MFA resistente a phishing (FIDO2/passkeys)."]
  ]
},
{
  id: "m1l10", mod: 1, num: "1.10", titulo: "Criptografía, PKI, firma digital y firma electrónica",
  funcs: [7, 10], horas: 2,
  objetivo: "Aplicar criptografía y PKI en la PGN y diferenciar jurídicamente firma digital y firma electrónica en Colombia.",
  explicacion: [
    "<b>Servicios criptográficos.</b> Confidencialidad (cifrado), integridad (hash, MAC), autenticación de origen (MAC, firma), no repudio (firma digital con clave privada bajo control exclusivo). Simétrica: AES (128/256 bits), una clave compartida, rápida. Asimétrica: RSA, curvas elípticas (ECDSA, ECDH), par de claves, intercambio y firma. Hash: SHA-2 y SHA-3 (MD5 y SHA-1 están rotos para colisiones). Protocolos: TLS 1.3 (1.0 y 1.1 obsoletos), SSH, IPsec, S/MIME.",
    "<b>Firma digital, técnicamente.</b> Se calcula el hash del documento y se cifra con la <b>clave privada</b> del firmante; el receptor lo verifica con la <b>clave pública</b> contenida en el certificado. Aporta integridad, autenticidad y no repudio. Cifrar para confidencialidad usa la clave pública del <b>destinatario</b>.",
    "<b>PKI.</b> Autoridad de certificación (CA, emite y revoca), autoridad de registro (RA, verifica identidad), certificados X.509, listas de revocación (CRL) y OCSP para estado en línea, sello de tiempo. En la entidad: certificados de servidor (TLS), de usuario (firma y cifrado de correo), de aplicación. Gestión del ciclo de vida de claves: generación, distribución, almacenamiento (HSM), rotación, revocación, destrucción. El control 8.24 de ISO 27001 exige reglas de uso de criptografía incluida la gestión de claves.",
    "<b>Marco legal colombiano.</b> La <b>Ley 527 de 1999</b> reconoce efectos jurídicos a los mensajes de datos (art. 5) y fija la equivalencia funcional: escrito (art. 6), firma (art. 7), original (art. 8); regula la <b>firma digital</b> y las entidades de certificación. Atributos de la firma digital (art. 28): única a la persona que la usa, susceptible de verificación, bajo su control exclusivo, ligada a la información de manera que si esta cambia la firma se invalida, y conforme a la reglamentación. Las entidades de certificación se acreditan ante el <b>ONAC</b>.",
    "<b>Firma electrónica.</b> Reglamentada por el Decreto 2364 de 2012 (compilado en el Decreto 1074 de 2015): métodos como códigos, contraseñas, datos biométricos o claves criptográficas que identifican a una persona y son confiables y apropiados para el propósito. Es el género; la firma digital es una especie con mayor valor probatorio por la intervención de una entidad de certificación.",
    "<b>Criptografía poscuántica.</b> En agosto de 2024 el NIST publicó FIPS 203 (ML-KEM, encapsulamiento de claves), FIPS 204 (ML-DSA, firma) y FIPS 205 (SLH-DSA, firma basada en hash). El NIST propuso en el borrador IR 8547 deprecar RSA y curvas elípticas de 112 bits de seguridad hacia 2030 y prohibirlos hacia 2035. Para una entidad que guarda expedientes por décadas, el riesgo 'cosechar ahora, descifrar después' justifica un inventario criptográfico y un plan de agilidad criptográfica."
  ],
  marco: [
    { tag: "NORMA", ref: "Ley 527 de 1999, arts. 5, 6, 7, 8, 28", txt: "Mensajes de datos, equivalencia funcional, firma digital." },
    { tag: "NORMA", ref: "Decreto 2364 de 2012 (compilado en Decreto 1074 de 2015)", txt: "Firma electrónica." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 8.24", txt: "Uso de criptografía y gestión de claves." },
    { tag: "ESTÁNDAR", ref: "NIST FIPS 203, 204 y 205 (2024); NIST IR 8547 (borrador)", txt: "Algoritmos poscuánticos y transición." }
  ],
  definiciones: [
    ["Firma digital", "Valor numérico obtenido con un procedimiento matemático y la clave del iniciador, verificable y que garantiza integridad (Ley 527)."],
    ["Firma electrónica", "Método que identifica a una persona respecto de un mensaje de datos y es confiable y apropiado (Decreto 2364 de 2012)."],
    ["Entidad de certificación", "Persona autorizada para emitir certificados de firma digital, acreditada ante ONAC."],
    ["No repudio", "Imposibilidad de negar la autoría de un mensaje firmado."],
    ["HSM", "Módulo de hardware que genera y protege claves criptográficas."]
  ],
  aplicacion: "Función 10: redactas la política de uso de criptografía y gestión de claves (algoritmos aprobados, longitudes, TLS mínimo, custodia en HSM, rotación). Función 7: gestionas certificados de la plataforma (vencimientos son una causa común de caídas). En expedientes electrónicos, la firma digital da integridad y valor probatorio.",
  casos: [
    { t: "Certificado vencido", s: "El portal de quejas cae un lunes porque el certificado TLS venció el domingo.", r: "Falla de gestión del ciclo de vida: inventario de certificados con alertas, renovación automatizada (ACME donde aplique), responsable y registro como incidente de disponibilidad con acción correctiva." },
    { t: "¿Con qué clave?", s: "Quieres enviar un informe reservado a la Contraloría para que solo ella lo lea y que sepa que lo enviaste tú.", r: "Firmas con tu clave privada (autenticidad, integridad, no repudio) y cifras con la clave pública del destinatario (confidencialidad)." }
  ],
  errores: [
    { a: "Firma digital", b: "Firma electrónica", x: "Toda firma digital es electrónica, no al revés; la digital usa PKI con entidad de certificación." },
    { a: "Cifrar para confidencialidad", b: "Firmar", x: "Confidencialidad: clave pública del destinatario. Firma: clave privada del emisor." },
    { a: "Hash", b: "Cifrado", x: "El hash no es reversible ni usa clave; el cifrado sí es reversible con la clave." }
  ],
  resumen: [
    "Simétrico (AES), asimétrico (RSA, ECC), hash (SHA-2, SHA-3); TLS 1.3.",
    "Firma = hash + clave privada; verificación con clave pública.",
    "PKI: CA, RA, X.509, CRL, OCSP, HSM.",
    "Ley 527: equivalencia funcional y firma digital (art. 28); ONAC acredita.",
    "Poscuántica: FIPS 203, 204, 205; agilidad criptográfica."
  ],
  diagrama: { tipo: "flujo", titulo: "Firma y verificación digital",
    pasos: [
      { t: "Documento", d: "Mensaje de datos" },
      { t: "Hash", d: "SHA-256" },
      { t: "Firma", d: "Hash cifrado con clave privada del firmante" },
      { t: "Envío", d: "Documento + firma + certificado X.509" },
      { t: "Verificación", d: "Clave pública, estado CRL/OCSP, comparar hashes" }
    ] },
  flash: [
    ["¿Qué artículo de la Ley 527 fija los atributos de la firma digital?", "El art. 28."],
    ["¿Quién acredita a las entidades de certificación en Colombia?", "El ONAC."],
    ["¿Con qué clave se firma digitalmente?", "Con la clave privada del firmante."],
    ["¿Qué publicó NIST en FIPS 203?", "ML-KEM, mecanismo poscuántico de encapsulamiento de claves."],
    ["¿Qué control del Anexo A trata la criptografía?", "8.24."]
  ]
},
{
  id: "m1l11", mod: 1, num: "1.11", titulo: "Marco legal de la seguridad de la información en Colombia",
  funcs: [2, 10, 11], horas: 3,
  objetivo: "Identificar las normas colombianas que la seguridad de la PGN debe cumplir y aplicarlas en casos: datos personales, delitos informáticos, transparencia, mensajes de datos, gobernanza digital y uso de IA.",
  explicacion: [
    "<b>Ley Estatutaria 1581 de 2012 (protección de datos personales).</b> Principios (art. 4): legalidad, finalidad, libertad, veracidad o calidad, transparencia, acceso y circulación restringida, <b>seguridad</b> y confidencialidad. Datos sensibles (art. 5): afectan la intimidad o pueden generar discriminación (origen racial o étnico, orientación política, convicciones religiosas, afiliación sindical, salud, vida sexual, biométricos). Derechos del titular (art. 8): conocer, actualizar, rectificar, solicitar prueba de la autorización, ser informado del uso, presentar quejas ante la SIC, revocar y suprimir. Autorización previa e informada (art. 9) con excepciones (art. 10), entre ellas la información requerida por una entidad pública en ejercicio de sus funciones legales. Deberes del responsable (art. 17) y del encargado (art. 18). La <b>SIC</b> es la autoridad (art. 19). Reglamentación compilada en el Decreto 1074 de 2015 (antes Decreto 1377 de 2013).",
    "<b>Dato de examen para la PGN.</b> Las sanciones de la Ley 1581 (art. 23) aplican a personas de naturaleza privada; cuando la SIC advierte un presunto incumplimiento de una <b>autoridad pública</b>, remite la actuación a la <b>Procuraduría General de la Nación</b> para la investigación respectiva (parágrafo del art. 23). Es decir, la PGN es a la vez responsable del tratamiento de datos y autoridad disciplinaria frente al incumplimiento de otras entidades.",
    "<b>Ley 1273 de 2009 (delitos informáticos).</b> Crea en el Código Penal el bien jurídico 'protección de la información y de los datos'. Capítulo I, atentados contra la confidencialidad, integridad y disponibilidad: 269A acceso abusivo a un sistema informático; 269B obstaculización ilegítima de sistema informático o red de telecomunicación; 269C interceptación de datos informáticos; 269D daño informático; 269E uso de software malicioso; 269F violación de datos personales; 269G suplantación de sitios web para capturar datos personales; 269H circunstancias de agravación (entre ellas, cometerlo sobre sistemas estatales o por servidor público). Capítulo II: 269I hurto por medios informáticos y semejantes; 269J transferencia no consentida de activos. Colombia adhirió al Convenio de Budapest sobre ciberdelincuencia (Ley 1928 de 2018).",
    "<b>Ley 1712 de 2014 (transparencia).</b> Información pública, clasificada (art. 18) y reservada (art. 19), reserva máxima de 15 años (art. 22) e instrumentos de gestión (lección 1.4). La seguridad debe proteger lo clasificado y reservado sin bloquear lo público: el principio es la máxima publicidad.",
    "<b>Ley 527 de 1999.</b> Validez jurídica y probatoria de los mensajes de datos y la firma digital (lección 1.10).",
    "<b>Gobernanza digital.</b> Decreto 338 de 2022 (gobernanza de la seguridad digital), Decreto 767 de 2022 (Gobierno Digital), Resolución MinTIC 500 de 2021 y su actualización del MSPI por la Resolución 2277 de 2025. Política pública: <b>CONPES 3995 de 2020</b>, Política Nacional de Confianza y Seguridad Digital, que sucedió a los CONPES 3701 de 2011 y 3854 de 2016. Verifica si se expidió un documento CONPES posterior antes de la prueba.",
    "<b>Resolución PGN 254 de 2026.</b> Política institucional de uso responsable, seguro, ético y transparente de la IA en la PGN (3 de septiembre de 2026). Según los apartes verificados, fija estándares de transparencia, trazabilidad, explicabilidad, protección de datos, control humano y rendición de cuentas; la IA apoya y no reemplaza la competencia legal de la entidad. Lee el texto completo: es muy probable que la prueba de 2027 la incluya, por ser norma institucional reciente y cercana a tu cargo."
  ],
  marco: [
    { tag: "NORMA", ref: "Ley 1581 de 2012, arts. 4, 5, 8, 9, 10, 17, 18, 19, 23", txt: "Protección de datos personales." },
    { tag: "NORMA", ref: "Ley 1273 de 2009 (arts. 269A a 269J del Código Penal)", txt: "Delitos informáticos." },
    { tag: "NORMA", ref: "Ley 1712 de 2014, arts. 18, 19, 22", txt: "Transparencia y acceso a la información pública." },
    { tag: "NORMA", ref: "Ley 527 de 1999", txt: "Mensajes de datos y firma digital." },
    { tag: "NORMA", ref: "Decreto 338 de 2022; CONPES 3995 de 2020", txt: "Gobernanza y política de seguridad digital." },
    { tag: "NORMA", ref: "Resolución PGN 254 de 2026", txt: "Política institucional de IA. Verificada su existencia el 19-nov-2026; lee el articulado." }
  ],
  definiciones: [
    ["Responsable del tratamiento", "Quien decide sobre la base de datos y su tratamiento (Ley 1581, art. 3)."],
    ["Encargado del tratamiento", "Quien realiza el tratamiento por cuenta del responsable."],
    ["Dato sensible", "Dato que afecta la intimidad o cuyo uso indebido puede generar discriminación (art. 5)."],
    ["Acceso abusivo", "Acceder, sin autorización o excediendo lo acordado, a un sistema protegido, o mantenerse en él contra la voluntad de quien tiene derecho a excluirlo (art. 269A)."],
    ["Principio de seguridad", "La información sujeta a tratamiento se maneja con las medidas técnicas, humanas y administrativas necesarias para evitar adulteración, pérdida, consulta o acceso no autorizado (art. 4 lit. g)."]
  ],
  aplicacion: "Función 2: las políticas de seguridad deben citar y operacionalizar este marco. Función 10: el manual de tratamiento de datos y los procedimientos de incidentes con datos personales. Función 11: orientas a usuarios internos (¿puedo enviar esta base a un contratista?) y externos con base en estas normas. Si un contratista es encargado del tratamiento, el contrato debe incluir sus deberes del art. 18 y la cláusula de seguridad.",
  casos: [
    { t: "Base de datos a un contratista", s: "Un área quiere enviar por correo a una firma consultora la base de quejosos con nombres, cédulas y datos de salud para un análisis.", r: "Hay datos sensibles. La firma sería encargada del tratamiento: se requiere contrato con deberes del art. 18, minimización o anonimización, canal cifrado, finalidad acotada y eliminación al final. El correo sin cifrar no es aceptable." },
    { t: "Tipificación", s: "Un exservidor usa su cuenta, que no fue deshabilitada, para entrar al sistema disciplinario después de su retiro.", r: "Puede configurarse el art. 269A (acceso abusivo, mantenerse sin autorización), con agravante por tratarse de un sistema estatal (269H). Además falló el control de baja de accesos." }
  ],
  errores: [
    { a: "Ley 1581 (datos personales)", b: "Ley 1266 de 2008 (hábeas data financiero)", x: "La 1266 regula información financiera, crediticia y comercial; la 1581 es el régimen general." },
    { a: "269A acceso abusivo", b: "269F violación de datos personales", x: "269A protege el sistema; 269F protege los datos personales (obtener, vender, divulgar, etc. sin estar facultado)." },
    { a: "Sanción SIC a entidad pública", b: "Remisión a la PGN", x: "La SIC no multa a autoridades públicas: remite a la Procuraduría (art. 23 par.)." }
  ],
  resumen: [
    "Ley 1581: principios, datos sensibles, derechos, SIC; remisión a la PGN si incumple una autoridad pública.",
    "Ley 1273: arts. 269A a 269J.",
    "Ley 1712: clasificada, reservada, 15 años, máxima publicidad.",
    "Ley 527: mensajes de datos y firma digital.",
    "Decreto 338 de 2022, CONPES 3995 de 2020, Res. PGN 254 de 2026 (IA)."
  ],
  diagrama: { tipo: "tabla", titulo: "Mapa normativo de la seguridad",
    cols: ["Norma", "Qué protege o regula", "Aplicación en tu cargo"],
    filas: [
      ["Ley 1581 de 2012", "Datos personales", "Manual de tratamiento, encargados, incidentes ante la SIC"],
      ["Ley 1273 de 2009", "Información y datos (penal)", "Tipificar incidentes, preservar evidencia"],
      ["Ley 1712 de 2014", "Acceso a información pública", "Inventario, clasificación y reserva"],
      ["Ley 527 de 1999", "Mensajes de datos y firma", "Expediente electrónico, PKI"],
      ["Decreto 338 de 2022", "Gobernanza de seguridad digital", "Reporte y coordinación con CSIRT"],
      ["Res. MinTIC 500/2021 y 2277/2025", "MSPI", "Modelo de seguridad de la PGN"],
      ["Res. PGN 254 de 2026", "Uso de IA", "Políticas y controles de IA"]
    ] },
  flash: [
    ["¿Qué artículo del Código Penal tipifica el acceso abusivo a un sistema informático?", "El 269A (Ley 1273 de 2009)."],
    ["¿Qué hace la SIC si detecta incumplimiento de la Ley 1581 por una autoridad pública?", "Remite la actuación a la Procuraduría General de la Nación (art. 23 par.)."],
    ["¿Cuál es el principio de la Ley 1581 que exige medidas técnicas, humanas y administrativas?", "El principio de seguridad (art. 4)."],
    ["¿Qué CONPES contiene la Política Nacional de Confianza y Seguridad Digital?", "El CONPES 3995 de 2020."],
    ["¿Qué ley aprobó la adhesión al Convenio de Budapest?", "La Ley 1928 de 2018."],
    ["¿Qué tipifica el art. 269I?", "El hurto por medios informáticos y semejantes."]
  ]
}
);
