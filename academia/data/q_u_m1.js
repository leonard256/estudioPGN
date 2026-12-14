/* Banco estilo operador (situacional) — Módulo 1. Preguntas originales, no oficiales.
   o[0] es la clave (la app baraja); w explica por qué fallan las demás. g = bloque de caso (PGN.grupos). */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
PGN.grupos = PGN.grupos || {};
PGN.grupos.portal = { titulo:"Bloque de caso: el portal de quejas en línea", ctx:"La PGN tiene un portal de quejas en línea que publica información de interés general y recibe datos personales de los quejosos, incluidos algunos datos sensibles. El portal está protegido por un firewall de aplicaciones web (WAF) y cuenta con un plan de respaldos nocturnos de la base de datos." };
PGN.grupos.ransom = { titulo:"Bloque de caso: ransomware en una procuraduría regional", ctx:"A las 6:40 a. m. la mesa de servicios recibe reportes de una procuraduría regional: los usuarios no pueden abrir archivos del servidor de archivos compartido y aparece una nota de rescate. La regional tiene expedientes disciplinarios en instrucción y bases de datos de quejosos." };
PGN.grupos.contin = { titulo:"Bloque de caso: caída del sistema de gestión disciplinaria", ctx:"El sistema de gestión disciplinaria, que soporta términos legales de las salas y procuradurías delegadas, está fuera de servicio por una falla grave de la infraestructura del centro de datos principal. El BIA estableció para este servicio un MTPD de 24 horas, un RTO de 8 horas y un RPO de 1 hora." };

(function(){ const Q=(l,lv,t,q,o,w,j,s,g)=>PGN.preguntas.push(Object.assign({l,lv,t,q,o,w,j,s,u:1}, g?{g}:{}));

/* Bloque: portal */
Q("m1l13",3,"k","Para justificar ante el comité la arquitectura del portal, el asesor debe explicar la diferencia de propósito entre el WAF y el plan de respaldos. La interpretación correcta es que",
["el WAF es un control preventivo y detectivo de capa 7 que protege la confidencialidad e integridad en tiempo real, y el respaldo es un control correctivo que protege la disponibilidad e integridad.","el WAF es un control de disponibilidad frente a ataques volumétricos, y el respaldo es el control preventivo que evita el robo de los datos personales.","ambos son controles preventivos redundantes que cumplen la misma función sobre capas distintas del portal.","el respaldo es un control detectivo que permite auditar lo ocurrido, y el WAF es el control que restaura la aplicación tras el ataque."],
["El respaldo no evita una exfiltración; tener copia no impide que el dato se robe.","No cumplen la misma función: uno previene, el otro recupera.","Invierte los roles: el respaldo recupera y el WAF previene y detecta."],
"WAF: preventivo/detectivo en capa 7 (C e I). Respaldo: correctivo/recuperación (D e I).","ISO/IEC 27001:2022 A 8.13, 8.20-8.23; OWASP","portal");
Q("m1l13",3,"k","El portal recibe al mismo tiempo un ataque volumétrico que degrada el servicio e intentos de inyección SQL para extraer datos de quejosos. La propuesta de arquitectura más adecuada para atender ambos frentes es",
["implementar o ajustar el WAF para filtrar el tráfico de capa 7 y bloquear las inyecciones antes de llegar al servidor, junto con la mitigación del ataque volumétrico.","endurecer las reglas del firewall de red en capas 3 y 4 e instalar un IDS en modo pasivo para generar alertas.","bloquear el acceso desde fuera del país y actualizar el antivirus del servidor web.","cifrar la base de datos y fortalecer el plan de respaldos para restaurar el servicio si el ataque tiene éxito."],
["El firewall de red no inspecciona la inyección en la capa de aplicación y un IDS pasivo no bloquea.","El bloqueo geográfico es parcial y el antivirus no detiene inyecciones SQL.","Cifrar y respaldar no evitan ninguno de los dos ataques en curso."],
"La inyección SQL es un ataque de capa 7 que se filtra con WAF; la mitigación volumétrica atiende la disponibilidad.","OWASP Top 10 (Injection); ISO/IEC 27001:2022 A 8.20","portal");
Q("m1l13",3,"k","Los respaldos nocturnos del portal fallan tres noches seguidas con un error 403 Forbidden, mientras el WAF funciona con normalidad. La causa más probable que debe analizar el asesor es que",
["el WAF está interpretando la conexión del servidor de respaldo como una amenaza y la está bloqueando.","el servidor de respaldo no tiene espacio suficiente y el servidor web cancela la transferencia.","el portal está desprotegido y el proceso de respaldo aborta por seguridad.","el script de respaldo carece de credenciales y el servidor rechaza la autenticación."],
["La falta de espacio produce otros errores, no un 403 del lado web.","No hay evidencia de desprotección; el WAF está activo.","Un fallo de autenticación suele dar 401, y el patrón coincide con un bloqueo del WAF."],
"El 403 con WAF activo sugiere un falso positivo que bloquea el origen del respaldo.","Buenas prácticas de operación de WAF","portal");
Q("m1l13",2,"k","Confirmado que el WAF bloquea por error al servidor de respaldos, la solución que resuelve el problema sin comprometer la seguridad del portal es",
["crear una regla de excepción acotada en el WAF para el tráfico desde la dirección del servidor de respaldo.","desactivar el WAF durante la ventana nocturna de respaldo.","pasar todas las reglas del WAF a modo de solo monitoreo.","modificar el script para que haga el respaldo más lento y no sea detectado."],
["Deja el portal sin protección durante horas.","Elimina la protección preventiva del portal.","Evadir el control no corrige la configuración y genera riesgo."],
"La excepción mínima y documentada corrige el falso positivo sin bajar la protección.","ISO/IEC 27001:2022 A 8.32 (gestión de cambios)","portal");
Q("m1l13",4,"k","Desaparecen registros de quejosos de la base de producción. El WAF no muestra alertas de inyección en ese momento y la revisión del respaldo de la noche anterior confirma que esos registros tampoco están en él. La relación entre estos hechos indica que",
["la pérdida ocurrió antes del respaldo y fue causada por un evento que el WAF no detecta, como un error de lógica de la aplicación o una eliminación interna.","el respaldo entró en conflicto con el WAF y eso provocó la eliminación de los registros.","el WAF falló al no bloquear un ataque y el respaldo falló al mismo tiempo.","los registros sí están en el respaldo, pero el WAF bloquea la consulta de verificación."],
["No hay mecanismo por el que el respaldo borre datos de producción.","Sin alertas de capa 7 no hay base para suponer un ataque no detectado.","La revisión ya confirmó que no están en el respaldo."],
"Si el dato no está en el respaldo y el WAF no vio nada, el evento fue anterior y ajeno a la capa 7.","Análisis de causa raíz; ISO/IEC 27035","portal");
Q("m1l13",3,"k","El plan de respaldos del portal debe cumplir la política de seguridad, que exige recuperación ante desastres y confidencialidad de los datos personales en todo su ciclo de vida. La solución que cumple es",
["automatizar respaldos cifrados en tránsito y en reposo, almacenados en una ubicación separada y lógicamente aislada, con claves gestionadas de forma independiente del servidor.","generar copias cada hora en otro directorio del mismo servidor web para restaurar más rápido.","replicar a un proveedor de nube pública sin cifrado para asegurar disponibilidad.","usar el WAF como control principal para proteger el archivo de respaldo."],
["Una copia en el mismo servidor se pierde con él y no protege ante ransomware.","Sin cifrado se incumple la confidencialidad y la Ley 1581.","El WAF no es un control de protección de archivos de respaldo."],
"Cifrado, aislamiento y gestión independiente de claves cumplen recuperación y confidencialidad.","ISO/IEC 27001:2022 A 8.13, 8.24; Ley 1581 de 2012 art. 4","portal");

/* Bloque: ransomware */
Q("m1l8",3,"k","Basándose en la fase de detección y reporte del procedimiento de gestión de incidentes, la primera actuación del asesor ante los reportes de la regional es",
["registrar el evento, clasificarlo como incidente de alta severidad y activar el protocolo de escalamiento al equipo de respuesta.","formatear el servidor de archivos para eliminar el malware.","esperar a confirmar si hubo exfiltración antes de registrar el evento.","pagar el rescate para recuperar rápido los expedientes."],
["Formatear es una acción de erradicación prematura que destruye evidencia.","Esperar retrasa el reporte que exige la fase.","Pagar no garantiza la recuperación y financia el delito."],
"En la fase de detección y reporte corresponde registrar, clasificar y escalar.","NIST SP 800-61; ISO/IEC 27035","ransom");
Q("m1l8",3,"k","El equipo de respuesta contuvo la propagación. Basándose en la fase de análisis, la técnica prioritaria es",
["aislar los equipos comprometidos y preservar la evidencia volátil para el análisis del alcance y del vector de entrada.","aplicar de inmediato todos los parches pendientes en la regional.","restaurar los archivos del último respaldo sobre el mismo servidor.","bloquear las cuentas de todos los usuarios de la regional."],
["Parchar es útil pero no es la técnica de análisis.","Restaurar sobre el servidor comprometido arriesga reinfección y destruye evidencia.","Bloquear a todos es desproporcionado sin conocer el alcance."],
"El análisis requiere preservar evidencia y acotar alcance y vector.","NIST SP 800-61; RFC 3227","ransom");
Q("m1l8",2,"k","Para registrar el incidente según su impacto sobre las propiedades de la información, el asesor debe",
["clasificarlo como afectación a la disponibilidad, y a la confidencialidad si se confirma la exfiltración.","clasificarlo únicamente como afectación a la integridad, porque los archivos fueron modificados.","clasificarlo como evento de bajo impacto hasta conocer la causa.","clasificarlo como incumplimiento de la política de uso aceptable."],
["El cifrado afecta sobre todo la disponibilidad, y la exfiltración la confidencialidad.","La regional no puede operar: el impacto no es bajo.","No es una infracción de uso; es un ataque."],
"El cifrado impide el acceso (disponibilidad); la exfiltración afecta la confidencialidad.","ISO/IEC 27001:2022; ISO/IEC 27035","ransom");
Q("m1l7",3,"k","El análisis forense confirma que los datos se exfiltraron antes del cifrado. La primera acción técnica de recuperación es",
["declarar el servidor como no seguro, mantenerlo aislado y restaurar la última copia íntegra y verificada en un entorno nuevo.","restaurar la copia más reciente sobre el mismo servidor y dar el incidente por resuelto.","usar la herramienta de descifrado del antivirus sin restaurar.","negociar con el atacante para que no publique los datos."],
["Restaurar sobre el equipo comprometido puede reactivar la amenaza; el incidente no está resuelto.","No hay garantía de que exista un descifrador eficaz y no corrige la causa.","Negociar no es una acción de recuperación y no garantiza nada."],
"Recuperación segura: entorno nuevo, copia íntegra verificada, servidor comprometido aislado.","NIST SP 800-34; NIST SP 800-61","ransom");
Q("m1l11",3,"k","Se confirma que la base de quejosos de la regional fue exfiltrada. Respecto de la protección de datos personales, la PGN como responsable del tratamiento debe",
["informar a la Superintendencia de Industria y Comercio la violación de los códigos de seguridad y los riesgos para los titulares.","esperar a que algún titular presente una queja para informar.","informar solo al colCERT, porque es la autoridad de incidentes.","abstenerse de informar porque la PGN es una entidad de control."],
["El deber de informar no depende de quejas de los titulares.","El reporte al colCERT no sustituye el deber ante la SIC.","La PGN, como responsable, no está exenta de la Ley 1581."],
"Ley 1581 de 2012, art. 17 lit. n: deber del responsable de informar a la SIC.","Ley 1581 de 2012 art. 17","ransom");
Q("m1l8",3,"k","Una vez cerrado el incidente, y con el fin de dar prioridad a la acción documental, el asesor concluye que lo más relevante es",
["documentar las lecciones aprendidas y la causa raíz, y actualizar el plan de tratamiento de riesgos y los controles.","archivar el caso porque el servicio se restableció.","enviar un correo a todos los servidores sobre ransomware.","sustituir todos los equipos de la regional."],
["El cierre sin lecciones impide mejorar y repetir errores.","Comunicar ayuda, pero no es la acción documental prioritaria.","Es desproporcionado y no documenta nada."],
"La fase posterior al incidente produce lecciones aprendidas que actualizan riesgos y controles.","NIST SP 800-61; ISO/IEC 27001:2022 A 5.27","ransom");

/* Bloque: continuidad */
Q("m1l7",3,"k","Pasaron 20 horas y el equipo de incidentes aún no restablece el servicio. Para decidir si se activa la estrategia formal de continuidad, el criterio que debe aplicar el asesor es",
["comparar el tiempo transcurrido con el MTPD y, ante la proximidad del umbral, transferir el mando al equipo de recuperación.","mantener la gestión del incidente hasta identificar la causa primaria.","esperar a que la alta dirección evalúe la gravedad con la matriz de riesgos.","verificar cuántos activos fueron afectados antes de decidir."],
["Esperar la causa puede superar el MTPD.","La activación debe ser oportuna con base en el umbral del BIA.","Contar activos no responde al criterio de activación."],
"La activación de continuidad se decide frente al MTPD; no se espera la causa raíz.","ISO 22301:2019; NIST SP 800-34","contin");
Q("m1l7",2,"k","Al activar el sitio alterno, el asesor verifica que el último punto recuperable es de hace 50 minutos. Respecto del RPO definido, concluye que",
["se cumple, porque la pérdida potencial de datos es inferior a una hora.","no se cumple, porque el RPO exige recuperar en menos de 8 horas.","no se puede evaluar hasta conocer el RTO real.","se cumple solo si el MTPD no se ha superado."],
["Confunde RPO con RTO.","El RPO se evalúa por la pérdida de datos, independiente del RTO.","El RPO no depende del MTPD."],
"RPO = máxima pérdida de datos tolerable (1 hora). 50 minutos la cumple.","NIST SP 800-34","contin");
Q("m1l7",3,"k","En el ejercicio posterior con la alta dirección se quiere medir la eficacia del liderazgo durante la crisis. La métrica más idónea es",
["el tiempo de demora de las decisiones ejecutivas frente al RTO establecido.","el porcentaje de servidores que completó cursos de continuidad.","el número de servicios secundarios afectados.","la cantidad de listas de chequeo diligenciadas."],
["Mide capacitación, no la actuación del liderazgo en la crisis.","Mide el impacto técnico, no la coordinación directiva.","Mide un registro, no la eficacia de decisión."],
"La eficacia del liderazgo se mide por la oportunidad de sus decisiones frente al objetivo de recuperación.","ISO 22301:2019 8.5","contin");
Q("m1l7",3,"k","Un nuevo servidor se incorpora al equipo del sistema de gestión de continuidad. Para asegurar una base adecuada de habilidades del personal de apoyo, lo primero que corresponde es",
["definir los conocimientos requeridos para cada rol y sus competencias.","impartir cursos generales de concienciación.","crear una política de seguridad y comunicarla.","definir los requisitos de la infraestructura tecnológica."],
["La formación se diseña después de definir qué competencias se requieren.","La política no define competencias de rol.","La infraestructura no es una competencia del personal."],
"ISO 22301 (7.2) exige determinar la competencia necesaria antes de asegurarla con formación.","ISO 22301:2019 7.2","contin");

/* Preguntas individuales */
Q("m1l9",3,"k","Una dirección de seguridad identifica que los atacantes, tras comprometer un punto de acceso, se mueven horizontalmente entre sistemas. La solución moderna y eficaz que debe determinar el asesor es",
["adoptar una arquitectura de confianza cero con microsegmentación de los recursos de red.","obtener una certificación en ISO/IEC 27005 y documentar el plan de continuidad.","suscribir servicios de inteligencia de amenazas e indicadores de compromiso.","instalar un firewall de nueva generación y un WAF en el perímetro."],
["La 27005 no es certificable y no mitiga el movimiento lateral.","La inteligencia ayuda a detectar, pero no limita el movimiento.","El perímetro no controla el tráfico interno este-oeste."],
"La microsegmentación y la confianza cero limitan el movimiento lateral.","NIST SP 800-207");
Q("m1l9",3,"k","El análisis de causa raíz de incidentes críticos muestra credenciales compartidas entre administradores y falta de auditoría individual de cuentas privilegiadas. La solución de mayor impacto permanente es",
["implementar un sistema de gestión de acceso privilegiado con custodia centralizada de credenciales y trazabilidad individual.","revisar la política de identidades y hacer auditorías de segregación de funciones.","migrar a doble factor de autenticación en la red y actualizar el inventario de usuarios.","ampliar las reglas de correlación del SIEM e incorporar inteligencia de amenazas."],
["Revisar la política no elimina las credenciales compartidas.","El MFA no individualiza ni custodia credenciales privilegiadas compartidas.","Detecta mejor, pero no corrige la causa."],
"PAM ataca directamente la causa: custodia, rotación y trazabilidad individual.","ISO/IEC 27001:2022 A 8.2");
Q("m1l9",3,"k","El tráfico web cifrado atraviesa el dispositivo perimetral sin que su contenido sea visible, lo que permite a usuarios internos acceder a servicios de alto riesgo prohibidos. Para aplicar control basado en aplicaciones sobre esas sesiones, el asesor debe proponer",
["activar la inspección SSL/TLS y usar el control de aplicaciones del equipo de seguridad perimetral.","bloquear puertos con listas de acceso basadas en IP de origen y destino.","instalar EDR en los equipos y aplicar políticas de aislamiento.","integrar un IDS con fuentes de inteligencia de amenazas."],
["Las listas por IP no distinguen aplicaciones dentro de HTTPS.","El EDR no controla aplicaciones web en el perímetro.","El IDS no ve el contenido cifrado ni bloquea."],
"Sin descifrado controlado no es posible aplicar control de aplicaciones a sesiones cifradas.","ISO/IEC 27001:2022 A 8.20, 8.23");
Q("m1l6",3,"k","Una entidad cumple los requisitos documentales del SGSI, pero las pruebas de intrusión revelan debilidad ante técnicas avanzadas. Para evaluar el estado actual frente a un modelo técnico externo de comportamiento adversario, el asesor debe",
["usar el marco MITRE ATT&CK para mapear la cobertura de detección y priorizar los puntos ciegos.","repetir la autoevaluación de cumplimiento de ISO/IEC 27001.","comparar el Marco de Ciberseguridad del NIST con los controles operativos.","adquirir una solución SOAR para automatizar la respuesta."],
["La autoevaluación documental ya mostró cumplimiento; no mide técnicas adversarias.","El CSF mide resultados de gestión, no técnicas de ataque.","Automatizar la respuesta no evalúa la brecha de detección."],
"ATT&CK cataloga tácticas y técnicas reales de adversarios y permite medir cobertura.","MITRE ATT&CK");
Q("m1l9",3,"k","El sistema de acceso físico al centro de datos, integrado a la plataforma de ciberseguridad, reporta varios intentos fallidos de ingreso fuera de horario. Para una respuesta unificada física y lógica, verificable y repetible, el asesor debe emplear",
["una plataforma SOAR que orqueste el bloqueo lógico de las cuentas implicadas y la notificación inmediata a la vigilancia física.","un programa de auditoría completa del SGSI.","métricas de tiempo medio de detección y respuesta del personal.","cámaras de mayor resolución y biometría en las puertas."],
["Una auditoría no responde al evento en curso.","Las métricas miden, no responden.","Refuerza lo físico, pero no unifica con lo lógico."],
"SOAR orquesta acciones en varios dominios con trazabilidad.","Buenas prácticas SecOps");
Q("m1l9",3,"k","Se requiere que las vulnerabilidades críticas detectadas en operaciones de seguridad se conviertan automáticamente en riesgos en la herramienta de gobierno, riesgo y cumplimiento, y en tickets de remediación en la mesa de servicios. Para que el flujo funcione, el asesor debe asegurar",
["un esquema de mapeo que relacione cada vulnerabilidad con el activo y su propietario en las tres herramientas.","la medición de la latencia del intercambio de datos.","el nivel de detalle de los planes de acción preaprobados.","la sincronización horaria de las plataformas."],
["La latencia importa, pero sin relación de activos el flujo no tiene sentido.","El detalle del plan es posterior a saber a qué activo y riesgo corresponde.","La sincronización no relaciona activos con riesgos."],
"Sin un mapeo común de activos no se puede traducir una vulnerabilidad técnica en riesgo de negocio y en ticket.","ISO/IEC 27001:2022 A 5.9; ITIL 4");
Q("m1l9",2,"k","Un IDS recién implementado genera miles de alertas diarias, incluido tráfico sospechoso entre la red de desarrollo y la de producción. Para filtrar el volumen e identificar amenazas reales, el asesor debe",
["establecer reglas de correlación que prioricen las alertas sobre activos críticos.","bajar la sensibilidad del IDS para eliminar las alertas.","descartar todas las alertas de baja severidad.","eliminar el tráfico de desarrollo para no ver alertas de producción."],
["Reduce alertas a costa de dejar de detectar.","Una alerta baja puede ser parte de una cadena relevante.","No corrige el problema y afecta la operación."],
"La correlación y la priorización por criticidad separan el ruido de lo relevante.","Buenas prácticas de monitoreo; A 8.16");
Q("m1l8",3,"k","Durante el diseño del SIEM, en la fase de preparación, se busca que los registros permitan investigaciones forenses de amenazas persistentes avanzadas. El criterio técnico que debe analizarse antes de implementar es",
["el periodo de retención de los registros suficiente para investigaciones de incidentes complejos.","el inventario de activos para determinar propietarios.","la actualización de los manuales de incidentes con el nuevo vector.","la matriz de transferencia de riesgos."],
["Es un insumo, pero no responde a la preservación de evidencia de largo plazo.","Es una acción posterior al incidente.","No relacionado con la evidencia."],
"Las APT permanecen meses; sin retención suficiente no hay evidencia.","NIST SP 800-61; A 8.15");
Q("m1l8",3,"k","Entre las 3:00 y las 4:00 a. m. la base de datos principal se vuelve lenta y el firewall registra conexiones salientes a direcciones catalogadas como riesgosas, sin exfiltración confirmada. El director sugiere reiniciar el servidor. Basándose en el proceso de detección y reporte, el asesor debe",
["activar el protocolo de escalamiento y registrar el evento en la bitácora.","reiniciar el servidor como propone el director.","desconectar la base de datos de la red de inmediato.","esperar a confirmar la exfiltración antes de actuar."],
["Reiniciar destruye evidencia y no atiende el proceso.","Es una acción de contención que el enunciado no pide.","Ignorar el indicio es inaceptable."],
"La fase nombrada (detección y reporte) define la acción: escalar y registrar.","NIST SP 800-61; ISO/IEC 27035");
Q("m1l3",3,"k","Tras una nueva estrategia de formación en seguridad, los informes muestran una disminución significativa de incidentes de ingeniería social. Para validar la eficacia del programa, el asesor infiere que",
["el éxito se valida con la reducción de incidentes de alto riesgo, con un enfoque basado en la amenaza.","la eficacia se demuestra con el número de cursos completados y la asistencia.","la evidencia es la firma de recibido de las políticas.","la disminución se explica por el nuevo firewall perimetral."],
["La asistencia mide actividad, no resultado.","La firma no demuestra cambio de conducta.","No hay evidencia que atribuya el cambio al firewall."],
"La eficacia de la sensibilización se mide por resultados de conducta e incidentes.","ISO/IEC 27001:2022 7.3, A 6.3; NIST SP 800-50");
Q("m1l9",2,"k","La evaluación de riesgos indica que la principal vulnerabilidad es la manipulación no autorizada de datos críticos por parte de personal interno con altos privilegios. Para que la política de control de acceso mitigue ese riesgo, el asesor concluye que debe",
["establecer segregación de funciones y mínimo privilegio por defecto según la sensibilidad de los datos.","exigir cambio frecuente de contraseñas con alta complejidad.","implementar doble factor en todos los servicios internos.","remitir la política al plan de tratamiento de riesgos."],
["La contraseña no limita lo que un usuario autorizado puede hacer.","El MFA autentica, pero no restringe al privilegiado.","Remitir no define el control."],
"El abuso de privilegios se mitiga con segregación y mínimo privilegio.","ISO/IEC 27001:2022 A 5.3, 5.15, 8.2");
Q("m1l5",3,"k","Se debe reevaluar la matriz de riesgos tras implementar una nueva plataforma de ciberseguridad, con el objetivo de calcular la consecuencia financiera potencial de los escenarios. Para que la identificación y evaluación sea completa, el asesor debe",
["determinar el factor de impacto para cuantificar cada escenario.","configurar la escala de frecuencia de las amenazas.","inspeccionar la eficacia del diseño de los controles.","definir umbrales para categorizar la defensa."],
["La frecuencia es la probabilidad, no la consecuencia financiera que pide el enunciado.","La eficacia de controles es otra etapa.","No cuantifica la consecuencia."],
"Calcular consecuencia financiera requiere definir el factor de impacto.","ISO/IEC 27005:2022; Guía DAFP");
Q("m1l4",3,"k","Durante el levantamiento del inventario, una delegada registra su sistema misional con 'Oficina de Tecnología' como propietario. Para corregir el inventario según la metodología, el asesor debe",
["asignar como propietario a la dependencia que produce y usa la información, y a la Oficina de Tecnología como custodio.","mantener a la Oficina de Tecnología como propietaria porque administra el servidor.","dejar el campo de propietario vacío hasta la próxima actualización.","asignar como propietario a la Oficina de Control Interno."],
["Administrar no es decidir sobre la información.","Sin propietario nadie acepta riesgos ni aprueba accesos.","Control interno evalúa; no es propietario de información misional."],
"Propietario decide; custodio protege.","ISO/IEC 27001:2022 A 5.9");
Q("m1l4",3,"k","Un ciudadano solicita por derecho de petición el listado de direcciones IP, versiones de software y reglas de firewall de la PGN. El asesor, que proyecta la respuesta, debe",
["negar motivadamente esa información por ser reservada o clasificada por razones de seguridad, citando el fundamento legal, y responder dentro del término.","entregar toda la información por el principio de máxima publicidad.","abstenerse de responder porque es una solicitud técnica.","entregar la información si el ciudadano firma un compromiso de confidencialidad."],
["La máxima publicidad admite excepciones legales.","Toda petición debe responderse en término.","Un compromiso no habilita entregar información reservada."],
"La negativa debe ser motivada con fundamento legal (Ley 1712 arts. 19 y 28) y en término (Ley 1755 de 2015).","Ley 1712 de 2014; Ley 1755 de 2015");
Q("m1l12",3,"k","Un área solicita usar un servicio en la nube de un proveedor no evaluado para procesar datos de quejosos, como excepción al catálogo de la entidad. Según la Política de TI de la PGN, el asesor debe",
["exigir el análisis de riesgos que sustente la excepción y tramitar la solicitud ante el Comité de Control de Cambios.","autorizar el uso porque la política permite servicios en nube para producción.","negar la solicitud sin análisis porque el proveedor no está en el catálogo.","permitir el uso mientras el área firma un acuerdo de confidencialidad."],
["La política permite nube, pero las excepciones requieren análisis de riesgos y autorización.","La política prevé la excepción con análisis; negar sin evaluar no aplica el procedimiento.","El acuerdo de confidencialidad no sustituye la autorización."],
"TI-PO-15 numeral 5.2.5.5: excepciones autorizadas por la Oficina con análisis de riesgos; Comité de Control de Cambios.","PGN TI-PO-15 v2 (2025), 5.2.5.5");
Q("m1l12",3,"k","Está por terminar el contrato de un servicio de analítica que opera en la plataforma del proveedor. Antes de suscribir el acta de terminación, el supervisor consulta al asesor, quien debe indicar que",
["se asegure la migración y entrega de la información, del desarrollo y del código fuente, así como de usuarios y claves de administración con transferencia de conocimiento.","basta con verificar que se pagaron todas las facturas.","el proveedor puede conservar la información como respaldo durante un año.","la entrega de código fuente solo procede si se pactó una cláusula de propiedad intelectual."],
["El cierre financiero no protege la continuidad ni la información.","La información debe entregarse y, en su caso, eliminarse; no queda en poder del proveedor.","La política exige velar por la entrega del desarrollo y el código fuente."],
"TI-PO-15 numeral 5.2.9 (gestión de proveedores).","PGN TI-PO-15 v2 (2025), 5.2.9");
Q("m1l12",2,"k","Al priorizar el portafolio de seguridad de la próxima vigencia, el asesor debe atender la brecha del PETI sobre el aumento de ataques de phishing que llegan a los buzones institucionales. Esa brecha corresponde a",
["la protección avanzada del correo electrónico.","la consolidación del SGSI y su marco documental.","la gestión de identidades digitales.","el aseguramiento técnico con pruebas de penetración."],
["Es BR-SEG-03, no atiende el vector de correo.","Es BR-SEG-05, sobre identidades.","Es BR-SEG-02, sobre pruebas y monitoreo."],
"BR-SEG-07: protección avanzada del correo para reducir phishing.","PGN PETI, tabla de brechas de Seguridad");
Q("m1l1",3,"k","Una auditoría interna encuentra que la declaración de aplicabilidad marca como implementado el control de prevención de fuga de datos, pero la herramienta solo cubre el correo y no los equipos ni la nube. El asesor debe",
["tratarlo como no conformidad, corregir la declaración de aplicabilidad y ajustar el plan de tratamiento con responsable y fecha.","excluir el control de la declaración para evitar la no conformidad.","mantener la declaración porque el control está parcialmente implementado.","esperar la auditoría de certificación para decidir."],
["Excluir sin justificación por riesgo agrava el hallazgo.","La declaración debe reflejar el estado real.","La reacción ante una no conformidad debe ser oportuna."],
"ISO/IEC 27001:2022, 6.1.3 y 10.2.","ISO/IEC 27001:2022");
Q("m1l2",3,"k","La alta dirección pide saber si la entidad 'cumple' en ciberseguridad para decidir inversiones. La respuesta técnica más adecuada del asesor es",
["presentar el estado frente al MSPI y el perfil actual y objetivo del NIST CSF 2.0, con las brechas priorizadas por riesgo.","entregar la lista completa de controles del Anexo A con su estado.","afirmar que la entidad cumple porque tiene políticas aprobadas.","presentar el último informe de vulnerabilidades."],
["Es demasiado detallado y no orienta la decisión.","Tener políticas no demuestra cumplimiento ni madurez.","Es un insumo técnico parcial."],
"El MSPI mide cumplimiento; los perfiles del CSF comunican madurez y brechas para decidir.","Res. MinTIC 2277 de 2025; NIST CSF 2.0");
Q("m1l6",3,"k","El escáner reporta 900 vulnerabilidades, 60 de ellas críticas por CVSS, y el equipo solo puede remediar 25 este mes. Para priorizar, el asesor debe",
["combinar la explotación conocida o probable (KEV, EPSS), la exposición a internet y la criticidad del activo según el inventario.","atender las 25 de mayor puntaje CVSS.","atender primero las más fáciles para mostrar avance.","atender primero las más antiguas."],
["CVSS mide severidad, no riesgo.","Optimiza el indicador, no el riesgo.","La antigüedad no determina el riesgo."],
"Priorización basada en riesgo.","CISA KEV; FIRST EPSS; A 8.8");
Q("m1l6",3,"k","Un contratista inicia una prueba de penetración al portal un viernes en la noche con autorización verbal. El asesor debe",
["suspender la prueba hasta formalizar reglas de enfrentamiento escritas con alcance, ventanas y contactos.","permitirla porque hay autorización verbal del supervisor.","permitirla si el contratista firma la autorización el lunes.","presentar denuncia penal contra el contratista."],
["La autorización debe ser formal y previa.","No se legaliza después.","Primero se suspende y formaliza; la denuncia depende de los hechos."],
"Sin RoE hay riesgo operativo y legal (Ley 1273, art. 269A).","NIST SP 800-115");
Q("m1l10",3,"k","El portal de radicación deja de funcionar porque venció su certificado TLS durante el fin de semana. La acción correctiva de fondo es",
["establecer un inventario de certificados con alertas, renovación automatizada donde sea posible y un responsable asignado.","instalar un certificado autofirmado mientras se renueva.","desactivar HTTPS temporalmente.","comprar certificados de mayor vigencia."],
["Genera advertencias y debilita la confianza.","Expone la información transmitida.","No resuelve la gestión del ciclo de vida."],
"Gestión del ciclo de vida de certificados (A 8.24).","ISO/IEC 27001:2022 A 8.24");
Q("m1l11",3,"k","Un exservidor, cuya cuenta no fue deshabilitada al retirarse, ingresa al sistema disciplinario. Además del incidente, el asesor debe identificar como falla de control principal",
["la falta de integración del ciclo de vida de identidades con las novedades de personal.","la ausencia de un antivirus actualizado.","la falta de cifrado de la base de datos.","la ausencia de un WAF en el sistema."],
["El antivirus no gestiona cuentas.","El cifrado no impide el acceso con credenciales válidas.","El WAF no detecta un acceso con credenciales legítimas."],
"Controles 5.16 y 5.18; la conducta puede encuadrar en el art. 269A del Código Penal.","ISO/IEC 27001:2022 A 5.16, 5.18; Ley 1273 de 2009");
Q("m1l3",3,"k","Un procurador carga en una herramienta pública de IA generativa un borrador con datos de investigados para mejorar la redacción. La respuesta institucional más completa es",
["gestionarlo como incidente de posible divulgación de información reservada y datos personales, y reforzar la aplicación de la política institucional de IA con herramientas autorizadas y sensibilización.","no actuar porque la IA mejora la productividad.","bloquear el acceso a internet de todos los procuradores.","enviar un correo general sin registrar el hecho."],
["Desconoce la reserva y la Ley 1581.","Es desproporcionado.","Omite la gestión del incidente."],
"Res. PGN 254 de 2026 (política de IA), Ley 1581 y Ley 1712.","Res. PGN 254 de 2026");
})();
