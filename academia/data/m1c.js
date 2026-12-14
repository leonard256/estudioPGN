/* MÓDULO 1 — lección 1.12 (documentos propios de la PGN) y lección 1.13 (lógica de la clave UdeA en seguridad). */
window.PGN = window.PGN || {};
PGN.lecciones = PGN.lecciones || [];

PGN.lecciones.push(
{
  id:"m1l12", mod:1, num:"1.12", titulo:"La seguridad en los documentos de la PGN: Política de TI (TI-PO-15) y PETI",
  funcs:[1,2,3,7,8,9,12], horas:2.5,
  objetivo:"Conocer cómo la PGN define su gobierno de TI, su política de nube, sus responsabilidades sobre proveedores y sus brechas de seguridad, para responder casos situados en la entidad.",
  explicacion:[
    "[MANUAL] <b>Política de Tecnologías de la Información, TI-PO-15 (versión 2, 29-dic-2025).</b> Establece las directrices de gerencia y gestión de TI, innovación y transformación digital. Todo proceso, proyecto o iniciativa con componente tecnológico debe alinearse a ella, y la estrategia la lidera la Oficina de Tecnología, Innovación y Transformación Digital. Su referencia es la Política de Gobierno Digital de MinTIC y sus habilitadores: arquitectura, servicios ciudadanos digitales, seguridad de la información, y cultura y apropiación.",
    "<b>Estructura de la política.</b> Distingue la <b>Gestión Estratégica de TI</b> (los planes que despliegan la estrategia, como el PETI, articulado con el Plan Estratégico Institucional y los proyectos de inversión) del <b>Gobierno de TI</b>, organizado en nueve capacidades: innovación tecnológica; arquitectura empresarial de TI; gestión de la información; sistemas de información; infraestructura y servicios tecnológicos; <b>seguridad y privacidad de la información</b>; servicios y acuerdos de nivel de servicio (ANS); gestión del conocimiento hacia una cultura digital; y gestión de proveedores.",
    "<b>Nube (5.2.5.5).</b> La Oficina debe definir lineamientos de seguridad para los servicios en la nube: componente estratégico, gestión de riesgos, seguridad en las operaciones, protección de datos, controles técnicos, gestión de accesos y resiliencia. Los servicios en nube pueden usarse en desarrollo, pruebas y producción; las excepciones las autoriza la Oficina con base en un <b>análisis de riesgos</b>. Los funcionarios deben guardar su información de trabajo en el almacenamiento en nube dispuesto por la entidad. Las solicitudes de servicios en nube pasan por el <b>Comité de Control de Cambios</b>, que evalúa capacidad, disponibilidad, integridad, confidencialidad y continuidad.",
    "<b>Mesa de servicios (5.2.5.6).</b> Funcionarios, contratistas y terceros reportan incidentes y requerimientos por la Mesa de Servicios, según el procedimiento de Gestión de Casos. Es la puerta de entrada que alimenta tu registro de incidentes (función 13).",
    "<b>Seguridad y privacidad (5.2.6).</b> Remite a la Política de Seguridad y Privacidad de la Información, publicada en el sistema integrado de gestión y en la sección de transparencia de la página de la PGN, y extiende las capacidades de seguridad al trabajo en casa y al teletrabajo.",
    "<b>Proveedores (5.2.9).</b> En coordinación con el Grupo de Contratación, la Oficina supervisa los proyectos de TI y debe velar por: el <b>acuerdo de confidencialidad</b> que cubra todos los componentes tecnológicos del contrato u orden de compra; el cumplimiento de la supervisión; la <b>migración y entrega de información, desarrollo y código fuente</b> al terminar el contrato cuando se usan plataformas que no son de la PGN; y la <b>entrega de usuarios y claves de administración con transferencia de conocimiento</b>, para no afectar la operación. Esto conecta directamente con tu función 9.",
    "[MANUAL] <b>PETI, dominio de Seguridad.</b> Identifica siete brechas: BR-SEG-01 capacidad de monitoreo, detección y respuesta (fortalecer un SOC y plataformas, incluso en nube); BR-SEG-02 aseguramiento técnico y evaluación continua (pentesting, monitoreo de actividad en bases de datos, controles anti-bot); BR-SEG-03 consolidar el SGSI y su marco documental; BR-SEG-04 privacidad (anonimización y certificados digitales); BR-SEG-05 gestor de identidades digitales interoperable con los sistemas; BR-SEG-06 continuidad del negocio y resiliencia (documentación, infraestructura de continuidad); BR-SEG-07 protección avanzada del correo contra phishing. El PETI las presenta como habilitadoras de la confianza digital para la transformación digital y el uso de analítica e IA, en alineación con el PEI 2025-2028.",
    "<b>Contexto del diagnóstico.</b> El análisis DOFA del PETI menciona, entre otras, la capacidad limitada de almacenamiento del sistema documental DOKUS (que obligó a usar OneDrive), oportunidades de mejora en la gestión de roles y trazabilidad, la interoperabilidad con Carpeta Ciudadana Digital mediante X-Road, y amenazas como el riesgo de ciberseguridad, la dependencia de terceros y la falta de personal especializado. Úsalo para entender en qué casos reales se aplicarían tus funciones; no memorices cifras."
  ],
  marco:[
    { tag:"MANUAL", ref:"PGN, Política de Tecnologías de la Información TI-PO-15, versión 2, 29-dic-2025 (archivo aportado)", txt:"Gobierno de TI, nube, mesa de servicios, seguridad y privacidad, proveedores." },
    { tag:"MANUAL", ref:"PGN, Plan Estratégico de Tecnologías de la Información (PETI), código TI-PL-01 (archivo aportado 'PETI PGN 2026 v3')", txt:"Diagnóstico, DOFA, brechas de seguridad BR-SEG-01 a 07, portafolio de proyectos." },
    { tag:"NORMA", ref:"Decreto Ley 262 de 2000, art. 16 (mod. DL 1851 de 2021)", txt:"Funciones de la Oficina de Tecnología, reproducidas en la TI-PO-15." }
  ],
  definiciones:[
    ["Gobierno de TI", "Forma de operar y lineamientos para la gestión de TI y la toma de decisiones; en la TI-PO-15 se estructura en nueve capacidades."],
    ["ANS", "Acuerdo de nivel de servicio entre quien presta el servicio y quien lo recibe."],
    ["Comité de Control de Cambios", "Instancia que evalúa impacto y riesgos de las solicitudes de cambio, incluidas las de servicios en nube."],
    ["Brecha (PETI)", "Distancia entre la situación actual y la situación objetivo de un dominio, que se cierra con proyectos del portafolio."]
  ],
  aplicacion:"Tus funciones se cruzan con el PETI casi una a una: función 3 y 7 con BR-SEG-01 (SOC y plataformas); función 4 con BR-SEG-02 (pentesting y monitoreo de bases de datos); función 10 con BR-SEG-03 (documentación del SGSI); función 6 y la Ley 1581 con BR-SEG-04; función 7 con BR-SEG-05 (gestor de identidades); funciones 5 y 8 con BR-SEG-06 (continuidad); función 14 con BR-SEG-07 (correo y phishing). La función 9 se apoya en la sección de proveedores de la TI-PO-15.",
  casos:[
    { t:"Fin de un contrato de nube", s:"Termina el contrato de un servicio de analítica alojado en la plataforma del proveedor y el supervisor se prepara para firmar el acta de terminación.", r:"Antes de cerrar, según la TI-PO-15 se debe asegurar la migración y entrega de la información, del desarrollo y del código fuente al sitio que defina la Oficina, la entrega de usuarios y claves de administración y la transferencia de conocimiento, además de verificar la vigencia del acuerdo de confidencialidad." },
    { t:"Excepción de nube", s:"Un área quiere usar un servicio en nube de un proveedor no evaluado para procesar datos de quejosos.", r:"Requiere autorización de la Oficina con base en un análisis de riesgos y pasar por el Comité de Control de Cambios; además, aplicar la Ley 1581 si el proveedor sería encargado del tratamiento." }
  ],
  errores:[
    { a:"Gestión estratégica de TI", b:"Gobierno de TI", x:"La gestión estratégica son los planes (PETI); el gobierno de TI es la forma de operar y decidir, con sus nueve capacidades." },
    { a:"Política de TI (TI-PO-15)", b:"Política de Seguridad y Privacidad", x:"La TI-PO-15 remite a la política de seguridad, que es un documento propio del sistema integrado de gestión." }
  ],
  resumen:[
    "TI-PO-15 v2 (dic-2025): gestión estratégica + gobierno de TI con 9 capacidades.",
    "Nube: lineamientos de seguridad, excepciones con análisis de riesgos, Comité de Control de Cambios.",
    "Proveedores: confidencialidad, entrega de información y código, claves y transferencia de conocimiento.",
    "PETI: 7 brechas de seguridad, de SOC (BR-SEG-01) a correo (BR-SEG-07)."
  ],
  diagrama:{ tipo:"tabla", titulo:"Brechas de seguridad del PETI y funciones del cargo",
    cols:["Brecha","Qué busca","Función del cargo"],
    filas:[
      ["BR-SEG-01","SOC y plataformas de monitoreo, detección y respuesta","3, 7, 13"],
      ["BR-SEG-02","Pentesting, monitoreo de BD, anti-bot","4"],
      ["BR-SEG-03","Consolidar SGSI y documentación","2, 10, 15"],
      ["BR-SEG-04","Anonimización y certificados digitales","6, 10"],
      ["BR-SEG-05","Gestor de identidades interoperable","7"],
      ["BR-SEG-06","Continuidad y resiliencia","5, 8"],
      ["BR-SEG-07","Protección avanzada del correo","7, 14"]
    ] },
  flash:[
    ["¿Qué código y versión tiene la Política de TI de la PGN aportada?", "TI-PO-15, versión 2, 29 de diciembre de 2025."],
    ["¿Quién autoriza una excepción en el uso de servicios en nube?", "La Oficina de Tecnología, Innovación y Transformación Digital, con base en un análisis de riesgos."],
    ["¿Qué debe asegurar la Oficina al terminar un contrato con plataforma de un tercero?", "Migración y entrega de información, desarrollo y código fuente; entrega de usuarios y claves; transferencia de conocimiento."],
    ["¿Qué brecha del PETI corresponde al SOC?", "BR-SEG-01."],
    ["¿Qué brecha del PETI corresponde al gestor de identidades?", "BR-SEG-05."]
  ]
},
{
  id:"m1l13", mod:1, num:"1.13", titulo:"Cómo responder las preguntas de seguridad del operador (Universidad de Antioquia)",
  funcs:[2,4,5,8,13], horas:1.5,
  objetivo:"Aplicar los criterios con los que el operador construye las claves de las preguntas técnicas para no perder puntos por responder como especialista en lugar de como el enunciado pide.",
  explicacion:[
    "[COMPLEMENTO] Esta lección se basa en el análisis del cuadernillo CGR-PRO-124 del concurso de la Contraloría 2024-2026, elaborado por el mismo operador. No es una regla oficial de la PGN, pero sí la mejor evidencia disponible del estilo de las claves.",
    "<b>1. La fase o el proceso nombrado en el enunciado manda.</b> Si dice 'basándose en el proceso de detección y reporte', la respuesta es reportar, escalar y registrar, aunque técnicamente quisieras aislar. Si dice 'fase de análisis', la respuesta es preservar evidencia y acotar el alcance. Si dice 'fase de preparación', la respuesta es un criterio de diseño (por ejemplo, la retención de registros), no una acción de respuesta.",
    "<b>2. Gana la solución estructural de mayor impacto permanente.</b> Ante credenciales compartidas de administradores, la clave es un sistema de gestión de acceso privilegiado (PAM) con custodia de credenciales, no revisar la política. Ante movimiento lateral, confianza cero con microsegmentación. Ante una brecha de competencias en continuidad, definir las competencias requeridas antes de dictar cursos.",
    "<b>3. Separa bien el propósito de cada control.</b> Un WAF es un control preventivo y detectivo de capa 7 que protege confidencialidad e integridad en tiempo real; el respaldo es un control correctivo o de recuperación que protege disponibilidad e integridad. Un firewall de red de capas 3 y 4 no ve una inyección SQL. Una pérdida de datos que no está en el respaldo y que el WAF no vio apunta a un error de lógica o a una eliminación interna anterior al respaldo.",
    "<b>4. Clasifica por la propiedad afectada.</b> Un ransomware que cifra datos se clasifica por su impacto sobre la disponibilidad; una exfiltración, sobre la confidencialidad; una alteración, sobre la integridad. Si la pregunta pide 'categorizar', no respondas con la acción de contención.",
    "<b>5. Continuidad: decide contra el umbral.</b> Si la gestión del incidente no restablece el servicio y el tiempo se acerca al MTPD, se activa la estrategia formal de continuidad y se transfiere el mando al equipo de recuperación. No se espera a identificar la causa.",
    "<b>6. Recuperación segura.</b> Ante ransomware con exfiltración: aislar, declarar el servidor no seguro y restaurar la última copia íntegra y verificada en un entorno nuevo. Nunca pagar ni restaurar sobre el servidor comprometido.",
    "<b>7. Lee el verbo final.</b> 'Establecer el criterio', 'determinar la causa raíz', 'definir la métrica' o 'priorizar la acción documental' piden cosas distintas. Muchas opciones son técnicamente válidas pero no responden al verbo.",
    "<b>8. Desconfía de lo absoluto y de lo pasivo.</b> 'Ignorar', 'esperar a que se confirme', 'eliminar todas las alertas' o 'desactivar el control' casi nunca son la clave. Tampoco lo es la medida desproporcionada que interrumpe la función pública sin análisis."
  ],
  marco:[
    { tag:"COMPLEMENTO", ref:"Cuadernillo CGR-PRO-124 (concurso CGR 2024-2026, Universidad de Antioquia), preguntas 31 a 72", txt:"Fuente del análisis de estilo. No se reproducen sus preguntas." },
    { tag:"ESTÁNDAR", ref:"NIST SP 800-61; ISO/IEC 27035; ISO 22301; NIST SP 800-207", txt:"Marcos que el operador cita por fases y conceptos." }
  ],
  definiciones:[
    ["MTPD", "Tiempo máximo tolerable de interrupción: umbral para activar la estrategia formal de continuidad."],
    ["MITRE ATT&CK", "Base de conocimiento de tácticas y técnicas de adversarios, útil para evaluar cobertura de detección frente a intrusiones avanzadas."],
    ["SOAR", "Plataforma que orquesta y automatiza la respuesta, por ejemplo, bloquear cuentas y notificar a vigilancia física a la vez."],
    ["Inspección SSL/TLS", "Descifrado controlado del tráfico en el dispositivo perimetral para aplicar control de aplicaciones sobre sesiones cifradas."]
  ],
  aplicacion:"En tu prueba, las preguntas del núcleo específico estarán ambientadas en la Oficina de Tecnología de una entidad de control. Antes de elegir, subraya mentalmente: fase o proceso nombrado, verbo final, propiedad afectada y si piden un criterio, una acción o una explicación.",
  casos:[
    { t:"El especialista que falla", s:"Un enunciado describe conexiones salientes nocturnas a IP riesgosas sin exfiltración confirmada y pide actuar 'basándose en el proceso de detección y reporte'. El especialista aísla el servidor.", r:"La clave pide activar el protocolo de escalamiento y registrar en la bitácora: es lo que corresponde a la fase de detección y reporte." }
  ],
  errores:[
    { a:"Lo técnicamente mejor", b:"Lo que pide la fase del enunciado", x:"El operador califica la coherencia con la fase o el proceso nombrado." },
    { a:"WAF", b:"Firewall de red", x:"El WAF opera en capa 7 (inyección, XSS); el firewall de red en capas 3 y 4 (IP, puertos)." },
    { a:"Respaldo", b:"Control preventivo", x:"El respaldo es correctivo o de recuperación; no evita una exfiltración." }
  ],
  resumen:[
    "La fase nombrada en el enunciado define la respuesta.",
    "Gana la solución estructural (PAM, confianza cero, definir competencias).",
    "WAF preventivo de capa 7; respaldo correctivo.",
    "Clasifica por propiedad afectada; en continuidad, decide contra el MTPD.",
    "Lee el verbo final y desconfía de lo absoluto o pasivo."
  ],
  diagrama:{ tipo:"flujo", titulo:"Lectura de una pregunta técnica del operador",
    pasos:[ {t:"Fase o proceso",d:"¿Preparación, detección, análisis, respuesta, recuperación?"}, {t:"Verbo final",d:"¿Criterio, acción, causa, métrica?"}, {t:"Propiedad",d:"C, I o D afectada"}, {t:"Estructural",d:"¿Qué solución tiene impacto permanente?"}, {t:"Descarta",d:"Absolutos, pasivos y desproporcionados"} ] },
  flash:[
    ["Si el enunciado dice 'proceso de detección y reporte', ¿qué tipo de acción es la clave?", "Escalar y registrar, no contener."],
    ["¿Qué control es el WAF y qué protege?", "Preventivo y detectivo de capa 7; protege confidencialidad e integridad en tiempo real."],
    ["¿Qué control es el respaldo?", "Correctivo o de recuperación; protege disponibilidad e integridad."],
    ["¿Cuándo se activa la estrategia formal de continuidad?", "Cuando el servicio sigue caído y el tiempo se acerca al MTPD; se transfiere el mando al equipo de recuperación."]
  ]
}
);
