/* MÓDULO 6 — Proyectos tecnológicos, contratación estatal de TI e indicadores.
   Explicado desde cero para un ingeniero: el derecho contractual se presenta como un proceso con entradas, controles y salidas.
   Normas citadas con su artículo; donde no se pudo verificar el texto vigente, se indica. */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id:"m6l1", mod:6, num:"6.1", titulo:"Marco de la contratación estatal, principios y modalidades de selección",
  funcs:[9,3], horas:3,
  objetivo:"Saber qué norma rige cada etapa, aplicar los principios de la contratación y escoger la modalidad de selección correcta según el objeto, la cuantía y las circunstancias, incluidas las convocatorias limitadas a mipymes.",
  explicacion:[
    "[NORMA] <b>El mapa normativo.</b> Piensa en una pila de capas. La <b>Ley 80 de 1993</b> es el Estatuto General de Contratación de la Administración Pública: define quién es entidad estatal, los principios, los contratos típicos, las potestades excepcionales y la responsabilidad. La <b>Ley 1150 de 2007</b> reorganizó las modalidades de selección, la selección objetiva, las garantías y la liquidación. La <b>Ley 1474 de 2011</b> (Estatuto Anticorrupción) agregó la mínima cuantía (art. 94), la supervisión e interventoría (arts. 82 a 85) y el procedimiento para multas e incumplimientos (art. 86). La <b>Ley 1882 de 2018</b> ajustó la subsanación de ofertas y creó los documentos tipo, que la Ley 2022 de 2020 extendió. La <b>Ley 2069 de 2020</b> (emprendimiento) fijó el régimen de mipymes. Todo se reglamenta en el <b>Decreto 1082 de 2015</b> (decreto único del sector Planeación Nacional), parte 2, título 1.",
    "<b>¿La PGN está sometida a este estatuto?</b> Sí. El art. 2 de la Ley 80 incluye expresamente a la Procuraduría General de la Nación entre las entidades estatales. Por eso tus compras de seguridad (firewalls, licencias, servicios de SOC, pruebas de penetración) siguen las modalidades de la Ley 1150 y se publican en el <b>SECOP II</b>, la plataforma transaccional de Colombia Compra Eficiente (CCE), la agencia rectora del sistema de compra pública.",
    "[NORMA] <b>Principios (Ley 80, art. 23).</b> Las actuaciones contractuales se rigen por los principios de <b>transparencia</b> (art. 24: selección por procesos públicos, reglas claras, publicidad, posibilidad de conocer y controvertir), <b>economía</b> (art. 25: trámites estrictamente necesarios, plazos preclusivos, planeación previa y disponibilidad presupuestal antes de abrir el proceso) y <b>responsabilidad</b> (art. 26: los servidores responden por sus actuaciones y omisiones; el contratista, por la calidad y por la información que entrega), además de los de la función administrativa (art. 209 de la Constitución). La jurisprudencia y la doctrina destacan además el <b>principio de planeación</b>: no se contrata sin estudios previos serios.",
    "[NORMA] <b>Selección objetiva (Ley 1150, art. 5).</b> Se escoge el ofrecimiento más favorable para la entidad, sin consideraciones subjetivas. Los <b>requisitos habilitantes</b> (capacidad jurídica, experiencia, capacidad financiera y organizacional) se verifican como cumple o no cumple y <b>no otorgan puntaje</b>; los <b>factores de escogencia</b> (calidad, precio, apoyo a la industria nacional, entre otros) sí puntúan. En el <b>concurso de méritos</b> para consultoría el precio <b>no</b> puede ser factor de escogencia. <b>Subsanación</b> (parágrafo 1, modificado por la Ley 1882): lo que no sirva para comparar ofertas no es causal de rechazo y puede subsanarse hasta el término de traslado del informe de evaluación (con reglas propias en mínima cuantía y subasta); no se puede subsanar la falta de capacidad para presentar la oferta ni acreditar hechos ocurridos después del cierre.",
    "[NORMA] <b>Las cinco modalidades (Ley 1150, art. 2; Ley 1474, art. 94).</b> <b>1. Licitación pública:</b> la regla general; se usa cuando no aplica otra modalidad. <b>2. Selección abreviada:</b> para objetos o circunstancias que permiten un proceso simplificado; entre sus causales: bienes y servicios de <b>características técnicas uniformes y de común utilización</b> (por subasta inversa, acuerdo marco de precios o bolsa de productos), <b>menor cuantía</b>, declaratoria de desierta de una licitación, y otras. <b>3. Concurso de méritos:</b> para consultoría (estudios, diseños, interventoría, asesoría técnica); se evalúa la calidad y la experiencia, no el precio. <b>4. Contratación directa:</b> solo por causales taxativas. <b>5. Mínima cuantía:</b> contratos cuyo valor no excede el 10 % de la menor cuantía de la entidad, sin importar el objeto; gana el menor precio que cumpla.",
    "<b>Causales de contratación directa que más te tocarán.</b> Urgencia manifiesta; contratos interadministrativos; <b>prestación de servicios profesionales y de apoyo a la gestión</b> con personas que acrediten idoneidad y experiencia; <b>inexistencia de pluralidad de oferentes</b> (solo hay una persona que puede proveer el bien o servicio, por ser titular de derechos de propiedad intelectual o proveedor exclusivo en el territorio nacional, lo que debe constar en los estudios previos); arrendamiento o adquisición de inmuebles; y actividades científicas y tecnológicas. <b>Trampa típica en TI:</b> que la entidad prefiera una marca no significa que haya un solo oferente. Si varios distribuidores venden y dan soporte a esa marca, hay pluralidad y no procede la contratación directa; y si el requisito es funcional, otras marcas pueden cumplirlo.",
    "[NORMA] <b>Mínima cuantía paso a paso (Decreto 1082, arts. 2.2.1.2.1.5.1 y ss.).</b> Invitación pública en SECOP por al menos un día hábil con la descripción del objeto, el valor y los requisitos; observaciones; la entidad revisa los requisitos habilitantes <b>solo de la oferta de menor precio</b> (si no cumple, pasa a la siguiente); la <b>comunicación de aceptación junto con la oferta constituyen el contrato</b>. La entidad puede decidir si exige garantías.",
    "[NORMA] <b>Mipymes (Ley 2069 de 2020, art. 34, que modificó el art. 12 de la Ley 1150; Decreto 1860 de 2021).</b> La convocatoria puede limitarse a mipymes cuando, antes de la apertura, <b>por lo menos dos mipymes</b> manifiestan su interés y el proceso es de valor inferior al umbral fijado (el reglamento lo fija en dólares y lo actualiza periódicamente; verifica el valor vigente). En una convocatoria limitada solo se aceptan ofertas de mipymes o de <b>proponentes plurales integrados únicamente por mipymes</b>: si un consorcio tiene un integrante que no lo es, la oferta no cumple el requisito de participación. En mínima cuantía las solicitudes de limitación se presentan dentro del término de observaciones (art. 2.2.1.2.1.5.2).",
    "<b>Cómo lo pregunta el operador.</b> Casos cortos donde debes identificar la modalidad o el vicio: un consultor seleccionado por precio, una contratación directa sin causal, un consorcio mixto en convocatoria limitada, una oferta rechazada por un documento subsanable. La clave casi siempre aplica la regla legal exacta, no la solución más rápida ni la más cómoda."
  ],
  marco:[
    { tag:"NORMA", ref:"Ley 80 de 1993, arts. 2, 23 a 26 y 32", txt:"Entidades estatales (incluye la PGN), principios de transparencia, economía y responsabilidad, contratos típicos." },
    { tag:"NORMA", ref:"Ley 1150 de 2007, arts. 2 y 5 (par. 1 modificado por la Ley 1882 de 2018)", txt:"Modalidades de selección, causales de contratación directa, selección objetiva y subsanación." },
    { tag:"NORMA", ref:"Ley 1474 de 2011, art. 94", txt:"Mínima cuantía: hasta el 10 % de la menor cuantía; selección por menor precio." },
    { tag:"NORMA", ref:"Ley 2069 de 2020, art. 34; Decreto 1860 de 2021 (modifica el Decreto 1082 de 2015)", txt:"Convocatorias limitadas a mipymes. Verifica el umbral vigente en dólares antes de la prueba." },
    { tag:"NORMA", ref:"Decreto 1082 de 2015, parte 2, título 1", txt:"Reglamento de todo el sistema de compra pública (estudios previos, procedimientos, garantías)." }
  ],
  definiciones:[
    ["Entidad estatal", "Organismo sometido a la Ley 80 (art. 2). La PGN lo es."],
    ["Requisito habilitante", "Condición mínima para participar (jurídica, experiencia, financiera, organizacional); se verifica, no se puntúa."],
    ["Factor de escogencia", "Criterio que asigna puntaje para comparar ofertas (calidad, precio, entre otros)."],
    ["Selección abreviada", "Modalidad simplificada por el objeto, la cuantía o las circunstancias."],
    ["Bienes de características técnicas uniformes", "Los que comparten patrones de desempeño y calidad objetivamente definidos, sin importar el fabricante."],
    ["SECOP II", "Plataforma transaccional donde se gestiona y publica la contratación pública."]
  ],
  aplicacion:"Función 9: identificarás necesidades y ejecutarás procesos para adquirir insumos, equipos y servicios de la plataforma de seguridad. Antes de proponer una modalidad pregúntate: ¿el objeto es uniforme y está en un acuerdo marco?, ¿cuál es el valor frente a la menor y la mínima cuantía?, ¿es consultoría?, ¿existe una causal taxativa de contratación directa? Funciones 3 y 12: la evaluación técnica de herramientas debe ser objetiva y por requisitos funcionales, no por marca.",
  casos:[
    { t:"El consultor más barato", s:"Para contratar una consultoría que diseñe la arquitectura de seguridad de la nube, un funcionario propone adjudicar al proponente con el menor precio.", r:"Es consultoría: corresponde concurso de méritos y el precio no puede ser factor de escogencia (Ley 1150, art. 5, num. 4). Se escoge por calidad y experiencia." },
    { t:"La marca preferida", s:"El equipo técnico quiere contratar directamente el soporte de la marca de firewall que conoce, aunque cinco distribuidores en el país la ofrecen.", r:"No hay inexistencia de pluralidad de oferentes; la contratación directa no procede. Se define la necesidad en términos funcionales y se aplica la modalidad que corresponda por objeto y cuantía." },
    { t:"Documento faltante", s:"Un proponente no adjuntó el certificado de existencia y representación legal, pero tenía capacidad jurídica antes del cierre.", r:"Es subsanable: se le requiere y puede entregarlo hasta el traslado del informe de evaluación. No se rechaza de plano." }
  ],
  errores:[
    { a:"Licitación pública", b:"Selección abreviada", x:"La licitación es la regla general; la abreviada solo procede por las causales de la Ley 1150, art. 2, num. 2." },
    { a:"Requisito habilitante", b:"Factor de puntaje", x:"La experiencia mínima habilita; la experiencia adicional puede puntuar si el pliego lo prevé, pero no se confunden." },
    { a:"Mínima cuantía", b:"Menor cuantía", x:"La mínima es hasta el 10 % de la menor cuantía y gana el menor precio; la menor cuantía es causal de selección abreviada." },
    { a:"Proveedor preferido", b:"Proveedor exclusivo", x:"Solo el exclusivo (titular de derechos o único en el país) justifica contratación directa por falta de pluralidad." }
  ],
  resumen:[
    "Ley 80 (estatuto) + Ley 1150 (modalidades) + Ley 1474 (anticorrupción) + Decreto 1082 (reglamento).",
    "Principios: transparencia, economía, responsabilidad; y planeación.",
    "Cinco modalidades: licitación (regla general), selección abreviada, concurso de méritos, contratación directa y mínima cuantía.",
    "Habilitantes no puntúan; en consultoría el precio no es factor; lo no comparativo es subsanable hasta el traslado del informe.",
    "Convocatoria limitada a mipymes: al menos dos interesadas y plurales integrados solo por mipymes."
  ],
  diagrama:{ tipo:"tabla", titulo:"¿Qué modalidad aplica?",
    cols:["Situación","Modalidad","Cómo se escoge"],
    filas:[
      ["Regla general, valor alto, objeto no uniforme","Licitación pública","Calidad y precio según el pliego"],
      ["Bien o servicio de características técnicas uniformes","Selección abreviada (subasta inversa, acuerdo marco o bolsa)","Menor precio"],
      ["Valor dentro de la menor cuantía","Selección abreviada de menor cuantía","Según el pliego"],
      ["Consultoría (estudios, diseños, interventoría)","Concurso de méritos","Calidad y experiencia; sin precio"],
      ["Causal taxativa (urgencia, interadministrativo, servicios profesionales, único oferente)","Contratación directa","Justificación en acto o estudios previos"],
      ["Valor hasta el 10 % de la menor cuantía","Mínima cuantía","Menor precio que cumpla"]
    ] },
  flash:[
    ["¿Cuál es la modalidad de selección de regla general?", "La licitación pública."],
    ["¿En qué modalidad el precio no puede ser factor de escogencia?", "En el concurso de méritos para consultoría."],
    ["¿Hasta cuánto llega la mínima cuantía?", "Hasta el 10 % de la menor cuantía de la entidad (Ley 1474, art. 94)."],
    ["¿Qué constituye el contrato en mínima cuantía?", "La comunicación de aceptación junto con la oferta."],
    ["¿Hasta cuándo se subsana un requisito que no otorga puntaje?", "Hasta el término de traslado del informe de evaluación."],
    ["¿Quién puede participar en una convocatoria limitada a mipymes?", "Mipymes y proponentes plurales integrados únicamente por mipymes."],
    ["¿La PGN está sometida a la Ley 80?", "Sí; el art. 2 la incluye entre las entidades estatales."]
  ]
},
{
  id:"m6l2", mod:6, num:"6.2", titulo:"Planeación del contrato de TI: necesidad, estudios previos, presupuesto, pliego y urgencia manifiesta",
  funcs:[9,1,12], horas:2.5,
  objetivo:"Estructurar una compra de seguridad desde la necesidad hasta el pliego: plan anual de adquisiciones, análisis del sector, estudios previos, riesgos, disponibilidad presupuestal y acuerdos marco; y saber qué cambia en una urgencia manifiesta.",
  explicacion:[
    "<b>La lógica de ingeniería.</b> La contratación pública es un proceso con fases: <b>planeación</b> (necesidad, estudios, presupuesto), <b>selección</b> (pliego, ofertas, evaluación, adjudicación), <b>contratación</b> (firma, garantías, registro presupuestal), <b>ejecución</b> (supervisión, pagos, modificaciones) y <b>liquidación</b>. La mayoría de los problemas de ejecución nacen de una mala planeación, por eso el operador pregunta tanto por esta etapa.",
    "[NORMA] <b>Plan Anual de Adquisiciones (PAA).</b> Cada entidad publica en SECOP su plan anual con los bienes y servicios que pretende adquirir; es una herramienta de planeación, no obliga a contratar lo que contiene, y se actualiza durante el año (Decreto 1082, art. 2.2.1.1.1.4.1 y ss.). Tu necesidad de renovar licencias o soporte debe estar en el PAA y alineada con el PETI.",
    "[NORMA] <b>Análisis del sector (Decreto 1082, art. 2.2.1.1.1.6.1).</b> Antes de definir requisitos se estudia el mercado desde las perspectivas legal, comercial, financiera, organizacional, técnica y de riesgo: quién vende, a qué precios, con qué condiciones, qué compraron otras entidades. Sirve para fijar requisitos habilitantes proporcionales y un presupuesto realista.",
    "[NORMA] <b>Estudios y documentos previos (Decreto 1082, art. 2.2.1.1.2.1.1).</b> Contienen como mínimo: la <b>necesidad</b> que se quiere satisfacer; el <b>objeto</b> con sus especificaciones y la identificación del contrato; la <b>modalidad de selección</b> y su justificación; el <b>valor estimado</b> y cómo se calculó; los <b>criterios para seleccionar</b> la oferta más favorable; el <b>análisis de riesgos</b> y la forma de mitigarlos; las <b>garantías</b> exigidas; y si el proceso está cubierto por un acuerdo comercial. Son la base del pliego: si el estudio previo es deficiente, el contrato hereda el defecto.",
    "<b>Especificaciones técnicas neutrales.</b> En TI se define el <b>qué</b> (rendimiento, funcionalidades, integración, soporte, niveles de servicio, transferencia de conocimiento, seguridad de la cadena de suministro) y no la marca. Exigir una marca o requisitos que solo cumple un fabricante sin justificación técnica restringe la competencia y vulnera la selección objetiva. Incluye requisitos de seguridad propios: cifrado, gestión de vulnerabilidades del proveedor, acuerdos de confidencialidad, tratamiento de datos personales y derecho a auditar.",
    "[NORMA] <b>Riesgos previsibles.</b> Los estudios previos tipifican, estiman y asignan los riesgos previsibles a la parte que mejor los puede controlar (matriz de riesgos según los manuales de CCE). En la licitación hay una audiencia de asignación de riesgos. Ejemplos en TI: tasa de cambio en equipos importados, retrasos de fabricante, obsolescencia del licenciamiento, incompatibilidad con la infraestructura actual.",
    "[NORMA] <b>Disponibilidad presupuestal.</b> No se abre un proceso sin el <b>certificado de disponibilidad presupuestal (CDP)</b> (Ley 80, art. 25, num. 6); el compromiso se respalda con el <b>registro presupuestal (RP)</b>, requisito para la ejecución (Ley 80, art. 41, modificado por la Ley 1150, art. 23). El Estatuto Orgánico del Presupuesto (Decreto 111 de 1996, art. 71) prohíbe contraer obligaciones sin respaldo presupuestal: por eso los <b>hechos cumplidos</b> (recibir bienes o servicios sin contrato ni registro) son irregulares y generan responsabilidad. Si una contratación compromete presupuesto de años siguientes, se requieren <b>vigencias futuras</b> aprobadas.",
    "[NORMA] <b>Pliego de condiciones.</b> El proyecto de pliego se publica para observaciones antes de la apertura: diez días hábiles en licitación y cinco en selección abreviada y concurso de méritos (Decreto 1082, art. 2.2.1.1.2.1.4; verifica el texto vigente). Las observaciones se responden de forma motivada, porque la publicidad y la contradicción son parte de la transparencia. Para algunos objetos existen <b>documentos tipo</b> obligatorios adoptados por CCE.",
    "[NORMA] <b>Acuerdos marco de precios (AMP) y la Tienda Virtual del Estado Colombiano (TVEC).</b> Un AMP es un contrato entre CCE y varios proveedores que fija condiciones; la entidad compra emitiendo una orden de compra. Son la vía natural para bienes de características técnicas uniformes. La Ley 1150 (art. 2, par. 5, modificado por la Ley 1955 de 2019, art. 41) permite que el reglamento haga obligatorio su uso para las entidades del Estatuto General, y la Corte Constitucional (sentencia C-138 de 2025) condicionó esa obligatoriedad al respeto de la autonomía constitucional de las entidades. La PGN, como organismo autónomo de control, puede usarlos; verifica en el reglamento vigente si un acuerdo específico le resulta obligatorio. [COMPLEMENTO] CCE ha estructurado acuerdos de TI como nube pública, software por catálogo, conectividad y equipos tecnológicos; consulta en la TVEC cuáles están vigentes.",
    "[NORMA] <b>Urgencia manifiesta (Ley 80, arts. 42 y 43).</b> Existe cuando la continuidad del servicio exige el suministro de bienes o la prestación de servicios de forma inmediata, o en situaciones de calamidad, desastre o hechos de fuerza mayor que impiden acudir a los procedimientos de selección. Se declara mediante <b>acto administrativo motivado</b>, que <b>hace las veces del acto de justificación</b> de la contratación directa, de modo que la entidad <b>no está obligada a elaborar estudios previos</b> (Decreto 1082, art. 2.2.1.2.1.4.2). Si la situación no permite firmar contrato escrito, puede prescindirse de él y aun del acuerdo sobre la remuneración, dejando constancia escrita de la autorización (Ley 80, art. 41). Inmediatamente después de celebrados, los contratos, el acto de declaratoria y sus antecedentes se envían al <b>ente de control fiscal</b>, que se pronuncia sobre los hechos que la originaron (art. 43).",
    "<b>Urgencia en tu mundo.</b> Un ataque de ransomware que deja sin servicio sistemas que soportan términos legales puede justificar contratar de inmediato servicios de respuesta a incidentes y recuperación. Un contrato de soporte que vence porque nadie lo planeó a tiempo <b>no</b> es urgencia manifiesta: la falta de planeación no se corrige con la urgencia y compromete la responsabilidad de quien la causó."
  ],
  marco:[
    { tag:"NORMA", ref:"Decreto 1082 de 2015, arts. 2.2.1.1.1.4.1 (PAA), 2.2.1.1.1.6.1 (análisis del sector), 2.2.1.1.2.1.1 (estudios previos), 2.2.1.1.2.1.4 (proyecto de pliego)", txt:"Planeación y documentos del proceso. Verifica los plazos en el texto vigente." },
    { tag:"NORMA", ref:"Ley 80 de 1993, arts. 25 num. 6, 41, 42 y 43", txt:"Disponibilidad presupuestal previa, perfeccionamiento y ejecución, urgencia manifiesta y su control." },
    { tag:"NORMA", ref:"Decreto 1082 de 2015, art. 2.2.1.2.1.4.2", txt:"El acto de urgencia hace las veces del acto de justificación; no se exigen estudios previos." },
    { tag:"NORMA", ref:"Decreto 111 de 1996, art. 71", txt:"Ningún compromiso sin certificado de disponibilidad y registro presupuestal." },
    { tag:"NORMA", ref:"Ley 1150 de 2007, art. 2 par. 5 (mod. Ley 1955 de 2019, art. 41); Corte Constitucional, C-138 de 2025", txt:"Obligatoriedad reglamentaria de los acuerdos marco, condicionada al respeto de la autonomía de las entidades." }
  ],
  definiciones:[
    ["CDP", "Certificado de disponibilidad presupuestal: garantiza que hay apropiación libre para el gasto antes de abrir el proceso."],
    ["Registro presupuestal", "Afecta definitivamente la apropiación y respalda el compromiso; es requisito de ejecución."],
    ["Hecho cumplido", "Obligación adquirida sin contrato ni respaldo presupuestal; está prohibido."],
    ["Acuerdo marco de precios", "Contrato de CCE con varios proveedores; la entidad compra con una orden de compra en la TVEC."],
    ["Urgencia manifiesta", "Situación que exige contratar de inmediato; se declara por acto motivado y permite contratación directa."],
    ["Vigencias futuras", "Autorización para comprometer presupuesto de años siguientes."]
  ],
  aplicacion:"Función 9: cuando redactes los estudios previos de un servicio de seguridad, define la necesidad con el riesgo que mitiga (vínculo con la matriz de riesgos y las brechas del PETI), especifica requisitos funcionales y niveles de servicio, incluye cláusulas de seguridad y confidencialidad y planea los tiempos para que el soporte no venza sin reemplazo. Función 1: la necesidad debe estar alineada con el plan estratégico y el PAA.",
  casos:[
    { t:"El soporte que vence", s:"El soporte del SIEM vence en dos semanas porque nadie inició el proceso; un funcionario propone declarar urgencia manifiesta.", r:"La falta de planeación no configura urgencia manifiesta. Se deben usar las modalidades ordinarias (o un acuerdo marco si existe) y documentar el riesgo; la omisión puede comprometer la responsabilidad de quien no planeó." },
    { t:"Ataque en curso", s:"Un ransomware cifró servidores que soportan términos disciplinarios y se requiere un equipo especializado de respuesta de inmediato.", r:"Puede declararse urgencia manifiesta por acto motivado, contratar directamente sin estudios previos y enviar inmediatamente contratos, acto y antecedentes al ente de control fiscal." },
    { t:"Pliego con marca", s:"El proyecto de pliego exige 'firewall de la marca X o superior' sin justificación técnica.", r:"Debe reformularse con requisitos funcionales y de desempeño verificables; exigir marca sin justificación restringe la pluralidad y la selección objetiva." }
  ],
  errores:[
    { a:"CDP", b:"Registro presupuestal", x:"El CDP se expide antes de abrir el proceso; el RP respalda el compromiso y se requiere para ejecutar." },
    { a:"Urgencia manifiesta", b:"Falta de planeación", x:"La urgencia nace de hechos imprevistos que exigen actuar ya; la mala planeación no la justifica." },
    { a:"Estudio previo", b:"Pliego de condiciones", x:"El estudio previo justifica y dimensiona la contratación; el pliego fija las reglas del proceso de selección." },
    { a:"Plan Anual de Adquisiciones", b:"Obligación de contratar", x:"El PAA es planeación; no obliga a adquirir lo que contiene." }
  ],
  resumen:[
    "Fases: planeación, selección, contratación, ejecución y liquidación.",
    "Estudios previos: necesidad, objeto, modalidad, valor, criterios, riesgos y garantías.",
    "CDP antes de abrir; registro presupuestal para ejecutar; prohibidos los hechos cumplidos.",
    "Especificaciones funcionales y neutrales, con requisitos de seguridad.",
    "Urgencia manifiesta: acto motivado, sin estudios previos, control fiscal inmediato; nunca para tapar la falta de planeación."
  ],
  diagrama:{ tipo:"flujo", titulo:"Ciclo del proceso contractual",
    pasos:[ {t:"Necesidad y PAA",d:"Alineada con el PETI"}, {t:"Análisis del sector",d:"Mercado y precios"}, {t:"Estudios previos",d:"Objeto, valor, riesgos"}, {t:"CDP",d:"Antes de abrir"}, {t:"Proyecto de pliego",d:"Observaciones"}, {t:"Selección",d:"Evaluación y adjudicación"}, {t:"Contrato, RP y garantía",d:"Perfeccionamiento y ejecución"}, {t:"Supervisión",d:"Seguimiento"}, {t:"Liquidación",d:"Balance final"} ] },
  flash:[
    ["¿Qué documento hace las veces de estudio previo en la urgencia manifiesta?", "El acto administrativo motivado que la declara."],
    ["¿A quién se envían los contratos celebrados por urgencia manifiesta?", "Al ente de control fiscal, inmediatamente después de celebrados (Ley 80, art. 43)."],
    ["¿Qué se requiere antes de abrir un proceso de selección?", "El certificado de disponibilidad presupuestal."],
    ["¿Qué es un hecho cumplido?", "Una obligación adquirida sin contrato ni respaldo presupuestal; está prohibida."],
    ["¿Dónde se compra con un acuerdo marco de precios?", "En la Tienda Virtual del Estado Colombiano, con una orden de compra."],
    ["¿Obliga el Plan Anual de Adquisiciones a contratar?", "No; es un instrumento de planeación que puede actualizarse."]
  ]
},
{
  id:"m6l3", mod:6, num:"6.3", titulo:"Ejecución: perfeccionamiento, garantías, supervisión e interventoría, modificaciones e incumplimiento",
  funcs:[9,8,13], horas:3,
  objetivo:"Actuar correctamente como supervisor de un contrato de TI: saber cuándo se perfecciona y cuándo se ejecuta, qué puede y qué no puede ordenar, cómo se modifica un contrato y qué procedimiento se sigue ante un incumplimiento.",
  explicacion:[
    "[NORMA] <b>Perfeccionamiento y ejecución (Ley 80, art. 41).</b> El contrato estatal se perfecciona cuando hay acuerdo sobre el objeto y la contraprestación y este se eleva a escrito. Para iniciar la ejecución se requiere la <b>aprobación de la garantía</b> y el <b>registro presupuestal</b>, y el contratista debe estar al día con la seguridad social. Por eso no se debe permitir que el proveedor empiece a instalar equipos antes de esos requisitos.",
    "[NORMA] <b>Garantías (Ley 1150, art. 7; Decreto 1082, arts. 2.2.1.2.3.1.1 y ss.).</b> Amparan el cumplimiento de las obligaciones. Clases: contrato de seguro (póliza), patrimonio autónomo y garantía bancaria. Amparos típicos: seriedad de la oferta, cumplimiento, pago de salarios y prestaciones, estabilidad y calidad de la obra, <b>calidad y correcto funcionamiento de los bienes</b>, calidad del servicio, y responsabilidad civil extracontractual. En contratación directa y en mínima cuantía la exigencia de garantías puede no ser obligatoria, según la justificación de la entidad.",
    "[NORMA] <b>Supervisión e interventoría (Ley 1474, art. 83).</b> Las entidades están obligadas a vigilar la correcta ejecución del objeto contratado. La <b>supervisión</b> la ejerce la propia entidad, por medio de sus funcionarios (o de contratistas de apoyo), cuando no se requieren conocimientos especializados. La <b>interventoría</b> la ejerce una persona natural o jurídica contratada para ello cuando el seguimiento exige conocimiento especializado en la materia o cuando la complejidad o extensión del contrato lo justifican. <b>Por regla general no concurren</b> sobre el mismo contrato; pero la entidad puede dividir la vigilancia: el interventor asume lo técnico y el supervisor lo demás (administrativo, financiero, jurídico), lo que debe quedar indicado en el contrato de interventoría.",
    "[NORMA] <b>Deberes del supervisor y del interventor (Ley 1474, art. 84).</b> Hacen seguimiento técnico, administrativo, financiero, contable y jurídico; pueden <b>solicitar informes, aclaraciones y explicaciones</b>; y están obligados a <b>informar a la entidad</b> los hechos que puedan constituir actos de corrupción, que pongan en riesgo el cumplimiento del contrato o cuando el incumplimiento se presente. No hacerlo es falta gravísima, y el supervisor o interventor responde solidariamente por los perjuicios cuando incumple esos deberes (arts. 82 y 84). Las instrucciones al contratista se dan por escrito y dentro de lo pactado: <b>el supervisor no puede modificar el contrato</b>, cambiar especificaciones, aprobar trabajos adicionales ni ampliar plazos; eso solo lo hacen las partes con un documento modificatorio firmado por el ordenador del gasto.",
    "[NORMA] <b>Modificaciones y adiciones.</b> Las partes pueden modificar el contrato cuando sea necesario para cumplir su objeto, con justificación técnica y respaldo presupuestal. Los contratos <b>no pueden adicionarse en más del 50 % de su valor inicial</b>, expresado en salarios mínimos legales mensuales (Ley 80, art. 40, parágrafo). Una prórroga de plazo no es una adición de valor, pero también debe justificarse y formalizarse antes del vencimiento.",
    "[NORMA] <b>Potestades excepcionales (Ley 80, arts. 14 a 18).</b> Para evitar la paralización o afectación grave del servicio, la entidad puede, mediante acto motivado: <b>interpretar</b> unilateralmente, <b>modificar</b> unilateralmente, <b>terminar</b> unilateralmente y declarar la <b>caducidad</b>. Esas cláusulas son obligatorias en ciertos contratos (obra, concesión, prestación de servicios públicos, explotación de monopolios) y facultativas en suministro y prestación de servicios. La <b>caducidad</b> (art. 18) procede ante un incumplimiento que afecte de manera grave y directa la ejecución y evidencie que puede conducir a su paralización: la entidad da por terminado el contrato, lo liquida en el estado en que se encuentre y la declaratoria es constitutiva del siniestro de incumplimiento; además genera inhabilidad para contratar.",
    "[NORMA] <b>Multas, cláusula penal e incumplimiento (Ley 1150, art. 17; Ley 1474, art. 86).</b> Las multas buscan <b>conminar</b> al contratista a cumplir; la cláusula penal pecuniaria tasa anticipadamente perjuicios. Ambas se imponen respetando el debido proceso, mediante <b>audiencia</b>: la entidad cita al contratista (y al garante) mencionando los hechos, las cláusulas posiblemente violadas y las consecuencias, con el <b>informe del supervisor o interventor</b> como soporte; en la audiencia el contratista presenta descargos y pruebas; la entidad decide por resolución motivada, contra la cual procede el <b>recurso de reposición</b>, que se resuelve en la misma audiencia. La entidad puede dar por terminado el procedimiento si cesa el incumplimiento.",
    "<b>Supervisar un contrato de seguridad.</b> Verifica entregables contra el anexo técnico (no contra lo que el proveedor diga), niveles de servicio con evidencia (tickets, tiempos de respuesta, reportes del SOC), transferencia de conocimiento, entrega de credenciales y documentación, cumplimiento de confidencialidad y del tratamiento de datos, y la seguridad social del personal. Cada pago debe soportarse en tu certificación de cumplimiento. Deja todo en el expediente del contrato y en SECOP."
  ],
  marco:[
    { tag:"NORMA", ref:"Ley 80 de 1993, arts. 14 a 18, 40 par. y 41", txt:"Potestades excepcionales, caducidad, límite de adiciones del 50 %, perfeccionamiento y requisitos de ejecución." },
    { tag:"NORMA", ref:"Ley 1150 de 2007, arts. 7 y 17", txt:"Garantías; multas y cláusula penal con debido proceso." },
    { tag:"NORMA", ref:"Ley 1474 de 2011, arts. 82 a 86", txt:"Responsabilidad, supervisión e interventoría, deberes de información y procedimiento de audiencia por incumplimiento." },
    { tag:"NORMA", ref:"Decreto 1082 de 2015, arts. 2.2.1.2.3.1.1 y ss.", txt:"Clases de garantías y amparos." }
  ],
  definiciones:[
    ["Supervisión", "Seguimiento del contrato por la propia entidad cuando no se requieren conocimientos especializados."],
    ["Interventoría", "Seguimiento contratado con un tercero cuando se requiere conocimiento especializado o por la complejidad del contrato."],
    ["Caducidad", "Terminación unilateral por incumplimiento grave que amenaza paralizar el contrato; es siniestro de incumplimiento."],
    ["Multa", "Sanción conminatoria para que el contratista cumpla."],
    ["Cláusula penal pecuniaria", "Tasación anticipada de los perjuicios por incumplimiento."],
    ["Modificatorio", "Documento firmado por las partes que cambia condiciones del contrato."]
  ],
  aplicacion:"Funciones 8 y 9: como asesor probablemente serás supervisor de contratos de seguridad (soporte de firewalls, SOC, licencias). Tu certificación soporta cada pago; tu informe soporta cualquier multa. Si detectas retrasos o riesgos, informa por escrito al ordenador del gasto: callar te hace responsable. Función 13: los incidentes atribuibles al proveedor y los incumplimientos de ANS se registran y se informan.",
  casos:[
    { t:"Trabajo adicional verbal", s:"El proveedor del SOC propone monitorear diez servidores adicionales y el supervisor le dice verbalmente que proceda, que luego se ajusta el contrato.", r:"El supervisor no puede modificar el contrato ni aprobar obligaciones adicionales. Se requiere un modificatorio firmado por el ordenador del gasto, con justificación y respaldo presupuestal, antes de ejecutar. De lo contrario se configura un hecho cumplido." },
    { t:"Retraso en la entrega", s:"El proveedor lleva cuarenta días de retraso en la entrega de los equipos y no responde los requerimientos.", r:"El supervisor documenta el incumplimiento en un informe y lo comunica a la entidad; la entidad cita a audiencia (Ley 1474, art. 86) al contratista y al garante para imponer la multa o declarar el incumplimiento con debido proceso." },
    { t:"Supervisor e interventor", s:"Un contrato de implantación de una plataforma compleja tiene interventoría técnica; el área quiere designar además un supervisor.", r:"Por regla general no concurren, pero la entidad puede dividir la vigilancia: lo técnico al interventor y lo administrativo, financiero y jurídico al supervisor, indicándolo en el contrato de interventoría." }
  ],
  errores:[
    { a:"Perfeccionamiento", b:"Ejecución", x:"Se perfecciona con el acuerdo escrito; se ejecuta tras aprobar la garantía y expedir el registro presupuestal." },
    { a:"Multa", b:"Cláusula penal", x:"La multa conmina a cumplir; la cláusula penal tasa perjuicios." },
    { a:"Supervisor", b:"Parte del contrato", x:"El supervisor vigila; no puede modificar condiciones, plazos ni valor." },
    { a:"Caducidad", b:"Terminación unilateral", x:"La caducidad es sanción por incumplimiento grave; la terminación unilateral obedece a causales del art. 17 (interés público, muerte o incapacidad del contratista, entre otras)." }
  ],
  resumen:[
    "Perfeccionamiento: acuerdo escrito. Ejecución: garantía aprobada + registro presupuestal.",
    "Supervisión (entidad) e interventoría (tercero especializado); por regla general no concurren, pero pueden dividirse.",
    "Supervisor: pide informes, informa riesgos y corrupción; no modifica el contrato.",
    "Adiciones: máximo 50 % del valor inicial en SMMLV.",
    "Multas e incumplimiento: audiencia del art. 86 de la Ley 1474 con informe del supervisor y recurso de reposición."
  ],
  diagrama:{ tipo:"flujo", titulo:"Audiencia por incumplimiento (Ley 1474, art. 86)",
    pasos:[ {t:"Informe del supervisor",d:"Hechos y evidencia"}, {t:"Citación",d:"Contratista y garante; cláusulas y consecuencias"}, {t:"Audiencia",d:"Exposición de la entidad"}, {t:"Descargos y pruebas",d:"Derecho de defensa"}, {t:"Resolución motivada",d:"Multa, cláusula penal o incumplimiento"}, {t:"Reposición",d:"Se resuelve en la misma audiencia"} ] },
  flash:[
    ["¿Qué se requiere para ejecutar un contrato estatal?", "Aprobación de la garantía y registro presupuestal."],
    ["¿Cuándo se contrata interventoría en lugar de supervisión?", "Cuando se requiere conocimiento especializado o la complejidad o extensión del contrato lo justifican."],
    ["¿Puede el supervisor aprobar trabajos adicionales?", "No; se requiere un modificatorio firmado por las partes."],
    ["¿Cuál es el límite de las adiciones?", "El 50 % del valor inicial, expresado en SMMLV."],
    ["¿Qué recurso procede contra la decisión de la audiencia del art. 86?", "El de reposición, resuelto en la misma audiencia."],
    ["¿Qué debe informar el supervisor?", "Hechos de posible corrupción, riesgos para el cumplimiento y el incumplimiento."]
  ]
},
{
  id:"m6l4", mod:6, num:"6.4", titulo:"Equilibrio económico y liquidación del contrato",
  funcs:[9], horas:2,
  objetivo:"Distinguir hecho del príncipe, hecho de la administración e imprevisión, y aplicar las reglas de liquidación: plazos, salvedades, liquidación unilateral y respaldo presupuestal de las obligaciones reconocidas.",
  explicacion:[
    "[NORMA] <b>Ecuación contractual (Ley 80, art. 27).</b> En los contratos estatales se mantiene la igualdad o equivalencia entre derechos y obligaciones surgidos al proponer o contratar. Si se rompe por causas no imputables a quien resulte afectado, las partes adoptan las medidas para restablecerla. El contratista tiene derecho a que se le restablezca el equilibrio (art. 5, num. 1) y la entidad tiene el deber de adoptar medidas para mantenerlo (art. 4, num. 8).",
    "[COMPLEMENTO] <b>Las tres causas que estudia la jurisprudencia del Consejo de Estado.</b> <b>Hecho de la administración (o ius variandi):</b> decisiones de la entidad <b>como parte contratante</b>, dentro del contrato: modificaciones unilaterales, órdenes que aumentan el alcance, incumplimientos o retardos de la propia entidad. <b>Hecho del príncipe:</b> un acto de carácter <b>general y abstracto</b> expedido por la <b>misma entidad contratante</b> en ejercicio de funciones distintas a las de contratante (por ejemplo, una regulación), imprevisible al contratar, que altera de forma anormal la ecuación. Si la medida general viene de otra autoridad, el caso se analiza como imprevisión. <b>Teoría de la imprevisión:</b> hechos extraordinarios, imprevisibles, ajenos a las partes y posteriores a la celebración, que hacen más onerosa la ejecución sin hacerla imposible (por ejemplo, una variación extraordinaria del precio de los insumos). En la imprevisión se reconoce el punto de no pérdida, no la utilidad esperada.",
    "<b>Riesgo previsible frente a imprevisible.</b> Lo que se tipificó y asignó en la matriz de riesgos no da lugar a restablecimiento: quien asumió el riesgo lo soporta. Por eso la matriz de riesgos de un contrato de equipos importados debe decir quién asume la tasa de cambio.",
    "[NORMA] <b>Liquidación (Ley 1150, art. 11; Ley 80, art. 60).</b> Es el balance final del contrato: qué se ejecutó, qué se pagó, qué se debe y los acuerdos, conciliaciones y transacciones a que lleguen las partes para declararse a paz y salvo. Procede en contratos de tracto sucesivo, en aquellos cuya ejecución se prolongue en el tiempo y en los demás que lo requieran. Plazos: <b>1)</b> de mutuo acuerdo (bilateral) dentro del plazo del pliego o del contrato, o en su defecto dentro de los <b>cuatro meses</b> siguientes al vencimiento del plazo de ejecución o a la terminación; <b>2)</b> si el contratista no se presenta o no hay acuerdo, la entidad liquida <b>unilateralmente</b> dentro de los <b>dos meses</b> siguientes; <b>3)</b> si no se liquidó, puede hacerse en cualquier tiempo dentro de los <b>dos años</b> siguientes, de mutuo acuerdo o unilateralmente. (Verifica el texto vigente del art. 11.)",
    "[NORMA] <b>Salvedades.</b> El contratista tiene derecho a dejar <b>salvedades</b> en la liquidación de mutuo acuerdo; en ese caso, la liquidación unilateral solo procede sobre los aspectos que no fueron objeto de acuerdo. <b>Regla clave del operador:</b> si el contratista firma la liquidación bilateral <b>sin salvedades</b>, se entiende que está a paz y salvo y, por regla general, no puede reclamar después por hechos de la ejecución. Las reclamaciones posteriores a una liquidación sin salvedades son, en principio, improcedentes.",
    "<b>Obligaciones reconocidas en la liquidación.</b> Si al liquidar aparecen actividades adicionales ejecutadas y necesarias, reconocerlas implica comprometer recursos: deben tener <b>disponibilidad y registro presupuestal antes</b> de suscribir el acta que las reconozca. Y si fueron ejecutadas sin contrato modificatorio, además hay que analizar la responsabilidad de quien las permitió (hecho cumplido).",
    "<b>Cierre del expediente.</b> Tras la liquidación y el vencimiento de las garantías posteriores (calidad, estabilidad), la entidad deja constancia del cierre del expediente del proceso (Decreto 1082). En contratos de TI, antes de liquidar verifica la devolución o destrucción segura de información, la revocación de accesos del proveedor y la entrega de documentación y licencias."
  ],
  marco:[
    { tag:"NORMA", ref:"Ley 80 de 1993, arts. 4 num. 8, 5 num. 1, 27 y 60", txt:"Equilibrio económico y liquidación." },
    { tag:"NORMA", ref:"Ley 1150 de 2007, art. 11", txt:"Plazos de liquidación bilateral (4 meses), unilateral (2 meses) y en cualquier tiempo (2 años); salvedades." },
    { tag:"COMPLEMENTO", ref:"Jurisprudencia del Consejo de Estado, Sección Tercera", txt:"Hecho del príncipe, hecho de la administración e imprevisión. No se cita una sentencia específica." },
    { tag:"NORMA", ref:"Decreto 111 de 1996, art. 71", txt:"Respaldo presupuestal previo de todo compromiso." }
  ],
  definiciones:[
    ["Ecuación contractual", "Equivalencia entre derechos y obligaciones fijada al proponer o contratar."],
    ["Hecho del príncipe", "Acto general de la propia entidad contratante, ajeno a su rol de contratante, que altera el equilibrio."],
    ["Hecho de la administración", "Actuación de la entidad como contratante que altera el equilibrio."],
    ["Imprevisión", "Hecho extraordinario, imprevisible y ajeno a las partes que hace más onerosa la ejecución."],
    ["Liquidación bilateral", "Balance final de mutuo acuerdo; admite salvedades."],
    ["Salvedad", "Reserva del contratista en la liquidación sobre aspectos no acordados."]
  ],
  aplicacion:"Función 9: al cerrar un contrato de seguridad que supervisaste, prepararás el informe final para la liquidación. Verifica que todo lo reconocido tenga respaldo presupuestal, que los accesos del proveedor se revoquen y que la información se devuelva o destruya de forma segura antes de firmar el paz y salvo.",
  casos:[
    { t:"Reclamación tardía", s:"El contratista firmó la liquidación bilateral sin salvedades y un mes después reclama mayores costos de la ejecución.", r:"En principio la reclamación es improcedente: al no dejar salvedades se declaró a paz y salvo sobre lo liquidado." },
    { t:"Actividades adicionales", s:"Al liquidar, el supervisor certifica soporte adicional que fue indispensable y no estaba en el contrato.", r:"Antes de suscribir el acta que reconozca esa obligación deben expedirse la disponibilidad y el registro presupuestal; además se revisa la responsabilidad por haberlo ejecutado sin modificatorio." },
    { t:"Nueva regulación", s:"La propia entidad contratante expide una resolución general, ajena al contrato, que encarece de forma anormal e imprevisible la ejecución.", r:"Es hecho del príncipe: acto general de la misma entidad, en ejercicio de funciones distintas a las de contratante, que rompe el equilibrio. Procede el restablecimiento." }
  ],
  errores:[
    { a:"Hecho del príncipe", b:"Hecho de la administración", x:"El primero es un acto general ajeno al rol de contratante; el segundo, una decisión de la entidad como parte del contrato." },
    { a:"Imprevisión", b:"Riesgo previsible asignado", x:"Lo asignado en la matriz lo soporta quien lo asumió; la imprevisión cubre lo extraordinario e imprevisible." },
    { a:"Liquidación unilateral", b:"Liquidación sin salvedades", x:"La unilateral la hace la entidad cuando no hay acuerdo; si hubo acuerdo con salvedades, la unilateral solo cubre lo no acordado." }
  ],
  resumen:[
    "Ecuación contractual (art. 27): se restablece si se rompe por causa no imputable al afectado.",
    "Hecho de la administración (como contratante), hecho del príncipe (acto general de la misma entidad) e imprevisión (hecho extraordinario ajeno).",
    "Liquidación: bilateral en 4 meses, unilateral en 2 meses, en cualquier tiempo dentro de 2 años.",
    "Sin salvedades no hay reclamación posterior; con salvedades, la unilateral cubre solo lo no acordado.",
    "Obligaciones reconocidas al liquidar: CDP y RP antes del acta."
  ],
  diagrama:{ tipo:"tabla", titulo:"Causas de ruptura del equilibrio",
    cols:["Figura","Origen","Ejemplo en TI"],
    filas:[
      ["Hecho de la administración","La entidad como contratante","Orden de ampliar el alcance del despliegue sin ajustar el valor"],
      ["Hecho del príncipe","Acto general de la misma entidad, ajeno al contrato","Resolución general de la entidad que impone una carga nueva e imprevisible"],
      ["Imprevisión","Hecho extraordinario ajeno a las partes","Escasez mundial extraordinaria de componentes que dispara precios"],
      ["Riesgo asignado","Previsto en la matriz","Tasa de cambio asumida por el contratista: no hay restablecimiento"]
    ] },
  flash:[
    ["¿Qué artículo de la Ley 80 consagra la ecuación contractual?", "El artículo 27."],
    ["¿Plazo de la liquidación bilateral si el contrato no lo fija?", "Cuatro meses siguientes al vencimiento del plazo de ejecución o a la terminación."],
    ["¿Plazo de la liquidación unilateral?", "Dos meses siguientes al vencimiento del plazo de la bilateral."],
    ["¿Qué pasa si el contratista firma la liquidación sin salvedades?", "Se entiende a paz y salvo; en principio no puede reclamar después."],
    ["¿Qué diferencia el hecho del príncipe del hecho de la administración?", "El príncipe es un acto general de la propia entidad ajeno a su rol de contratante; la administración actúa como parte."]
  ]
},
{
  id:"m6l5", mod:6, num:"6.5", titulo:"Proyectos e indicadores: marco lógico, MGA, evaluación financiera y medición de seguridad",
  funcs:[1,12,13], horas:2.5,
  objetivo:"Formular un proyecto de seguridad con la lógica del DNP (árbol de problemas, marco lógico, cadena de valor), evaluarlo con VPN, TIR y costo total de propiedad, y medirlo con fichas de indicadores, KPI, KRI e ISO/IEC 27004.",
  explicacion:[
    "[NORMA] <b>Proyectos de inversión pública.</b> En Colombia los proyectos de inversión se formulan con la <b>Metodología General Ajustada (MGA)</b> del Departamento Nacional de Planeación (DNP) y se registran en el banco de proyectos. La MGA recorre cuatro módulos: <b>identificación</b> (problema, causas, efectos, participantes, población, objetivos, alternativas), <b>preparación</b> (estudio de necesidades, análisis técnico, cadena de valor, riesgos, costos y beneficios), <b>evaluación</b> (financiera, económica, de costo-eficiencia) y <b>programación</b> (indicadores, fuentes de financiación). Verifica la versión vigente en el sitio del DNP.",
    "<b>Marco lógico paso a paso.</b> <b>1. Árbol de problemas:</b> el problema central en el tronco, las causas en las raíces y los efectos en las ramas. Ejemplo: 'alta exposición de los sistemas misionales a incidentes de ciberseguridad'; causas: parches tardíos, ausencia de monitoreo 24/7, cuentas privilegiadas sin control; efectos: interrupción de términos, fuga de datos personales. <b>2. Árbol de objetivos:</b> se convierte cada causa en un medio y cada efecto en un fin. <b>3. Alternativas:</b> combinaciones de medios para comparar. <b>4. Matriz de marco lógico:</b> filas de <b>fin</b> (impacto al que contribuye), <b>propósito</b> u objetivo general, <b>componentes</b> o productos y <b>actividades</b>; columnas de resumen narrativo, <b>indicadores</b>, <b>medios de verificación</b> y <b>supuestos</b> (condiciones externas que deben darse).",
    "<b>Cadena de valor.</b> Insumos → actividades → <b>productos</b> (bienes y servicios entregados, por ejemplo, 'servicio de monitoreo de seguridad implementado') → <b>resultados</b> (cambios en la población o la entidad, por ejemplo, 'reducción del tiempo de detección') → <b>impactos</b> (efectos de largo plazo). Los indicadores de producto miden lo entregado; los de resultado, el cambio logrado. Un error común es reportar actividades ('se hicieron diez reuniones') como si fueran resultados.",
    "<b>Evaluación financiera.</b> <b>Valor presente neto (VPN):</b> suma de los flujos netos futuros traídos a valor presente con una tasa de descuento, menos la inversión inicial; si es mayor que cero, el proyecto genera valor a esa tasa. <b>Tasa interna de retorno (TIR):</b> la tasa que hace el VPN igual a cero; el proyecto es atractivo si la TIR supera la tasa de descuento. <b>Relación beneficio/costo:</b> beneficios descontados sobre costos descontados; aceptable si es mayor que 1. <b>Costo total de propiedad (TCO):</b> adquisición + implementación + licencias y soporte + operación (personal, energía, nube) + capacitación + retiro o migración, durante toda la vida útil. Dos soluciones de seguridad no se comparan por el precio de compra sino por el TCO. En seguridad, el beneficio suele estimarse como reducción de la pérdida esperada (probabilidad por impacto) frente al costo del control.",
    "[MANUAL] <b>Ficha técnica del indicador.</b> Siguiendo las guías de Función Pública para indicadores, una ficha completa tiene: nombre, objetivo, <b>fórmula</b>, unidad de medida, tipo (eficacia, eficiencia, efectividad), <b>fuente de datos</b>, frecuencia de medición, <b>línea base</b>, <b>meta</b>, responsable de medir y de analizar, y umbrales de alerta. <b>Eficacia:</b> grado de logro de metas. <b>Eficiencia:</b> relación entre resultados y recursos usados. <b>Efectividad:</b> impacto en la solución del problema. Un buen indicador es específico, medible, alcanzable, relevante y acotado en el tiempo.",
    "<b>KPI y KRI.</b> El <b>KPI</b> (indicador clave de desempeño) mide si se logran los objetivos, por ejemplo, el porcentaje de vulnerabilidades críticas cerradas en el ANS. El <b>KRI</b> (indicador clave de riesgo) anticipa el aumento de la exposición al riesgo, con umbrales que disparan acciones, por ejemplo, el número de cuentas privilegiadas sin MFA o el porcentaje de activos sin soporte del fabricante. El KPI mira el desempeño; el KRI, la alerta temprana.",
    "[ESTÁNDAR] <b>ISO/IEC 27004:2016.</b> Da orientación para cumplir la cláusula 9.1 de ISO/IEC 27001 (seguimiento, medición, análisis y evaluación). Distingue <b>medidas de desempeño</b> (si los procesos y controles se ejecutan como se planeó) y <b>medidas de eficacia</b> (si logran el efecto buscado sobre la seguridad). Para cada medida define qué se mide, el método, quién mide, cuándo, quién analiza y a quién se comunica. Ejemplos: porcentaje de personal capacitado (desempeño) frente a tasa de clic en simulaciones de phishing (eficacia).",
    "<b>Conexión con la PGN.</b> Los proyectos de la Oficina de Tecnología se alinean con el PEI 2025-2028 y el PETI; las brechas de seguridad del PETI se cierran con proyectos que requieren contratación (lección 6.2) y se miden con indicadores que reportas (función 13)."
  ],
  marco:[
    { tag:"COMPLEMENTO", ref:"DNP, Metodología General Ajustada (MGA) y guías de cadena de valor", txt:"Metodología oficial para formular proyectos de inversión pública. Verifica la versión vigente." },
    { tag:"COMPLEMENTO", ref:"Función Pública, guía para la construcción y análisis de indicadores de gestión", txt:"Ficha técnica, eficacia, eficiencia y efectividad. Verifica la versión vigente." },
    { tag:"ESTÁNDAR", ref:"ISO/IEC 27004:2016", txt:"Seguimiento, medición, análisis y evaluación de la seguridad de la información (apoya la cláusula 9.1 de ISO/IEC 27001)." }
  ],
  definiciones:[
    ["Árbol de problemas", "Representación del problema central con sus causas y efectos."],
    ["Matriz de marco lógico", "Fin, propósito, componentes y actividades con indicadores, medios de verificación y supuestos."],
    ["VPN", "Valor presente de los flujos netos menos la inversión; positivo indica que el proyecto crea valor."],
    ["TIR", "Tasa de descuento que hace el VPN igual a cero."],
    ["TCO", "Costo total de propiedad durante toda la vida útil de la solución."],
    ["KRI", "Indicador que anticipa el aumento de la exposición al riesgo."],
    ["Línea base", "Valor del indicador al inicio, contra el que se mide el avance."]
  ],
  aplicacion:"Funciones 1, 12 y 13: liderarás proyectos de seguridad. Formúlalos con árbol de problemas y marco lógico, justifica la alternativa con el TCO y la reducción de riesgo, y define desde el inicio indicadores de producto, resultado y riesgo con línea base y meta. Esos indicadores alimentan los informes que presentas y el seguimiento del SGSI.",
  casos:[
    { t:"Comparar dos soluciones", s:"Una solución de EDR cuesta menos en licencias pero exige dos analistas adicionales; otra cuesta más pero incluye el servicio gestionado.", r:"Se comparan por costo total de propiedad durante la vida útil (licencias, personal, operación, capacitación) y por el riesgo que reducen, no por el precio de compra." },
    { t:"Indicador mal formulado", s:"El indicador del proyecto es 'número de reuniones del comité de seguridad'.", r:"Mide actividad, no resultado. Debe reformularse hacia el cambio buscado, por ejemplo, el tiempo medio de detección o el porcentaje de vulnerabilidades críticas cerradas en plazo, con línea base y meta." }
  ],
  errores:[
    { a:"Producto", b:"Resultado", x:"El producto es lo entregado; el resultado, el cambio que produce." },
    { a:"KPI", b:"KRI", x:"El KPI mide el logro; el KRI alerta sobre el aumento del riesgo." },
    { a:"Medida de desempeño", b:"Medida de eficacia", x:"Desempeño: el control se ejecuta; eficacia: el control logra el efecto (ISO/IEC 27004)." },
    { a:"VPN", b:"TIR", x:"El VPN es un valor monetario a una tasa dada; la TIR es la tasa que anula el VPN." }
  ],
  resumen:[
    "MGA del DNP: identificación, preparación, evaluación y programación.",
    "Árbol de problemas → árbol de objetivos → alternativas → matriz de marco lógico.",
    "Cadena de valor: insumos, actividades, productos, resultados e impactos.",
    "VPN > 0, TIR > tasa de descuento, B/C > 1; comparar por TCO.",
    "Ficha de indicador con fórmula, fuente, línea base y meta; KPI frente a KRI; ISO/IEC 27004: desempeño y eficacia."
  ],
  diagrama:{ tipo:"flujo", titulo:"Cadena de valor de un proyecto de seguridad",
    pasos:[ {t:"Insumos",d:"Presupuesto, personal, licencias"}, {t:"Actividades",d:"Contratar, desplegar, configurar"}, {t:"Productos",d:"Servicio de monitoreo implementado"}, {t:"Resultados",d:"Menor tiempo de detección"}, {t:"Impactos",d:"Continuidad de la función misional"} ] },
  flash:[
    ["¿Qué metodología usa el DNP para formular proyectos de inversión?", "La Metodología General Ajustada (MGA)."],
    ["¿Qué columnas tiene la matriz de marco lógico?", "Resumen narrativo, indicadores, medios de verificación y supuestos."],
    ["¿Cuándo es atractivo un proyecto según la TIR?", "Cuando la TIR supera la tasa de descuento."],
    ["¿Qué incluye el TCO?", "Adquisición, implementación, licencias, soporte, operación, capacitación y retiro."],
    ["¿Qué mide un KRI?", "El aumento de la exposición al riesgo, como alerta temprana."],
    ["¿Qué dos tipos de medidas distingue ISO/IEC 27004?", "Medidas de desempeño y medidas de eficacia."]
  ]
}
);
