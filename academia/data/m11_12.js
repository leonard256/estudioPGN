/* MÓDULOS 11 y 12 — primera entrega (núcleo general, desde cero), con documentos propios de la PGN. */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id:"m11l1", mod:11, num:"11.1", titulo:"Fundamentos de gestión documental: ciclo vital, principios e instrumentos",
  funcs:[6,13], horas:2,
  objetivo:"Dominar los conceptos archivísticos que el operador evalúa en situaciones: ciclo vital, principios de procedencia y orden original, archivo total e instrumentos archivísticos.",
  explicacion:[
    "<b>Para qué sirven los archivos.</b> En una entidad pública, los archivos permiten disponer de la información organizada para el uso institucional, la toma de decisiones, la rendición de cuentas y la prestación de servicios al ciudadano. No se conservan solo por su valor histórico ni son únicamente respaldo de los organismos de control.",
    "[NORMA] <b>Ciclo vital del documento.</b> Son las etapas que atraviesa un documento desde su producción o recepción hasta su disposición final. La Ley 594 de 2000 (Ley General de Archivos, art. 23) distingue el <b>archivo de gestión</b> (documentos en trámite, de uso frecuente por la oficina productora), el <b>archivo central</b> (documentos de consulta esporádica que cumplen tiempos de retención) y el <b>archivo histórico</b> (conservación permanente). El paso de gestión a central es la <b>transferencia primaria</b>; de central a histórico, la <b>transferencia secundaria</b>. Cada transferencia cambia el responsable de la tenencia.",
    "<b>Archivo total.</b> Es el concepto que hace referencia al proceso integral de los documentos en su ciclo vital. Cuando cada dependencia gestiona sus documentos de forma autónoma, sin criterios comunes, la solución es aplicar el archivo total: un proceso integral para todo el ciclo de vida.",
    "<b>Principio de procedencia.</b> Los documentos se agrupan según la dependencia que los produjo o recibió en el ejercicio de sus funciones; no se mezclan documentos de distintas unidades productoras. Se aplica en la <b>clasificación</b> (por fondo, sección, subsección, serie y subserie, según el Cuadro de Clasificación Documental). <b>Principio de orden original.</b> Se respeta la secuencia en que los documentos se produjeron dentro del trámite. Se aplica en la <b>ordenación</b>. Organizar por tema, por frecuencia de consulta o por soporte viola estos principios.",
    "<b>Organización documental</b> = clasificación + ordenación + descripción. <b>Foliación:</b> numeración consecutiva de las hojas de un expediente, sin omitir, repetir ni usar subíndices.",
    "<b>Instrumentos archivísticos.</b> <b>CCD</b> (Cuadro de Clasificación Documental: la jerarquía de series y subseries por dependencia). <b>TRD</b> (Tabla de Retención Documental: series, subseries y tipos documentales con su tiempo de permanencia en cada etapa y su disposición final). <b>TVD</b> (Tabla de Valoración Documental: se aplica a fondos acumulados, documentación sin organizar producida antes de la TRD). <b>PGD</b> (Programa de Gestión Documental: planeación de los procesos de gestión documental a corto, mediano y largo plazo). <b>PINAR</b> (Plan Institucional de Archivos: planeación de la función archivística articulada con el plan estratégico). <b>FUID</b> o inventario documental (relación de las unidades documentales). La disposición final puede ser conservación total, selección, eliminación o reproducción en otro soporte.",
    "<b>Relación con la seguridad de la información.</b> Los instrumentos de la Ley 1712 (Registro de Activos, Índice de Información Clasificada y Reservada, Esquema de Publicación) se construyen con la gestión documental. La TRD indica cuánto tiempo debe conservarse un documento; tus controles de respaldo, retención de registros y eliminación segura (control 8.10 de ISO/IEC 27001) deben respetarla."
  ],
  marco:[
    { tag:"NORMA", ref:"Ley 594 de 2000 (Ley General de Archivos), art. 23 y 24", txt:"Formación de archivos según el ciclo vital; obligatoriedad de las TRD." },
    { tag:"NORMA", ref:"Decreto 1080 de 2015 (sector cultura), título de archivos", txt:"Reglamenta instrumentos archivísticos, PGD y PINAR. Verifica artículos específicos en el texto vigente." },
    { tag:"MANUAL", ref:"PGN, Manual DO-M-01 v6 (25-ago-2026), glosario", txt:"Definiciones de archivo total, ciclo vital, clasificación, ordenación, TRD y transferencia." }
  ],
  definiciones:[
    ["Principio de procedencia", "Los documentos se mantienen agrupados según la dependencia que los produjo o recibió."],
    ["Principio de orden original", "Se conserva la secuencia en que se produjeron los documentos dentro del trámite."],
    ["Archivo total", "Proceso integral de los documentos en todo su ciclo vital."],
    ["TRD", "Listado de series y subseries con tiempos de retención por etapa y disposición final."],
    ["TVD", "Instrumento para valorar fondos acumulados producidos antes de la TRD."],
    ["Transferencia primaria", "Paso del archivo de gestión al archivo central."]
  ],
  aplicacion:"Cuando inventaríes activos (función 6), la serie documental de la TRD te da el propietario (procedencia), el tiempo de retención y la disposición final. Si un sistema elimina datos antes de su tiempo de retención, hay un incumplimiento archivístico; si los conserva indefinidamente, hay un riesgo de privacidad.",
  casos:[
    { t:"Archivo desordenado", s:"En una dependencia los documentos están organizados unos por tema, otros por fecha y otros por la oficina que los envió, y se pierden expedientes.", r:"Hay que reclasificar aplicando el principio de procedencia (por unidad productora y serie) y ordenar respetando el orden original del trámite." },
    { t:"Dependencias autónomas", s:"Cada dependencia maneja su archivo con sus propios criterios; hay duplicidad y pérdida de trazabilidad.", r:"Aplicar el concepto de archivo total con un proceso integral del ciclo de vida, soportado en el PGD y las TRD." }
  ],
  errores:[
    { a:"TRD", b:"TVD", x:"La TRD rige la documentación producida desde su aprobación; la TVD valora fondos acumulados anteriores." },
    { a:"Procedencia", b:"Orden original", x:"Procedencia define el grupo (quién produjo); orden original define la secuencia dentro del grupo." },
    { a:"Digitalizar", b:"Organizar", x:"Digitalizar no reemplaza la clasificación y ordenación; digitalizar un archivo desordenado reproduce el desorden." }
  ],
  resumen:[
    "Ciclo vital: gestión → central → histórico; transferencias primaria y secundaria.",
    "Procedencia (clasificación) y orden original (ordenación).",
    "Archivo total: proceso integral del ciclo vital.",
    "Instrumentos: CCD, TRD, TVD, PGD, PINAR, inventario (FUID)."
  ],
  diagrama:{ tipo:"flujo", titulo:"Ciclo vital y transferencias",
    pasos:[ {t:"Producción o recepción",d:"Nace el documento"}, {t:"Archivo de gestión",d:"Trámite y uso frecuente"}, {t:"Transferencia primaria",d:"Según la TRD"}, {t:"Archivo central",d:"Retención y consulta esporádica"}, {t:"Disposición final",d:"Conservación, selección o eliminación"}, {t:"Archivo histórico",d:"Conservación permanente"} ] },
  flash:[
    ["¿Qué principio se aplica en la clasificación documental?", "El principio de procedencia."],
    ["¿Qué principio se aplica en la ordenación?", "El principio de orden original."],
    ["¿Qué es el archivo total?", "El proceso integral de los documentos en su ciclo vital."],
    ["¿Para qué sirve la TVD?", "Para valorar fondos acumulados anteriores a la TRD."],
    ["¿Cómo se llama el paso del archivo de gestión al central?", "Transferencia primaria."]
  ]
},
{
  id:"m11l2", mod:11, num:"11.2", titulo:"Gestión documental en la PGN: PGD, DOKUS, TRD y clasificación de activos",
  funcs:[6,10,13], horas:2,
  objetivo:"Conocer cómo aplica la PGN la gestión documental en sus propios documentos: programas del PGD, metodología de clasificación de activos, versiones de TRD, reglas de foliación y radicación en el sistema DOKUS.",
  explicacion:[
    "[MANUAL] <b>Programa de Gestión Documental (DO-PR-01, versión 3, 25-ago-2026).</b> Además de los procesos (organización, transferencias, consulta y préstamo, digitalización, eliminación, reconstrucción de expedientes y valoración), define programas específicos: normalización y formularios electrónicos; <b>documentos vitales</b> (identificar y salvaguardar documentos esenciales para la continuidad en emergencias); <b>gestión de documentos electrónicos</b> (autenticidad, integridad, fiabilidad y disponibilidad); archivos descentralizados; reprografía; documentos especiales; capacitación; y auditoría y control.",
    "<b>Metodología de clasificación de activos del PGD (7.6).</b> La responsabilidad de valorar es de los <b>Jefes de Dependencia</b>, con apoyo de los encargados de los activos, y con asesoría de la División de Documentación y la Oficina Jurídica. <b>Confidencialidad:</b> cuatro categorías: información pública; pública clasificada; pública reservada; y no clasificada, que <b>debe tratarse como pública reservada</b> mientras se clasifica. <b>Integridad:</b> alta, media o baja; lo no clasificado se trata como integridad alta. <b>Disponibilidad:</b> alta (1), media (2) o baja (3); lo no clasificado se trata como disponibilidad alta. Antes de clasificar, el jefe de dependencia analiza si existe reserva legal o constitucional (por ejemplo, investigaciones disciplinarias hasta la formulación de cargos) y si hay datos sensibles.",
    "<b>Ojo con la diferencia de definiciones.</b> La Ley 1712 define 'clasificada' por el daño a derechos de personas (art. 18) y 'reservada' por el daño a intereses públicos (art. 19). El PGD de la PGN define sus categorías por quién puede acceder dentro de la entidad (clasificada: todos los procesos; reservada: un solo proceso). En el examen, si la pregunta cita la ley, responde con la ley; si cita el procedimiento de la PGN, con el PGD.",
    "[MANUAL] <b>Manual DO-M-01 (versión 6, 25-ago-2026).</b> La PGN tiene <b>cuatro versiones de TRD</b> según los cambios de estructura: TRD1 (1995-2000), TRD2 (2000-2017, DL 262 de 2000), TRD3 (2017-2022, Res. 593 de 2017) y TRD4 (desde el 29-mar-2022, DL 1851 de 2021). Cada unidad documental se organiza con la versión vigente a su <b>fecha final</b>. La foliación la hace el responsable del expediente, en la esquina superior derecha, con tinta negra, desde el documento más antiguo, sin subíndices; los soportes como CD o USB se registran en el inventario y se guardan en sobre foliado. Los expedientes misionales se identifican por su número IUS.",
    "[MANUAL] <b>Correspondencia en DOKUS (manual DO-M-04, v1, 20-nov-2025).</b> DOKUS es el Sistema de Gestión de Documentos Electrónicos de Archivo (SGDEA) de la PGN. Toda PQRSD que llegue por cualquier canal se registra en DOKUS. Los <b>términos legales se cuentan desde la 'Fecha PGN'</b>, la primera vez que el documento se recibe en la entidad, sin descontar el tiempo de reasignaciones internas. Todo documento se digitaliza en su totalidad; no se vuelve a radicar lo que ya tiene rótulo; el solicitante puede ser persona natural, jurídica o <b>anónima</b>; y existe <b>radicación de contingencia</b> para cuando el sistema está fuera de línea, con planillas que se cargan después.",
    "<b>Conexión con tu cargo.</b> El PETI registra como debilidad la capacidad limitada de almacenamiento de DOKUS. La disponibilidad de DOKUS soporta términos legales, por lo que debe estar en el BIA y en el plan de continuidad, y su procedimiento de contingencia es un control compensatorio documentado."
  ],
  marco:[
    { tag:"MANUAL", ref:"PGN, Programa de Gestión Documental DO-PR-01, v3 (25-ago-2026), num. 6 y 7.6", txt:"Programas específicos y metodología de clasificación de activos." },
    { tag:"MANUAL", ref:"PGN, Manual DO-M-01 v6 (25-ago-2026)", txt:"Organización documental, TRD por periodos, foliación." },
    { tag:"MANUAL", ref:"PGN, Manual DO-M-04 v1 (20-nov-2025), num. 5", txt:"Correspondencia en DOKUS, Fecha PGN, contingencia." },
    { tag:"NORMA", ref:"Ley 1712 de 2014, arts. 18 y 19", txt:"Definiciones legales de información clasificada y reservada." }
  ],
  definiciones:[
    ["DOKUS", "Sistema de Gestión de Documentos Electrónicos de Archivo (SGDEA) de la PGN."],
    ["Fecha PGN", "Fecha de primera recepción del documento en la entidad, desde la cual se cuentan los términos legales."],
    ["Documento vital", "Documento esencial para la continuidad de la entidad en una emergencia."],
    ["IUS", "Número con el que se identifican y ordenan los expedientes misionales de la PGN."]
  ],
  aplicacion:"Función 6: el inventario de activos de la PGN sigue la metodología del PGD; tú lideras su consolidación y seguimiento, pero la valoración la hacen los jefes de dependencia. Función 8: DOKUS es un servicio crítico porque de él dependen los términos de las PQRSD; su radicación de contingencia debe estar probada.",
  casos:[
    { t:"Activo sin clasificar", s:"Una dependencia incluye en el inventario una base de datos nueva que aún no ha valorado.", r:"Mientras se clasifica, se trata como información pública reservada, de integridad alta y disponibilidad alta (PGD 7.6)." },
    { t:"Término que se reinicia", s:"Una petición llegó a una regional, se reasignó dos veces y el área responsable quiere contar el término desde que la recibió.", r:"Según el manual de correspondencia, el término se cuenta desde la Fecha PGN, la primera recepción en la entidad." }
  ],
  errores:[
    { a:"Clasificada en la Ley 1712", b:"Clasificada en el PGD de la PGN", x:"La ley la define por el daño a derechos de personas; el PGD, por el acceso dentro de la entidad." },
    { a:"No clasificada", b:"Pública", x:"Lo no clasificado se trata como reservado, de integridad y disponibilidad altas." }
  ],
  resumen:[
    "PGD v3: programas de documentos vitales y de documentos electrónicos, entre otros.",
    "Clasificación de activos: la valoran los jefes de dependencia; lo no clasificado se trata como reservado y crítico.",
    "Cuatro versiones de TRD; se aplica la vigente a la fecha final de la unidad documental.",
    "DOKUS: términos desde la Fecha PGN; radicación de contingencia."
  ],
  diagrama:{ tipo:"tabla", titulo:"Clasificación de activos en la PGN (PGD 7.6)",
    cols:["Propiedad","Niveles","Si no está clasificado"],
    filas:[
      ["Confidencialidad","Pública · Pública clasificada · Pública reservada","Se trata como pública reservada"],
      ["Integridad","Alta · Media · Baja","Se trata como alta"],
      ["Disponibilidad","Alta (1) · Media (2) · Baja (3)","Se trata como alta"]
    ] },
  flash:[
    ["¿Quién valora los activos de información según el PGD de la PGN?", "Los jefes de dependencia, con apoyo de los encargados de los activos y asesoría de Documentación y Jurídica."],
    ["¿Cómo se trata un activo no clasificado en confidencialidad?", "Como información pública reservada."],
    ["¿Desde cuándo se cuentan los términos de una PQRSD en DOKUS?", "Desde la Fecha PGN, la primera recepción en la entidad."],
    ["¿Cuántas versiones de TRD tiene la PGN?", "Cuatro (TRD1 a TRD4), según los periodos de estructura."]
  ]
},
{
  id:"m12l1", mod:12, num:"12.1", titulo:"Derecho de petición: tipos, términos, reserva y trámite (Ley 1755 de 2015)",
  funcs:[11], horas:2.5,
  objetivo:"Resolver situaciones de derecho de petición como las del operador: términos, peticiones incompletas, falta de competencia, peticiones análogas, reserva y copias.",
  explicacion:[
    "[NORMA] <b>Base.</b> El derecho de petición es fundamental (art. 23 de la Constitución). La Ley Estatutaria 1755 de 2015 sustituyó los arts. 13 a 33 del CPACA (Ley 1437 de 2011). Toda actuación que inicie una persona ante una autoridad es una petición, aunque no lo diga.",
    "<b>Términos (art. 14).</b> Regla general: 15 días hábiles siguientes a la recepción. Documentos e información: 10 días; si no se responde, se entiende aceptada y las copias se entregan dentro de los 3 días siguientes. Consultas: 30 días. Si no es posible responder en término, se informa al interesado <b>antes del vencimiento</b>, con los motivos y el plazo razonable, que no puede exceder el doble del inicial.",
    "<b>Peticiones incompletas (art. 17).</b> Si falta información necesaria, la autoridad requiere al peticionario dentro de los 10 días siguientes a la radicación para que complete en un mes; el término para resolver se reactiva cuando completa. Si no lo hace, se entiende que desistió (desistimiento tácito), lo que se declara por acto motivado.",
    "<b>Falta de competencia (art. 21).</b> Se remite a la autoridad competente dentro de los 5 días siguientes a la recepción, informando al peticionario. <b>Peticiones análogas (art. 22).</b> Cuando más de diez personas formulen peticiones análogas de información, de interés general o de consulta, la autoridad puede dar una única respuesta, publicarla en un diario de amplia circulación y en su página web, y entregar copias a quienes la soliciten. <b>Peticiones irrespetuosas, oscuras o reiterativas (art. 19):</b> las irrespetuosas se rechazan; las oscuras se devuelven para que se corrijan; ante las reiterativas ya resueltas se puede remitir a la respuesta anterior.",
    "<b>Reserva (arts. 24 a 27).</b> Solo tienen carácter reservado las informaciones y documentos expresamente sometidos a reserva por la Constitución o la ley. La decisión que niega el acceso por reserva debe ser motivada e indicar las normas; el peticionario puede insistir, y el tribunal administrativo decide. La reserva <b>no es oponible a las autoridades judiciales, legislativas ni administrativas que la soliciten para el debido ejercicio de sus funciones</b>, que deben asegurar la reserva (art. 27).",
    "<b>Copias (art. 29).</b> La reproducción de documentos se hace a costa del interesado. <b>Peticiones entre autoridades (art. 30):</b> 10 días. <b>Desconocer el derecho de petición</b> (falta de atención, términos, violación de reserva) constituye falta disciplinaria (art. 31).",
    "<b>En la PGN.</b> Los términos se cuentan desde la Fecha PGN registrada en DOKUS (manual DO-M-04), y la recepción y radicación de PQRSD del nivel central corresponde a la División de Relacionamiento con el Ciudadano (DL 262, art. 18B). Los artículos de la Ley 1755 deben verificarse en su texto vigente antes de la prueba."
  ],
  marco:[
    { tag:"NORMA", ref:"Constitución Política, art. 23", txt:"Derecho fundamental de petición." },
    { tag:"NORMA", ref:"Ley 1755 de 2015 (sustituye arts. 13-33 de la Ley 1437 de 2011): arts. 14, 17, 19, 21, 22, 24-27, 29, 30, 31", txt:"Términos, incompletas, competencia, análogas, reserva, copias, entre autoridades, falta disciplinaria." },
    { tag:"MANUAL", ref:"PGN, Manual DO-M-04 v1 (2025), num. 5", txt:"Fecha PGN como inicio del término." }
  ],
  definiciones:[
    ["Desistimiento tácito", "Se entiende que el peticionario desistió si no completa la información requerida en un mes."],
    ["Recurso de insistencia", "Mecanismo para que el tribunal administrativo decida sobre la negativa de acceso por reserva."],
    ["Respuesta de fondo", "Respuesta clara, precisa y congruente con lo pedido, aunque sea negativa."]
  ],
  aplicacion:"Función 11: atenderás solicitudes de usuarios internos y externos sobre seguridad, datos y sistemas. Solicitudes de información técnica sensible se responden en término, negando motivadamente lo reservado y entregando lo público. Las solicitudes de autoridades judiciales o administrativas para el ejercicio de sus funciones no pueden negarse por reserva.",
  casos:[
    { t:"Doce peticiones iguales", s:"Doce ciudadanos piden por separado los criterios técnicos de una contratación de TI.", r:"La entidad puede dar una única respuesta, publicarla en un diario de amplia circulación y en su página web y entregar copias (art. 22): son más de diez peticiones análogas." },
    { t:"Imposible responder en 15 días", s:"Por razones internas no se podrá responder en término.", r:"Informar al peticionario antes del vencimiento, explicando los motivos y señalando un plazo que no exceda el doble del inicial (art. 14, parágrafo)." }
  ],
  errores:[
    { a:"Peticiones análogas (más de 10)", b:"Respuesta individual obligatoria", x:"Con más de diez peticiones análogas se permite una respuesta única publicada." },
    { a:"Reserva frente a particulares", b:"Reserva frente a autoridades", x:"La reserva no es oponible a autoridades que piden la información para ejercer sus funciones (art. 27)." }
  ],
  resumen:[
    "15 días regla general; 10 documentos; 30 consultas; prórroga avisada antes del vencimiento, hasta el doble.",
    "Incompletas: requerir en 10 días; el peticionario tiene un mes.",
    "Sin competencia: remitir en 5 días.",
    "Más de 10 análogas: respuesta única publicada.",
    "Reserva solo legal y motivada; no oponible a autoridades en ejercicio de funciones."
  ],
  diagrama:{ tipo:"tabla", titulo:"Términos del derecho de petición (Ley 1755 de 2015)",
    cols:["Situación","Término o regla"],
    filas:[
      ["Regla general","15 días hábiles"],["Documentos e información","10 días; silencio positivo y copias en 3 días"],["Consultas","30 días"],
      ["Imposible responder","Aviso antes del vencimiento; nuevo plazo hasta el doble"],["Petición incompleta","Requerir en 10 días; el peticionario completa en 1 mes"],
      ["Sin competencia","Remitir en 5 días e informar"],["Entre autoridades","10 días"],["Más de 10 peticiones análogas","Respuesta única publicada"]
    ] },
  flash:[
    ["¿Término para resolver una consulta?", "30 días hábiles."],
    ["¿Cuánto puede durar la prórroga cuando no se puede responder en término?", "Hasta el doble del término inicial, avisando antes del vencimiento."],
    ["¿Qué hacer si la entidad no es competente para resolver la petición?", "Remitirla a la autoridad competente dentro de los 5 días e informar al peticionario."],
    ["¿Puede oponerse la reserva a una autoridad judicial que la solicita para sus funciones?", "No (Ley 1755, art. 27); la autoridad debe asegurar la reserva."]
  ]
},
{
  id:"m12l2", mod:12, num:"12.2", titulo:"Servicio a la ciudadanía en la PGN: canales, atributos y buenas prácticas",
  funcs:[11], horas:1.5,
  objetivo:"Aplicar el Protocolo de Servicio a la Ciudadanía de la PGN (2024) en situaciones de atención a usuarios internos y externos.",
  explicacion:[
    "[MANUAL] <b>Protocolo de Servicio a la Ciudadanía (actualización 2024).</b> Lo aplican todos los servidores que atienden por los canales presencial y telefónico. Hace parte de la iniciativa 'Ciudadanía Visible', liderada por el Despacho del Viceprocurador y la División de Relacionamiento con el Ciudadano, y actualiza el protocolo de 2019. Busca un servicio con enfoque diferencial y de género, incluyente y con calidad y calidez.",
    "<b>Canales.</b> Presencial (Centro de Atención al Público en Bogotá y oficinas regionales, provinciales y distritales; además el Centro de Atención Promujeres); telefónico (PBX y línea gratuita nacional, y una línea 24/7 para mujeres víctimas de violencia de género); escrito (correspondencia radicada en la División de Relacionamiento con el Ciudadano y en los puntos de radicación); y virtual (Sede Electrónica en la página web, con formulario y número de radicación para seguimiento).",
    "<b>Atributos del servicio.</b> Respetuoso y amable, claro, solidario, usable y accesible, orientado al servicio, digno, de calidad, transparente, ágil e imparcial.",
    "<b>Prácticas que el protocolo exige:</b> recibir la PQRS de inmediato por el mismo canal por el que el ciudadano hace contacto, sin hacerlo volver ni enviarlo a radicar por otro canal; atender ese mismo día a quien esté en el punto de atención a las 4:59 p. m.; no exigir documentos innecesarios; no remitir al ciudadano de dependencia en dependencia sin resolver; conocer las competencias de las dependencias y entidades a las que se remite; garantizar la confidencialidad de las denuncias y la identidad de los denunciantes; proteger los datos personales; y publicar los horarios en lugar visible.",
    "<b>Usuarios internos.</b> La función 11 de tu cargo incluye a los usuarios internos. Los mismos atributos aplican a las solicitudes de los servidores a la Oficina de Tecnología: claridad, oportunidad, y orientar o resolver en lugar de remitir sin seguimiento. La Mesa de Servicios es el canal oficial de requerimientos de TI (TI-PO-15)."
  ],
  marco:[
    { tag:"MANUAL", ref:"PGN, Protocolo de Servicio a la Ciudadanía, actualización 2024 (archivo aportado)", txt:"Canales, atributos del servicio, prácticas recomendadas y no recomendadas." },
    { tag:"NORMA", ref:"Constitución Política, arts. 2, 365 y 366", txt:"Fines del Estado y servicio a la comunidad, citados por el protocolo." }
  ],
  definiciones:[
    ["Canal de atención", "Medio o espacio de comunicación entre la ciudadanía y la entidad: presencial, telefónico, escrito y virtual."],
    ["Enfoque diferencial", "Atención que reconoce las particularidades de grupos poblacionales para garantizar igualdad efectiva."],
    ["Sede Electrónica", "Canal virtual de la PGN para radicar PQRSDF y hacer seguimiento con número de radicación."]
  ],
  aplicacion:"Si un ciudadano llega a la sede con una denuncia sobre un sistema de la PGN, no lo envías a radicar por la Sede Electrónica: se recibe en ese momento por el canal presencial, se protege su identidad y se radica en DOKUS.",
  casos:[
    { t:"Las 4:30 p. m.", s:"A las 4:30 p. m. un servidor le dice a un ciudadano que su trámite tarda más de una hora y que vuelva mañana.", r:"Es una práctica no recomendada por el protocolo: quien esté en el punto de atención antes del cierre debe ser atendido ese día." }
  ],
  errores:[
    { a:"Remitir sin resolver", b:"Orientar con competencia", x:"El protocolo pide conocer las competencias y no remitir de dependencia en dependencia sin solución." }
  ],
  resumen:[
    "Protocolo 2024: canales presencial y telefónico, con enfoque diferencial.",
    "Canales: presencial, telefónico, escrito y virtual (Sede Electrónica).",
    "Recibir la PQRS por el mismo canal y de inmediato; proteger denunciantes y datos."
  ],
  diagrama:{ tipo:"capas", titulo:"Canales de atención de la PGN",
    items:[ {t:"Presencial",d:"Centro de Atención al Público, sedes territoriales, Promujeres"}, {t:"Telefónico",d:"PBX, línea gratuita nacional, línea 24/7 de género"}, {t:"Escrito",d:"Radicación en Relacionamiento con el Ciudadano y puntos de radicación (DOKUS)"}, {t:"Virtual",d:"Sede Electrónica con número de radicación"} ] },
  flash:[
    ["¿Por qué canal se recibe una queja de un ciudadano que llega en persona?", "Por el mismo canal presencial, de inmediato, sin enviarlo a radicar por otro canal."],
    ["¿Qué dependencia lideró con el Viceprocurador la actualización 2024 del protocolo?", "La División de Relacionamiento con el Ciudadano."]
  ]
},
{
  id:"m12l3", mod:12, num:"12.3", titulo:"Herramientas ofimáticas: Microsoft 365 en situaciones de trabajo",
  funcs:[11,12,13], horas:1.5,
  objetivo:"Resolver preguntas situacionales de ofimática como las del operador: Excel, PowerPoint, Word, Outlook, Teams, SharePoint, OneDrive, Planner y To Do.",
  explicacion:[
    "[COMPLEMENTO] El examen de la Contraloría 2024-2026 preguntó por PowerPoint con datos de Excel, animaciones automáticas, Planner y To Do. Estas son las funciones que conviene dominar; verifica los nombres exactos en la versión de Microsoft 365 que uses.",
    "<b>Excel.</b> Tablas con formato (filtros y referencias estructuradas), tablas dinámicas para resumir, gráficos, validación de datos, formato condicional, BUSCARX o BUSCARV para cruzar información, y funciones lógicas (SI, Y, O, CONTAR.SI). Para indicadores, una tabla de datos más una tabla dinámica actualizable.",
    "<b>PowerPoint con datos de Excel.</b> Para que una tabla o gráfico se actualice cuando cambia el archivo de Excel, se inserta o pega como <b>objeto vinculado</b> (Pegado especial → Pegar vínculo). Pegar como imagen o como valores no se actualiza. <b>Animaciones automáticas:</b> la opción de inicio 'Después de la anterior' encadena efectos sin clic y permite ajustar duración y retraso; 'Con la anterior' los ejecuta al mismo tiempo; 'Al hacer clic' requiere intervención.",
    "<b>Word.</b> Estilos de título para generar la tabla de contenido automática, control de cambios y comentarios para revisión, combinación de correspondencia para comunicaciones masivas, y protección del documento.",
    "<b>Outlook.</b> Reglas para clasificar correo, calendario compartido, y cifrado o etiquetas de confidencialidad cuando la entidad las habilita.",
    "<b>Teams, SharePoint y OneDrive.</b> Los archivos de un canal de Teams se guardan en el sitio de SharePoint del equipo; OneDrive es el almacenamiento personal. Compartir con vínculos de permisos específicos (personas concretas, solo lectura) en lugar de vínculos abiertos; el historial de versiones permite recuperar una versión anterior. La política de TI de la PGN pide guardar la información de trabajo en el almacenamiento en nube institucional.",
    "<b>Planner.</b> Organiza tareas en tableros por depósitos, con asignados, fechas y etiquetas. La vista <b>Gráficos</b> muestra el estado general (no iniciadas, en curso, retrasadas, completadas) y la carga por persona, lo que permite identificar demoras y <b>reasignar tareas</b>. <b>To Do.</b> La función <b>Mi día</b> permite seleccionar tareas importantes de distintas listas (incluidas las asignadas en Planner y las marcadas en Outlook) y priorizarlas a diario sin modificar las listas originales."
  ],
  marco:[
    { tag:"COMPLEMENTO", ref:"Documentación de Microsoft 365 (Excel, PowerPoint, Word, Outlook, Teams, SharePoint, OneDrive, Planner, To Do)", txt:"Verifica nombres de funciones en tu versión." },
    { tag:"MANUAL", ref:"PGN, Política de TI TI-PO-15, 5.2.5.5", txt:"Uso del almacenamiento en nube institucional." }
  ],
  definiciones:[
    ["Objeto vinculado", "Contenido insertado que conserva el enlace con el archivo de origen y se actualiza con sus cambios."],
    ["Mi día (To Do)", "Lista diaria donde se priorizan tareas tomadas de varias listas sin alterarlas."],
    ["Vista Gráficos (Planner)", "Panel con el estado de las tareas y la carga por miembro del equipo."]
  ],
  aplicacion:"Función 13: tus informes de indicadores se construyen en Excel con tablas dinámicas y se presentan en PowerPoint con objetos vinculados, para que se actualicen sin rehacer la presentación. Función 12: el seguimiento de proyectos de seguridad se puede llevar en Planner, revisando la vista Gráficos para detectar retrasos.",
  casos:[
    { t:"Equipo retrasado", s:"Varias tareas del plan de tratamiento de riesgos en Planner están atrasadas y algunos miembros no cumplen.", r:"Revisar la vista Gráficos para identificar retrasos y carga por persona, y reasignar desde el tablero." }
  ],
  errores:[
    { a:"Pegar como imagen", b:"Pegar vínculo (objeto vinculado)", x:"Solo el objeto vinculado se actualiza con los cambios del Excel." },
    { a:"Con la anterior", b:"Después de la anterior", x:"'Con la anterior' es simultáneo; 'Después de la anterior' es secuencial y automático." }
  ],
  resumen:[
    "PowerPoint + Excel: objeto vinculado.",
    "Animación secuencial automática: 'Después de la anterior'.",
    "Planner: vista Gráficos para detectar retrasos y reasignar.",
    "To Do: 'Mi día' para priorizar tareas de varias listas."
  ],
  diagrama:{ tipo:"tabla", titulo:"Situación y herramienta",
    cols:["Necesidad","Herramienta o función"],
    filas:[ ["Datos de Excel que se actualizan en PowerPoint","Objeto vinculado"],["Efectos en secuencia sin clic","Inicio 'Después de la anterior'"],["Detectar retrasos del equipo y reasignar","Planner, vista Gráficos"],["Priorizar tareas diarias de varias listas","To Do, Mi día"],["Recuperar una versión previa de un documento","Historial de versiones en SharePoint/OneDrive"],["Índice automático","Estilos de título + tabla de contenido en Word"] ] },
  flash:[
    ["¿Cómo se inserta una tabla de Excel en PowerPoint para que se actualice?", "Como objeto vinculado (Pegar vínculo)."],
    ["¿Qué opción de inicio de animación encadena efectos automáticamente?", "Después de la anterior."],
    ["¿Qué vista de Planner muestra el estado y la carga del equipo?", "La vista Gráficos."],
    ["¿Para qué sirve 'Mi día' en To Do?", "Para priorizar diariamente tareas de varias listas sin modificar las originales."]
  ]
}
);
