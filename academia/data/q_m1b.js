/* Banco de preguntas originales — Módulo 1, lecciones 1.7 a 1.11 y casos integradores. No oficiales. */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
(function(){ const Q = (l, lv, t, q, o, w, j, s) => PGN.preguntas.push({ l, lv, t, q, o, w, j, s });

/* 1.7 Continuidad */
Q("m1l7",1,"c","El RPO (Recovery Point Objective) representa:",
["La máxima pérdida de datos tolerable, medida en tiempo desde el último punto recuperable","El tiempo máximo aceptable para restablecer el servicio después de una interrupción grave","El tiempo medio que transcurre entre dos fallas consecutivas del mismo sistema","El tiempo para verificar los datos después de recuperar el sistema"],["Eso es el RTO.","Eso es MTBF.","Eso es WRT."],
"RPO = punto de recuperación, tiempo hacia atrás.","NIST SP 800-34; ISO 22301");
Q("m1l7",1,"c","El RTO (Recovery Time Objective) representa:",
["El tiempo máximo aceptable para restablecer un sistema interrumpido","La frecuencia con la que se hacen las copias de respaldo del sistema","La cantidad de datos que se puede perder sin afectar la operación del servicio","El tiempo de vida útil del hardware que soporta el sistema"],["La frecuencia de respaldo deriva del RPO.","Eso es el RPO.","No tiene relación."],
"RTO = tiempo de recuperación, hacia adelante.","NIST SP 800-34");
Q("m1l7",1,"c","¿Qué norma ISO especifica los requisitos de un sistema de gestión de continuidad del negocio?",
["ISO 22301","ISO/IEC 27005","ISO/IEC 20000-1","ISO 9001"],["27005 es riesgos de seguridad.","20000-1 es gestión de servicios de TI.","9001 es calidad."],
"ISO 22301:2019.","ISO 22301:2019");
Q("m1l7",2,"c","¿Qué relación deben cumplir RTO, WRT y MTD?",
["RTO + WRT ≤ MTD","RTO ≥ MTD","RPO + RTO = MTD","WRT ≥ RTO + MTD"],["El RTO debe ser menor que el MTD.","No es la relación definida.","Es incoherente."],
"Relación de NIST SP 800-34 / BIA.","NIST SP 800-34 Rev. 1");
Q("m1l7",2,"c","¿Cuál es el segundo paso del proceso de planeación de contingencias de la NIST SP 800-34 Rev. 1?",
["Realizar el análisis de impacto en el negocio (BIA)","Desarrollar el plan de contingencia del sistema y aprobarlo","Probar el plan y capacitar al personal de recuperación","Mantener el plan con revisiones periódicas"],["Es el quinto.","Es el sexto.","Es el séptimo."],
"1 política, 2 BIA, 3 controles preventivos, 4 estrategias, 5 plan, 6 pruebas, 7 mantenimiento.","NIST SP 800-34 Rev. 1");
Q("m1l7",2,"c","Un sitio alterno con infraestructura y datos replicados casi en tiempo real, que permite recuperar en minutos u horas, se denomina:",
["Sitio caliente","Sitio frío","Sitio tibio o warm","Sitio móvil"],["El frío tiene solo espacio y energía.","El tibio tiene infraestructura parcial.","El móvil es una modalidad distinta."],
"Hot site.","NIST SP 800-34");
Q("m1l7",3,"k","El sistema de gestión disciplinaria se respalda cada noche a las 11 p. m. El BIA fija un RPO de 4 horas. ¿Qué concluye?",
["El RPO no se cumple: se podrían perder hasta 24 horas de datos y el máximo tolerable es de 4","El RPO se cumple, porque hay un respaldo diario y la restauración tarda menos de 4 horas en condiciones normales","El RPO se cumple, pero el RTO no, porque el respaldo se hace fuera del horario laboral de la entidad","Es suficiente si el respaldo nocturno es completo y no incremental"],["Diario implica hasta 24 horas de pérdida.","El caso trata del RPO.","El tipo de respaldo no cambia la frecuencia."],
"La frecuencia de respaldo debe ser ≤ RPO.","NIST SP 800-34");
Q("m1l7",3,"k","MTD del servicio de radicación: 8 horas. RTO del DRP: 6 horas. Verificar y cuadrar datos tarda 4 horas. ¿Cuál es la conclusión?",
["No es viable: RTO más WRT suman 10 horas y superan el MTD de 8","Es viable, porque el RTO de 6 horas es menor que el MTD de 8 horas","Es viable, porque el tiempo de verificación de los datos no se cuenta en el MTD","Es viable si se aumenta el MTD a 10 horas"],["Falta sumar el WRT.","El WRT sí cuenta.","El MTD lo determina el impacto, no se ajusta por conveniencia."],
"RTO + WRT ≤ MTD.","NIST SP 800-34");
Q("m1l7",3,"c","Frente a ransomware, ¿por qué la replicación síncrona por sí sola no garantiza la recuperación?",
["Porque también replica los datos cifrados; se necesitan copias inmutables o fuera de línea","Porque la replicación es más lenta que el respaldo y no alcanza a copiar los últimos cambios","Porque la replicación no funciona entre la nube y los centros de datos propios de la entidad","Porque la replicación solo copia los metadatos de los archivos"],["Suele ser más rápida.","Sí funciona en la nube.","Copia los datos."],
"La regla 3-2-1-1-0 incluye una copia inmutable o fuera de línea.","ISO/IEC 27001 A 8.13");
Q("m1l7",4,"k","El plan de pruebas del DRP de la PGN solo contempla revisiones documentales anuales. ¿Qué recomienda el asesor?",
["Un programa escalonado: ejercicios de mesa, restauraciones por componentes y pruebas de conmutación","Mantener la revisión documental anual, porque cumple la norma y no pone en riesgo la operación de los sistemas","Hacer de inmediato una interrupción total en producción, sin preparación, para medir la capacidad real","Eliminar las pruebas para no afectar la operación y confiar en la garantía del proveedor"],["Sin pruebas reales no hay evidencia de capacidad.","Riesgo operativo innecesario.","Las pruebas son requisito (ISO 22301 8.5; SP 800-34 paso 6)."],
"Pruebas progresivas con evidencia.","ISO 22301:2019 8.5; NIST SP 800-34");

/* 1.8 Incidentes */
Q("m1l8",1,"c","Según la NIST SP 800-61 Rev. 2, la fase posterior a 'detección y análisis' es:",
["Contención, erradicación y recuperación","Preparación del equipo y de las herramientas","Actividad posterior al incidente","Identificación de los activos afectados y de sus dueños"],["La preparación es la primera.","Es la última.","No es fase del ciclo."],
"Ciclo de la Rev. 2.","NIST SP 800-61 Rev. 2");
Q("m1l8",1,"c","¿Qué diferencia hay entre un evento y un incidente de seguridad?",
["Todo incidente es un evento, pero no todo evento compromete o amenaza la seguridad","Ninguna: son sinónimos, y la norma usa los dos términos para el mismo tipo de hecho registrado","Un evento siempre es más grave que un incidente, porque afecta a varios sistemas a la vez","Un incidente siempre implica un delito, y un evento solo una falla técnica"],["No son sinónimos.","Al contrario.","No todo incidente es delito."],
"Definiciones de ISO/IEC 27000 y 27035.","ISO/IEC 27035-1");
Q("m1l8",1,"c","¿Qué control del Anexo A de la ISO/IEC 27001:2022 trata la recolección de evidencia?",
["5.28","5.24","8.15","6.8"],["5.24 es planificación de la gestión de incidentes.","8.15 es registro de eventos (logging).","6.8 es reporte de eventos por el personal."],
"Control 5.28.","ISO/IEC 27001:2022 A 5.28");
Q("m1l8",2,"c","La NIST SP 800-61 Rev. 3 (2025) se caracteriza por:",
["Alinear la respuesta a incidentes con las funciones del NIST CSF 2.0","Eliminar la fase de preparación y empezar el ciclo en la detección","Aplicar solo a los operadores de infraestructura crítica cibernética","Reemplazar la ISO/IEC 27035 como norma internacional"],["La preparación se distribuye en GV, ID y PR.","Aplica a cualquier organización.","Son documentos independientes."],
"La Rev. 3 integra la respuesta a incidentes en la gestión de riesgos del CSF 2.0.","NIST SP 800-61 Rev. 3");
Q("m1l8",2,"c","¿Cuál es el objetivo de la contención?",
["Limitar la extensión y el daño del incidente, preservando la evidencia","Eliminar definitivamente la causa del incidente y las cuentas comprometidas","Restablecer la operación normal de los sistemas y monitorear su estabilidad","Documentar las lecciones aprendidas y actualizar el plan"],["Eso es erradicación.","Eso es recuperación.","Es la fase posterior."],
"Contención frente a erradicación y recuperación.","NIST SP 800-61 Rev. 2");
Q("m1l8",2,"c","Según el orden de volatilidad, ¿qué evidencia se recolecta primero?",
["Registros de CPU, caché y memoria","Imagen del disco duro","Copias de respaldo","Registros archivados en un servidor remoto"],["El disco es menos volátil.","Los respaldos son los menos volátiles.","Son menos volátiles que la memoria."],
"RFC 3227: de lo más a lo menos volátil.","RFC 3227");
Q("m1l8",3,"k","Ransomware en el servidor de archivos de una procuraduría regional. ¿Cuál es la secuencia más adecuada?",
["Aislar los equipos, capturar evidencia, evaluar el alcance, erradicar, recuperar y documentar","Pagar el rescate para recuperar rápido, cambiar las contraseñas y después evaluar el alcance del daño","Apagar todos los equipos de la entidad, formatearlos y restaurar sin análisis previo","Restaurar el respaldo de inmediato sin aislar, y luego investigar qué ocurrió"],["Pagar no garantiza recuperación y financia delitos.","Desproporcionado y destruye evidencia.","Se reinfectaría si no se contiene ni erradica."],
"Contención, análisis, erradicación, recuperación, post-incidente.","NIST SP 800-61; ISO/IEC 27035");
Q("m1l8",3,"n","Si un incidente compromete bases de datos personales, la PGN como responsable del tratamiento debe:",
["Informar a la SIC la violación a los códigos de seguridad y los riesgos para los titulares","Informar únicamente al colCERT, que se encarga de avisar a las demás autoridades y a los titulares","No informar a nadie mientras se investiga, para proteger la reputación de la entidad y no alarmar a los titulares","Informar solo si un titular lo solicita por escrito a través de los canales"],["El colCERT no sustituye el deber ante la SIC.","Es un deber legal.","Es un deber del responsable, no a solicitud."],
"Ley 1581 art. 17 lit. n.","Ley 1581/2012 art. 17");
Q("m1l8",3,"k","El SIEM registra 500 intentos fallidos de inicio de sesión contra una cuenta de administrador desde una IP externa, sin acceso exitoso. ¿Cómo se maneja?",
["Como evento que se registra y analiza, y se escala a incidente si aparecen otros indicadores","Como incidente crítico, con reporte inmediato a la Fiscalía y suspensión del servicio expuesto a internet","Se ignora, porque no hubo acceso exitoso y el control de autenticación funcionó","Se elimina el registro para liberar espacio, después de bloquear la dirección IP"],["Sin compromiso confirmado, no es necesariamente incidente crítico.","Requiere análisis y posible bloqueo.","Destruir registros es inaceptable."],
"La política debe definir umbrales de evento a incidente.","ISO/IEC 27035; A 5.25");
Q("m1l8",4,"k","¿Qué indicador es más útil para evaluar la capacidad de detección del programa de incidentes de la PGN?",
["Tiempo medio de detección (MTTD) por categoría, comparado con la meta","Número total de incidentes registrados en el año, comparado con otras entidades","Número de personas del equipo de seguridad por cada cien usuarios de la entidad","Cantidad de herramientas de seguridad compradas en la vigencia"],["Más incidentes puede significar mejor detección o peor seguridad; es ambiguo.","Es un insumo, no un resultado.","Es un insumo."],
"Indicadores de resultado para la función 13.","ISO/IEC 27004; NIST SP 800-61");

/* 1.9 Plataforma */
Q("m1l9",1,"c","¿Qué diferencia a un IPS de un IDS?",
["El IPS está en línea y puede bloquear el tráfico; el IDS detecta y alerta","El IDS está en línea y bloquea el tráfico; el IPS solo genera alertas para el analista","Ninguna en su operación: solo cambia el nombre que usa cada fabricante en su catálogo comercial","El IPS solo funciona en endpoints y el IDS solo funciona en la red"],["Es al revés.","No son idénticos.","Funciona en la red."],
"Detección frente a prevención.","NIST SP 800-94");
Q("m1l9",1,"c","¿Qué herramienta recolecta, normaliza y correlaciona eventos de seguridad de múltiples fuentes?",
["SIEM","DLP","WAF","PAM"],["DLP previene fuga de datos.","WAF protege aplicaciones web.","PAM gestiona accesos privilegiados."],
"Security Information and Event Management.","Buenas prácticas");
Q("m1l9",1,"c","En la arquitectura de confianza cero de NIST SP 800-207, el componente que habilita, monitorea y termina la conexión entre el sujeto y el recurso es:",
["El Policy Enforcement Point (PEP)","El Policy Engine (PE), que decide el acceso","El catálogo KEV de vulnerabilidades","El SIEM de la organización"],["El PE decide.","No es componente de ZTA.","Es fuente de datos, no PEP."],
"PEP aplica la decisión.","NIST SP 800-207");
Q("m1l9",2,"c","¿Cuál es la principal capacidad que un EDR añade frente a un antivirus tradicional?",
["Registrar la actividad del equipo, detectar comportamientos y responder, por ejemplo aislándolo","Detectar firmas de malware conocidas con una base de datos que el fabricante actualiza a diario","Cifrar el disco del equipo para que nadie lea los datos si el dispositivo se pierde o lo roban","Filtrar el tráfico web y bloquear las categorías no permitidas"],["Eso lo hace el antivirus.","Es otra función.","Es función de proxy o filtrado."],
"Detección y respuesta en el punto final.","Buenas prácticas");
Q("m1l9",2,"c","¿Qué tipo de MFA se recomienda para administradores frente a ataques de phishing?",
["Llaves FIDO2 o passkeys, resistentes a phishing","Códigos de un solo uso enviados por SMS al celular","Preguntas de seguridad con respuestas personales","Contraseñas más largas sin segundo factor"],["El SMS es vulnerable a SIM swapping e interceptación.","Las preguntas no son segundo factor robusto.","No es MFA."],
"MFA resistente a phishing.","NIST SP 800-63B; CISA");
Q("m1l9",2,"c","¿Qué control del Anexo A de ISO/IEC 27001:2022 trata la gestión de derechos de acceso privilegiado?",
["8.2","5.18","8.5","5.3"],["5.18 trata derechos de acceso en general.","8.5 trata autenticación segura.","5.3 trata segregación de funciones."],
"Control 8.2.","ISO/IEC 27001:2022 A 8.2");
Q("m1l9",3,"k","La dirección quiere comprar un SIEM. El equipo de seguridad son dos personas en horario de oficina. ¿Qué recomienda el asesor?",
["Definir casos de uso y modelo de operación, y evaluar un SOC o SIEM como servicio","Comprar el SIEM mejor calificado del mercado, porque la herramienta compensa la falta de personal","No hacer nada por ahora, porque sin personal suficiente ningún control de monitoreo es viable","Instalar un SIEM gratuito y definir los casos de uso cuando haya más personal"],["Sin capacidad de operación la herramienta no reduce riesgo.","La falta de personal se resuelve con modelos de servicio.","Sin casos de uso no hay detección útil."],
"Evaluación y selección por riesgo, capacidad y costo (función 3).","Convocatoria función 3; Decreto 1082/2015");
Q("m1l9",3,"k","Un contratista descarga 3.000 expedientes a una USB el último día de su contrato. ¿Qué combinación de controles habría prevenido o detectado el hecho?",
["DLP en el endpoint, control de medios removibles y mínimo privilegio con revisión de accesos","Un firewall perimetral más robusto, con inspección del tráfico cifrado y reglas por usuario y por aplicación","El cambio de la contraseña del contratista cada treinta días y un bloqueo por intentos fallidos","Un antivirus actualizado en todos los equipos de los contratistas"],["El firewall no ve la copia local a USB.","Insuficiente.","El antivirus no detecta exfiltración legítima."],
"Controles 8.12, 7.10, 5.15, 5.18 y 8.16.","ISO/IEC 27001:2022 Anexo A");
Q("m1l9",3,"n","La adquisición de componentes de la plataforma de seguridad de la PGN se rige principalmente por:",
["La Ley 80 de 1993, la Ley 1150 de 2007 y el Decreto 1082 de 2015","La Ley 1581 de 2012, la Ley 1712 de 2014 y el Decreto 1081 de 2015","El Decreto Ley 262 de 2000 de manera exclusiva, por su régimen especial","Las reglas internas del fabricante y su canal de distribución"],["Es la ley de datos personales.","El DL 262 no es el estatuto de contratación.","No son norma aplicable."],
"Estatuto General de Contratación de la Administración Pública.","Ley 80/1993; Ley 1150/2007; Decreto 1082/2015");
Q("m1l9",4,"k","Al cesar el vínculo de un servidor, su cuenta sigue activa tres semanas. ¿Cuál es la causa de fondo y la solución estructural?",
["Las bajas no están integradas con Gestión Humana; se requiere un proceso IAM que se dispare solo","El servidor no desactivó su propia cuenta; se debe agregar esa obligación al paz y salvo de retiro","El antivirus no detectó la cuenta inactiva; se debe actualizar la consola y revisar las políticas","La contraseña no venció a tiempo; basta con cambiarla cada 90 días"],["No es responsabilidad del usuario.","No relacionado.","No resuelve la baja de accesos."],
"Controles 5.16 y 5.18; integración con Secretaría General.","ISO/IEC 27001:2022 A 5.16, 5.18");

/* 1.10 Criptografía */
Q("m1l10",1,"c","Para firmar digitalmente un documento, el firmante usa:",
["Su clave privada","Su clave pública","La clave pública del destinatario","Una clave simétrica compartida"],["La pública sirve para verificar.","Esa se usa para cifrar hacia el destinatario.","La firma digital es asimétrica."],
"Firma = hash cifrado con la clave privada.","Criptografía asimétrica");
Q("m1l10",1,"n","¿Qué ley colombiana regula los mensajes de datos, el comercio electrónico y las firmas digitales?",
["Ley 527 de 1999","Ley 1273 de 2009","Ley 1581 de 2012","Ley 1712 de 2014"],["Es delitos informáticos.","Es datos personales.","Es transparencia."],
"Ley 527 de 1999.","Ley 527/1999");
Q("m1l10",1,"n","¿Quién acredita a las entidades de certificación digital en Colombia?",
["El Organismo Nacional de Acreditación de Colombia (ONAC)","La Superintendencia de Industria y Comercio, como autoridad de certificación","El Ministerio de Tecnologías de la Información","La Procuraduría General de la Nación"],["La SIC fue la autoridad antes del cambio normativo; hoy la acreditación es del ONAC.","MinTIC no acredita entidades de certificación.","No es su función."],
"ONAC acredita a las entidades de certificación.","Ley 527/1999 (mod. Decreto Ley 019/2012)");
Q("m1l10",2,"n","Según el artículo 28 de la Ley 527 de 1999, uno de los atributos de la firma digital es:",
["Estar bajo el control exclusivo de la persona que la usa","Ser manuscrita y escaneada","Poder ser compartida entre funcionarios del mismo despacho","No requerir verificación"],["Una firma escaneada no es firma digital.","El control debe ser exclusivo.","Debe ser susceptible de verificación."],
"Art. 28 Ley 527.","Ley 527/1999 art. 28");
Q("m1l10",2,"c","¿Cuál es la relación entre firma electrónica y firma digital en el derecho colombiano?",
["La firma electrónica es el género y la digital es una especie que usa certificados","Son exactamente lo mismo: la ley usa los dos términos para referirse a un mismo mecanismo","La firma digital es más débil que la electrónica, porque no permite verificar la integridad","La firma electrónica requiere siempre un certificado digital"],["No son idénticas.","La digital tiene mayor valor probatorio.","No necesariamente."],
"Ley 527 de 1999 y Decreto 2364 de 2012.","Ley 527/1999; Decreto 2364/2012");
Q("m1l10",2,"c","¿Qué versión de TLS debería ser la mínima aceptada en los servicios expuestos de la PGN?",
["TLS 1.2 o superior","SSL 3.0 o superior","TLS 1.0 o superior","TLS 1.1 o superior"],["SSL 3.0 es inseguro (POODLE).","Obsoleto.","Obsoleto."],
"TLS 1.0 y 1.1 fueron deprecados (RFC 8996).","RFC 8996; buenas prácticas");
Q("m1l10",3,"k","Quieres enviar un informe reservado a otra entidad garantizando que solo ella lo lea y que sepa que lo enviaste tú. ¿Qué haces?",
["Firmas con tu clave privada y cifras con la clave pública del destinatario","Cifras con tu clave privada y le envías tu clave pública al destinatario por correo electrónico","Firmas con la clave pública del destinatario y cifras con tu propia clave privada","Cifras con tu clave pública y firmas con la del destinatario"],["Eso no da confidencialidad.","Las claves públicas no firman.","Solo tú podrías descifrarlo."],
"Firma para autenticidad e integridad; cifrado con clave pública del receptor para confidencialidad.","Criptografía asimétrica");
Q("m1l10",3,"c","¿Qué publicó el NIST en agosto de 2024 en los FIPS 203, 204 y 205?",
["Estándares de criptografía poscuántica: ML-KEM, ML-DSA y SLH-DSA","Nuevas versiones de AES con claves de 512 y de 1024 bits de longitud","El marco de ciberseguridad NIST CSF 2.0 y sus perfiles","La guía de respuesta a incidentes en su tercera revisión, alineada al CSF"],["AES no cambió.","El CSF es un documento CSWP.","Es la SP 800-61."],
"Primeros estándares poscuánticos.","NIST FIPS 203-205");
Q("m1l10",3,"k","El portal de quejas dejó de funcionar un lunes porque su certificado TLS venció el domingo. ¿Cuál es la acción correctiva de fondo?",
["Inventariar los certificados, con alertas, responsable y renovación automatizada","Instalar un certificado autofirmado, que no vence por decisión de una autoridad externa","Desactivar HTTPS en el portal para que un vencimiento no vuelva a interrumpir el servicio","Comprar certificados de mayor duración para reducir las renovaciones"],["Genera alertas en navegadores y debilita la confianza.","Expone la información.","No resuelve la gestión del ciclo de vida."],
"Gestión del ciclo de vida de certificados.","ISO/IEC 27001 A 8.24");
Q("m1l10",4,"k","La PGN conserva expedientes durante décadas. ¿Por qué debe incluir la criptografía poscuántica en su plan?",
["Porque lo que hoy se cifra con RSA o ECC podría capturarse ahora y descifrarse en el futuro","Porque AES-256 ya fue roto y los expedientes cifrados con ese algoritmo quedaron expuestos a cualquiera","Porque la Ley 527 de 1999 lo exige de forma expresa para los documentos de conservación total","Porque los certificados digitales vencen en un año y los expedientes duran más"],["AES-256 se considera resistente con margen.","La Ley 527 no lo menciona.","El vencimiento no es la razón."],
"Transición poscuántica basada en riesgo.","NIST FIPS 203-205; NIST IR 8547 (borrador)");

/* 1.11 Marco legal */
Q("m1l11",1,"n","El acceso abusivo a un sistema informático está tipificado en el artículo:",
["269A del Código Penal","269F del Código Penal","269I del Código Penal","269J del Código Penal"],["269F es violación de datos personales.","269I es hurto por medios informáticos.","269J es transferencia no consentida de activos."],
"Ley 1273 de 2009.","Ley 1273/2009 art. 269A");
Q("m1l11",1,"n","La autoridad de protección de datos personales en Colombia es:",
["La Superintendencia de Industria y Comercio","La Procuraduría General de la Nación","El Ministerio de Tecnologías de la Información y las Comunicaciones","La Superintendencia Financiera"],["La PGN investiga a autoridades públicas remitidas por la SIC, pero no es la autoridad de protección de datos.","MinTIC no es la autoridad.","Solo para su sector."],
"Art. 19 Ley 1581 de 2012.","Ley 1581/2012 art. 19");
Q("m1l11",1,"n","¿Cuál de los siguientes es un principio de la Ley 1581 de 2012?",
["Acceso y circulación restringida","Máxima publicidad de la información","Economía procesal y celeridad","Planta global"],["Es principio de la Ley 1712.","Es principio procesal.","No es principio."],
"Art. 4 de la Ley 1581.","Ley 1581/2012 art. 4");
Q("m1l11",2,"n","¿Qué ocurre si la SIC advierte un presunto incumplimiento de la Ley 1581 por parte de una autoridad pública?",
["Remite la actuación a la Procuraduría para la investigación respectiva","Le impone directamente una multa de hasta 2.000 SMMLV, como a cualquier responsable","Ordena el cierre temporal de la entidad pública hasta que corrija la situación","Archiva la actuación porque las entidades públicas están exentas"],["Las sanciones del art. 23 aplican a personas privadas.","No procede.","No están exentas."],
"Parágrafo del art. 23 de la Ley 1581.","Ley 1581/2012 art. 23");
Q("m1l11",2,"n","Son datos sensibles según la Ley 1581 de 2012:",
["Los relativos a la salud, la vida sexual y los datos biométricos","El nombre completo, el número de cédula y la fecha de nacimiento del titular","La dirección de correo institucional y la extensión telefónica del servidor","El cargo y la dependencia de un servidor público"],["Son datos personales, pero no sensibles en principio.","No es sensible.","Es información pública del servidor."],
"Art. 5 de la Ley 1581.","Ley 1581/2012 art. 5");
Q("m1l11",2,"n","¿Qué documento CONPES contiene la Política Nacional de Confianza y Seguridad Digital?",
["CONPES 3995 de 2020","CONPES 3701 de 2011","CONPES 3854 de 2016","CONPES 3920 de 2018"],["Fue la política de ciberseguridad y ciberdefensa.","Fue la política nacional de seguridad digital anterior.","Es la política de explotación de datos (big data)."],
"CONPES 3995 de 2020.","CONPES 3995/2020");
Q("m1l11",3,"k","Un exservidor usa su cuenta, que no fue deshabilitada, para entrar al sistema disciplinario después de su retiro. ¿Qué conducta penal podría configurarse?",
["Acceso abusivo a un sistema informático (art. 269A), agravado si el sistema es estatal","Hurto por medios informáticos (art. 269I), porque obtuvo información sin pagar por ella","Ninguna, porque la cuenta seguía activa y la omisión fue de la entidad al no deshabilitarla","Suplantación de sitios web para capturar datos personales (art. 269G)"],["No hay apoderamiento de bienes.","El 269A incluye mantenerse en el sistema sin autorización; la cuenta activa no da autorización.","No hay sitio web falso."],
"Art. 269A y 269H.","Ley 1273/2009");
Q("m1l11",3,"k","Un área quiere enviar a una consultora, por correo sin cifrar, una base con nombres, cédulas y diagnósticos de salud de quejosos. ¿Qué es lo correcto?",
["Vincular a la consultora como encargada, minimizar o anonimizar los datos y cifrar el envío","Enviarla, porque la consultora es contratista de la entidad y el contrato ya incluye confidencialidad","Pedir permiso verbal al jefe del área y enviarla con copia a la Oficina de Tecnología como soporte","Publicarla en el portal para que la consultora la descargue"],["Ser contratista no exime de las obligaciones.","No es suficiente ni formal.","Viola la Ley 1581 y la reserva."],
"Ley 1581 arts. 4, 5, 17, 18.","Ley 1581/2012");
Q("m1l11",3,"n","¿Qué ley aprobó la adhesión de Colombia al Convenio sobre la Ciberdelincuencia (Budapest)?",
["Ley 1928 de 2018","Ley 1273 de 2009","Ley 1341 de 2009","Ley 2502 de 2025"],["La 1273 es la de delitos informáticos, anterior.","La 1341 es la ley TIC.","No corresponde."],
"Ley 1928 de 2018.","Ley 1928/2018");
Q("m1l11",4,"k","La PGN, como responsable del tratamiento, debe a la vez cumplir la Ley 1581 y recibir las remisiones de la SIC sobre incumplimientos de otras autoridades. ¿Qué implicación tiene para tu cargo?",
["Que el cumplimiento propio debe ser ejemplar y documentado, porque de él depende su credibilidad","Ninguna, porque la PGN está exenta de la Ley 1581 cuando actúa como autoridad disciplinaria de otras","Que la PGN puede sancionar a la SIC si esta no le remite a tiempo las actuaciones de las entidades","Que la Oficina de Tecnología debe investigar disciplinariamente a otras entidades"],["No está exenta.","No es así.","Las investigaciones disciplinarias las adelantan las dependencias competentes, no la oficina de TI."],
"Doble rol de la PGN frente a la Ley 1581.","Ley 1581/2012 art. 23");

/* Casos integradores de asesoría (nivel experto) */
Q("m1l5",4,"k","CASO INTEGRADOR. Tras un incidente, el comité pide aumentar la severidad de todos los riesgos de la matriz para justificar presupuesto. ¿Qué responde el asesor?",
["Que la valoración se basa en criterios y evidencia: se puede reevaluar, pero no inflar","Que es aceptable, porque favorece la seguridad y ayuda a conseguir los recursos que se necesitan","Que no se puede reevaluar ningún riesgo hasta la siguiente revisión anual de la matriz de la entidad","Que la Oficina de Control Interno debe decidir la nueva severidad"],["Distorsiona la gestión y la priorización.","El incidente sí es información nueva relevante.","La valoración es de primera y segunda línea; control interno evalúa."],
"Integridad del proceso de gestión de riesgos (ISO 31000).","ISO 31000; ISO/IEC 27001 8.2");
Q("m1l2",4,"k","CASO INTEGRADOR. MinTIC solicita el reporte de avance del MSPI y la Contraloría audita la contratación de la plataforma. ¿Cuál es la mejor estrategia documental?",
["Un único repositorio de evidencias del SGSI, trazable a la SoA y al plan de tratamiento","Documentos distintos para cada solicitante, según lo que cada uno quiera ver en su revisión","Responder primero a quien tenga facultad de sancionar y dejar lo demás para el final de la vigencia","Delegar todas las respuestas en el proveedor de la plataforma"],["Genera inconsistencias.","Todos los requerimientos son obligatorios.","La responsabilidad es de la entidad."],
"Información documentada controlada (7.5).","ISO/IEC 27001:2022 7.5; MSPI");
Q("m1l9",4,"k","CASO INTEGRADOR. Para justificar ante Planeación la renovación del EDR, ¿qué argumento es más sólido?",
["Su vínculo con los riesgos priorizados y con los indicadores de detección y contención logrados","Que todas las entidades del sector lo tienen y la PGN no puede quedarse atrás en materia de tecnología","Que el proveedor ofrece un descuento importante si la renovación se firma antes de terminar el año","Que la licencia vence y siempre se ha renovado sin objeciones"],["No es argumento de valor.","El precio no justifica la necesidad.","El vencimiento no prueba utilidad."],
"Justificación basada en riesgo y resultados (funciones 1, 3, 7 y 13).","ISO/IEC 27001 6.1, 9.1");
Q("m1l8",4,"k","CASO INTEGRADOR. Un usuario externo pide copia del informe técnico de un incidente que afectó un sistema de la PGN. ¿Qué responde el asesor (función 11)?",
["Responder en término, entregar lo público y negar con motivos lo clasificado o reservado","Entregar todo el informe con sus detalles técnicos, por el principio de máxima publicidad","No responder, porque es información técnica interna y no un documento público de la entidad","Remitir al usuario a la Fiscalía, que investiga los delitos informáticos"],["Puede exponer vulnerabilidades y datos personales.","Hay deber de responder.","No corresponde a la Fiscalía responder peticiones de la PGN."],
"Ley 1712 (arts. 18-19, divulgación parcial) y Ley 1755 de 2015.","Ley 1712/2014; Ley 1755/2015");
Q("m1l7",4,"k","CASO INTEGRADOR. El BIA muestra que el sistema de radicación soporta términos legales. ¿Cómo debe influir en el DRP?",
["Su MTD debe tener en cuenta los términos legales, con RTO y RPO más exigentes","No influye, porque los términos son un asunto jurídico y el DRP es un documento técnico","Basta con un procedimiento manual de radicación, sin objetivos de recuperación definidos","Se recupera al final, porque es un sistema de apoyo y no misional"],["Los términos determinan el impacto de la interrupción.","Un procedimiento manual es complemento, no sustituto.","Es crítico."],
"BIA con impacto legal.","ISO 22301 8.2; NIST SP 800-34");
Q("m1l4",4,"k","CASO INTEGRADOR. Un procurador solicita acceso al sistema de gestión documental de otra delegada 'para consultar antecedentes'. ¿Quién debe aprobarlo?",
["El propietario de la información de esa delegada, según la política de acceso","El administrador del sistema en la Oficina de Tecnología, que conoce los permisos","El propio procurador solicitante, por la jerarquía y la función de su cargo en la entidad","Cualquier jefe de oficina que certifique la necesidad del servicio"],["TI ejecuta, no aprueba.","Nadie aprueba su propio acceso.","Debe ser el propietario."],
"Controles 5.15 y 5.18.","ISO/IEC 27001:2022 A 5.15, 5.18");
Q("m1l6",4,"k","CASO INTEGRADOR. El proveedor de un sistema misional se niega a corregir una vulnerabilidad crítica alegando que 'no está en el contrato'. ¿Qué hace el asesor?",
["Activar con el supervisor las cláusulas de seguridad y aplicar controles compensatorios mientras tanto","Aceptar la respuesta y cerrar el hallazgo, con una nota que explique que el contrato no lo contempla en esos términos","Corregir el código del proveedor sin su autorización, porque la seguridad de la entidad está por encima del contrato","Denunciar penalmente al proveedor y suspender todos los pagos pendientes"],["El riesgo persiste.","Puede violar derechos y garantías del contrato.","No hay delito en principio."],
"Seguridad en relaciones con proveedores (5.19-5.22) y supervisión (función 9).","ISO/IEC 27001:2022 A 5.19-5.22; Ley 1474/2011");
Q("m1l3",4,"k","CASO INTEGRADOR. La alta dirección pregunta si la entidad 'está certificada en ISO 27001' porque un proveedor lo exige. La PGN tiene SGSI pero no certificación. ¿Qué respuesta es precisa?",
["Que tiene un SGSI alineado a la ISO/IEC 27001, pero no está certificada: eso exige una auditoría acreditada","Que sí está certificada, porque implementa la norma y cada año reporta su avance en el MSPI ante MinTIC","Que la certificación es obligatoria por la Resolución 2277 de 2025 y que está en trámite ante el Ministerio","Que la ISO/IEC 27001 no es certificable y por eso ninguna entidad puede acreditarla"],["Sería una afirmación falsa.","La resolución no obliga a certificarse.","Sí es certificable."],
"Diferencia entre implementación y certificación.","ISO/IEC 27001; ISO/IEC 27006");
})();
