/* MÓDULO 1 — SEGURIDAD INFORMÁTICA Y CIBERSEGURIDAD (núcleo específico), parte A.
   Nivel experto aplicado: se omite lo básico y se trabaja la aplicación en una entidad pública colombiana. */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id: "m1l1", mod: 1, num: "1.1", titulo: "SGSI con ISO/IEC 27001:2022: cláusulas, Anexo A y declaración de aplicabilidad",
  funcs: [2, 10, 15], horas: 3,
  objetivo: "Dominar la estructura de la ISO/IEC 27001:2022 al nivel en que la preguntan los concursos: qué exige cada cláusula, cómo se organiza el Anexo A, qué cambió frente a 2013 y cómo se sostiene un SGSI en la PGN.",
  explicacion: [
    "<b>Estructura armonizada.</b> La norma sigue la estructura común de los sistemas de gestión ISO (Anexo SL / estructura armonizada): cláusulas 0 a 3 informativas y <b>cláusulas 4 a 10 obligatorias</b>. Un 'no' en cualquier requisito de 4 a 10 impide declarar conformidad; los controles del Anexo A, en cambio, se seleccionan según el tratamiento de riesgos y se justifican en la declaración de aplicabilidad (SoA).",
    "<b>4 Contexto:</b> 4.1 cuestiones internas y externas; 4.2 partes interesadas y sus requisitos (la Enmienda 1:2024 añadió que la organización determine si el cambio climático es una cuestión pertinente); 4.3 alcance (con interfaces y dependencias); 4.4 SGSI. <b>5 Liderazgo:</b> 5.1 compromiso de la alta dirección; 5.2 política de seguridad; 5.3 roles, responsabilidades y autoridades. <b>6 Planificación:</b> 6.1.1 generalidades; 6.1.2 valoración de riesgos (criterios de aceptación, identificación, análisis, evaluación, propietarios del riesgo); 6.1.3 tratamiento (opciones, controles, comparación con el Anexo A, <b>SoA</b>, plan de tratamiento, aprobación del riesgo residual por los propietarios); 6.2 objetivos medibles con planificación; <b>6.3 planificación de cambios</b> (nueva en 2022).",
    "<b>7 Soporte:</b> 7.1 recursos; 7.2 competencia; 7.3 toma de conciencia; 7.4 comunicación; 7.5 información documentada. <b>8 Operación:</b> 8.1 planificación y control operacional (incluye procesos, productos y servicios suministrados externamente); 8.2 valoración de riesgos a intervalos planificados y ante cambios; 8.3 implementación del plan de tratamiento. <b>9 Evaluación del desempeño:</b> 9.1 seguimiento, medición, análisis y evaluación; 9.2 auditoría interna (9.2.1 y 9.2.2); 9.3 revisión por la dirección (9.3.1-9.3.3). <b>10 Mejora:</b> 10.1 mejora continua; 10.2 no conformidad y acción correctiva (el orden se invirtió respecto a 2013).",
    "<b>Anexo A: 93 controles en 4 temas.</b> 5 Organizacionales (37: 5.1 a 5.37), 6 De personas (8: 6.1 a 6.8), 7 Físicos (14: 7.1 a 7.14), 8 Tecnológicos (34: 8.1 a 8.34). La versión 2013 tenía 114 controles en 14 dominios. La 2022 fusionó controles y añadió <b>11 nuevos</b>: 5.7 inteligencia de amenazas, 5.23 seguridad para el uso de servicios en la nube, 5.30 preparación de las TIC para la continuidad del negocio, 7.4 monitoreo de la seguridad física, 8.9 gestión de la configuración, 8.10 eliminación de información, 8.11 enmascaramiento de datos, 8.12 prevención de fuga de datos, 8.16 actividades de monitoreo, 8.23 filtrado web y 8.28 codificación segura.",
    "<b>Atributos (ISO/IEC 27002:2022).</b> Cada control se etiqueta con cinco atributos: tipo de control (preventivo, detectivo, correctivo), propiedades de seguridad (confidencialidad, integridad, disponibilidad), conceptos de ciberseguridad (identificar, proteger, detectar, responder, recuperar), capacidades operacionales y dominios de seguridad. Los atributos permiten mapear el Anexo A a NIST CSF y construir vistas por función.",
    "<b>Controles que debes ubicar de memoria por tus funciones:</b> 5.1 políticas (F10); 5.9 inventario de información y otros activos asociados, 5.10 uso aceptable, 5.12 clasificación, 5.13 etiquetado (F6); 5.15 a 5.18 control de acceso, gestión de identidades, información de autenticación, derechos de acceso (F7); 5.19 a 5.22 proveedores (F9); 5.24 a 5.28 gestión de incidentes y recolección de evidencia (F13); 5.29 seguridad durante la interrupción y 5.30 preparación TIC para continuidad (F5, F8); 5.31 requisitos legales, 5.34 privacidad y protección de datos personales; 6.3 concienciación, educación y formación (F14); 6.8 reporte de eventos; 8.7 malware; <b>8.8 gestión de vulnerabilidades técnicas</b> (F4); 8.13 copias de respaldo; 8.15 registro (logging), 8.16 monitoreo; 8.20 a 8.22 seguridad de redes y segregación; 8.24 criptografía; 8.25 a 8.29 desarrollo seguro y pruebas; 8.32 gestión de cambios.",
    "<b>Transición.</b> Las certificaciones en la versión 2013 dejaron de ser válidas el 31 de octubre de 2025 (plazo de transición de tres años del IAF). En 2026 cualquier SGSI certificado debe estar en la versión 2022.",
    "<b>Sostener un SGSI en el sector público.</b> En una entidad pública el SGSI se integra al MIPG (política de seguridad digital) y se articula con el MSPI de MinTIC (lección 1.2). Los errores típicos que verás como auditor son: alcance sin interfaces, riesgos sin propietario, SoA desactualizada respecto al plan de tratamiento, objetivos sin indicador y revisiones por la dirección sin las entradas exigidas en 9.3.2."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 + Amd 1:2024, cláusulas 4 a 10 y Anexo A", txt: "Requisitos del SGSI. Norma de pago: verifica redacción literal con tu ejemplar." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27002:2022", txt: "Guía de implementación de los 93 controles y sus atributos." },
    { tag: "NORMA", ref: "Decreto 1083 de 2015 (MIPG), política de seguridad digital", txt: "Integración del SGSI con el modelo de gestión pública." }
  ],
  definiciones: [
    ["Declaración de aplicabilidad (SoA)", "Documento que lista los controles necesarios, la justificación de inclusión, si están implementados y la justificación de exclusión de controles del Anexo A (6.1.3 d)."],
    ["Propietario del riesgo", "Persona o entidad con la responsabilidad y autoridad para gestionar un riesgo; aprueba el plan de tratamiento y acepta el riesgo residual."],
    ["Información documentada", "Información que la organización debe controlar y mantener, y el medio que la contiene (7.5)."],
    ["Alcance", "Límites y aplicabilidad del SGSI, considerando cuestiones, requisitos, interfaces y dependencias (4.3)."],
    ["No conformidad", "Incumplimiento de un requisito; exige reacción, análisis de causa, acción correctiva y revisión de eficacia (10.2)."]
  ],
  aplicacion: "Función 2: asesoras la elaboración y el seguimiento del modelo de seguridad. En la PGN eso significa mantener alcance, SoA, plan de tratamiento y objetivos alineados con el MSPI y con la planeación estratégica (función 1). Función 15: como el SGSI comparte estructura con otros sistemas de gestión (calidad ISO 9001, MIPG), orientas su consolidación en un sistema integrado: auditoría interna conjunta, una sola revisión por la dirección y control documental común.",
  casos: [
    { t: "Auditoría interna", s: "La auditoría interna encuentra que el control 8.12 (prevención de fuga de datos) figura como 'implementado' en la SoA, pero la DLP solo cubre correo y no los endpoints ni la nube, y el riesgo de fuga de expedientes disciplinarios está valorado como alto.", r: "Hay una no conformidad frente a 6.1.3 (SoA no refleja el estado real) y posiblemente frente a 8.3. Acción: corregir la SoA, actualizar el plan de tratamiento con el alcance pendiente de la DLP y un responsable, y someter el riesgo residual a aprobación del propietario." },
    { t: "Exclusión de control", s: "La entidad quiere excluir 8.28 (codificación segura) porque 'no desarrolla software'.", r: "Solo es válido si no hay desarrollo propio ni contratado. Si un proveedor desarrolla sistemas para la PGN, el control aplica junto con 8.30 (desarrollo externalizado). La exclusión debe justificarse en la SoA." }
  ],
  errores: [
    { a: "Cláusulas 4-10", b: "Anexo A", x: "Las cláusulas son obligatorias; los controles del Anexo A se seleccionan por riesgo y se justifican en la SoA." },
    { a: "114 controles / 14 dominios", b: "93 controles / 4 temas", x: "114 era la versión 2013; la 2022 tiene 93 en 4 temas." },
    { a: "ISO/IEC 27001", b: "ISO/IEC 27002", x: "27001 es certificable (requisitos); 27002 es guía de controles, no certificable." },
    { a: "10.1 mejora continua", b: "10.2 no conformidad", x: "En 2022 la mejora continua pasó a 10.1." }
  ],
  resumen: [
    "Cláusulas obligatorias 4 a 10; nueva 6.3 de planificación de cambios.",
    "Anexo A: 93 controles en 4 temas (37 organizacionales, 8 de personas, 14 físicos, 34 tecnológicos).",
    "11 controles nuevos, entre ellos inteligencia de amenazas, nube, DLP y codificación segura.",
    "SoA y propietario del riesgo son el corazón del tratamiento (6.1.3).",
    "Transición a 2022 terminó el 31-oct-2025."
  ],
  diagrama: { tipo: "ciclo", titulo: "Ciclo PHVA del SGSI y cláusulas",
    pasos: [
      { t: "Planear", d: "4 Contexto · 5 Liderazgo · 6 Planificación · 7 Soporte" },
      { t: "Hacer", d: "8 Operación: valoración y tratamiento de riesgos" },
      { t: "Verificar", d: "9 Evaluación: seguimiento, auditoría interna, revisión por la dirección" },
      { t: "Actuar", d: "10 Mejora: mejora continua, no conformidades y acciones correctivas" }
    ] },
  flash: [
    ["¿Cuántos controles tiene el Anexo A de ISO/IEC 27001:2022 y en cuántos temas?", "93 controles en 4 temas."],
    ["¿Cuántos controles organizacionales hay?", "37 (5.1 a 5.37)."],
    ["¿Qué cláusula nueva incorporó la versión 2022?", "6.3 Planificación de cambios."],
    ["¿Qué número tiene el control de gestión de vulnerabilidades técnicas?", "8.8."],
    ["¿Qué número tiene el inventario de información y activos asociados?", "5.9."],
    ["Nombra 4 de los 11 controles nuevos.", "5.7 inteligencia de amenazas, 5.23 nube, 5.30 preparación TIC para continuidad, 7.4 monitoreo físico, 8.9 configuración, 8.10 eliminación, 8.11 enmascaramiento, 8.12 DLP, 8.16 monitoreo, 8.23 filtrado web, 8.28 codificación segura."],
    ["¿Quién aprueba el riesgo residual?", "Los propietarios del riesgo (6.1.3 f)."]
  ]
},
{
  id: "m1l2", mod: 1, num: "1.2", titulo: "MSPI de MinTIC, Política de Gobierno Digital y NIST CSF 2.0",
  funcs: [1, 2], horas: 2.5,
  objetivo: "Relacionar el marco obligatorio colombiano (MSPI, Gobierno Digital, Decreto 338 de 2022) con los marcos de referencia internacionales (ISO/IEC 27001 y NIST CSF 2.0) y saber cuál aplicar para cada pregunta de asesoría.",
  explicacion: [
    "<b>Gobierno Digital.</b> La Política de Gobierno Digital (Decreto 1078 de 2015, Título 9 de la Parte 2 del Libro 2, actualizado por el Decreto 767 de 2022) es una política de gestión del MIPG. Tiene como habilitador transversal la <b>seguridad y privacidad de la información</b>, junto con arquitectura y cultura y apropiación. En otras palabras, para MinTIC la seguridad no es un proyecto aislado sino una condición para todos los demás.",
    "<b>Resolución 500 de 2021 (MinTIC).</b> Establece los lineamientos y estándares para la estrategia de seguridad digital y adopta el <b>Modelo de Seguridad y Privacidad de la Información (MSPI)</b> como habilitador de la Política de Gobierno Digital. El MSPI estaba en su Anexo 1 y se basaba en ISO/IEC 27001:2013.",
    "<b>Resolución 2277 de 2025 (MinTIC).</b> Fechada el 3 de junio de 2025 y publicada en el Diario Oficial 53.155 del 20 de junio de 2025, <b>actualiza el Anexo 1 de la Resolución 500 de 2021</b> (el MSPI), porque el modelo estaba soportado en ISO/IEC 27001:2013 y la norma se actualizó en 2022 (considerandos). El nuevo Anexo 1 es el <b>Documento Maestro del MSPI, versión 5 del 21 de abril de 2025</b>, cuyo anexo trae los 93 controles de la ISO/IEC 27001:2022. La resolución rige desde su publicación en el Diario Oficial y <b>deroga</b> las guías anteriores: el MSPI 3.0.2 y 4.0, el Documento Maestro 4.0, la Guía 21 y la guía 4.0 de gestión y clasificación de incidentes, las guías de roles y responsabilidades, de indicadores (Guía 9), de activos (Guía 5) y de seguridad en la nube (Guía 12), la Política General de 2022 y el instrumento de autoevaluación de 2022 (art. 2). Implicación práctica: migrar el diagnóstico, los controles y la SoA a la estructura de 93 controles y dejar de citar las guías derogadas.",
    "<b>Fases del MSPI (Documento Maestro v5).</b> Cinco fases sobre el ciclo PHVA: <b>diagnóstico</b> (análisis de brechas con el instrumento de evaluación MSPI, que mide la madurez; se hace antes de planificar y se actualiza tras la evaluación del desempeño), <b>planificación</b> (contexto, alcance, política adoptada por acto administrativo, roles, activos e infraestructura crítica cibernética, valoración y tratamiento de riesgos; es el pilar del ciclo), <b>operación</b> (implementación de los controles y de los procesos de activos, riesgos, incidentes y vulnerabilidades), <b>evaluación del desempeño</b> (indicadores, auditoría interna, revisión por la dirección; las hojas de vida de los indicadores van al tablero del plan de acción del Decreto 612 de 2018) y <b>mejoramiento continuo</b> (plan anual de mejora, no conformidades y acciones correctivas). Ojo: en la versión 5 la tercera fase se llama <b>operación</b>, no «implementación». FURAG (MIPG) recoge el avance de la política de seguridad digital.",
    "<b>Decreto 338 de 2022.</b> Adiciona al Decreto 1078 de 2015 un título sobre gobernanza de la seguridad digital: lineamientos para fortalecer la gobernanza, identificación de infraestructuras críticas cibernéticas y servicios esenciales, gestión de riesgos de seguridad digital, y articulación de los equipos de respuesta a incidentes (el colCERT como coordinador nacional, el CSIRT de Gobierno y los CSIRT sectoriales). Para la PGN implica reporte y coordinación de incidentes con esas instancias.",
    "<b>NIST Cybersecurity Framework 2.0</b> (26-feb-2024). Seis funciones: <b>GOVERN (GV)</b> —la nueva—, IDENTIFY (ID), PROTECT (PR), DETECT (DE), RESPOND (RS) y RECOVER (RC); 22 categorías y 106 subcategorías. GV agrupa contexto organizacional (GV.OC), estrategia de gestión de riesgos (GV.RM), roles y responsabilidades (GV.RR), política (GV.PO), supervisión (GV.OV) y gestión del riesgo de la cadena de suministro (GV.SC). Se usa con <b>perfiles</b> (actual y objetivo) y <b>niveles</b> (Tiers): 1 Parcial, 2 Informado por riesgos, 3 Repetible, 4 Adaptativo. El alcance pasó de infraestructura crítica a cualquier organización.",
    "<b>Cómo encajan.</b> La ISO/IEC 27001 es el sistema de gestión certificable; el MSPI es la obligación colombiana que lo adopta para entidades públicas; NIST CSF es un lenguaje de resultados útil para comunicar madurez a la dirección y comparar perfiles. Un asesor sólido usa los tres sin contradicción: SGSI como columna, MSPI como cumplimiento, CSF para el tablero de madurez y el perfil objetivo."
  ],
  marco: [
    { tag: "NORMA", ref: "Resolución MinTIC 500 de 2021", txt: "Lineamientos de seguridad digital; adopta el MSPI." },
    { tag: "NORMA", ref: "Resolución MinTIC 2277 de 2025 (3-jun-2025; D.O. 53.155 de 20-jun-2025)", txt: "Actualiza el MSPI (sustituye el Anexo 1 de la Res. 500) y lo alinea a ISO/IEC 27001:2022. Articulado verificado el 14-dic-2026: art. 1 actualiza el Anexo 1; art. 2 vigencia y derogatorias." },
    { tag: "NORMA", ref: "Decreto 767 de 2022", txt: "Política de Gobierno Digital; habilitador de seguridad y privacidad." },
    { tag: "NORMA", ref: "Decreto 338 de 2022", txt: "Gobernanza de la seguridad digital; infraestructuras críticas; equipos de respuesta." },
    { tag: "ESTÁNDAR", ref: "NIST CSWP 29, Cybersecurity Framework 2.0 (2024)", txt: "6 funciones, 22 categorías, 106 subcategorías." }
  ],
  definiciones: [
    ["MSPI", "Modelo de Seguridad y Privacidad de la Información de MinTIC; habilitador de la Política de Gobierno Digital."],
    ["Perfil CSF", "Descripción del estado actual u objetivo de los resultados de ciberseguridad de una organización, en términos de las subcategorías del CSF."],
    ["Tier CSF", "Nivel de rigor de las prácticas de gobierno y gestión de riesgos de ciberseguridad (1 a 4)."],
    ["colCERT", "Grupo de respuesta a emergencias cibernéticas de Colombia, coordinador nacional."],
    ["Habilitador", "Elemento transversal que permite desarrollar la Política de Gobierno Digital."]
  ],
  aplicacion: "Función 1 y 2: al formular el plan de seguridad de la PGN, partes de un diagnóstico MSPI (cumplimiento), lo traduces en un perfil actual y uno objetivo del CSF 2.0 para priorizar con la dirección, y gestionas la implementación desde el SGSI. Con la Resolución 2277 de 2025, el primer entregable práctico es la migración de la SoA y del instrumento de diagnóstico a los 93 controles.",
  casos: [
    { t: "Comité de dirección", s: "El Viceprocurador pide en una sola página saber 'qué tan bien estamos' en ciberseguridad.", r: "Presentar un perfil CSF 2.0 actual frente al objetivo por función (GV, ID, PR, DE, RS, RC), con el Tier y las tres brechas prioritarias, vinculando cada brecha a riesgos de la matriz y a controles de la SoA." },
    { t: "Pregunta de examen", s: "¿Qué función del CSF 2.0 contiene la gestión de riesgo de la cadena de suministro?", r: "GOVERN (GV.SC). En la versión 1.1 estaba en IDENTIFY (ID.SC)." }
  ],
  errores: [
    { a: "MSPI", b: "SGSI", x: "El SGSI es el sistema de gestión ISO; el MSPI es el modelo colombiano que lo adopta para entidades públicas." },
    { a: "CSF 2.0 (6 funciones)", b: "CSF 1.1 (5 funciones)", x: "La 2.0 añadió GOVERN." },
    { a: "Tier", b: "Nivel de madurez CMMI", x: "Los Tiers del CSF no son un modelo de madurez formal ni una calificación de cumplimiento." }
  ],
  resumen: [
    "Seguridad y privacidad: habilitador de Gobierno Digital (Decreto 767 de 2022).",
    "MSPI: Res. 500 de 2021, actualizado por Res. 2277 de 2025 alineado a ISO/IEC 27001:2022.",
    "Decreto 338 de 2022: gobernanza, infraestructuras críticas y CSIRT.",
    "CSF 2.0: GV, ID, PR, DE, RS, RC; 22 categorías, 106 subcategorías; perfiles y tiers.",
    "SGSI columna, MSPI cumplimiento, CSF comunicación de madurez."
  ],
  diagrama: { tipo: "capas", titulo: "Funciones del NIST CSF 2.0",
    items: [
      { t: "GOVERN · GV", d: "Contexto, estrategia de riesgo, roles, política, supervisión, cadena de suministro. Rodea a las demás." },
      { t: "IDENTIFY · ID", d: "Activos, evaluación de riesgos, mejora" },
      { t: "PROTECT · PR", d: "Identidades y acceso, formación, datos, plataformas, resiliencia de infraestructura" },
      { t: "DETECT · DE", d: "Monitoreo continuo, análisis de eventos adversos" },
      { t: "RESPOND · RS", d: "Gestión, análisis, comunicación y mitigación de incidentes" },
      { t: "RECOVER · RC", d: "Ejecución del plan de recuperación y comunicación" }
    ] },
  flash: [
    ["¿Qué resolución de MinTIC actualizó el MSPI en 2025?", "La Resolución 2277 de 2025, que sustituye el Anexo 1 de la Res. 500 de 2021 y alinea el MSPI a ISO/IEC 27001:2022."],
    ["¿Cuál es la función nueva del NIST CSF 2.0?", "GOVERN (GV)."],
    ["¿Cuántas categorías y subcategorías tiene el CSF 2.0?", "22 categorías y 106 subcategorías."],
    ["Nombra los 4 Tiers del CSF.", "Parcial, Informado por riesgos, Repetible y Adaptativo."],
    ["¿Qué decreto de 2022 regula la gobernanza de seguridad digital?", "El Decreto 338 de 2022."]
  ]
},
{
  id: "m1l3", mod: 1, num: "1.3", titulo: "Políticas, documentación de seguridad, sensibilización y plan de comunicaciones",
  funcs: [10, 14, 11], horas: 2,
  objetivo: "Diseñar la jerarquía documental de seguridad de la PGN y un programa de sensibilización medible con su plan de comunicaciones.",
  explicacion: [
    "<b>Jerarquía documental.</b> Política general (qué y por qué, aprobada por la alta dirección, cláusula 5.2) → políticas específicas por tema (control 5.1: control de acceso, uso aceptable, criptografía, respaldo, teletrabajo, nube, IA, etc.) → procedimientos (cómo, quién, cuándo) → estándares técnicos y líneas base (valores concretos: longitud de contraseña, versiones de TLS, configuraciones CIS) → instructivos, guías y cartillas (para el usuario final) → registros (evidencia). Tu función 10 nombra exactamente esa familia: procedimientos, metodologías, políticas, cartillas, manuales.",
    "<b>Requisitos de la política general (5.2).</b> Apropiada al propósito, incluye objetivos o marco para fijarlos, compromiso de cumplir requisitos aplicables y de mejora continua, disponible como información documentada, comunicada dentro de la organización y disponible a partes interesadas según corresponda. Las políticas específicas deben revisarse a intervalos planificados y cuando ocurran cambios (5.1).",
    "<b>Control de la información documentada (7.5.3).</b> Distribución, acceso, recuperación y uso; almacenamiento y preservación (incluida legibilidad); control de cambios (versiones); retención y disposición. En una entidad pública esto se articula con el sistema de gestión documental y la TRD.",
    "<b>Sensibilización frente a formación.</b> La cláusula 7.3 exige que las personas sean conscientes de la política, de su contribución a la eficacia del SGSI y de las implicaciones de no cumplir. El control 6.3 cubre concienciación, educación y formación. NIST distingue <i>awareness</i> (cambiar atención y conducta de todos), <i>training</i> (habilidades para roles) y <i>education</i> (conocimiento profundo). La SP 800-50 Rev. 1 (2024) trata el programa de aprendizaje de ciberseguridad y privacidad.",
    "<b>Programa medible.</b> Segmenta audiencias (directivos, procuradores, personal de TI, contratistas, usuarios con acceso a expedientes), define mensajes por riesgo (phishing, manejo de información reservada, uso de IA, dispositivos móviles), canales (intranet, correo, piezas en Teams, charlas en regionales, microcursos) y métricas: tasa de clic y tasa de reporte en simulaciones de phishing, tiempo medio de reporte, cobertura de cursos por dependencia, incidentes causados por error humano. La tasa de reporte es más valiosa que la de clic: mide cultura activa.",
    "<b>Plan de comunicaciones (función 14).</b> Qué se comunica, a quién, cuándo, por qué canal, quién lo emite y cómo se mide (coincide con 7.4 de la norma). Incluye comunicación de crisis ante incidentes, coordinada con la Oficina de Prensa, y vocerías definidas.",
    "<b>IA en la PGN.</b> La Resolución PGN 254 de 2026 (3-sep-2026) adopta la Política Institucional de Uso Responsable, Seguro, Ético y Transparente de la Inteligencia Artificial, con estándares de transparencia, trazabilidad, explicabilidad, protección de datos, control humano y rendición de cuentas. Es una política específica que la documentación de seguridad debe integrar: reglas para no cargar información reservada en herramientas no autorizadas, registro de uso y evaluación de proveedores de IA."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022, 5.2, 7.3, 7.4, 7.5 y Anexo A 5.1, 6.3", txt: "Política, toma de conciencia, comunicación, información documentada." },
    { tag: "ESTÁNDAR", ref: "NIST SP 800-50 Rev. 1 (2024)", txt: "Programa de aprendizaje de ciberseguridad y privacidad." },
    { tag: "NORMA", ref: "Resolución PGN 254 de 2026 (3-sep-2026)", txt: "Política institucional de IA. Existencia y objeto verificados el 19-nov-2026 en normogramas que la reproducen; articulado no revisado." }
  ],
  definiciones: [
    ["Política específica por tema", "Política dirigida a un tema o grupo de usuarios, aprobada por la dirección apropiada (5.1)."],
    ["Línea base de seguridad", "Configuración mínima obligatoria de un tipo de activo (ej. benchmark CIS adaptado)."],
    ["Tasa de reporte", "Porcentaje de usuarios que reportan una simulación de phishing; indicador de cultura activa."],
    ["Información documentada", "Documentos y registros controlados por el SGSI (7.5)."]
  ],
  aplicacion: "Función 10: estructuras y mantienes el repositorio documental con control de versiones y revisión anual. Función 14: diseñas el plan de sensibilización por segmentos y reportas sus indicadores en el informe de la función 13. Función 11: las cartillas y respuestas tipo sirven para atender consultas de usuarios internos sobre seguridad.",
  casos: [
    { t: "Política de 60 páginas", s: "La política de seguridad vigente tiene 60 páginas con contraseñas, firewall y respaldo en un solo documento aprobado hace cinco años.", r: "Reestructurar: política general corta aprobada por el Procurador o el comité competente, políticas específicas por tema, estándares técnicos separados (que cambian más rápido) y revisión planificada. Así se actualiza un estándar sin reabrir la política." },
    { t: "Phishing simulado", s: "Tras tres campañas, el clic baja de 18 % a 9 %, pero el reporte sigue en 4 %.", r: "La conducta pasiva mejora, pero la cultura activa no. Acciones: botón de reporte visible, retroalimentación inmediata al que reporta, reconocimiento por dependencia, y medir el tiempo al primer reporte." }
  ],
  errores: [
    { a: "Política", b: "Procedimiento", x: "La política dice qué y por qué; el procedimiento dice cómo, quién y cuándo." },
    { a: "Sensibilización", b: "Formación", x: "Sensibilizar cambia la conducta general; formar desarrolla competencias para un rol (7.2 frente a 7.3)." },
    { a: "Comunicación (7.4)", b: "Sensibilización (7.3)", x: "7.4 define qué, cuándo, a quién y cómo comunicar; 7.3 busca conciencia." }
  ],
  resumen: [
    "Jerarquía: política → políticas específicas → procedimientos → estándares → guías y cartillas → registros.",
    "Política general (5.2) y específicas (A 5.1) revisadas periódicamente.",
    "Sensibilización (7.3, A 6.3) medida con indicadores de conducta, no de asistencia.",
    "Plan de comunicaciones: qué, a quién, cuándo, canal, emisor, medición.",
    "Res. PGN 254 de 2026: IA responsable, a integrar en la documentación de seguridad."
  ],
  diagrama: { tipo: "capas", titulo: "Pirámide documental de seguridad",
    items: [
      { t: "Política general de seguridad", d: "Alta dirección · 5.2" },
      { t: "Políticas específicas por tema", d: "Acceso, criptografía, respaldo, nube, IA · A 5.1" },
      { t: "Procedimientos y metodologías", d: "Cómo, quién, cuándo" },
      { t: "Estándares y líneas base", d: "Valores técnicos verificables" },
      { t: "Guías, cartillas y manuales", d: "Usuario final" },
      { t: "Registros", d: "Evidencia de cumplimiento" }
    ] },
  flash: [
    ["¿Qué cláusula de ISO 27001 trata la toma de conciencia?", "7.3."],
    ["¿Qué control del Anexo A cubre concienciación, educación y formación?", "6.3."],
    ["¿Qué indicador de phishing refleja mejor la cultura activa?", "La tasa de reporte."],
    ["¿Qué adopta la Resolución PGN 254 de 2026?", "La política institucional de uso responsable, seguro, ético y transparente de la IA."]
  ]
},
{
  id: "m1l4", mod: 1, num: "1.4", titulo: "Inventario y clasificación de activos de información",
  funcs: [6, 13], horas: 2.5,
  objetivo: "Liderar el inventario de activos de información de la PGN integrando el enfoque de seguridad (ISO 27001, MSPI) con los instrumentos de la Ley 1712 de 2014 y la protección de datos personales.",
  explicacion: [
    "<b>Tu función 6 dice 'liderar'.</b> Es la única de tus funciones con ese verbo sobre un instrumento concreto. Implica metodología, coordinación con todas las dependencias (propietarios), consolidación, aprobación y actualización periódica.",
    "<b>Dos inventarios que deben ser uno.</b> (1) El inventario de activos del SGSI (control 5.9) incluye información y otros activos asociados: hardware, software, servicios, personas, instalaciones, con su propietario. (2) Los instrumentos de gestión de información pública de la <b>Ley 1712 de 2014</b>: el <b>Registro de Activos de Información</b>, el <b>Índice de Información Clasificada y Reservada</b> y el <b>Esquema de Publicación</b> (reglamentados en el Decreto 1081 de 2015, que compila el Decreto 103 de 2015). El MSPI recomienda una sola metodología que alimente ambos, evitando duplicar el levantamiento.",
    "<b>Atributos mínimos por activo:</b> identificador, nombre, descripción, tipo, formato, ubicación, proceso y dependencia, <b>propietario</b> y custodio, clasificación por confidencialidad (pública, pública clasificada, pública reservada), integridad y disponibilidad, si contiene datos personales y si son sensibles, fundamento legal de la reserva o clasificación, plazo de reserva, y relación con la TRD.",
    "<b>Clasificación según la Ley 1712.</b> <b>Información pública clasificada</b> (art. 18): su acceso puede negarse si causa daño a derechos de personas naturales o jurídicas: intimidad, vida, salud o seguridad, y secretos comerciales, industriales y profesionales. <b>Información pública reservada</b> (art. 19): su acceso puede negarse si causa daño a intereses públicos: defensa y seguridad nacional, seguridad pública, relaciones internacionales, prevención, investigación y persecución de delitos y <b>faltas disciplinarias mientras no se haga efectiva la medida de aseguramiento o se formule pliego de cargos</b>, debido proceso e igualdad de las partes, administración efectiva de la justicia, derechos de la infancia y la adolescencia, estabilidad macroeconómica y financiera, y salud pública. La reserva no puede extenderse por más de <b>15 años</b> (art. 22).",
    "<b>Propietario frente a custodio.</b> El propietario (dueño del proceso) decide la clasificación, aprueba accesos y acepta riesgos. El custodio (frecuentemente TI) aplica los controles técnicos. La Oficina de Tecnología no debería ser propietaria de la información misional.",
    "<b>Mantenimiento.</b> Disparadores de actualización: nuevo sistema, cambio de proceso, nueva norma, reestructuración (como la del DL 1851 de 2021), incidente. Integra el inventario con la CMDB y con el descubrimiento automatizado de datos (herramientas de clasificación y DLP) para que no envejezca."
  ],
  marco: [
    { tag: "NORMA", ref: "Ley 1712 de 2014, arts. 13, 18, 19, 20, 22", txt: "Registro de activos, información clasificada y reservada, índice, plazo de reserva de 15 años." },
    { tag: "NORMA", ref: "Decreto 1081 de 2015 (compila Decreto 103 de 2015)", txt: "Reglamentación de los instrumentos de gestión de información pública." },
    { tag: "NORMA", ref: "Ley 1581 de 2012, art. 5", txt: "Datos sensibles." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 5.9, 5.10, 5.11, 5.12, 5.13", txt: "Inventario, uso aceptable, devolución, clasificación y etiquetado." }
  ],
  definiciones: [
    ["Activo de información", "Información y otros activos asociados (sistemas, servicios, personas, instalaciones) que tienen valor para la entidad."],
    ["Propietario del activo", "Responsable de la clasificación, el uso y la protección del activo en su proceso."],
    ["Custodio", "Quien aplica los controles para proteger el activo según lo definido por el propietario."],
    ["Información pública clasificada", "Su divulgación puede dañar derechos de personas (Ley 1712, art. 18)."],
    ["Información pública reservada", "Su divulgación puede dañar intereses públicos (Ley 1712, art. 19)."]
  ],
  aplicacion: "Liderar el inventario en la PGN significa: emitir la metodología única, capacitar a los enlaces de cada delegada y procuraduría territorial, consolidar, validar clasificaciones con la Oficina Jurídica cuando haya duda de reserva, publicar el Registro de Activos y el Índice de Información Clasificada y Reservada conforme a la Ley 1712, y usar el inventario como entrada obligatoria de la matriz de riesgos (función 5).",
  casos: [
    { t: "Expediente disciplinario", s: "Un enlace clasifica como 'pública' la base de quejas disciplinarias en etapa de indagación.", r: "Debe ser pública reservada con fundamento en el art. 19 de la Ley 1712 (faltas disciplinarias antes del pliego de cargos), además de clasificada por contener datos personales. Corregir y registrar en el Índice con fundamento y plazo." },
    { t: "Dueño equivocado", s: "Todas las bases de datos del inventario aparecen con propietario 'Oficina de Tecnología'.", r: "Error de rol: TI es custodio. El propietario es la dependencia misional que produce o usa la información; sin propietario real nadie acepta riesgos ni autoriza accesos." }
  ],
  errores: [
    { a: "Clasificada (art. 18)", b: "Reservada (art. 19)", x: "Clasificada protege derechos de personas; reservada protege intereses públicos." },
    { a: "Propietario", b: "Custodio", x: "El propietario decide; el custodio protege." },
    { a: "Registro de activos (Ley 1712)", b: "Inventario del SGSI", x: "Deben construirse con una sola metodología, pero el Registro se publica y el inventario completo del SGSI no." }
  ],
  resumen: [
    "Función 6: liderar el inventario de activos.",
    "Una metodología para A 5.9 y los instrumentos de la Ley 1712.",
    "Clasificada (derechos de personas) frente a reservada (intereses públicos).",
    "Reserva máxima de 15 años (art. 22).",
    "Propietario misional; TI como custodio."
  ],
  diagrama: { tipo: "flujo", titulo: "Ciclo del inventario de activos",
    pasos: [
      { t: "Metodología", d: "Atributos y criterios únicos" },
      { t: "Identificación", d: "Por proceso y dependencia" },
      { t: "Clasificación", d: "C-I-D, Ley 1712, datos personales" },
      { t: "Validación", d: "Propietario y Jurídica" },
      { t: "Publicación", d: "Registro de Activos e Índice" },
      { t: "Uso", d: "Entrada a riesgos y controles" },
      { t: "Actualización", d: "Por cambios y periódica" }
    ] },
  flash: [
    ["¿Qué artículo de la Ley 1712 define la información clasificada?", "El art. 18."],
    ["¿Hasta cuándo es reservada la información de faltas disciplinarias?", "Mientras no se formule pliego de cargos (Ley 1712, art. 19). El CGD (art. 115) precisa: hasta la citación a audiencia con pliego de cargos o el archivo definitivo."],
    ["¿Plazo máximo de la reserva?", "15 años (art. 22 Ley 1712)."],
    ["¿Cuáles son los tres instrumentos de gestión de información pública?", "Registro de Activos de Información, Índice de Información Clasificada y Reservada, y Esquema de Publicación."],
    ["¿Qué control del Anexo A es el inventario?", "5.9."]
  ]
},
{
  id: "m1l5", mod: 1, num: "1.5", titulo: "Gestión de riesgos de seguridad: ISO 31000, ISO/IEC 27005 y guía de Función Pública",
  funcs: [5, 2], horas: 3,
  objetivo: "Construir y mantener la matriz y el plan de riesgos de seguridad de la PGN aplicando ISO 31000, ISO/IEC 27005:2022 y la guía de Función Pública con el esquema de líneas de defensa del MIPG.",
  explicacion: [
    "<b>ISO 31000:2018</b> es la norma marco: principios (integrada, estructurada y exhaustiva, adaptada, inclusiva, dinámica, mejor información disponible, factores humanos y culturales, mejora continua; su propósito es crear y proteger valor), marco de referencia (liderazgo y compromiso; integración, diseño, implementación, valoración, mejora) y proceso (comunicación y consulta; alcance, contexto y criterios; <b>evaluación del riesgo</b> = identificación + análisis + valoración; tratamiento; seguimiento y revisión; registro e informe).",
    "<b>ISO/IEC 27005:2022</b> aplica ese proceso a seguridad de la información y apoya la cláusula 6.1 de la 27001. Reconoce dos enfoques de identificación: <b>basado en eventos</b> (escenarios estratégicos a partir de fuentes de riesgo) y <b>basado en activos</b> (activo + amenaza + vulnerabilidad). Las opciones de tratamiento son: <b>modificar</b> (reducir con controles), <b>retener</b> (aceptar), <b>evitar</b> (eliminar la actividad) y <b>compartir</b> (seguros, tercerización; la responsabilidad no se transfiere).",
    "<b>Guía de Función Pública.</b> La 'Guía para la administración del riesgo y el diseño de controles en entidades públicas' (versión 6, 2022) unifica riesgos de gestión, corrupción y <b>seguridad de la información</b>. Para seguridad, identifica activos, amenazas y vulnerabilidades y los tipos de pérdida de confidencialidad, integridad y disponibilidad. Valora probabilidad (por frecuencia de exposición) e impacto (económico y reputacional), ubica el riesgo inherente en el mapa de calor, evalúa el diseño de los controles (tipo: preventivo, detectivo, correctivo; implementación: automático, manual; atributos como documentación, frecuencia y evidencia) y obtiene el riesgo residual. Verifica en el texto oficial las tablas exactas: varían entre versiones.",
    "<b>Líneas de defensa (MIPG).</b> Línea estratégica (alta dirección y comité institucional de coordinación de control interno: define la política de riesgos y el apetito); primera línea (líderes de proceso: identifican y controlan sus riesgos); segunda línea (planeación, seguridad de la información, áreas de cumplimiento: acompañan, monitorean y consolidan); tercera línea (control interno: evaluación independiente). Como asesor de seguridad estás en la <b>segunda línea</b> para los riesgos de seguridad de las demás dependencias, aunque la Oficina de Tecnología es primera línea de sus propios procesos.",
    "<b>Matriz frente a plan.</b> La matriz registra riesgos, causas, consecuencias, valoración inherente, controles y residual. El plan de tratamiento define acciones adicionales, responsables, fechas, recursos e indicadores, y lo aprueba el propietario del riesgo. Tu función 5 menciona ambos: 'matriz y plan de riesgos'.",
    "<b>Calidad de la redacción.</b> Un riesgo bien redactado combina causa + evento + consecuencia: 'Posibilidad de pérdida de confidencialidad de expedientes disciplinarios reservados por acceso no autorizado a la plataforma de gestión disciplinaria debido a privilegios excesivos y ausencia de revisión de accesos'. 'Hackeo' no es un riesgo; es una palabra.",
    "<b>Apetito y tolerancia.</b> El apetito es el nivel de riesgo que la entidad está dispuesta a asumir para lograr sus objetivos; la tolerancia es la desviación aceptable. Riesgos residuales por encima del apetito exigen tratamiento o aceptación formal por la línea estratégica."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "ISO 31000:2018", txt: "Principios, marco de referencia y proceso de gestión del riesgo." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27005:2022", txt: "Orientación para la gestión de riesgos de seguridad de la información." },
    { tag: "NORMA", ref: "Función Pública, Guía para la administración del riesgo y el diseño de controles en entidades públicas, v6 (2022)", txt: "Metodología obligatoria de referencia en el marco del MIPG. Verifica si hay versión posterior." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022, 6.1.2, 6.1.3, 8.2, 8.3", txt: "Valoración y tratamiento de riesgos." }
  ],
  definiciones: [
    ["Riesgo inherente", "Nivel de riesgo antes de considerar los controles."],
    ["Riesgo residual", "Nivel de riesgo que permanece después de aplicar los controles."],
    ["Amenaza", "Causa potencial de un incidente no deseado (ej. ransomware, empleado malintencionado)."],
    ["Vulnerabilidad", "Debilidad de un activo o control que puede ser explotada por una amenaza (ej. software sin parches)."],
    ["Apetito de riesgo", "Cantidad y tipo de riesgo que una organización está dispuesta a perseguir o retener."]
  ],
  aplicacion: "Función 5: elaboras y actualizas la matriz de riesgos de seguridad y su plan de tratamiento, con el inventario de activos (función 6) como entrada y con los resultados de vulnerabilidades y pruebas (función 4) como evidencia de probabilidad. Reportas el avance del plan como indicador (función 13) y alimentas el mapa de riesgos institucional que consolida Planeación.",
  casos: [
    { t: "Transferir el riesgo", s: "Un directivo propone 'transferir' el riesgo de fuga de datos personales contratando un ciberseguro.", r: "El seguro comparte el impacto financiero, pero la PGN sigue siendo responsable ante la SIC y los titulares (Ley 1581). Es una opción de compartir que complementa, no sustituye, la reducción con controles." },
    { t: "Control mal diseñado", s: "Control declarado: 'El área de TI revisa los accesos'. Sin frecuencia, responsable nominal ni evidencia.", r: "Según la guía de Función Pública, el diseño es débil: falta responsable, periodicidad, propósito, cómo se hace y qué pasa con las desviaciones, y evidencia. No debería reducir el riesgo residual hasta corregirse." }
  ],
  errores: [
    { a: "Amenaza", b: "Vulnerabilidad", x: "La amenaza actúa (ransomware); la vulnerabilidad es la debilidad que aprovecha (parche ausente)." },
    { a: "Compartir (transferir)", b: "Eliminar responsabilidad", x: "Se comparte la consecuencia, no la responsabilidad legal." },
    { a: "Evaluación del riesgo", b: "Valoración del riesgo", x: "En ISO 31000 (español) la evaluación incluye identificación, análisis y valoración; revisa la traducción de cada documento." },
    { a: "Segunda línea", b: "Tercera línea", x: "Seguridad de la información acompaña y monitorea (2.ª); control interno audita (3.ª)." }
  ],
  resumen: [
    "ISO 31000: principios, marco y proceso.",
    "ISO/IEC 27005:2022: enfoques por eventos y por activos; modificar, retener, evitar, compartir.",
    "Guía Función Pública v6: inherente → controles → residual; incluye seguridad de la información.",
    "Líneas de defensa: estratégica, primera, segunda (seguridad), tercera (control interno).",
    "Riesgo bien redactado: causa + evento + consecuencia."
  ],
  diagrama: { tipo: "flujo", titulo: "Proceso de gestión del riesgo (ISO 31000 / 27005)",
    pasos: [
      { t: "Contexto y criterios", d: "Alcance, apetito, escalas" },
      { t: "Identificación", d: "Activos, amenazas, vulnerabilidades o escenarios" },
      { t: "Análisis", d: "Probabilidad e impacto" },
      { t: "Valoración", d: "Comparar con criterios; priorizar" },
      { t: "Tratamiento", d: "Modificar, retener, evitar, compartir" },
      { t: "Seguimiento", d: "Indicadores, revisión, informe" }
    ] },
  flash: [
    ["¿Cuáles son las cuatro opciones de tratamiento en ISO/IEC 27005?", "Modificar, retener, evitar y compartir."],
    ["¿Qué dos enfoques de identificación reconoce la 27005:2022?", "Basado en eventos y basado en activos."],
    ["¿En qué línea de defensa está el asesor de seguridad respecto a los riesgos de otras dependencias?", "En la segunda línea."],
    ["Diferencia entre riesgo inherente y residual.", "Inherente: antes de controles. Residual: después de controles."],
    ["¿Qué guía pública aplica a riesgos en entidades públicas?", "La Guía para la administración del riesgo y el diseño de controles de Función Pública (v6, 2022)."]
  ]
},
{
  id: "m1l6", mod: 1, num: "1.6", titulo: "Análisis de vulnerabilidades, plan de mitigación y pruebas de seguridad",
  funcs: [4, 3, 13], horas: 3,
  objetivo: "Diseñar y aplicar un programa de gestión de vulnerabilidades y pruebas de seguridad con priorización basada en riesgo, reglas de enfrentamiento y plan de mitigación verificable.",
  explicacion: [
    "<b>Análisis de vulnerabilidades frente a prueba de penetración.</b> El análisis identifica y prioriza debilidades (escáneres autenticados y no autenticados, revisión de configuración); la prueba de penetración intenta explotarlas para demostrar impacto real. Tu función 4 menciona ambos: 'análisis de vulnerabilidades' y 'pruebas de seguridad', más el 'plan de mitigación'.",
    "<b>Ecosistema de identificación.</b> <b>CVE</b> (identificador público de una vulnerabilidad, programa operado por MITRE con patrocinio de CISA), <b>NVD</b> (base del NIST que enriquece los CVE con CVSS y CPE), <b>CWE</b> (tipos de debilidad, ej. CWE-79 XSS), <b>CVSS</b> (severidad técnica; versión 4.0 publicada por FIRST en 2023, con grupos Base, Threat, Environmental y Supplemental), <b>EPSS</b> (probabilidad de explotación en 30 días, de FIRST) y el catálogo <b>KEV</b> de CISA (vulnerabilidades explotadas activamente).",
    "<b>Escala cualitativa CVSS:</b> Ninguna 0.0; Baja 0.1-3.9; Media 4.0-6.9; Alta 7.0-8.9; Crítica 9.0-10.0. El CVSS mide severidad, no riesgo. La priorización madura combina severidad + explotación conocida (KEV) o probable (EPSS) + exposición (internet o red interna) + criticidad del activo (inventario, función 6).",
    "<b>Metodologías de prueba.</b> NIST SP 800-115 (fases: planeación, descubrimiento, ataque, reporte); PTES; OSSTMM; para aplicaciones web la <b>OWASP Web Security Testing Guide</b> y el estándar ASVS. Tipos: caja negra, gris, blanca; externa, interna; también ejercicios de red team y purple team.",
    "<b>OWASP Top 10.</b> Edición 2021: A01 Broken Access Control, A02 Cryptographic Failures, A03 Injection, A04 Insecure Design, A05 Security Misconfiguration, A06 Vulnerable and Outdated Components, A07 Identification and Authentication Failures, A08 Software and Data Integrity Failures, A09 Security Logging and Monitoring Failures, A10 SSRF. OWASP publicó la edición 2025, que mantiene el control de acceso en primer lugar, sube la mala configuración, incorpora fallas de la cadena de suministro de software y el manejo inadecuado de condiciones excepcionales. Verifica la lista final de 2025 antes del examen: los concursos suelen preguntar por la 2021.",
    "<b>Reglas de enfrentamiento (RoE).</b> Antes de cualquier prueba: autorización escrita del propietario y de la dirección, alcance (IP, URL, aplicaciones), exclusiones, ventanas horarias, técnicas permitidas (¿ingeniería social?, ¿DoS? normalmente no), contactos de escalamiento, manejo de datos encontrados y confidencialidad. Probar sin autorización puede encajar en el art. 269A del Código Penal (acceso abusivo).",
    "<b>Plan de mitigación.</b> Por hallazgo: activo, severidad ajustada, acción (parche, configuración, control compensatorio, aceptación formal), responsable, fecha según SLA por criticidad (por ejemplo, críticas expuestas a internet en días, no en semanas), y verificación por re-escaneo o re-test. Si no se puede parchear (sistema legado), control compensatorio y aceptación del riesgo por el propietario. El control 8.8 de ISO 27001 exige obtener información de vulnerabilidades, evaluar exposición y tomar medidas.",
    "<b>Métricas (función 13).</b> Tiempo medio de remediación por severidad, porcentaje de vulnerabilidades críticas fuera de SLA, cobertura de escaneo (activos escaneados / activos del inventario), recurrencia de hallazgos, porcentaje de KEV remediadas."
  ],
  marco: [
    { tag: "ESTÁNDAR", ref: "NIST SP 800-115", txt: "Guía técnica de pruebas y evaluación de seguridad de la información." },
    { tag: "ESTÁNDAR", ref: "FIRST CVSS v4.0 (2023); EPSS; CISA KEV", txt: "Severidad, probabilidad de explotación y explotación conocida." },
    { tag: "ESTÁNDAR", ref: "OWASP Top 10 (2021; edición 2025), WSTG, ASVS", txt: "Riesgos y pruebas de aplicaciones web." },
    { tag: "ESTÁNDAR", ref: "ISO/IEC 27001:2022 Anexo A 8.8, 8.29", txt: "Gestión de vulnerabilidades técnicas; pruebas de seguridad en desarrollo y aceptación." },
    { tag: "NORMA", ref: "Ley 1273 de 2009, art. 269A", txt: "Acceso abusivo a un sistema informático." }
  ],
  definiciones: [
    ["CVE", "Identificador único y público de una vulnerabilidad conocida."],
    ["CVSS", "Sistema de puntuación de la severidad técnica de una vulnerabilidad (0 a 10)."],
    ["EPSS", "Modelo que estima la probabilidad de que una vulnerabilidad sea explotada en los próximos 30 días."],
    ["KEV", "Catálogo de CISA de vulnerabilidades con explotación activa conocida."],
    ["Reglas de enfrentamiento", "Documento que autoriza y delimita una prueba de seguridad."],
    ["Control compensatorio", "Control alterno que reduce el riesgo cuando el control principal (ej. parche) no es viable."]
  ],
  aplicacion: "Función 4: diseñas el programa (frecuencia de escaneos, alcance, pruebas anuales externas e internas, pruebas antes de pasar a producción), aplicas o supervisas las pruebas, y construyes el plan de mitigación. Si se contratan pruebas (función 9), los estudios previos deben exigir metodología reconocida, perfiles certificados, acuerdo de confidencialidad, RoE y destrucción de datos al final.",
  casos: [
    { t: "Priorizar 1.200 hallazgos", s: "El escáner reporta 1.200 vulnerabilidades, 80 críticas por CVSS. El equipo solo puede atender 30 este mes.", r: "Priorizar las que estén en KEV o con EPSS alto, en activos expuestos a internet y en sistemas misionales críticos según el inventario. Las demás, con SLA y controles compensatorios. Documentar la aceptación temporal por los propietarios." },
    { t: "Pentest sin RoE", s: "Un contratista empieza a probar el portal de quejas un viernes a las 6 p. m. con autorización verbal del supervisor.", r: "Suspender. Falta autorización escrita, alcance y ventana. El riesgo es operativo (caída del portal) y legal (art. 269A). Formalizar RoE antes de reanudar." }
  ],
  errores: [
    { a: "Severidad (CVSS)", b: "Riesgo", x: "CVSS mide severidad técnica; el riesgo agrega probabilidad de explotación, exposición y valor del activo." },
    { a: "Análisis de vulnerabilidades", b: "Pentest", x: "El análisis identifica; el pentest explota para demostrar impacto." },
    { a: "CVE", b: "CWE", x: "CVE es una vulnerabilidad concreta; CWE es un tipo de debilidad." }
  ],
  resumen: [
    "Función 4: análisis + plan de mitigación + pruebas.",
    "CVE, NVD, CWE, CVSS 4.0, EPSS y KEV.",
    "Priorizar por riesgo: severidad + explotación + exposición + criticidad.",
    "Metodologías: NIST SP 800-115, PTES, OSSTMM, OWASP WSTG.",
    "Sin RoE escritas no hay prueba."
  ],
  diagrama: { tipo: "ciclo", titulo: "Ciclo de gestión de vulnerabilidades",
    pasos: [
      { t: "Descubrir", d: "Inventario y escaneo" },
      { t: "Evaluar", d: "CVSS, KEV, EPSS, exposición" },
      { t: "Priorizar", d: "Criticidad del activo y SLA" },
      { t: "Remediar", d: "Parche, configuración o compensatorio" },
      { t: "Verificar", d: "Re-escaneo o re-test" },
      { t: "Reportar", d: "Indicadores y mejora" }
    ] },
  flash: [
    ["¿Rango CVSS de severidad Alta?", "7.0 a 8.9."],
    ["¿Qué estima el EPSS?", "La probabilidad de explotación en los próximos 30 días."],
    ["¿Qué es el catálogo KEV?", "El catálogo de CISA de vulnerabilidades explotadas activamente."],
    ["¿Cuál es el A01 del OWASP Top 10 2021?", "Broken Access Control (control de acceso roto)."],
    ["¿Fases de la NIST SP 800-115?", "Planeación, descubrimiento, ataque y reporte."],
    ["¿Qué control del Anexo A es la gestión de vulnerabilidades técnicas?", "8.8."]
  ]
}
);
