/* Banco de preguntas originales — Módulo 1, lecciones 1.1 a 1.6 (núcleo específico). No oficiales. */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
(function(){ const Q = (l, lv, t, q, o, w, j, s) => PGN.preguntas.push({ l, lv, t, q, o, w, j, s });

/* 1.1 ISO 27001 */
Q("m1l1",1,"c","¿Cuántos controles contiene el Anexo A de la ISO/IEC 27001:2022?",
["93","114","133","35"],["114 era la versión 2013.","133 no corresponde a ninguna versión.","35 era el número de objetivos de control en 2013, no de controles."],
"La versión 2022 organiza 93 controles en 4 temas.","ISO/IEC 27001:2022 Anexo A");
Q("m1l1",1,"c","Los cuatro temas en que se agrupan los controles del Anexo A de la ISO/IEC 27001:2022 son:",
["Organizacionales, de personas, físicos y tecnológicos","Preventivos, detectivos, correctivos y disuasivos o de compensación","Identificar, proteger, detectar y responder","Administrativos, técnicos, legales y operativos"],["Son tipos de control, uno de los atributos.","Son funciones del NIST CSF.","No es la clasificación de la norma."],
"Cláusulas 5, 6, 7 y 8 del Anexo A.","ISO/IEC 27001:2022 Anexo A");
Q("m1l1",1,"c","¿Qué cláusula de la ISO/IEC 27001:2022 fue incorporada como nueva respecto de la versión 2013?",
["6.3 Planificación de cambios","5.2 Política","9.2 Auditoría interna","7.5 Información documentada"],["La política existía en 2013.","La auditoría interna existía en 2013.","La información documentada existía en 2013."],
"La 6.3 es nueva en la versión 2022.","ISO/IEC 27001:2022 6.3");
Q("m1l1",2,"c","¿Qué documento debe contener los controles necesarios, la justificación de su inclusión, si están implementados y la justificación de las exclusiones del Anexo A?",
["La declaración de aplicabilidad","El plan de tratamiento de riesgos","La política de seguridad","El informe de revisión por la dirección"],["El plan define acciones, responsables y fechas.","La política fija la dirección general.","La revisión evalúa el desempeño del SGSI."],
"Cláusula 6.1.3 d).","ISO/IEC 27001:2022 6.1.3");
Q("m1l1",2,"c","¿Cuál de los siguientes es uno de los 11 controles nuevos de la ISO/IEC 27001:2022?",
["8.12 Prevención de fuga de datos","5.15 Control de acceso","8.13 Copias de respaldo","5.24 Planificación de la gestión de incidentes"],["El control de acceso existía (A.9 en 2013).","Las copias de respaldo existían (A.12.3).","La gestión de incidentes existía (A.16)."],
"8.12 es nuevo, junto con 5.7, 5.23, 5.30, 7.4, 8.9, 8.10, 8.11, 8.16, 8.23 y 8.28.","ISO/IEC 27001:2022 Anexo A");
Q("m1l1",2,"c","¿Quién debe aprobar el plan de tratamiento de riesgos y aceptar los riesgos residuales según la ISO/IEC 27001:2022?",
["Los propietarios del riesgo","El auditor de certificación","El oficial de seguridad de forma exclusiva","La Oficina de Control Interno"],["El auditor evalúa conformidad, no aprueba riesgos.","El oficial asesora; la aceptación es del propietario.","Control interno evalúa de forma independiente."],
"Cláusula 6.1.3 f).","ISO/IEC 27001:2022 6.1.3 f)");
Q("m1l1",3,"k","La SoA de la PGN marca como 'implementado' el control 8.16 (actividades de monitoreo), pero solo se monitorean los firewalls y no hay revisión de alertas fuera de horario. Un auditor interno lo detecta. ¿Qué debe hacer la entidad?",
["Tratarlo como no conformidad: corregir la SoA, analizar la causa y definir acciones con responsable","Eliminar el control de la SoA y justificar la exclusión en la falta de personal para operarlo fuera de horario","Mantener la SoA sin cambios, porque el control está implementado al menos en una parte","Esperar a la auditoría externa para decidir si el hallazgo es una no conformidad o una observación de mejora"],["Excluir sin justificación por riesgo agrava la no conformidad.","La SoA debe reflejar el estado real.","La reacción ante una no conformidad debe ser oportuna (10.2)."],
"Cláusula 10.2: reaccionar, evaluar la causa, implementar acciones y revisar su eficacia; 6.1.3 exige SoA veraz.","ISO/IEC 27001:2022 6.1.3, 10.2");
Q("m1l1",3,"c","¿Cuál de los siguientes NO es un atributo de los controles definidos en la ISO/IEC 27002:2022?",
["Costo del control","Tipo de control","Propiedades de seguridad de la información","Conceptos de ciberseguridad"],["Es un atributo (preventivo, detectivo, correctivo).","Es un atributo (C, I, D).","Es un atributo (identificar, proteger, detectar, responder, recuperar)."],
"Los cinco atributos son: tipo de control, propiedades de seguridad, conceptos de ciberseguridad, capacidades operacionales y dominios de seguridad.","ISO/IEC 27002:2022");
Q("m1l1",3,"c","La Enmienda 1 de 2024 a la ISO/IEC 27001:2022 introdujo:",
["Considerar si el cambio climático es una cuestión pertinente para el sistema de gestión","Diez controles nuevos sobre inteligencia artificial y aprendizaje automático en el Anexo A","La eliminación de la declaración de aplicabilidad como documento obligatorio","Un nuevo tema de controles de privacidad y protección de datos"],["No añadió controles.","La SoA se mantiene.","No añadió temas."],
"La Amd 1:2024 modificó 4.1 y 4.2 respecto al cambio climático.","ISO/IEC 27001:2022/Amd 1:2024");
Q("m1l1",4,"k","La PGN quiere integrar el SGSI con el sistema de gestión de calidad y el MIPG (función 15). ¿Qué elemento hace técnicamente viable una integración ordenada?",
["La estructura armonizada que comparten las normas ISO de sistemas de gestión","Que la ISO 9001 y la ISO/IEC 27001 tengan el mismo Anexo A de controles de seguridad","Que la ISO 9001 sea certificable y la ISO/IEC 27001 no lo sea en entidades públicas","Que el MIPG reemplace a las normas ISO en las entidades del Estado"],["La ISO 9001 no tiene Anexo A de controles de seguridad.","Ambas son certificables.","El MIPG no reemplaza las normas ISO; se articula con ellas."],
"La estructura común permite auditoría interna, revisión por la dirección y control documental integrados.","ISO/IEC 27001:2022; ISO 9001:2015");

/* 1.2 MSPI y CSF */
Q("m1l2",1,"c","¿Cuál es la función que el NIST Cybersecurity Framework 2.0 añadió respecto a la versión 1.1?",
["Govern (Gobernar)","Recover (Recuperar)","Identify (Identificar)","Detect (Detectar)"],["Recover ya existía.","Identify ya existía.","Detect ya existía."],
"El CSF 2.0 (2024) incorporó GOVERN.","NIST CSF 2.0");
Q("m1l2",1,"n","¿Qué resolución de MinTIC adoptó el Modelo de Seguridad y Privacidad de la Información como habilitador de la Política de Gobierno Digital?",
["Resolución 500 de 2021","Resolución 1519 de 2020","Resolución 2710 de 2017","Resolución 1951 de 2022"],["La 1519 de 2020 trata estándares de publicación y accesibilidad web.","No corresponde al MSPI vigente.","No corresponde."],
"La Res. 500 de 2021 estableció lineamientos de seguridad digital y adoptó el MSPI.","Res. MinTIC 500/2021");
Q("m1l2",1,"n","La Resolución 2277 de 2025 de MinTIC:",
["Actualiza el MSPI y sustituye el Anexo 1 de la Resolución 500 de 2021","Deroga la Política de Gobierno Digital y la reemplaza por el MSPI en todas las entidades","Crea el colCERT como instancia nacional de respuesta a incidentes","Regula la protección de datos personales en las entidades públicas del país"],["Gobierno Digital sigue vigente (Decreto 767 de 2022).","El colCERT existe desde el CONPES 3701 de 2011.","Los datos personales los regula la Ley 1581 de 2012."],
"Res. MinTIC 2277 de 2025 (3-jun-2025).","Res. MinTIC 2277/2025");
Q("m1l2",2,"c","En el NIST CSF 2.0, la gestión de riesgos de la cadena de suministro de ciberseguridad (GV.SC) pertenece a la función:",
["Govern","Identify","Protect","Respond"],["En la versión 1.1 estaba en Identify (ID.SC).","No es Protect.","No es Respond."],
"El CSF 2.0 trasladó la cadena de suministro a GOVERN.","NIST CSF 2.0 GV.SC");
Q("m1l2",2,"c","¿Cuántas categorías tiene el NIST CSF 2.0?",
["22","23","108","5"],["23 eran las de la versión 1.1.","108 eran las subcategorías de la 1.1; la 2.0 tiene 106.","5 eran las funciones de la 1.1."],
"6 funciones, 22 categorías y 106 subcategorías.","NIST CSF 2.0");
Q("m1l2",2,"n","En la Política de Gobierno Digital (Decreto 767 de 2022), la seguridad y privacidad de la información es:",
["Un habilitador transversal","Una iniciativa opcional","Una línea de acción exclusiva de MinTIC","Un componente que solo aplica a entidades territoriales"],["No es opcional.","Aplica a todos los sujetos obligados.","Aplica a entidades nacionales y territoriales."],
"La seguridad y privacidad es habilitador de la política.","Decreto 767/2022");
Q("m1l2",3,"c","¿Qué representan los Tiers (niveles) del NIST CSF 2.0?",
["El rigor de las prácticas de gobierno y gestión del riesgo de ciberseguridad","Un puntaje de cumplimiento certificable por un organismo externo acreditado","El número de controles implementados sobre el total de los aplicables","La clasificación de la información según su nivel de sensibilidad"],["El CSF no es certificable.","No cuentan controles.","No clasifican información."],
"Tiers: 1 Parcial, 2 Informado por riesgos, 3 Repetible, 4 Adaptativo.","NIST CSF 2.0");
Q("m1l2",3,"n","El Decreto 338 de 2022:",
["Fija lineamientos de gobernanza de la seguridad digital y de infraestructuras críticas cibernéticas","Aprueba el Convenio de Budapest sobre ciberdelincuencia y lo incorpora al derecho interno del país","Reglamenta la firma electrónica y las entidades de certificación digital abiertas y cerradas","Adopta la ISO/IEC 27001 como norma técnica colombiana obligatoria"],["Lo aprobó la Ley 1928 de 2018.","La firma electrónica la reglamentó el Decreto 2364 de 2012.","La adopción como NTC la hace ICONTEC."],
"Decreto 338 de 2022, que adiciona el Decreto 1078 de 2015.","Decreto 338/2022");
Q("m1l2",3,"k","El comité directivo de la PGN pide una herramienta para comunicar en una página el estado actual y deseado de ciberseguridad y priorizar inversiones. ¿Qué es lo más adecuado?",
["Los perfiles actual y objetivo del NIST CSF 2.0, vinculados a la matriz de riesgos","La lista completa de los 93 controles del Anexo A, con su estado y su responsable","El informe de vulnerabilidades del último escaneo, ordenado por puntaje CVSS","El organigrama de la Oficina de Tecnología con los cargos de seguridad"],["Es demasiado detallado para la dirección.","Es un insumo técnico parcial.","No comunica madurez."],
"Los perfiles del CSF son un lenguaje de resultados adecuado para la alta dirección.","NIST CSF 2.0");
Q("m1l2",4,"k","Con la entrada en vigencia de la Resolución 2277 de 2025, ¿cuál debería ser la primera acción práctica del asesor de seguridad de la PGN?",
["Actualizar el diagnóstico del MSPI y migrar la SoA a los controles de la versión 2022 de la norma","Suspender el SGSI hasta recibir nuevas instrucciones de MinTIC sobre la transición de los controles","Comprar nuevas herramientas para cumplir los controles que agregó la versión 2022 de la norma ISO/IEC 27001","Certificar de inmediato a la entidad ante un organismo acreditado por el ONAC"],["El SGSI no debe suspenderse.","Primero diagnóstico y brechas; luego inversión basada en riesgo.","La certificación no es obligatoria por la resolución."],
"La resolución alinea el MSPI a ISO/IEC 27001:2022: el primer paso es el diagnóstico y la migración de instrumentos.","Res. MinTIC 2277/2025");

/* 1.3 Políticas y sensibilización */
Q("m1l3",1,"c","¿Qué documento define el 'qué' y el 'por qué' de la seguridad y debe ser aprobado por la alta dirección?",
["La política de seguridad de la información","El procedimiento de gestión de incidentes","El estándar de configuración segura","El registro de capacitación"],["El procedimiento define el cómo.","El estándar fija valores técnicos.","El registro es evidencia."],
"Cláusula 5.2 de ISO/IEC 27001:2022.","ISO/IEC 27001:2022 5.2");
Q("m1l3",1,"c","¿Qué control del Anexo A de la ISO/IEC 27001:2022 trata la concienciación, educación y formación en seguridad?",
["6.3","5.1","8.7","7.3"],["5.1 trata las políticas.","8.7 trata la protección contra malware.","7.3 es el control físico de seguridad de oficinas; la toma de conciencia como requisito es la cláusula 7.3, no el control A 7.3."],
"Control 6.3 del tema de personas.","ISO/IEC 27001:2022 Anexo A 6.3");
Q("m1l3",1,"c","En una campaña de phishing simulado, ¿qué indicador refleja mejor una cultura activa de seguridad?",
["La tasa de reporte de los correos sospechosos","El número de correos enviados","La asistencia a la charla","El número de diapositivas de la presentación"],["Es un dato de actividad, no de resultado.","Mide asistencia, no conducta.","No mide nada útil."],
"La tasa de reporte mide si los usuarios actúan como sensores.","NIST SP 800-50 Rev. 1");
Q("m1l3",2,"c","¿Qué diferencia hay entre la cláusula 7.3 (toma de conciencia) y la 7.2 (competencia) de la ISO/IEC 27001:2022?",
["7.3 exige que todos conozcan la política y su aporte; 7.2, que cada rol tenga la competencia necesaria","Son equivalentes: las dos se cumplen con el mismo plan anual de capacitación y los mismos registros","7.2 aplica solo a los contratistas y 7.3 solo a los servidores de planta de la organización","7.3 aplica solo al personal de TI y 7.2 a la alta dirección"],["Tienen alcances distintos.","Aplica a quienes realizan trabajo que afecta el desempeño de seguridad.","Aplica a todas las personas bajo el control de la organización."],
"Toma de conciencia es general; competencia es por rol.","ISO/IEC 27001:2022 7.2, 7.3");
Q("m1l3",2,"c","Un 'estándar de configuración segura de servidores Linux' con valores concretos de parámetros se ubica en la jerarquía documental como:",
["Estándar técnico o línea base","Política general","Política específica por tema","Registro"],["La política general no contiene parámetros técnicos.","La política específica fija reglas, no valores de configuración.","El registro es evidencia de ejecución."],
"Los estándares y líneas base contienen los valores verificables que materializan las políticas.","Buenas prácticas; CIS Benchmarks");
Q("m1l3",2,"n","La Resolución PGN 254 de 2026 adoptó:",
["La política institucional de uso responsable, seguro y ético de la inteligencia artificial","El manual de funciones y competencias de los cargos de la Oficina de Tecnología de la entidad","El plan estratégico de tecnologías de la información para el período 2025-2028","El reglamento del concurso de méritos y sus etapas"],["El manual de funciones no se adopta por esa resolución.","El PETI es otro instrumento.","El concurso se rige por la Res. 076 de 2026."],
"Res. PGN 254 de 2026 (3-sep-2026).","Res. PGN 254/2026");
Q("m1l3",3,"k","La política de seguridad de la PGN tiene 60 páginas e incluye longitud de contraseñas, reglas de firewall y versiones de TLS. Cada cambio técnico exige reabrir la aprobación de la alta dirección. ¿Qué recomienda?",
["Separar una política general breve de las políticas específicas y los estándares técnicos","Mantenerla así, porque entre más detalle tenga la política, más segura será la configuración","Eliminar la política y conservar solo los procedimientos técnicos de cada plataforma tecnológica de la entidad","Publicarla en internet para que los cambios técnicos sean transparentes"],["El exceso de detalle en la política dificulta su mantenimiento.","La política es requisito de la norma (5.2).","Publicar configuraciones técnicas crea riesgos."],
"La jerarquía documental permite actualizar lo técnico sin reabrir lo estratégico.","ISO/IEC 27001:2022 5.2 y A 5.1");
Q("m1l3",3,"c","¿Qué elementos debe definir un plan de comunicaciones en seguridad conforme a la cláusula 7.4?",
["Qué comunicar, cuándo, a quién y cómo","Solo el presupuesto de las campañas","Solo la lista de correos de la entidad","El nombre del proveedor de la plataforma de correo"],["El presupuesto no es el contenido del 7.4.","Es un insumo, no el plan.","Irrelevante para la cláusula."],
"La cláusula 7.4 exige determinar necesidades de comunicación interna y externa: qué, cuándo, a quién, cómo.","ISO/IEC 27001:2022 7.4");
Q("m1l3",3,"k","Después de tres campañas el clic en phishing simulado bajó de 18 % a 9 %, pero la tasa de reporte sigue en 4 %. ¿Qué acción es la más pertinente?",
["Facilitar y reforzar el reporte, con un botón visible y retroalimentación inmediata","Suspender las campañas, porque el clic ya bajó a la mitad y se cumplió el objetivo","Sancionar disciplinariamente a quienes hicieron clic en más de una campaña del año","Aumentar la dificultad de los correos hasta que nadie haga clic"],["Se pierde el avance y no se trabaja la cultura activa.","Sancionar desincentiva el reporte.","El objetivo no es engañar sino formar."],
"El reporte es la conducta deseada; hay que hacerlo fácil y reconocerlo.","NIST SP 800-50 Rev. 1");
Q("m1l3",4,"k","Un procurador delegado carga un borrador de concepto con datos de investigados en una herramienta pública de IA generativa para mejorar la redacción. ¿Cuál es la respuesta institucional más completa?",
["Gestionarlo como incidente por posible divulgación de información reservada y reforzar la política de IA","Ignorarlo, porque la IA mejora la productividad y el borrador todavía no era un documento oficial de la entidad","Bloquear el acceso a internet de todos los procuradores mientras se expide una política de uso de la IA en la entidad","Enviar un correo general de advertencia sin registrar el hecho ni evaluar los datos expuestos"],["Desconoce la reserva y la Ley 1581.","Es desproporcionado y afecta la misión.","Omite la gestión del incidente (función 13)."],
"Combina gestión de incidentes, protección de datos y política institucional de IA.","Res. PGN 254/2026; Ley 1581/2012; Ley 1712/2014");

/* 1.4 Activos */
Q("m1l4",1,"n","Según la Ley 1712 de 2014, la información cuyo acceso puede negarse porque causaría daño a la intimidad de las personas es:",
["Información pública clasificada","Información pública reservada","Información pública","Información confidencial comercial no regulada"],["La reservada protege intereses públicos.","La pública no tiene restricción.","La ley no usa esa categoría."],
"Art. 18 de la Ley 1712.","Ley 1712/2014 art. 18");
Q("m1l4",1,"n","El término máximo de reserva de la información pública reservada es:",
["15 años","5 años","30 años","Indefinido"],["No es 5.","No es 30.","La ley fija un máximo."],
"Art. 22 de la Ley 1712.","Ley 1712/2014 art. 22");
Q("m1l4",1,"c","¿Qué control del Anexo A de la ISO/IEC 27001:2022 corresponde al inventario de información y otros activos asociados?",
["5.9","8.1","5.12","7.1"],["8.1 es dispositivos de usuario final.","5.12 es clasificación.","7.1 es perímetros de seguridad física."],
"Control 5.9.","ISO/IEC 27001:2022 Anexo A 5.9");
Q("m1l4",2,"c","¿Cuál es la diferencia entre propietario y custodio de un activo de información?",
["El propietario decide la clasificación y los accesos; el custodio implementa los controles","Son la misma persona por definición, porque quien usa el activo responde por su protección","El custodio aprueba los accesos y el propietario ejecuta las copias de respaldo","El propietario siempre es la Oficina de Tecnología y el custodio es el usuario final"],["Pueden ser distintos y normalmente lo son.","Aprobar accesos es del propietario.","TI suele ser custodio, no propietario de información misional."],
"Roles diferenciados en la gestión de activos.","ISO/IEC 27001:2022 A 5.9; MSPI");
Q("m1l4",2,"n","¿Cuáles son los instrumentos de gestión de información pública de la Ley 1712 de 2014?",
["Registro de Activos, Índice de Información Clasificada y Reservada, y Esquema de Publicación","Tabla de retención documental, Plan Institucional de Archivos (PINAR) y Programa de Gestión Documental","Declaración de aplicabilidad, plan de tratamiento de riesgos y política de seguridad","Mapa de riesgos institucional, plan anticorrupción y reporte del FURAG"],["Son instrumentos archivísticos (Ley 594).","Son documentos del SGSI.","Son instrumentos de gestión institucional."],
"Ley 1712 de 2014 y Decreto 1081 de 2015.","Ley 1712/2014; Decreto 1081/2015");
Q("m1l4",2,"n","¿Hasta qué momento es reservada la información de una investigación disciplinaria según la Ley 1712?",
["Hasta que se formule el pliego de cargos","Hasta que quede en firme el fallo de segunda instancia","Hasta que el investigado lo autorice","Por 15 años en todo caso"],["El límite legal es anterior.","No depende del investigado.","15 años es el máximo general, no la regla específica."],
"Art. 19 lit. d de la Ley 1712. El art. 115 del Código General Disciplinario lo precisa: la actuación es reservada hasta la citación a audiencia con pliego de cargos o hasta el archivo definitivo.","Ley 1712/2014 art. 19; Ley 1952/2019 art. 115");
Q("m1l4",3,"k","En el inventario de la PGN, todas las bases de datos aparecen con propietario 'Oficina de Tecnología'. ¿Qué consecuencia tiene?",
["Nadie con autoridad misional decide la clasificación y los accesos, ni acepta los riesgos","Mejora la seguridad, porque la Oficina de Tecnología es la que mejor conoce los sistemas de la entidad","No tiene consecuencias, siempre que la Oficina de Tecnología aplique los controles definidos","Facilita la auditoría, porque hay un solo responsable de todos los activos"],["Conocer el sistema no es tener autoridad sobre la información.","Los controles deben responder a decisiones del propietario.","Concentra responsabilidades sin autoridad."],
"El propietario debe ser la dependencia que produce o usa la información.","ISO/IEC 27001:2022 A 5.9; 6.1.2");
Q("m1l4",3,"c","¿Por qué conviene una sola metodología para el inventario del SGSI y los instrumentos de la Ley 1712?",
["Porque evita duplicar el levantamiento y asegura una clasificación coherente en ambos","Porque la ley prohíbe a las entidades públicas tener más de un inventario de información","Porque el SGSI no exige inventario y puede apoyarse en el de la Ley 1712","Porque el Registro de Activos de Información reemplaza la matriz de riesgos"],["No hay tal prohibición.","El SGSI sí lo exige (A 5.9).","No reemplaza la matriz."],
"Integración recomendada por el MSPI.","MSPI; Ley 1712/2014");
Q("m1l4",3,"k","Un enlace clasifica como 'pública' una base de datos de quejas disciplinarias en indagación, con nombres y cédulas de quejosos e investigados. ¿Cuál es la clasificación correcta?",
["Pública reservada por el proceso disciplinario y clasificada por los datos personales","Pública, porque se trata del ejercicio de la función pública y de la conducta de servidores","Clasificada únicamente, porque el dato que se protege es el nombre del quejoso","Reservada por 15 años sin excepción, contados desde la queja"],["La función pública no hace pública toda la información.","También aplica la reserva del art. 19.","La reserva disciplinaria tiene límite en el pliego de cargos."],
"Ley 1712 arts. 18 y 19.","Ley 1712/2014 arts. 18-19");
Q("m1l4",4,"k","Tras la reestructuración del DL 1851 de 2021, varias dependencias cambiaron. ¿Qué implica para el inventario de activos?",
["Obliga a actualizarlo: revisar propietarios, procesos y clasificación, y ajustar los riesgos","Ninguna, porque los sistemas de información y su infraestructura no cambiaron con la reestructuración","Debe esperar a la próxima auditoría externa, que indicará qué activos se deben ajustar en el inventario","Solo debe actualizarse el organigrama que acompaña al inventario"],["Cambian propietarios y flujos aunque el sistema sea el mismo.","El inventario se actualiza ante cambios.","Afecta también activos y riesgos."],
"El inventario se actualiza ante cambios organizacionales (6.3, 8.2).","ISO/IEC 27001:2022 6.3, 8.2, A 5.9");

/* 1.5 Riesgos */
Q("m1l5",1,"c","Las cuatro opciones de tratamiento de riesgos de seguridad según ISO/IEC 27005:2022 son:",
["Modificar, retener, evitar y compartir","Identificar, analizar, evaluar y tratar","Aceptar, ignorar, transferir y documentar","Prevenir, detectar, corregir y recuperar"],["Son etapas del proceso.","Ignorar no es opción.","Son tipos de control o funciones."],
"Opciones de tratamiento.","ISO/IEC 27005:2022");
Q("m1l5",1,"c","Una vulnerabilidad es:",
["Una debilidad de un activo o control que una amenaza puede explotar","Una causa potencial de un incidente no deseado para la organización","El impacto que un incidente produce sobre los activos de la entidad","La probabilidad de que ocurra un incidente"],["Esa es la definición de amenaza.","El impacto es la consecuencia.","La probabilidad es un componente del riesgo."],
"Distinción amenaza / vulnerabilidad.","ISO/IEC 27000");
Q("m1l5",1,"c","El riesgo residual es:",
["El riesgo que permanece después de aplicar los controles","El riesgo que existe antes de aplicar cualquier control","El riesgo que se transfiere a un tercero con un seguro","El riesgo que se eliminó por completo"],["Ese es el inherente.","Compartir no elimina el residual.","Un riesgo eliminado no es residual."],
"Definición de riesgo residual.","ISO 31000; Guía Función Pública");
Q("m1l5",2,"c","En el esquema de líneas de defensa del MIPG, el área de seguridad de la información que acompaña y monitorea los riesgos de seguridad de los procesos se ubica en:",
["La segunda línea","La primera línea","La tercera línea","La línea estratégica"],["La primera son los líderes de proceso.","La tercera es control interno.","La estratégica es la alta dirección."],
"Segunda línea: acompañamiento, monitoreo y consolidación.","MIPG; Guía Función Pública");
Q("m1l5",2,"c","¿Qué dos enfoques de identificación de riesgos reconoce la ISO/IEC 27005:2022?",
["Basado en eventos y basado en activos","Cualitativo y cuantitativo, según la escala","Basado en fuentes internas y externas de la entidad","Preventivo y correctivo"],["Son métodos de análisis.","Son fuentes de riesgo.","Son tipos de control."],
"Enfoques de identificación.","ISO/IEC 27005:2022");
Q("m1l5",2,"c","¿Cuál de las siguientes redacciones de riesgo es técnicamente adecuada?",
["Pérdida de confidencialidad de expedientes reservados por privilegios excesivos sin revisión","Hackeo de los sistemas de la entidad por parte de delincuentes informáticos externos","Falta de antivirus actualizado en los equipos de las sedes territoriales de la entidad","Riesgo de que pase algo malo en el servidor de expedientes"],["No identifica causa ni consecuencia.","Es una causa o ausencia de control, no un riesgo completo.","Es vaga."],
"Riesgo = causa + evento + consecuencia sobre un activo.","Guía Función Pública v6");
Q("m1l5",3,"k","Un directivo propone contratar un ciberseguro para 'transferir' el riesgo de fuga de datos personales y no invertir en controles. ¿Qué responde el asesor?",
["El seguro comparte el impacto financiero, pero no la responsabilidad legal: complementa los controles","Es correcto, porque transferir el riesgo lo elimina y la aseguradora asume las consecuencias ante la SIC","Es incorrecto, porque las entidades públicas no pueden contratar seguros sobre activos intangibles como los datos","Es correcto si el seguro cubre el 100 % del valor de los datos personales"],["Compartir no elimina el riesgo.","No hay tal prohibición general.","La responsabilidad legal y reputacional persiste."],
"Opción de compartir del 27005; responsabilidad del responsable del tratamiento (Ley 1581).","ISO/IEC 27005:2022; Ley 1581/2012");
Q("m1l5",3,"c","Según la guía de Función Pública, ¿qué determina que un control reduzca efectivamente el riesgo residual?",
["Que esté bien diseñado (responsable, periodicidad, propósito, evidencia) y que se ejecute","Que esté escrito en la política de seguridad y que la alta dirección la haya aprobado","Que la entidad lo haya comprado a un fabricante reconocido y con soporte vigente","Que lo ejecute de forma directa la Oficina de Control Interno"],["Escribirlo no garantiza su diseño ni ejecución.","Adquirir no es operar.","Control interno evalúa; no ejecuta controles de primera línea."],
"Valoración del diseño y la ejecución de los controles.","Guía Función Pública v6");
Q("m1l5",3,"c","Los principios de la ISO 31000:2018 incluyen, entre otros:",
["Integrada, estructurada y exhaustiva, adaptada e inclusiva","Confidencialidad, integridad, disponibilidad y no repudio","Legalidad, finalidad, libertad, veracidad y seguridad del dato","Economía, celeridad y eficacia"],["Son propiedades de la información.","Son principios de la Ley 1581.","Son principios de la función administrativa."],
"Principios de la ISO 31000:2018.","ISO 31000:2018");
Q("m1l5",4,"k","La matriz muestra un riesgo residual 'alto' de indisponibilidad del sistema de gestión disciplinaria que supera el apetito definido. No hay presupuesto este año para el sitio alterno. ¿Qué procede?",
["Escalar a la línea estratégica para que decida un tratamiento alterno o acepte el riesgo de forma documentada","Bajar la calificación del riesgo para que quede dentro del apetito mientras se consigue el presupuesto para el control","No registrarlo en la matriz hasta tener presupuesto, para no dejar un riesgo alto sin tratamiento definido ante un auditor","Trasladarlo a la Oficina de Control Interno para que lo asuma como segunda línea de defensa"],["Manipular la valoración es una falta de integridad.","El riesgo existe aunque no haya presupuesto.","Control interno no asume riesgos de gestión."],
"Riesgos por encima del apetito requieren decisión de la línea estratégica.","ISO 31000; MIPG; ISO/IEC 27001 6.1.3");

/* 1.6 Vulnerabilidades */
Q("m1l6",1,"c","Según CVSS, una vulnerabilidad con puntuación base de 9.1 es de severidad:",
["Crítica","Alta","Media","Baja"],["Alta es 7.0-8.9.","Media es 4.0-6.9.","Baja es 0.1-3.9."],
"Crítica: 9.0-10.0.","FIRST CVSS");
Q("m1l6",1,"c","¿Qué es el catálogo KEV de CISA?",
["Un catálogo de vulnerabilidades con explotación activa conocida","Una lista de tipos de debilidades frecuentes en el software","Un sistema de puntuación de la severidad de cada vulnerabilidad","Un estándar de requisitos para el desarrollo seguro"],["Eso es CWE.","Eso es CVSS.","Eso sería ASVS u otros."],
"Known Exploited Vulnerabilities.","CISA KEV");
Q("m1l6",1,"c","En el OWASP Top 10 de 2021, la categoría A01 es:",
["Broken Access Control (control de acceso roto)","Injection (inyección)","Cryptographic Failures (fallas criptográficas)","Security Misconfiguration (configuración incorrecta)"],["Inyección es A03 en 2021.","Fallas criptográficas es A02.","Configuración incorrecta es A05 en 2021."],
"A01:2021 Broken Access Control.","OWASP Top 10 2021");
Q("m1l6",2,"c","¿Cuál es la diferencia principal entre un análisis de vulnerabilidades y una prueba de penetración?",
["El análisis identifica y prioriza debilidades; la prueba intenta explotarlas para demostrar el impacto","Ninguna: son el mismo servicio con diferente nombre, y ambos entregan una lista de debilidades por severidad","La prueba de penetración usa solo herramientas automáticas y el análisis se hace de forma manual y sin herramientas","El análisis de vulnerabilidades exige explotar las fallas y la prueba solo las enumera"],["Tienen objetivos distintos.","El pentest combina herramientas y trabajo manual.","El análisis no explota."],
"Diferencia de alcance y propósito.","NIST SP 800-115");
Q("m1l6",2,"c","¿Qué estima el EPSS?",
["La probabilidad de que una vulnerabilidad sea explotada en los próximos 30 días","La severidad técnica de una vulnerabilidad según su vector de ataque y su impacto","El costo de remediar una vulnerabilidad según el esfuerzo y las horas requeridas","El número de activos de la entidad afectados por una vulnerabilidad"],["La severidad la mide CVSS.","No estima costos.","No cuenta activos."],
"Exploit Prediction Scoring System de FIRST.","FIRST EPSS");
Q("m1l6",2,"c","Las fases de la NIST SP 800-115 para pruebas de penetración son:",
["Planeación, descubrimiento, ataque y reporte","Preparación, detección, contención y recuperación","Identificar, proteger, detectar y responder","Planear, hacer, verificar y actuar"],["Son fases de respuesta a incidentes.","Son funciones del CSF.","Es el ciclo PHVA."],
"Fases de la SP 800-115.","NIST SP 800-115");
Q("m1l6",3,"k","El escáner reporta 1.200 vulnerabilidades (80 críticas por CVSS) y el equipo solo puede remediar 30 este mes. ¿Cuál es el mejor criterio de priorización?",
["Combinar explotación conocida o probable, exposición a internet y criticidad del activo","Atender las 30 con mayor CVSS sin más análisis, porque ese puntaje ya refleja el riesgo","Atender primero las más fáciles, para mostrar avance en el indicador mensual","Atender primero las más antiguas, porque llevan más tiempo expuestas"],["CVSS solo mide severidad, no riesgo.","Optimiza el indicador, no el riesgo.","La antigüedad no implica mayor riesgo."],
"Priorización basada en riesgo.","CISA KEV; FIRST EPSS; ISO/IEC 27001 A 8.8");
Q("m1l6",3,"k","Un contratista inicia una prueba de penetración al portal de quejas un viernes en la noche con autorización verbal del supervisor. ¿Qué debe hacer el asesor?",
["Suspenderla hasta tener por escrito la autorización, el alcance, las ventanas y los contactos","Permitirla, porque la autorización verbal del supervisor basta para actividades previstas en el contrato","Permitirla si el contratista se compromete a firmar la autorización al día siguiente","Denunciar penalmente al contratista de inmediato por acceso abusivo"],["La autorización debe ser formal y escrita.","No se legaliza después.","Primero se suspende y aclara; la denuncia depende de los hechos."],
"Sin RoE escritas hay riesgo operativo y legal (art. 269A).","NIST SP 800-115; Ley 1273/2009 art. 269A");
Q("m1l6",3,"c","Un servidor legado misional no admite el parche de una vulnerabilidad crítica. ¿Qué es lo adecuado?",
["Aplicar controles compensatorios y documentar la aceptación temporal del riesgo por el propietario","Ignorarla, porque sin parche disponible no hay ninguna medida que la entidad pueda aplicar al servidor","Apagar el servidor de inmediato, sin analizar antes el efecto sobre la operación misional","Retirarla del informe de vulnerabilidades, porque no tiene solución"],["El riesgo existe y debe tratarse.","Puede afectar la misión; requiere análisis.","Ocultarla es falta grave."],
"Controles compensatorios y aceptación formal.","ISO/IEC 27001 A 8.8; 6.1.3");
Q("m1l6",4,"k","Al contratar pruebas de seguridad externas (función 9), ¿qué conjunto de requisitos es más completo para los estudios previos?",
["Metodología reconocida, perfiles certificados, confidencialidad, reglas de enfrentamiento y re-test","El precio más bajo del mercado, con un plazo de ejecución corto y un informe ejecutivo para la dirección","La experiencia de la empresa en años y el número de clientes que haya tenido en el sector público o en el privado","Que la empresa sea extranjera y no tenga vínculos con otras entidades"],["El precio no asegura calidad ni seguridad.","Incompleto.","La nacionalidad no es criterio técnico."],
"Requisitos técnicos y de seguridad para servicios de pruebas.","NIST SP 800-115; Decreto 1082/2015");
})();
