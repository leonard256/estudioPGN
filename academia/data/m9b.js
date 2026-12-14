/* MÓDULO 9 — profundización: funciones de dependencias (DL 262 actualizado), PEI 2025-2028 y Código de Integridad. */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id:"m9l7", mod:9, num:"9.7", titulo:"Quién hace qué: funciones de las dependencias del nivel central",
  funcs:[1,9,11,13,15,16], horas:3,
  objetivo:"Identificar qué dependencia de la PGN tiene cada función según el Decreto Ley 262 de 2000 actualizado, como lo pregunta el operador ('¿a quién le corresponde…?', '¿qué depende de quién?').",
  explicacion:[
    "[COMPLEMENTO] <b>Por qué esta lección.</b> En el examen de la Contraloría 2024-2026, el operador preguntó qué oficina depende del Vicecontralor y qué función tiene la Oficina de Planeación según el decreto de estructura. Para la PGN el equivalente es el Decreto Ley 262 de 2000, modificado por el Decreto Ley 1851 de 2021. Esta lección resume las funciones que más se prestan a ese tipo de pregunta.",
    "[NORMA] <b>Oficina de Planeación (art. 11).</b> Asesora al Procurador en políticas, planes y programas; diseña el plan de desarrollo estratégico; elabora con la División Financiera el anteproyecto de presupuesto y el programa anual de caja; evalúa la ejecución presupuestal; diseña el plan de contingencias logísticas; elabora los manuales de funciones, requisitos y procedimientos; y apoya a la Oficina de Control Interno en el diseño de mecanismos de verificación, control, <b>seguridad e integridad de la información</b> que suministran las dependencias. El artículo aún menciona la antigua 'Oficina de Sistemas' en sus numerales 8 y 10.",
    "<b>Oficina de Selección y Carrera (art. 12).</b> Ejecuta los concursos de ingreso y ascenso; elabora las convocatorias; aplica las pruebas salvo que se contraten con terceros (como ocurre con la Universidad de Antioquia); <b>custodia los bancos de preguntas</b>; resuelve en única instancia las reclamaciones por errores aritméticos y en primera instancia las de no admitidos; lleva el Registro Único de Inscripción en Carrera; y es secretaria de la Comisión de Carrera.",
    "<b>Oficina de Control Interno (art. 13).</b> Asesora en políticas del sistema de control interno; ejerce el control de gestión sobre las dependencias; realiza visitas periódicas; diseña e implementa, con el apoyo de Planeación, mecanismos de verificación, control, <b>seguridad e integridad de la información</b>; diseña el sistema de control de gestión; verifica que los estados financieros reflejen la realidad; y remite a la dependencia competente los informes cuando haya posibles faltas disciplinarias. Es la tercera línea de defensa.",
    "<b>Oficina de Prensa (art. 14).</b> Imagen institucional, relación con los medios, vocería ante ellos, campañas y boletines. En un incidente con impacto público, la comunicación externa se coordina con ella. <b>Oficina Jurídica (art. 15).</b> Asesora jurídicamente a la dirección; representa al Procurador en tutelas y a la PGN en procesos; resuelve consultas de terceros sobre las funciones del Ministerio Público; adelanta el cobro coactivo; <b>elabora los contratos y convenios</b> y asesora el proceso de contratación; y lleva el registro de contratos y controla su ejecución.",
    "<b>Oficina de Tecnología, Innovación y Transformación Digital (art. 16).</b> Las ocho funciones de la lección 9.4: asesorar en políticas TIC, modelo de gestión de TI en el marco de la arquitectura empresarial del Estado, implementaciones de sistemas, <b>dirigir las políticas de seguridad informática y ciberseguridad</b>, arquitectura de TI y seguridad para operación, respaldo y continuidad, innovación y transformación digital.",
    "<b>Viceprocurador (art. 17).</b> Reemplaza al Procurador en ausencias e impedimentos; conoce en segunda instancia procesos disciplinarios contra servidores de la PGN; preside los comités técnicos misionales; coordina las actividades con la Defensoría; coordina la elaboración del informe anual al Congreso; ordena la cancelación de antecedentes cuando procede; coordina la vigilancia superior preventiva y de DD. HH.; y coordina el cumplimiento de las funciones administrativas de las dependencias. Puede exigir información sin que se le oponga reserva.",
    "<b>Despacho del Viceprocurador.</b> <b>Dirección de Apoyo Estratégico, Análisis de Datos e Información (art. 18):</b> modelo de producción de información, analítica de datos, gobierno de transparencia y datos abiertos, <b>administración funcional de los sistemas de información misionales</b>, calidad y consistencia de la información, y necesidades de intercambio con organismos externos. <b>División de Registro de Sanciones y Causas de Inhabilidad (art. 18A):</b> registra sanciones e inhabilidades, retira registros por orden de autoridad y apoya el control electoral. <b>División de Relacionamiento con el Ciudadano (art. 18B):</b> lenguaje claro, canales de atención, recepción y radicación de PQRSD y correspondencia del nivel central, y <b>expedición del certificado de antecedentes disciplinarios</b>. <b>División de Documentación (art. 19):</b> información normativa y jurisprudencial, conservación de documentos y expedientes, archivo central. <b>División de Seguridad (art. 20):</b> seguridad personal de servidores y exservidores y protección de los bienes (seguridad física).",
    "<b>Secretaría General (art. 62)</b>, que depende directamente del Procurador: soporte administrativo, humano y financiero; posesiona a servidores de niveles directivo, asesor y ejecutivo con excepciones; coordina la ordenación del gasto delegada; y dirige las coordinaciones administrativas. Sus divisiones: <b>Gestión Humana (art. 63)</b> (novedades de personal, retiro del servicio, nómina, verificación de requisitos antes de posesión); <b>Administrativa (art. 64)</b> (adquisición de bienes y servicios, inventario general de bienes, registro de proveedores, programa anual de compras); y <b>Financiera (art. 65)</b> (presupuesto, contabilidad, tesorería, certificados de disponibilidad presupuestal).",
    "[NORMA] <b>Ojo con lo derogado.</b> El art. 66 (División Centro de Atención al Público) fue derogado por el art. 27 del DL 1851 de 2021; sus funciones de orientación y expedición de antecedentes pasaron a la División de Relacionamiento con el Ciudadano (art. 18B)."
  ],
  marco:[
    { tag:"NORMA", ref:"Decreto Ley 262 de 2000, arts. 11 a 20 y 62 a 65 (texto del Gestor Normativo aportado, con modificaciones del DL 1851 de 2021)", txt:"Funciones de oficinas, Viceprocurador, direcciones y divisiones." },
    { tag:"NORMA", ref:"Decreto Ley 1851 de 2021, arts. 6 a 9 y 27", txt:"Modificó los arts. 16, 17 y 18, adicionó 18A y 18B y derogó el art. 66." }
  ],
  definiciones:[
    ["Administración funcional de un sistema", "Responsabilidad sobre reglas de negocio, datos y uso de un sistema misional (Dirección de Apoyo Estratégico), distinta de la administración técnica (Oficina de Tecnología)."],
    ["Certificado de antecedentes disciplinarios", "Lo expide la División de Relacionamiento con el Ciudadano (art. 18B num. 12)."],
    ["Registro de sanciones", "Lo lleva la División de Registro de Sanciones y Causas de Inhabilidad (art. 18A)."]
  ],
  aplicacion:"Como asesor de seguridad necesitas saber con quién articular: los propietarios funcionales de los sistemas misionales (Dirección de Apoyo Estratégico) para el inventario y los accesos; Control Interno y Planeación, que tienen funciones propias sobre seguridad e integridad de la información; Jurídica y la División Administrativa para los contratos de la plataforma de seguridad; Gestión Humana para las novedades de personal que disparan altas y bajas de accesos; Prensa para la comunicación de un incidente; y la División de Seguridad para la protección física.",
  casos:[
    { t:"Error en el registro de sanciones", s:"Un juez ordena en una tutela retirar una sanción del registro de un ciudadano.", r:"Corresponde a la División de Registro de Sanciones y Causas de Inhabilidad (art. 18A num. 5). La Oficina de Tecnología interviene solo como soporte técnico del sistema." },
    { t:"Reglas de negocio de un sistema misional", s:"Hay que definir qué campos de un sistema disciplinario son obligatorios y quién valida su calidad.", r:"Es administración funcional y validación de calidad, a cargo de la Dirección de Apoyo Estratégico, Análisis de Datos e Información (art. 18 nums. 5 y 8)." }
  ],
  errores:[
    { a:"División de Seguridad (art. 20)", b:"Seguridad informática (art. 16)", x:"La División de Seguridad protege personas y bienes; la Oficina de Tecnología dirige las políticas de seguridad informática." },
    { a:"Administración funcional (art. 18)", b:"Administración técnica (art. 16)", x:"La Dirección de Apoyo Estratégico administra funcionalmente los sistemas misionales; la Oficina de Tecnología los implementa y opera." },
    { a:"Centro de Atención al Público (art. 66)", b:"Relacionamiento con el Ciudadano (art. 18B)", x:"El art. 66 fue derogado por el DL 1851 de 2021." }
  ],
  resumen:[
    "Planeación (11) y Control Interno (13) tienen funciones sobre seguridad e integridad de la información.",
    "Selección y Carrera (12) custodia los bancos de preguntas de los concursos.",
    "Jurídica (15) elabora contratos y convenios; Administrativa (64) adquiere bienes y servicios.",
    "Dirección de Apoyo Estratégico (18): administración funcional de sistemas misionales y datos.",
    "Relacionamiento con el Ciudadano (18B): PQRSD, correspondencia y certificados de antecedentes."
  ],
  diagrama:{ tipo:"tabla", titulo:"¿A quién le corresponde? (DL 262 actualizado)",
    cols:["Función","Dependencia","Artículo"],
    filas:[
      ["Anteproyecto de presupuesto y plan de desarrollo estratégico","Oficina de Planeación","11"],
      ["Custodiar bancos de preguntas; reclamaciones de no admitidos","Oficina de Selección y Carrera","12"],
      ["Control de gestión, visitas y mecanismos de seguridad e integridad de la información","Oficina de Control Interno (con Planeación)","13"],
      ["Vocería ante medios","Oficina de Prensa","14"],
      ["Elaborar contratos y convenios; tutelas contra el Procurador","Oficina Jurídica","15"],
      ["Dirigir políticas de seguridad informática","Oficina de Tecnología","16"],
      ["Segunda instancia disciplinaria interna; informe al Congreso","Viceprocurador","17"],
      ["Administración funcional de sistemas misionales; datos abiertos","Dirección de Apoyo Estratégico","18"],
      ["Registro y retiro de sanciones e inhabilidades","División de Registro de Sanciones","18A"],
      ["PQRSD, correspondencia del nivel central, certificados de antecedentes","División de Relacionamiento con el Ciudadano","18B"],
      ["Seguridad personal y de bienes","División de Seguridad","20"],
      ["Novedades de personal y retiro del servicio","División de Gestión Humana","63"],
      ["Adquisición de bienes y servicios; inventario de bienes","División Administrativa","64"],
      ["Certificados de disponibilidad presupuestal","División Financiera","65"]
    ] },
  flash:[
    ["¿Qué dependencia custodia los bancos de preguntas de los concursos?", "La Oficina de Selección y Carrera (art. 12 num. 7)."],
    ["¿Quién expide el certificado de antecedentes disciplinarios?", "La División de Relacionamiento con el Ciudadano (art. 18B num. 12)."],
    ["¿Qué dependencia administra funcionalmente los sistemas misionales?", "La Dirección de Apoyo Estratégico, Análisis de Datos e Información (art. 18 num. 5)."],
    ["¿Quién elabora los contratos y convenios de la PGN?", "La Oficina Jurídica (art. 15 num. 8)."],
    ["¿Qué artículo derogó el DL 1851 de 2021 sobre atención al público?", "El art. 66 (División Centro de Atención al Público)."],
    ["¿De quién depende directamente el Secretario General?", "Del Procurador General (art. 62, parágrafo)."]
  ]
},
{
  id:"m9l8", mod:9, num:"9.8", titulo:"Plan Estratégico Institucional 2025-2028 y Código de Integridad",
  funcs:[1,12,14], horas:1.5,
  objetivo:"Conocer la misión, la visión, los ejes, las perspectivas y los objetivos del PEI 2025-2028, y los nueve valores del Código de Integridad de la PGN, para ubicar tus proyectos y para la prueba comportamental.",
  explicacion:[
    "[MANUAL] <b>Misión (PEI 2025-2028).</b> La PGN se presenta como 'guardiana suprema del Ministerio Público'. Vela por la Constitución y la ley, protege los derechos fundamentales y colectivos, hace de la <b>función preventiva el eje de su actuación</b>, ejerce su autonomía e independencia, vigila la conducta de los servidores públicos, investiga, sanciona y corrige, defiende el patrimonio público y lucha contra la corrupción.",
    "<b>Visión 2028.</b> Una entidad autónoma, independiente, legítima, cercana a la ciudadanía y presente en las regiones, que fortalece sus capacidades mediante la <b>transformación digital</b> y un talento humano capacitado y ético; privilegia la prevención, sanciona la corrupción y convoca al diálogo para construir consensos.",
    "<b>Tres ejes estratégicos:</b> i) Diálogo para construir consensos; ii) Procuraduría en las regiones; iii) Fortalecimiento institucional. <b>Cuatro perspectivas</b> del cuadro de mando integral: generación de valor público; procesos misionales; capacidades organizacionales; recursos físicos y financieros.",
    "<b>Objetivos que debes reconocer.</b> Valor público: evitar la profundización de conflictos (VP-OE1) y proteger derechos y patrimonio con enfoque territorial (VP-OE2). Procesos misionales: robustecer la función preventiva con anticipación y gestión del riesgo (PM-OE1), mejorar la efectividad contra la corrupción (PM-OE2), afianzar la democracia en los procesos electorales (PM-OE3), optimizar la organización de las dependencias misionales (PM-OE4) y fortalecer la intervención y la conciliación (PM-OE5). Capacidades organizacionales: comunicación interna y externa (CO-OE1), capacidades analíticas (CO-OE2), <b>consolidar la transformación digital integrando tecnologías emergentes (CO-OE3)</b> y gestión del conocimiento (CO-OE4). Recursos: renovar los recursos físicos y tecnológicos y un presupuesto estratégico.",
    "<b>Conexión con tu cargo.</b> El portafolio de proyectos del PETI 2026 se alinea al objetivo CO-OE3. Tu función 1 pide asesorar planes y proyectos 'en concordancia con la planeación estratégica de la entidad': cuando justifiques un proyecto de seguridad, vincúlalo a CO-OE3 y a la brecha del PETI correspondiente.",
    "[MANUAL] <b>Código de Integridad (Resolución 444).</b> Recoge nueve valores: cinco del código de integridad del servicio público de Función Pública —<b>Honestidad, Respeto, Compromiso, Diligencia y Justicia</b>— y cuatro propios de la PGN —<b>Servicio, Responsabilidad, Transparencia y Probidad</b>—. Probidad, por ejemplo, se define como asegurar el buen uso de los recursos públicos asignados, 'sin importar si es una resma de papel o la supervisión de un contrato'.",
    "<b>Uso en la prueba.</b> En el juicio situacional, las opciones que reflejan honestidad (reconocer el error), transparencia (no ocultar), probidad (cuidar recursos y contratos) y responsabilidad (asumir consecuencias) suelen ser las de mayor ajuste."
  ],
  marco:[
    { tag:"MANUAL", ref:"PGN, Plan Estratégico Institucional 2025-2028 (archivo aportado), cap. 7 y 8", txt:"Misión, visión, ejes, perspectivas, objetivos estratégicos." },
    { tag:"MANUAL", ref:"PGN, Código de Integridad de los servidores, Resolución 444 (archivo aportado)", txt:"Nueve valores y dilemas éticos." }
  ],
  definiciones:[
    ["Eje estratégico", "Área prioritaria que agrupa objetivos estratégicos; el PEI tiene tres."],
    ["Perspectiva", "Agrupador de objetivos según el ámbito de gestión; el PEI usa cuatro, al estilo del cuadro de mando integral."],
    ["Probidad", "Buen uso de los recursos públicos a cargo, incluida la supervisión de contratos."]
  ],
  aplicacion:"Cuando presentes al comité un proyecto de SOC o de gestor de identidades, el argumento debe encadenarse así: brecha del PETI (BR-SEG-01 o 05) → objetivo estratégico CO-OE3 del PEI → riesgo de la matriz → indicador. Esa trazabilidad es lo que pide la función 1.",
  casos:[
    { t:"Justificar un proyecto", s:"Planeación pide justificar por qué el proyecto de protección avanzada del correo debe entrar al plan de acción.", r:"Se vincula a la brecha BR-SEG-07 del PETI, al objetivo CO-OE3 del PEI (transformación digital con confianza digital) y al riesgo de phishing de la matriz, con un indicador de reducción de correos maliciosos entregados." }
  ],
  errores:[
    { a:"Valores del servicio público (5)", b:"Valores propios de la PGN (4)", x:"Honestidad, Respeto, Compromiso, Diligencia y Justicia son transversales; Servicio, Responsabilidad, Transparencia y Probidad son propios de la PGN." },
    { a:"PEI", b:"PETI", x:"El PEI es el plan de toda la entidad; el PETI es el plan de TI que se alinea al PEI." }
  ],
  resumen:[
    "Misión: guardiana suprema del Ministerio Público; prevención como eje.",
    "3 ejes: diálogo, regiones, fortalecimiento institucional; 4 perspectivas.",
    "CO-OE3: consolidar la transformación digital con tecnologías emergentes.",
    "9 valores: 5 del servicio público y 4 propios (Servicio, Responsabilidad, Transparencia, Probidad)."
  ],
  diagrama:{ tipo:"capas", titulo:"Perspectivas del PEI 2025-2028",
    items:[
      { t:"Generación de valor público", d:"VP-OE1 conflictos · VP-OE2 derechos y patrimonio en el territorio" },
      { t:"Procesos misionales", d:"PM-OE1 prevención · OE2 corrupción · OE3 democracia · OE4 organización · OE5 intervención y conciliación" },
      { t:"Capacidades organizacionales", d:"CO-OE1 comunicación · OE2 analítica · OE3 transformación digital · OE4 conocimiento" },
      { t:"Recursos físicos y financieros", d:"Renovar recursos físicos y tecnológicos · presupuesto estratégico" }
    ] },
  flash:[
    ["¿Cuáles son los tres ejes estratégicos del PEI 2025-2028?", "Diálogo para construir consensos; Procuraduría en las regiones; Fortalecimiento institucional."],
    ["¿Qué objetivo del PEI se refiere a la transformación digital?", "CO-OE3: consolidar la transformación digital integrando tecnologías emergentes."],
    ["¿Cuáles son los cuatro valores propios de la PGN en su Código de Integridad?", "Servicio, Responsabilidad, Transparencia y Probidad."],
    ["¿Qué hace la misión del PEI con la función preventiva?", "La hace el eje de la actuación de la PGN."]
  ]
}
);
