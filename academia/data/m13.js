/* MÓDULO 13 — COMPETENCIAS COMPORTAMENTALES (20 % del puntaje).
   Fuente: Diccionario de Competencias Comportamentales de la PGN (archivo aportado, versión 5-jul-2012)
   y Convocatoria 51-2026 (competencias y niveles del cargo). */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.competenciasDic = [
  { nombre:"Responsabilidad con la organización", nivel:"B", tipo:"Transversal",
    def:"Capacidad para asumir con compromiso los objetivos de la Procuraduría General de la Nación o aquellos que le son asignados.",
    niveles:{A:"Supera las expectativas de sus usuarios internos y externos.",B:"Contribuye al desarrollo de los objetivos de la Entidad y propone estrategias de mejoramiento continuo.",C:"Se enfoca al cumplimiento de sus actividades y a la solución de problemas o necesidades de la entidad.",D:"Cumple con las tareas que le son asignadas."},
    conductas:["Enfoca su actividad hacia el cumplimiento de los objetivos de la institución.","Busca permanentemente la mejora de los procesos institucionales."] },
  { nombre:"Organización del trabajo", nombreDic:"Organización en el trabajo", nivel:"B", tipo:"Transversal",
    def:"Capacidad para realizar actividades siguiendo procesos, procedimientos, estándares o criterios establecidos o adoptados.",
    niveles:{A:"Planea, en escenarios de largo plazo, la realización de programas o eventos con base en objetivos y metas.",B:"Programa, en escenarios de mediano plazo, la realización ordenada de eventos o actividades con base en disponibilidad de recursos y tiempo.",C:"Coordina y hace seguimiento a las actividades o tareas propias o de otros a la luz de estándares o indicadores.",D:"Ejecuta sus actividades laborales según parámetros de eficiencia establecidos por la entidad."},
    conductas:["Programa las metas estratégicas de su área o de su equipo.","Proyecta situaciones y escenarios futuros con aciertos."] },
  { nombre:"Investigación", nivel:"B", tipo:"Por perfil",
    def:"Capacidad para buscar información relevante y pertinente para analizarla y evaluarla con dominio técnico y experticia.",
    niveles:{A:"Diseña y ejecuta estrategias para promover la investigación en asuntos de interés para la PGN.",B:"Diseña y realiza estudios conjuntamente para facilitar el funcionamiento de la entidad y para proponer planes y programas de mejoramiento institucional.",C:"Apoya metodológica y conceptualmente investigaciones que contribuyan al cumplimiento de los objetivos y funciones de la entidad.",D:"Prepara las condiciones que posibilitan la recolección y análisis de los datos necesarios."},
    conductas:["Incorpora elementos en la búsqueda de métodos aplicables a la investigación.","Realiza alianzas con instituciones educativas reconocidas, para desarrollar nuevos modelos de investigación."] },
  { nombre:"Pensamiento conceptual", nivel:"A", tipo:"Por perfil",
    def:"Capacidad de entender una situación o un problema a partir de los elementos que la conforman.",
    niveles:{A:"Explica problemas de alta complejidad y formula directrices para atenderlos.",B:"Conceptúa sobre situaciones o problemas constituidos por elementos heterogéneos.",C:"Conceptúa sobre problemas o situaciones constituidos por elementos homogéneos.",D:"Comprende problemas de baja complejidad necesarios para cumplir con sus funciones."},
    conductas:["Aclara situaciones o problemas que requieren una rigurosidad técnica y conceptual.","Genera lineamientos claros y precisos que permiten entender situaciones o problemas específicos."] },
  { nombre:"Orientación a resultados", nivel:"A", tipo:"Por perfil",
    def:"Capacidad de lograr las metas propuestas alineadas con la estrategia corporativa o con la misión de la entidad.",
    niveles:{A:"Establece, alcanza y supera los resultados esperados de metas desafiantes en la entidad.",B:"Alcanza y supera las metas propuestas para la dependencia.",C:"Realiza y supera las metas propuestas para cumplir las labores de su grupo de trabajo.",D:"Alcanza las metas en desarrollo de sus funciones."},
    conductas:["Fija metas que trasciendan los propósitos actuales.","Compromete recursos y tiempos para mejorar las metas establecidas."] },
  { nombre:"Cumplimiento de parámetros de trabajo", nivel:"B", tipo:"Por perfil",
    def:"Capacidad para aplicar en sus labores la normatividad interna o externa.",
    niveles:{A:"Aplica políticas con el fin de asegurar el logro de la misión de la entidad.",B:"Aplica criterios con el fin de desempeñarse dentro de procesos organizacionales.",C:"Aplica directrices para conseguir objetivos de su dependencia.",D:"Aplica instrucciones detalladas para realizar tareas operativas de naturaleza focalizada."},
    conductas:["Sigue las reglas y los lineamientos establecidos para el desempeño dentro de diferentes procesos organizacionales.","Define objetivos para su equipo de trabajo alineados con procedimientos definidos."] },
  { nombre:"Creatividad e innovación", nivel:"C", tipo:"Por perfil",
    def:"Capacidad para descubrir, inventar y proponer nuevas ideas o ideas originales aplicables en la organización.",
    niveles:{A:"Inventa y propone reformas innovadoras y origina nuevas oportunidades de mejora para la entidad.",B:"Crea nuevos métodos para mejorar los procesos de la dependencia.",C:"Diseña nuevos procedimientos para realizar sus funciones.",D:"Desarrolla herramientas para realizar su trabajo."},
    conductas:["Crea nuevas formas de trabajo a partir del perfeccionamiento o adaptación de las mejores prácticas de trabajo conocidas.","Pone a prueba los nuevos procedimientos que surjan del proceso de perfeccionamiento de las prácticas en el trabajo."] }
];

PGN.lecciones.push(
{
  id:"m13l1", mod:13, num:"13.1", titulo:"Las 7 competencias de tu cargo según el Diccionario de la PGN",
  funcs:[1,2,11,12], horas:2,
  objetivo:"Conocer la definición, el nivel exigido y las conductas observables de cada competencia de tu cargo, y saber qué conducta distingue tu nivel del inmediatamente inferior.",
  explicacion:[
    "[MANUAL] La convocatoria 51-2026 exige siete competencias: dos transversales (Responsabilidad con la organización B y Organización del trabajo B) y cinco por perfil (Investigación B, Pensamiento conceptual A, Orientación a resultados A, Cumplimiento de parámetros de trabajo B y Creatividad e innovación C). Remite al Diccionario de Competencias Comportamentales de la entidad.",
    "<b>Cómo lee el Diccionario los niveles.</b> Cada competencia tiene cuatro niveles en orden decreciente: A es el mayor y D el menor. Cada nivel trae dos conductas asociadas. Para la prueba, lo útil es el verbo: en <b>A</b> se formulan directrices, se fijan metas que trascienden y se resuelven problemas de alta complejidad; en <b>B</b> se proponen estrategias, se programan actividades a mediano plazo y se aplican criterios dentro de los procesos; en <b>C</b> se coordina, se hace seguimiento y se diseñan procedimientos propios; en <b>D</b> se ejecuta y se cumple.",
    "<b>Tus dos competencias de nivel A</b> son Pensamiento conceptual y Orientación a resultados. En situaciones de prueba, la conducta esperada de un asesor nivel A es: aclarar el problema completo a partir de sus elementos, generar lineamientos claros para atenderlo, fijar metas que superan lo actual y comprometer recursos para lograrlas. Las opciones que solo cumplen la tarea o la escalan sin análisis corresponden a niveles inferiores.",
    "<b>Tus competencias de nivel B</b> piden contribuir a los objetivos y proponer mejoras (Responsabilidad), programar con recursos y tiempo (Organización), hacer estudios conjuntos para proponer mejoramiento (Investigación) y aplicar criterios dentro de los procesos (Cumplimiento de parámetros). <b>Creatividad e innovación en C</b> pide diseñar nuevos procedimientos para tus funciones, adaptando buenas prácticas y probándolos.",
    "[COMPLEMENTO] <b>Diferencia de nombre.</b> La convocatoria dice 'Organización del trabajo' y el Diccionario, 'Organización en el trabajo'. Es la misma competencia. El Diccionario aportado tiene fecha de 2012: verifica en la página de la PGN si hay una versión posterior antes de la prueba."
  ],
  marco:[
    { tag:"MANUAL", ref:"Convocatoria 51-2026, numeral 6", txt:"Competencias comportamentales transversales y por perfil, con su nivel." },
    { tag:"MANUAL", ref:"Diccionario de Competencias Comportamentales de la PGN (archivo aportado, 5-jul-2012)", txt:"Definiciones, niveles A a D y conductas asociadas." },
    { tag:"MANUAL", ref:"Resolución 076 de 2026, art. 20", txt:"Prueba escrita clasificatoria, 20 % del puntaje; se publica solo a quien supere conocimientos." }
  ],
  definiciones: PGN.competenciasDic.map(c=>[c.nombre+" ("+c.nivel+")", c.def]),
  aplicacion:"En la Oficina de Tecnología estas competencias se ven en conductas concretas: Pensamiento conceptual A cuando conviertes un incidente complejo en lineamientos claros para la dirección; Orientación a resultados A cuando fijas metas de madurez de seguridad que superan el cumplimiento mínimo del MSPI; Cumplimiento de parámetros B cuando aplicas la política de seguridad y el procedimiento de cambios aunque haya presión por saltarlos; Creatividad C cuando diseñas un procedimiento propio, lo pruebas y lo ajustas.",
  casos:[
    { t:"Nivel A frente a nivel B", s:"Dos asesores reciben el mismo informe de vulnerabilidades. El primero lo resume y propone priorizar por CVSS. El segundo explica las causas comunes de los hallazgos y emite lineamientos de configuración segura para todas las dependencias.", r:"El segundo muestra Pensamiento conceptual A: explica un problema complejo a partir de sus elementos y formula directrices. El primero conceptúa sobre la situación (nivel B o C)." }
  ],
  errores:[
    { a:"Nivel A", b:"Nivel D", x:"A es el mayor nivel. Los niveles van en orden decreciente de A a D." },
    { a:"Cumplir la tarea", b:"Proponer mejora", x:"Cumplir corresponde a niveles C o D; proponer estrategias de mejoramiento es nivel B de Responsabilidad con la organización." }
  ],
  resumen:[
    "7 competencias: 2 transversales y 5 por perfil.",
    "Nivel A en Pensamiento conceptual y Orientación a resultados.",
    "Nivel B en Responsabilidad, Organización, Investigación y Cumplimiento de parámetros; C en Creatividad.",
    "A = directrices y metas que trascienden; B = proponer y programar; C = coordinar y diseñar procedimientos; D = ejecutar."
  ],
  diagrama:{ tipo:"tabla", titulo:"Competencias del cargo, nivel exigido y conducta clave",
    cols:["Competencia","Nivel","Qué se espera en tu nivel"],
    filas: PGN.competenciasDic.map(c=>[c.nombre, c.nivel, c.niveles[c.nivel]]) },
  flash: PGN.competenciasDic.map(c=>["¿Qué nivel exige tu cargo en "+c.nombre+" y qué significa?", c.nivel+": "+c.niveles[c.nivel]])
},
{
  id:"m13l2", mod:13, num:"13.2", titulo:"Juicio situacional: cómo se califica y cómo pensar la mejor opción",
  funcs:[11,12,14], horas:1.5,
  objetivo:"Entender el formato probable de la prueba comportamental del operador y aplicar criterios consistentes para elegir la opción de mayor ajuste.",
  explicacion:[
    "[COMPLEMENTO] <b>Formato observado.</b> En el concurso de la Contraloría 2024-2026, operado por la misma Universidad de Antioquia, la prueba comportamental tuvo 40 preguntas con tres opciones; cada opción valía 3, 2 o 1 punto según su ajuste a la competencia. No hay una única respuesta correcta: hay una mejor, una aceptable y una débil. La PGN no ha publicado aún la guía de su prueba escrita, así que este formato es la mejor referencia disponible, no una regla confirmada.",
    "<b>Patrones de la opción de 3 puntos</b> (deducidos de las claves publicadas de ese examen): 1) asume la responsabilidad y actúa con transparencia, incluso cuando el error es propio; 2) actúa por el canal institucional competente, no por atajos ni ocultando; 3) analiza la situación completa antes de actuar, y luego propone una estrategia; 4) involucra al equipo y deja capacidad instalada (explica, documenta, crea guías); 5) concilia posiciones integrando aportes; 6) se adapta y asegura la continuidad (por ejemplo, respalda la información) en lugar de solo repetir el trabajo.",
    "<b>Patrones de la opción de 2 puntos:</b> hace lo correcto pero de forma parcial o pasiva: informa al jefe para que él decida, remite sin hacer seguimiento, se ocupa solo de su parte, o consulta la norma sin actuar.",
    "<b>Patrones de la opción de 1 punto:</b> evita el problema, lo deja pasar, se limita a quejarse o esperar, decide de forma unilateral sin análisis, o antepone la comodidad o la relación personal a la regla.",
    "<b>Cómo leer cada pregunta:</b> identifica qué competencia evalúa (resultados, parámetros, conceptual, investigación, organización, creatividad, responsabilidad); pregúntate qué haría un asesor del nivel exigido; descarta primero la opción pasiva o antiética; entre las dos restantes, elige la que analiza, propone y vincula a otros con seguimiento.",
    "<b>Cuidado con la sobreactuación.</b> La mejor opción no es la más drástica: suspender todo, denunciar sin verificar o rehacer el sistema completo suele puntuar bajo. La conducta esperada es proporcionada y dentro de las competencias del cargo."
  ],
  marco:[
    { tag:"MANUAL", ref:"Resolución 076 de 2026, arts. 18 y 20", txt:"Prueba comportamental escrita y clasificatoria, 20 %." },
    { tag:"COMPLEMENTO", ref:"Cuadernillo CGR-PRO-124 (concurso CGR 2024-2026, Universidad de Antioquia)", txt:"Referencia de formato: 40 ítems, opciones A-C con 3, 2 y 1 punto. No es el formato oficial de la PGN." }
  ],
  definiciones:[
    ["Juicio situacional", "Pregunta que presenta una situación laboral y pide elegir la conducta más adecuada."],
    ["Ajuste alto / medio / bajo", "Grado en que la conducta corresponde a la competencia evaluada; en la referencia valía 3, 2 y 1 punto."]
  ],
  aplicacion:"Como tu prueba de competencias solo se califica si superas la de conocimientos, su papel es sumar en la lista de elegibles: 20 % del total. Con un 90 % de ajuste aportas 18 puntos; con 70 %, 14. Esa diferencia de 4 puntos puede definir tu posición entre los 3 cargos.",
  casos:[
    { t:"El error propio", s:"Descubres que un informe de indicadores que enviaste la semana pasada a la dirección tenía un error de cálculo que tú cometiste.", r:"3 puntos: informar de inmediato el error, entregar el dato correcto y explicar el ajuste del procedimiento para que no se repita. 2 puntos: corregirlo en la próxima entrega. 1 punto: esperar a ver si alguien lo nota." }
  ],
  errores:[
    { a:"Informar al jefe", b:"Analizar, proponer y actuar", x:"Informar al jefe suele valer 2 puntos; la opción de 3 analiza y propone una solución, con seguimiento." },
    { a:"Actuar con firmeza", b:"Sobreactuar", x:"Suspender todo o tomar medidas drásticas sin análisis suele puntuar bajo." }
  ],
  resumen:[
    "Referencia: 40 ítems, 3 opciones con 3, 2 y 1 punto.",
    "3 puntos: responsabilidad, canal institucional, análisis completo, propuesta, equipo y seguimiento.",
    "2 puntos: correcto pero parcial o pasivo.",
    "1 punto: evitar, dejar pasar, unilateral o antiético."
  ],
  diagrama:{ tipo:"flujo", titulo:"Ruta para elegir la opción de mayor ajuste",
    pasos:[ {t:"Identifica la competencia",d:"¿Qué conducta evalúa?"}, {t:"Ubica el nivel",d:"A, B o C según tu cargo"}, {t:"Descarta",d:"La opción pasiva o antiética"}, {t:"Compara",d:"¿Cuál analiza, propone y vincula al equipo?"}, {t:"Verifica proporción",d:"Sin sobreactuar"} ] },
  flash:[
    ["¿Cuántos puntos valía cada opción en la prueba comportamental de referencia?", "3, 2 o 1 punto según el ajuste."],
    ["¿Qué caracteriza la opción de 2 puntos?", "Hace lo correcto pero de forma parcial o pasiva, por ejemplo, solo informar al jefe."],
    ["¿Qué caracteriza la opción de 3 puntos?", "Asume, analiza la situación completa, propone una solución, vincula al equipo y hace seguimiento por el canal institucional."]
  ]
}
);

/* Banco de juicio situacional (original, no oficial). p = puntos de cada opción en el orden escrito. */
PGN.sjt = PGN.sjt || [];
(function(){ const S=(c,q,o,p,j)=>PGN.sjt.push({c,q,o,p,j});
S("Responsabilidad con la organización","Al revisar el inventario de activos que usted consolidó el mes pasado, nota que omitió los sistemas de dos procuradurías regionales. El inventario ya fue presentado al comité. Ante esta situación, usted",
["informa la omisión al comité, presenta el inventario completo y ajusta el procedimiento para cubrir todas las sedes.","incluye los sistemas faltantes en la próxima actualización programada del inventario y lo explica en las notas del documento.","espera a que alguna de las regionales reporte la ausencia, para corregirla con la información que ella misma entregue."],[3,2,1],"Asumir el error con transparencia y mejorar el proceso corresponde a contribuir a los objetivos y proponer mejoramiento (nivel B).");
S("Responsabilidad con la organización","Un usuario de una delegada le pide que le habilite acceso a un sistema misional 'mientras llega la aprobación del jefe', porque tiene un término por vencer. Usted",
["explica que se requiere la aprobación del propietario de la información y gestiona con él un trámite prioritario.","le habilita el acceso por el término que está por vencer y le pide que envíe la aprobación del jefe al día siguiente.","le indica que debe esperar la aprobación por el canal ordinario y le explica en qué paso se encuentra su solicitud."],[3,1,2],"La opción de 3 respeta el control y además resuelve la necesidad del usuario; habilitar sin aprobación incumple; solo remitir es correcto pero pasivo.");
S("Organización del trabajo","Le asignan, con plazo de tres meses, la actualización del plan de recuperación de desastres, y al mismo tiempo debe atender la operación diaria de la plataforma de seguridad. Usted",
["elabora un cronograma por fases, con hitos y responsables, y lo concerta con su jefe según la carga operativa.","dedica las últimas semanas del plazo a la actualización, para no descuidar la operación diaria durante los primeros meses.","atiende el plan a medida que la operación se lo permita e informa el avance cuando su jefe se lo pregunte."],[3,1,2],"Programar a mediano plazo con base en recursos y tiempo es el nivel B de Organización del trabajo.");
S("Organización del trabajo","El seguimiento al plan de tratamiento de riesgos muestra que el 40 % de las acciones están vencidas sin justificación. Usted",
["revisa las causas con cada responsable, reprograma con fechas realistas y fija un seguimiento mensual del avance.","envía un correo general en el que recuerda a los responsables que deben cumplir las acciones y las fechas pactadas.","reporta al comité el porcentaje de acciones vencidas, con el detalle de los responsables y los días de retraso."],[3,1,2],"La opción de 3 analiza causas, reprograma y establece control con indicadores.");
S("Organización del trabajo","Se acerca la fecha de entrega del informe trimestral de indicadores de seguridad y aún faltan datos de dos herramientas. Usted",
["prioriza los datos críticos, acuerda con los responsables una fecha límite y documenta la recolección para el próximo trimestre.","entrega el informe en la fecha prevista con los datos disponibles y una nota que explica qué herramientas faltan y por qué.","solicita a la dirección ampliar el plazo de entrega hasta que las dos herramientas tengan completos los datos del periodo."],[3,2,1],"Asegura la entrega con calidad y mejora el proceso para el siguiente ciclo.");
S("Investigación","La dirección le pide un concepto sobre si conviene adoptar una plataforma de SIEM en la nube. Usted",
["analiza fuentes técnicas y normativas, contrasta alternativas con criterios definidos y presenta un estudio con recomendación.","consulta a dos proveedores reconocidos del mercado y presenta a la dirección sus propuestas comerciales para que decida.","presenta por escrito su opinión, basada en su experiencia previa con herramientas similares en otras entidades y empresas."],[3,1,2],"Buscar información relevante, analizarla con dominio técnico y proponer, junto con otros, corresponde al nivel B de Investigación.");
S("Investigación","Durante el análisis de un incidente, los registros de dos sistemas muestran horas inconsistentes y no permiten reconstruir la secuencia de eventos. Usted",
["contrasta las fuentes, identifica la causa de la inconsistencia, documenta los supuestos y propone sincronizar la hora.","usa los registros del sistema que considera más confiable y deja en el informe la nota de que descartó los del otro.","reporta que no es posible reconstruir la secuencia de eventos y cierra el análisis con la información disponible."],[3,2,1],"Analiza y evalúa la información con rigor y deja una mejora institucional.");
S("Investigación","Un compañero le comparte un artículo de un blog que asegura que una norma de MinTIC cambió los plazos de reporte de incidentes. Usted",
["verifica la norma en la fuente oficial y, si el cambio es real, prepara el ajuste del procedimiento con su justificación.","actualiza el procedimiento con base en el artículo, para no quedar desactualizado, y avisa al equipo de los nuevos plazos.","descarta la información porque proviene de un blog y continúa con los plazos del procedimiento vigente en la entidad."],[3,1,2],"Busca información pertinente y la evalúa con criterio antes de usarla.");
S("Pensamiento conceptual","Tras varios incidentes distintos (phishing, uso de USB, cuentas sin dar de baja), la dirección pide entender qué está pasando. Usted",
["identifica el elemento común (gestión de identidades y cultura), lo explica con evidencia y propone lineamientos integrales.","presenta un informe detallado de cada incidente por separado, con su cronología, su impacto y las acciones que se tomaron.","recomienda comprar una herramienta adicional para cada tipo de incidente y presenta el costo aproximado de cada una."],[3,2,1],"Entender el problema a partir de sus elementos y formular directrices es el nivel A de Pensamiento conceptual.");
S("Pensamiento conceptual","Le piden explicar al comité directivo, sin tecnicismos, por qué el riesgo de ransomware es alto aunque la entidad tiene antivirus. Usted",
["explica qué factores se combinan (exposición, privilegios, respaldos) y qué decisiones debe tomar la dirección.","entrega el informe técnico completo, para que el comité lo revise y formule sus preguntas en la siguiente sesión.","indica que el antivirus no es suficiente y que se requiere más presupuesto para comprar mejores herramientas."],[3,2,1],"Aclarar un problema complejo con rigor y traducirlo en lineamientos para decidir.");
S("Pensamiento conceptual","Dos dependencias le piden conceptos contradictorios sobre si un dato es información reservada o clasificada. Usted",
["analiza el dato frente a la ley, consulta a la Oficina Jurídica si hay duda y emite un concepto único y fundamentado.","responde a cada dependencia según lo que cada una necesita, y aclara que el concepto solo aplica para ese caso concreto.","remite ambas solicitudes a la Oficina Jurídica, para que esa dependencia defina el concepto y responda a las dos áreas."],[3,1,2],"Genera un lineamiento claro y coherente; remitir sin análisis es pasivo.");
S("Orientación a resultados","La meta anual es cerrar el 80 % de las vulnerabilidades críticas dentro del plazo. A mitad de año va en 50 %. Usted",
["analiza las causas del rezago, dirige los recursos a los activos más expuestos y propone acciones para superar la meta.","informa a la dirección que la meta no se cumplirá por falta de personal y que el rezago se debe a causas ajenas al equipo.","continúa con el plan inicial, con la expectativa de que el ritmo de cierre mejore durante el segundo semestre del año."],[3,1,2],"Enfrenta obstáculos y compromete recursos para superar la meta (nivel A).");
S("Orientación a resultados","El plan de sensibilización cumplió la meta de cobertura (95 % de servidores capacitados), pero los incidentes por phishing no disminuyeron. Usted",
["propone medir la conducta (reportes y clics en simulaciones) y ajusta el programa para lograr ese cambio.","reporta el cumplimiento de la meta de cobertura y cierra el plan de sensibilización de la vigencia actual.","sugiere aumentar el número de capacitaciones del año siguiente con los mismos contenidos y el mismo indicador."],[3,1,2],"Fijar metas que trasciendan el propósito actual y orientarlas a resultados reales.");
S("Orientación a resultados","Un proyecto de implementación de MFA está listo para el 70 % de los usuarios, pero el 30 % restante usa sistemas legados incompatibles. Usted",
["implementa para el 70 %, define controles compensatorios y fechas para el 30 % restante, y reporta ambos frentes.","pospone el lanzamiento hasta que todos los sistemas sean compatibles, para que ningún usuario quede con reglas distintas.","implementa para el 70 % y deja el 30 % restante para una fase futura, sin fecha, cuando se renueven los sistemas legados."],[3,1,2],"Logra el resultado posible sin abandonar el resto y gestionando el riesgo.");
S("Cumplimiento de parámetros de trabajo","Un directivo le pide aplicar un cambio urgente en el firewall sin pasar por el procedimiento de gestión de cambios. Usted",
["aplica el procedimiento de cambios de emergencia, con la aprobación y el registro que este exige.","realiza el cambio de inmediato, por tratarse de una orden de un directivo, y lo registra después si se lo piden.","se niega a realizarlo hasta el próximo comité de cambios y le explica al directivo que el procedimiento así lo exige."],[3,1,2],"Aplicar criterios dentro del proceso (cambio de emergencia) atiende la urgencia sin saltar el control.");
S("Cumplimiento de parámetros de trabajo","Al elaborar estudios previos para renovar licencias de seguridad, un proveedor le ofrece enviarle la ficha técnica 'ya redactada'. Usted",
["agradece y elabora la ficha según las necesidades de la entidad y el análisis del sector, para garantizar pluralidad.","usa la ficha del proveedor, porque conoce mejor el producto y así los estudios previos quedan listos en menos tiempo.","usa la ficha del proveedor como base y ajusta los aspectos que considere necesarios para que se adapte a la entidad."],[3,1,2],"Aplica la normatividad de contratación y el principio de selección objetiva.");
S("Cumplimiento de parámetros de trabajo","Descubre que un procedimiento de respaldo vigente contradice la nueva política de seguridad aprobada. Usted",
["propone el ajuste del procedimiento para alinearlo con la política y lo tramita por el control documental.","sigue el procedimiento vigente hasta que alguien lo actualice, y comenta la contradicción en la reunión del equipo.","aplica la política, deja de seguir el procedimiento y no informa el cambio, porque la política tiene mayor jerarquía."],[3,2,1],"Aplica criterios dentro de los procesos organizacionales y los alinea con la política.");
S("Creatividad e innovación","El reporte mensual de indicadores de seguridad se arma manualmente con datos de cinco herramientas y toma dos días. Usted",
["diseña una recolección automatizada, la prueba un mes en paralelo con la manual y la ajusta antes de adoptarla.","solicita a cada administrador que le envíe los datos ya consolidados en una plantilla, para reducir el tiempo de armado.","continúa con el procedimiento manual, porque ya está estandarizado y el informe siempre se ha entregado a tiempo."],[3,2,1],"Diseñar nuevos procedimientos y ponerlos a prueba es el nivel C de Creatividad e innovación.");
S("Creatividad e innovación","Las capacitaciones de seguridad tienen baja asistencia en las procuradurías provinciales. Usted",
["adapta una práctica probada, como microcápsulas con ejemplos locales, la prueba en dos sedes y mide antes de extenderla.","solicita a los jefes de sede que hagan obligatoria la asistencia y que reporten cada mes los servidores que no participaron.","envía las presentaciones por correo a todas las sedes, para que los servidores las consulten cuando tengan tiempo disponible."],[3,2,1],"Crea nuevas formas de trabajo adaptando mejores prácticas y las prueba.");
S("Creatividad e innovación","Su equipo propone una herramienta de IA para clasificar automáticamente correos de phishing reportados. Usted",
["la evalúa frente a la política de IA y diseña una prueba controlada, sin datos reservados y con medición.","la aprueba de inmediato, porque agiliza el trabajo del equipo y el proveedor asegura que cumple las normas vigentes.","la descarta, porque la IA implica riesgos, y le explica al equipo que el procedimiento manual ya funciona."],[3,1,2],"Innova con prueba controlada y dentro de los parámetros institucionales.");
S("Responsabilidad con la organización","Un proveedor le invita, sin costo, a un congreso internacional de ciberseguridad mientras evalúa una propuesta de ese mismo proveedor. Usted",
["declina la invitación, explica que va en contra de la integridad y la transparencia, e informa al supervisor del proceso.","acepta, porque la capacitación beneficia a la entidad, y se compromete a compartir lo aprendido con todo su equipo.","declina la invitación indicando que tiene compromisos para esas fechas, y continúa con la evaluación de la propuesta."],[3,1,2],"Actúa con integridad y transparencia, comunicando la razón real.");
S("Pensamiento conceptual","Le piden un concepto sobre un incidente donde intervienen proveedor, usuarios internos y un sistema legado. Usted",
["identifica el papel de cada elemento, establece la causa raíz y emite lineamientos diferenciados para cada actor.","atribuye la responsabilidad al proveedor, que administraba el sistema, y recomienda iniciar el proceso sancionatorio.","describe la cronología del incidente con base en los registros y deja las conclusiones a quien solicitó el concepto."],[3,1,2],"Comprende la situación a partir de sus elementos heterogéneos y formula directrices.");
S("Organización del trabajo","Debe coordinar con cinco dependencias la actualización del inventario de activos en un mes. Usted",
["define una metodología única, un cronograma con hitos y un tablero de seguimiento, y acompaña a cada dependencia.","envía la plantilla a las cinco dependencias con la fecha límite y un instructivo, y consolida lo que le entreguen.","actualiza usted mismo el inventario con la información que tiene, para no depender de los tiempos de las cinco áreas."],[3,2,1],"Programa con recursos y tiempo y hace seguimiento con indicadores.");
S("Investigación","Debe proponer la metodología de análisis de riesgos de seguridad para la entidad. Usted",
["revisa la guía de Función Pública e ISO/IEC 27005, y diseña con el equipo una metodología que prueba en un piloto.","adopta sin cambios la metodología que usaba en su empleo anterior, porque ya conoce sus resultados y sus formatos.","usa la plantilla de matriz de riesgos que encontró en internet y la diligencia con los datos de los sistemas de la entidad."],[3,2,1],"Diseña estudios conjuntos para proponer mejoramiento institucional.");
S("Cumplimiento de parámetros de trabajo","Un compañero comparte en un grupo de chat personal capturas de pantalla de un sistema con datos de investigados para pedir ayuda técnica. Usted",
["le advierte del riesgo para la reserva, le pide eliminar las capturas y reporta el evento por el canal de incidentes.","le ayuda con el problema técnico por el mismo chat, para resolverlo rápido, y le pide que borre las capturas después.","le sugiere usar otro grupo con menos integrantes, solo del área, y tapar los nombres antes de enviar más capturas."],[3,1,2],"Aplica la normatividad interna y externa (reserva, Ley 1581) y el procedimiento de incidentes.");
S("Orientación a resultados","Su jefe le asigna una meta de 'cero incidentes críticos' que usted considera poco realista. Usted",
["propone metas medibles y retadoras (detección, contención, recurrencia) y justifica por qué reflejan mejor el resultado.","acepta la meta sin comentarios, para no contradecir a su jefe, y espera a la evaluación para explicar las dificultades.","explica que la meta no es alcanzable en ninguna entidad y pide retirarla de sus compromisos laborales de la vigencia."],[3,2,1],"Fija metas desafiantes pero bien formuladas, alineadas con la misión.");
S("Responsabilidad con la organización","Al finalizar su jornada, recibe una alerta crítica de posible exfiltración que no corresponde a su turno. Usted",
["verifica la alerta, la escala al responsable de turno según el protocolo y deja el registro de lo actuado.","deja la alerta para que la atienda el turno siguiente, que es el responsable, y le escribe un mensaje al llegar a casa.","intenta resolver el incidente por su cuenta, sin informar a nadie, para no generar alarma antes de tener certeza."],[3,1,2],"Asume con compromiso el objetivo institucional usando el protocolo.");
S("Creatividad e innovación","Detecta que cada analista documenta los incidentes con un formato distinto. Usted",
["diseña una plantilla basada en buenas prácticas, la prueba con el equipo y la ajusta antes de adoptarla.","usa su propio formato, que considera el más completo, y sugiere a los demás analistas que lo copien si les parece útil.","deja que cada analista siga con su formato, porque lo importante es que todos los incidentes queden documentados."],[3,2,1],"Diseña un procedimiento nuevo a partir de buenas prácticas y lo prueba.");
S("Organización del trabajo","Una auditoría interna llega en dos semanas y la evidencia del SGSI está dispersa. Usted",
["organiza un repositorio por requisito, asigna responsables y hace una revisión previa con la lista de verificación.","reúne la evidencia que pueda en los días previos a la auditoría y busca el resto a medida que el auditor la solicite.","pide aplazar la auditoría hasta que la evidencia esté organizada, para evitar hallazgos por falta de documentos."],[3,2,1],"Planea y organiza conforme a estándares y verifica antes.");
S("Pensamiento conceptual","La alta dirección quiere saber si la entidad 'cumple' con ciberseguridad. Usted",
["explica la diferencia entre cumplimiento y madurez, muestra el estado del MSPI y del CSF, y propone tres decisiones.","entrega la autoevaluación del MSPI con el porcentaje de avance de cada componente y la fecha del último reporte.","afirma que la entidad cumple, porque tiene políticas aprobadas, un comité que sesiona y las herramientas necesarias."],[3,2,1],"Aclara un problema complejo con rigor conceptual y orienta la decisión.");
S("Investigación","Una nueva amenaza afecta un software que usa la entidad, y aún no hay parche oficial. Usted",
["consulta fuentes confiables, evalúa la exposición real de la entidad y propone mitigaciones temporales documentadas.","espera a que el fabricante publique el parche y programa su instalación prioritaria en cuanto se encuentre disponible.","desinstala de inmediato el software en todos los equipos, sin consultar a las áreas, para eliminar por completo el riesgo."],[3,2,1],"Busca información pertinente, la evalúa técnicamente y propone.");
S("Cumplimiento de parámetros de trabajo","El supervisor de un contrato de soporte le pide certificar actividades del contratista que usted no pudo verificar. Usted",
["explica que solo certifica lo verificado, revisa lo pendiente con evidencia y deja constancia de lo no cumplido.","certifica las actividades, porque el supervisor es el responsable del contrato y responde por la información entregada.","se abstiene de certificar y devuelve el documento sin firma y sin dar explicaciones sobre lo que no pudo verificar."],[3,1,2],"Aplica la normatividad y actúa con transparencia.");
S("Responsabilidad con la organización","Le asignan apoyar un proyecto de otra dependencia que no es prioritario para su oficina. Usted",
["acuerda con su jefe la dedicación, aporta su conocimiento y cumple los compromisos pactados.","participa solo cuando su carga se lo permita, y le aclara al líder del proyecto que su oficina tiene prioridad.","pide que asignen a otra persona, porque el proyecto no aporta a los objetivos ni a las metas de su propia oficina."],[3,2,1],"Asume con compromiso los objetivos de la entidad, no solo los de su dependencia.");
S("Orientación a resultados","El indicador de tiempo de atención de solicitudes de acceso supera el estándar. Usted",
["analiza el flujo, identifica el cuello de botella, propone automatizar los accesos estándar y mide el efecto.","pide más personal para atender las solicitudes y explica que con el equipo actual no se puede cumplir el estándar.","atiende primero las solicitudes de los directivos y de las áreas misionales, y después las demás en orden de llegada."],[3,1,2],"Logra la meta enfrentando el obstáculo con acciones medibles.");
S("Creatividad e innovación","Los usuarios no entienden la política de contraseñas. Usted",
["diseña una guía breve con ejemplos, la prueba con un grupo de usuarios y la ajusta antes de difundirla.","reenvía la política a todos los servidores y les pide confirmar por correo que la leyeron y la entendieron.","pide a la mesa de ayuda que la explique cuando los usuarios pregunten, y que registre las dudas más frecuentes."],[3,1,2],"Diseña una herramienta y un procedimiento nuevos, los prueba y ajusta.");
S("Organización del trabajo","Durante una semana con tres solicitudes urgentes simultáneas, usted",
["prioriza según impacto y plazos, informa a los solicitantes tiempos realistas y ajusta su plan semanal.","atiende las solicitudes en el orden en que llegaron, para tratar a todos por igual, y extiende su jornada si hace falta.","atiende primero la que más presión genera y deja las otras dos para cuando los solicitantes vuelvan a preguntar."],[3,2,1],"Programa actividades según recursos y tiempo con criterio.");
S("Investigación","Debe justificar el presupuesto de seguridad del próximo año. Usted",
["reúne datos de incidentes, riesgos y costos, analiza el retorno de cada iniciativa y presenta alternativas.","proyecta el presupuesto del año anterior con un incremento por inflación, porque las necesidades son similares.","solicita a los proveedores que coticen sus soluciones y arma el presupuesto con las propuestas que reciba."],[3,1,2],"Estudio con información relevante y analizada para proponer planes.");
S("Pensamiento conceptual","Un servidor le pregunta por qué no puede usar su correo personal para enviar documentos de trabajo. Usted",
["explica la relación entre el control, la reserva y la trazabilidad, y le indica la alternativa institucional.","le dice que lo prohíbe la política de seguridad y que su incumplimiento puede tener consecuencias disciplinarias.","le sugiere usarlo solo para documentos no reservados y borrar los mensajes enviados al terminar cada semana."],[3,2,1],"Aclara la situación con fundamento y orienta la solución.");
S("Cumplimiento de parámetros de trabajo","Le solicitan instalar un software gratuito no autorizado que un equipo necesita con urgencia. Usted",
["evalúa el software según el procedimiento, propone una alternativa licenciada si existe y registra la decisión.","lo instala, porque es gratuito y el equipo lo necesita con urgencia, y tramita la autorización en los días siguientes.","rechaza la solicitud sin evaluarla, porque el software no está en la lista de programas autorizados de la entidad."],[3,1,2],"Aplica los criterios del proceso de autorización atendiendo la necesidad.");
S("Responsabilidad con la organización","Detecta que un compañero de otra área omite sistemáticamente la revisión de accesos que le corresponde. Usted",
["conversa con esa persona sobre la importancia del control, le ofrece apoyo y, si persiste, lo reporta por el canal establecido.","informa de inmediato la situación al jefe de esa persona, con las fechas de las revisiones omitidas, sin hablarlo antes con ella.","asume usted la revisión de accesos de esa área, para que no quede sin hacer, y evita así un conflicto con esa persona."],[3,2,1],"Contribuye al objetivo y busca la mejora, usando el canal adecuado.");
})();
