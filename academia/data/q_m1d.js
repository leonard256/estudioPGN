/* Banco — Módulo 1: preguntas sobre ISO/IEC 27001:2022, MSPI (Documento Maestro v5), Res. 500 de 2021, Res. 746 de 2022,
   Res. 2277 de 2025, Decreto 612 de 2018 y Lineamientos de Gestión de Incidentes de MinTIC (v5, 2025).
   Verificadas contra los textos de "Recursos estudio/iso27001 y mspi" el 14-dic-2026. Preguntas originales, no oficiales. o[0] es la clave. */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
(function(){
const Q=(l,lv,t,q,o,w,j,s,u)=>PGN.preguntas.push(u?{l,lv,t,q,o,w,j,s,u:1}:{l,lv,t,q,o,w,j,s});

/* ---------- ISO/IEC 27001:2022 (lección 1.1) ---------- */
Q("m1l1",1,"c","Según la ISO/IEC 27001:2022, la política de seguridad de la información y las políticas temáticas específicas (control 5.1) deben ser, entre otros requisitos:",
["Aprobadas por la dirección, comunicadas y revisadas a intervalos planificados","Aprobadas solo por el oficial de seguridad y guardadas como documentos reservados","Revisadas únicamente cuando ocurra un incidente grave o un hallazgo de auditoría","Elaboradas por el proveedor de tecnología y aceptadas por el supervisor"],
["La aprobación es de la dirección y deben comunicarse.","Se revisan a intervalos planificados y ante cambios significativos.","La responsabilidad es de la organización."],
"Control 5.1 del Anexo A.","ISO/IEC 27001:2022, Anexo A 5.1");

Q("m1l1",2,"c","¿Qué control del Anexo A de la ISO/IEC 27001:2022 exige que la información sobre amenazas se recopile y analice para producir información sobre amenazas?",
["5.7 Inteligencia de amenazas","8.16 Seguimiento de actividades","5.24 Planificación y preparación de la gestión de incidentes","8.8 Gestión de vulnerabilidades técnicas"],
["El 8.16 trata el monitoreo de redes y sistemas en busca de comportamientos anómalos.","El 5.24 trata la preparación para gestionar incidentes.","El 8.8 trata las vulnerabilidades técnicas."],
"El 5.7 es uno de los controles nuevos de la versión 2022.","ISO/IEC 27001:2022, Anexo A 5.7");

Q("m1l1",2,"c","El control 5.23 de la ISO/IEC 27001:2022 exige que, para los servicios en la nube, se establezcan conforme a los requisitos de seguridad de la organización los procesos de:",
["Adquisición, uso, gestión y finalización","Diseño, codificación y pruebas","Clasificación, etiquetado y destrucción","Copia de seguridad y restauración únicamente"],
["Eso es el ciclo de desarrollo (8.25 a 8.29).","Eso corresponde a la gestión de información (5.12 a 5.14 y 7.14).","Es más amplio: incluye la salida del servicio."],
"Control 5.23, nuevo en la versión 2022. La finalización obliga a prever la salida del proveedor y la recuperación de los datos.","ISO/IEC 27001:2022, Anexo A 5.23");

Q("m1l1",2,"c","Según la cláusula 10.2 de la ISO/IEC 27001:2022, cuando ocurre una no conformidad la organización debe primero:",
["Reaccionar ante ella, corregirla y hacer frente a las consecuencias","Esperar a la siguiente auditoría externa para confirmar que existe o descartarla","Actualizar la política de seguridad y comunicarla a todo el personal","Sancionar al responsable del proceso en el que ocurrió la falla"],
["La norma exige reaccionar cuando ocurre.","Puede ser una consecuencia, pero no es el primer requisito.","La norma no exige sanciones; exige análisis de causas y acciones correctivas."],
"Después debe evaluar la necesidad de eliminar las causas (revisión, determinación de causas, no conformidades similares), implementar las acciones y revisar su eficacia.","ISO/IEC 27001:2022, cláusula 10.2");

Q("m1l1",2,"c","Según la cláusula 7.4 de la ISO/IEC 27001:2022, al determinar las comunicaciones internas y externas del SGSI la organización debe definir:",
["Qué comunicar, cuándo, con quién y cómo hacerlo","Solo el canal de comunicación con los entes de control","El presupuesto anual de comunicaciones y su responsable","El nombre de cada destinatario externo"],
["La cláusula es más amplia.","No es un requisito de la cláusula 7.4.","La cláusula habla de con quién comunicar, no de una lista nominal."],
"En la versión 2022 la cláusula quedó con cuatro elementos: qué, cuándo, con quién y cómo comunicar.","ISO/IEC 27001:2022, cláusula 7.4");

Q("m1l1",3,"k","El oficial de seguridad de la PGN detecta que los servidores de producción tienen relojes desfasados varios minutos entre sí, lo que impide correlacionar eventos en el SIEM. ¿Qué control del Anexo A se está incumpliendo?",
["8.17 Sincronización del reloj","8.13 Copias de seguridad de la información","5.30 Preparación de las TIC para la continuidad","8.12 Prevención de fugas de datos"],
["Las copias no se relacionan con la correlación de eventos.","Trata la resiliencia de las TIC frente a la continuidad.","Trata la fuga de información confidencial."],
"Control 8.17: los relojes deben sincronizarse con fuentes de tiempo aprobadas. Sin ello, la evidencia de un incidente pierde valor y la correlación falla.","ISO/IEC 27001:2022, Anexo A 8.17",1);

/* ---------- MSPI y normativa MinTIC (lección 1.2) ---------- */
Q("m1l2",1,"n","Según el Documento Maestro del MSPI (versión 5 de 2025), las fases del modelo son:",
["Diagnóstico, planificación, operación, evaluación y mejoramiento continuo","Planificación, implementación, verificación, ajuste y cierre del proyecto","Gobernar, identificar, proteger, detectar, responder y recuperar","Diagnóstico, diseño, construcción, pruebas, despliegue y soporte"],
["Son cuatro etapas genéricas que no corresponden al MSPI.","Son funciones del NIST CSF.","Son etapas de un proyecto de software."],
"El modelo tiene cinco fases sobre el ciclo PHVA. En la versión 5 la tercera se llama operación.","MinTIC, Documento Maestro del MSPI v5 (21-abr-2025)");

Q("m1l2",2,"n","Según el Documento Maestro del MSPI, el autodiagnóstico con el instrumento de evaluación MSPI debe hacerse:",
["Antes de la planificación, y actualizarse al terminar la evaluación del desempeño","Solo cuando lo solicite la Contraloría o MinTIC dentro de una auditoría a la entidad","Al final de cada vigencia, después de la auditoría externa del sistema de gestión de seguridad","Una única vez, al adoptar el modelo por resolución"],
["No depende de una solicitud de un ente de control.","Se hace al iniciar y se actualiza tras la evaluación del desempeño.","Se repite para medir el avance de la madurez."],
"El resultado actualizado sirve de insumo para la fase de mejoramiento continuo.","MinTIC, Documento Maestro del MSPI v5, num. 6");

Q("m1l2",2,"n","La Resolución 2277 de 2025 de MinTIC actualizó el Anexo 1 de la Resolución 500 de 2021 porque:",
["El MSPI se basaba en la ISO/IEC 27001:2013 y la norma se actualizó en 2022","La Resolución 500 había sido declarada nula por el Consejo de Estado en 2024","El Decreto 338 de 2022 eliminó el MSPI y ordenó reemplazarlo por otro modelo","Las entidades públicas dejaron de estar obligadas al MSPI"],
["No hay tal declaratoria.","El Decreto 338 fortaleció la gobernanza; no eliminó el MSPI.","Siguen obligadas como sujetos de la Política de Gobierno Digital."],
"Considerandos y art. 1 de la Res. 2277. Además derogó guías anteriores contrarias a la nueva versión (art. 2).","Res. MinTIC 2277 de 2025, arts. 1 y 2");

Q("m1l2",3,"n","Un consultor propone clasificar los incidentes de la PGN con la Guía 21 de MinTIC de 2014. ¿Qué le responde el asesor?",
["Que fue derogada por la Resolución 2277 de 2025 y debe usar los lineamientos del MSPI actualizado","Que es la guía vigente y obligatoria, y que debe aplicarla sin modificar sus categorías ni sus tiempos","Que solo aplica a las entidades territoriales, y que la PGN debe usar una clasificación propia de los incidentes","Que se puede usar si la aprueba el comité de control interno de la entidad"],
["La Res. 2277 la derogó expresamente (art. 2.1).","No hay tal distinción.","Un comité no puede revivir una guía derogada."],
"El art. 2 de la Res. 2277 deroga, entre otras, la Guía 21 y la guía 4.0 de incidentes, el MSPI 3.0.2 y 4.0, las guías de roles, indicadores, activos y nube, y el instrumento de autoevaluación de 2022.","Res. MinTIC 2277 de 2025, art. 2",1);

Q("m1l2",2,"n","Según el Decreto 612 de 2018, el Plan de Seguridad y Privacidad de la Información y el Plan de Tratamiento de Riesgos de Seguridad y Privacidad de la Información deben:",
["Integrarse al Plan de Acción y publicarse en la web a más tardar el 31 de enero de cada año","Enviarse a MinTIC para su aprobación previa a más tardar el 31 de diciembre del año anterior","Mantenerse como documentos reservados, porque describen las debilidades de la entidad","Adoptarse cada cuatro años, junto con el Plan Nacional de Desarrollo"],
["El decreto no exige aprobación de MinTIC.","Se publican.","Se integran anualmente al Plan de Acción."],
"Art. 2.2.22.3.14 del Decreto 1083 de 2015, adicionado por el Decreto 612 de 2018: integra doce planes, entre ellos el PETI y los dos de seguridad.","Decreto 612 de 2018");

Q("m1l2",2,"n","Según la Resolución 500 de 2021, los sujetos obligados deben establecer los procesos de retención y destrucción final de la información digital siguiendo:",
["Las normas de gestión documental digital del Archivo General de la Nación","Las instrucciones del proveedor de nube que almacena la información digital","Exclusivamente los controles de borrado de la norma ISO/IEC 27002","El criterio de cada jefe de oficina sobre la utilidad de sus archivos digitales"],
["La resolución remite a las normas del AGN.","La 27002 es un estándar de referencia, no la norma a la que remite el art. 12.","Debe haber procesos y procedimientos institucionales."],
"Art. 12 de la Res. 500 de 2021. Por eso las tablas de retención documental también rigen la información digital.","Res. MinTIC 500 de 2021, art. 12");

Q("m1l2",3,"n","La Resolución 746 de 2022 de MinTIC adicionó a la Resolución 500 de 2021 obligaciones sobre:",
["Protección de datos personales y seguridad en la relación con los proveedores","Creación del colCERT y de los equipos de respuesta de cada sector administrativo","Firma electrónica de los actos administrativos y sellado de tiempo","Teletrabajo de los servidores públicos y uso de equipos personales"],
["El colCERT no fue creado por esa resolución.","No es su objeto.","No es su objeto."],
"Adicionó el num. 7 al art. 5, los nums. 12 y 13 al art. 6 (incluida la transferencia internacional de datos en servicios de nube) y el art. 6.1 sobre relaciones con proveedores.","Res. MinTIC 746 de 2022");

Q("m1l2",3,"k","La PGN va a contratar un servicio de seguridad gestionado que almacena registros con datos personales en una nube fuera de Colombia. ¿Qué exige la normativa de MinTIC al adquirirlo?",
["Adoptar medidas para cumplir la Ley 1581, en especial sobre la transferencia internacional de datos","Verificar que el proveedor tenga certificación ISO/IEC 27001 vigente, lo que reemplaza las demás obligaciones","Ninguna medida especial, porque los registros técnicos de seguridad no son datos personales","Pedir a MinTIC una autorización previa para cada transferencia de registros"],
["La certificación ayuda, pero no reemplaza las obligaciones de protección de datos.","Los registros pueden contener datos personales (usuarios, direcciones IP).","La norma no exige autorización de MinTIC."],
"Res. 500 de 2021, art. 6 num. 13, adicionado por la Res. 746 de 2022. El art. 6.1 exige además roles definidos, análisis de riesgos de integración y plan de salida.","Res. MinTIC 746 de 2022, arts. 2 y 3",1);

/* ---------- Gestión de incidentes (lección 1.8) ---------- */
Q("m1l8",2,"n","Según la Resolución 500 de 2021 y los Lineamientos de Gestión de Incidentes de MinTIC, ¿qué incidentes deben reportarse al CSIRT Gobierno/colCERT una vez identificados, para recibir apoyo y coordinación?",
["Los clasificados como Muy Grave y Grave","Todos los incidentes, antes de clasificarlos","Solo los que involucren datos personales","Solo los que afecten infraestructura crítica de otra entidad"],
["La clasificación determina el canal y el momento del reporte.","Los incidentes con datos personales se reportan además a la SIC.","No es el criterio de la norma."],
"Art. 9 num. 3 de la Res. 500. Los Menos Graves y Menores se reportan por el formulario del colCERT una vez gestionados.","Res. MinTIC 500 de 2021, art. 9; Lineamientos de Gestión de Incidentes v5");

Q("m1l8",2,"n","Los Lineamientos de Gestión de Incidentes de MinTIC (versión 5 de 2025) clasifican la prioridad de atención en:",
["Muy Grave, Grave, Menos Grave y Menor","Crítico, alto, medio, bajo e informativo","Rojo, amarillo y verde","Nivel 1, nivel 2 y nivel 3"],
["Esa escala es común en herramientas comerciales, no la de los lineamientos.","No es la escala de MinTIC.","No es la escala de MinTIC."],
"La prioridad se calcula con el impacto funcional actual, el impacto funcional futuro y la urgencia.","MinTIC, Lineamientos de Gestión de Incidentes v5 (2025)");

Q("m1l8",3,"n","Según los Lineamientos de Gestión de Incidentes de MinTIC, el tiempo máximo de atención del equipo de respuesta para un incidente Muy Grave es de:",
["20 minutos","2 horas","24 horas","15 días hábiles"],
["Es el tiempo para un incidente Menor.","No es un tiempo de atención de la tabla.","Es el plazo de la SIC para reportar incidentes con datos personales."],
"Tabla de tiempos: Muy Grave 20 minutos, Grave 45 minutos, Menos Grave 1 hora, Menor 2 horas. Cada entidad puede ajustarlos según sus recursos y la criticidad de los activos.","MinTIC, Lineamientos de Gestión de Incidentes v5, num. 9.2.8");

Q("m1l8",2,"n","La Resolución 500 de 2021 organiza las actividades de la gestión de incidentes de seguridad digital en las etapas de:",
["Prevención; protección y detección; respuesta y comunicación; recuperación y aprendizaje","Identificación del incidente; contención; erradicación de la causa; y cierre con informe al jefe","Planear, hacer, verificar y actuar, según el ciclo de mejora continua","Detección, denuncia ante la autoridad, investigación y sanción"],
["Es una simplificación que no corresponde al art. 17.","Es el ciclo de mejora, no las etapas del art. 17.","No son las etapas de la norma."],
"Art. 17 de la Res. 500 de 2021.","Res. MinTIC 500 de 2021, art. 17");

Q("m1l8",3,"k","Un incidente de ransomware cifró una base de datos con datos personales de ciudadanos y quedó clasificado como Grave. ¿Qué reportes externos corresponden?",
["Al CSIRT Gobierno/colCERT por ser Grave, y a la SIC dentro de los 15 días hábiles siguientes a detectarlo","Solo a la SIC, porque hay datos personales y esa autoridad se encarga de avisar al colCERT y al CSIRT Gobierno","Solo al colCERT, porque es un incidente técnico y los datos se cifraron, pero no se divulgaron","Ninguno hasta terminar la recuperación y confirmar que no hubo copia de los datos"],
["Falta el reporte al CSIRT por la gravedad.","Falta el reporte a la SIC por los datos personales.","Los incidentes Graves se reportan una vez identificados."],
"Res. 500, art. 9; Lineamientos de Gestión de Incidentes; Circular Única de la SIC (15 días hábiles desde que se detecta y se pone en conocimiento del área encargada).","Res. MinTIC 500 de 2021; Circular Única SIC",1);

})();
