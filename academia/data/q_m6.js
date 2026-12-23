/* Banco estilo operador — Módulo 6 (contratación estatal de TI, proyectos e indicadores).
   Preguntas originales, no oficiales. o[0] es la clave (la app baraja); w explica por qué fallan las demás.
   g = bloque de caso (PGN.grupos). */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
PGN.grupos = PGN.grupos || {};
PGN.grupos.soc = { titulo:"Bloque de caso: el contrato del servicio de monitoreo de seguridad (SOC)", ctx:"La Oficina de Tecnología de la PGN necesita contratar un servicio gestionado de monitoreo de seguridad 24/7 (SOC) para los sistemas misionales. El contrato actual vence en seis meses. El valor estimado supera la menor cuantía de la entidad, varias empresas en el país prestan el servicio y el anexo técnico incluye niveles de servicio (ANS) de detección y respuesta. Usted fue designado para apoyar la estructuración y luego como supervisor." };

(function(){ const Q=(l,lv,t,q,o,w,j,s,g)=>PGN.preguntas.push(Object.assign({l,lv,t,q,o,w,j,s,u:1}, g?{g}:{}));

/* ===== 6.1 Principios y modalidades ===== */
Q("m6l1",2,"k","Una entidad requiere contratar una consultoría para diseñar la arquitectura de seguridad de su nube híbrida. En el comité de contratación se propone adjudicar al proponente que ofrezca el menor valor, siempre que cumpla los requisitos habilitantes. Frente a esta propuesta, el funcionario debe advertir que",
["corresponde un concurso de méritos, en el que el precio no es factor de escogencia.","corresponde una mínima cuantía, porque en esa modalidad se adjudica al menor precio.","es válido escoger por menor precio porque así se protege el principio de economía de la contratación.","corresponde una selección abreviada por subasta inversa."],
["La mínima cuantía depende del valor, no del objeto, y la consultoría no se escoge por precio.","La economía no autoriza a desconocer la regla del concurso de méritos.","La subasta es para bienes de características técnicas uniformes, no para consultoría."],
"En consultoría el precio no es factor de escogencia (Ley 1150, art. 5, num. 4).","Ley 1150 de 2007, arts. 2 y 5");
Q("m6l1",3,"k","El equipo de infraestructura solicita contratar de forma directa la renovación del soporte de los firewalls con el distribuidor que ha atendido a la entidad, argumentando que conoce la plataforma. En el mercado nacional al menos cuatro distribuidores autorizados prestan ese soporte. Ante esta solicitud, el funcionario debe",
["explicar que hay pluralidad de oferentes y aplicar la modalidad que corresponda al objeto y la cuantía.","aceptar la contratación directa porque el conocimiento previo de la plataforma garantiza la continuidad del servicio.","tramitar la contratación directa dejando constancia en los estudios previos de la experiencia del distribuidor.","solicitar al fabricante una carta de exclusividad a favor del distribuidor habitual para justificar la contratación directa."],
["La conveniencia o la experiencia previa no son causales de contratación directa.","Dejar constancia no crea una causal que no existe.","Fabricar una exclusividad inexistente vulnera la transparencia y la selección objetiva."],
"Hay pluralidad de oferentes: no procede la contratación directa por esa causal.","Ley 1150 de 2007, art. 2, num. 4; Decreto 1082 de 2015");
Q("m6l1",3,"k","En un proceso de selección limitado a mipymes, se presenta un consorcio integrado por tres empresas, de las cuales solo dos acreditan la condición de mipyme. Al verificar la propuesta, el funcionario debe concluir que",
["el consorcio no cumple, porque en una convocatoria limitada todos sus integrantes deben ser mipymes.","el consorcio cumple, porque la mayoría de sus integrantes acredita la condición de mipyme en la propuesta.","el consorcio cumple si la empresa que no es mipyme tiene una participación menor al 50 %.","el consorcio puede subsanar reemplazando a la empresa que no es mipyme después del cierre."],
["No basta la mayoría de integrantes.","El porcentaje de participación no cambia la exigencia.","No se pueden acreditar circunstancias ocurridas después del cierre."],
"Convocatoria limitada: solo mipymes o plurales integrados únicamente por mipymes.","Ley 2069 de 2020; Decreto 1860 de 2021");
Q("m6l1",2,"k","En la evaluación de un proceso de selección abreviada, un proponente no adjuntó el certificado de existencia y representación legal, aunque la sociedad estaba constituida desde antes del cierre. El comité evaluador propone rechazar la oferta. El funcionario debe recomendar",
["pedir al proponente el documento, que puede aportar hasta el traslado del informe de evaluación.","rechazar la oferta, porque todos los documentos debían presentarse con la propuesta antes del cierre.","descontar puntaje a la oferta por la omisión documental y continuar con la evaluación.","declarar desierto el proceso para garantizar la igualdad de los proponentes."],
["Lo que no sirve para comparar ofertas no es causal de rechazo.","Los requisitos habilitantes no otorgan ni restan puntaje.","La desierta no procede por un documento subsanable."],
"Subsanación de requisitos que no otorgan puntaje (Ley 1150, art. 5, par. 1, mod. Ley 1882).","Ley 1150 de 2007, art. 5; Ley 1882 de 2018");
Q("m6l1",2,"k","Una entidad necesita adquirir tóneres y licencias de antivirus, bienes cuyas especificaciones están estandarizadas en el mercado y que se ofrecen bajo las mismas condiciones por múltiples proveedores. Para elegir la modalidad, el funcionario debe identificar que se trata de",
["bienes de características técnicas uniformes, que se adquieren por selección abreviada.","bienes que solo pueden adquirirse por licitación pública, por ser la regla general de la contratación.","bienes que permiten contratación directa por su bajo nivel de complejidad.","bienes que deben adquirirse por concurso de méritos para garantizar la calidad."],
["La licitación es la regla general solo si no aplica otra modalidad.","La baja complejidad no es causal de contratación directa.","El concurso de méritos es para consultoría."],
"Características técnicas uniformes: selección abreviada.","Ley 1150 de 2007, art. 2, num. 2, lit. a");
Q("m6l1",1,"c","En el proceso de mínima cuantía, el contrato se entiende celebrado con",
["la comunicación de aceptación de la oferta, junto con la oferta.","la firma de una minuta contractual tras la adjudicación en audiencia pública.","la publicación del informe de evaluación en el SECOP.","la aprobación de la garantía de cumplimiento, que siempre es obligatoria."],
["No se requiere audiencia ni minuta.","El informe de evaluación no perfecciona el contrato.","En mínima cuantía la entidad decide si exige garantías."],
"Mínima cuantía: aceptación + oferta = contrato.","Decreto 1082 de 2015, mínima cuantía");
Q("m6l1",2,"k","En un proceso de mínima cuantía se recibieron cinco ofertas. El comité quiere verificar los requisitos habilitantes de todas antes de comparar precios. El funcionario debe indicar que",
["se verifica la oferta de menor precio y, si no cumple, la siguiente con menor precio.","se verifican los requisitos de todas las ofertas y se asigna puntaje por experiencia adicional.","se escoge la oferta con mejor calidad técnica, sin importar el precio que haya ofrecido.","se realiza un sorteo entre las ofertas que cumplan para garantizar la igualdad."],
["En mínima cuantía no hay puntaje: gana el menor precio que cumpla.","El criterio es el precio.","El sorteo no es el mecanismo de selección."],
"Mínima cuantía: verificación sobre la oferta de menor precio.","Ley 1474 de 2011, art. 94; Decreto 1082 de 2015");
Q("m6l1",2,"n","Los requisitos de capacidad jurídica, experiencia, capacidad financiera y capacidad organizacional de los proponentes",
["habilitan la participación en el proceso, pero no otorgan puntaje.","otorgan puntaje en proporción a lo acreditado por cada proponente.","solo se exigen en la licitación pública.","se verifican después de la firma del contrato."],
["Los habilitantes no puntúan.","Se exigen según la modalidad y la proporcionalidad, no solo en licitación.","Se verifican durante la selección."],
"Requisitos habilitantes (Ley 1150, art. 5, num. 1).","Ley 1150 de 2007, art. 5");
Q("m6l1",3,"k","Un funcionario recién vinculado afirma que la Procuraduría General de la Nación, por ser un organismo de control autónomo, no está sometida al Estatuto General de Contratación y puede fijar libremente sus procedimientos de compra. Usted debe aclarar que",
["la Ley 80 de 1993 incluye expresamente a la Procuraduría entre las entidades estatales.","la autonomía del organismo de control lo exime de aplicar las modalidades de selección de la Ley 80.","la Procuraduría contrata con un régimen privado y solo publica sus contratos por transparencia.","la Procuraduría aplica el Estatuto solo para los contratos de obra pública."],
["La autonomía no la exime del Estatuto.","No tiene régimen privado de contratación.","El Estatuto aplica a todos sus contratos, no solo a obra."],
"Ley 80, art. 2: la PGN es entidad estatal.","Ley 80 de 1993, art. 2");

/* ===== 6.2 Planeación y urgencia ===== */
Q("m6l2",3,"k","Mediante acto administrativo, la entidad declaró la urgencia manifiesta por un ataque informático que dejó fuera de servicio los sistemas que soportan términos legales, y estableció las acciones para conjurar la situación. Una vez en firme el acto, para contratar el servicio especializado de respuesta a incidentes, NO se requiere",
["la elaboración de estudios previos, porque el acto que declara la urgencia es la justificación.","la existencia de un contrato o, al menos, la constancia escrita de la autorización impartida.","el envío de los contratos y de sus antecedentes al organismo que ejerce el control fiscal en la entidad.","la motivación de las circunstancias que dieron origen a la declaratoria."],
["Aun sin contrato escrito, debe quedar constancia escrita de la autorización.","El envío al control fiscal es obligatorio (Ley 80, art. 43).","El acto debe ser motivado."],
"El acto de urgencia sustituye los estudios previos.","Decreto 1082 de 2015, art. 2.2.1.2.1.4.2; Ley 80, arts. 41 a 43");
Q("m6l2",3,"k","Faltan diez días para que venza el soporte del sistema de detección de intrusos y nadie inició el proceso de contratación. Un directivo propone declarar la urgencia manifiesta para contratar de inmediato. El asesor debe señalar que",
["la falta de planeación no configura urgencia manifiesta: debe acudirse a los mecanismos ordinarios.","la urgencia procede, porque la continuidad del servicio está en riesgo, sin importar cuál fue la causa.","la urgencia procede siempre que el contrato no supere la menor cuantía.","debe solicitarse al proveedor que preste el servicio sin contrato mientras se adelanta el proceso de selección."],
["La urgencia no puede usarse para corregir la falta de planeación.","La cuantía no define la urgencia.","Recibir servicios sin contrato configura un hecho cumplido."],
"La urgencia exige hechos que impidan acudir a los procedimientos ordinarios, no la propia inacción.","Ley 80 de 1993, art. 42");
Q("m6l2",2,"k","Después de celebrar contratos bajo una urgencia manifiesta, el funcionario responsable debe",
["enviar inmediatamente los contratos, el acto de declaratoria y sus antecedentes al ente de control fiscal.","publicar los contratos en el SECOP dentro del año siguiente y archivar los antecedentes.","esperar a que el Congreso apruebe la declaratoria para iniciar la ejecución.","remitir los contratos a la Procuraduría delegada para la contratación estatal para su aprobación previa."],
["La remisión al control fiscal es inmediata.","El Congreso no aprueba la urgencia manifiesta.","La norma prevé el control fiscal posterior, no una aprobación previa de la Procuraduría."],
"Control de la urgencia manifiesta (Ley 80, art. 43).","Ley 80 de 1993, art. 43");
Q("m6l2",3,"k","Al revisar el proyecto de pliego para adquirir la nueva plataforma de protección de correo, usted encuentra que exige la 'marca X o superior' sin justificación técnica en los estudios previos. Para garantizar la selección objetiva, debe",
["recomendar requisitos funcionales verificables que cualquier fabricante pueda acreditar.","mantener la exigencia, porque la marca X es la de mejor reputación en el mercado nacional.","agregar una segunda marca aceptada, para demostrar que hay pluralidad de fabricantes en el mercado.","eliminar los requisitos técnicos y escoger solo por precio."],
["La reputación no justifica restringir la competencia.","Listar dos marcas sigue restringiendo sin justificación.","Eliminar requisitos técnicos pone en riesgo la necesidad."],
"Especificaciones neutrales y funcionales.","Ley 1150 de 2007, art. 5; Ley 80, art. 24");
Q("m6l2",2,"k","El área solicita abrir un proceso para adquirir licencias de un escáner de vulnerabilidades, pero aún no cuenta con el certificado de disponibilidad presupuestal. El asesor debe indicar que",
["no puede abrirse el proceso sin la disponibilidad presupuestal previa.","puede abrirse el proceso y gestionar la disponibilidad antes de la adjudicación.","basta con que la compra esté en el Plan Anual de Adquisiciones.","basta con el registro presupuestal que se expide al firmar."],
["La disponibilidad es previa a la apertura.","El PAA no obliga ni sustituye el CDP.","El registro respalda el compromiso, no la apertura."],
"Disponibilidad presupuestal previa (Ley 80, art. 25, num. 6).","Ley 80 de 1993, art. 25");
Q("m6l2",2,"c","Dentro del contenido mínimo de los estudios y documentos previos se encuentra",
["el análisis de los riesgos y la forma de mitigarlos.","la lista de proponentes invitados a presentar oferta.","el informe de evaluación de las ofertas.","el acta de inicio del contrato."],
["Los procesos competitivos no se dirigen a una lista cerrada de invitados.","El informe de evaluación es posterior.","El acta de inicio es de la ejecución."],
"Contenido de los estudios previos.","Decreto 1082 de 2015, art. 2.2.1.1.2.1.1");
Q("m6l2",2,"k","Al preparar la necesidad de un servicio de seguridad, un compañero afirma que, como la compra está incluida en el Plan Anual de Adquisiciones, la entidad está obligada a ejecutarla este año. Usted debe precisar que",
["el plan es un instrumento de planeación que no obliga a comprar y puede actualizarse.","el plan es vinculante, y no ejecutar una compra incluida en él genera responsabilidad fiscal.","el plan solo es obligatorio para las compras por licitación pública.","el plan reemplaza los estudios previos de las compras que contiene."],
["No es vinculante.","No distingue modalidades para su naturaleza.","No sustituye los estudios previos."],
"Naturaleza del PAA.","Decreto 1082 de 2015, PAA");
Q("m6l2",3,"k","Para estimar el presupuesto y fijar requisitos habilitantes proporcionales de un servicio de pruebas de penetración, el asesor debe apoyarse principalmente en",
["el análisis del sector, que estudia el mercado desde distintas perspectivas.","la cotización del proveedor que prestó el servicio el año anterior, ajustada por inflación.","los requisitos del último pliego de otra entidad, adoptados sin ajustes a la necesidad propia.","la experiencia personal del equipo técnico con los proveedores."],
["Una sola cotización no refleja el mercado.","Copiar pliegos ignora la necesidad propia.","La experiencia personal no es un análisis objetivo."],
"Análisis del sector.","Decreto 1082 de 2015, art. 2.2.1.1.1.6.1");
Q("m6l2",3,"k","Un proveedor de licencias por suscripción ofrece descuento si la entidad firma por tres años, pero el contrato comprometería presupuesto de vigencias siguientes. Para aprovechar la oferta, el asesor debe indicar que",
["se requiere autorización de vigencias futuras antes de asumir el compromiso.","basta con el certificado de disponibilidad de la vigencia actual por el valor total de los tres años.","puede firmarse por tres años y pagar con el presupuesto que se asigne cada año, sin trámite previo.","debe pagarse por anticipado el valor de los tres años con el presupuesto actual."],
["El CDP de la vigencia no respalda años futuros.","Comprometer sin autorización viola el régimen presupuestal.","Pagar anticipadamente servicios no prestados no es la vía."],
"Vigencias futuras para compromisos plurianuales.","Decreto 111 de 1996 y normas de vigencias futuras");

/* ===== 6.3 Ejecución ===== */
Q("m6l3",3,"k","Durante la ejecución de un contrato de servicios gestionados de seguridad, el proveedor propone incluir veinte servidores adicionales en el monitoreo. El supervisor está de acuerdo y le indica verbalmente que inicie, pues luego se ajustará el contrato. Frente a esta actuación, debe considerarse que",
["el supervisor no puede modificar el contrato: se requiere un documento suscrito por las partes.","la instrucción es válida, porque el supervisor representa a la entidad durante toda la ejecución.","la instrucción es válida si después el supervisor certifica que el servicio adicional fue prestado.","la instrucción es válida siempre que el valor adicional no supere el 50 % del contrato."],
["El supervisor vigila, no representa a la entidad para modificar.","La certificación posterior no legaliza un hecho cumplido.","El límite del 50 % aplica a adiciones formalizadas, no a órdenes verbales."],
"El supervisor no puede modificar el contrato.","Ley 1474 de 2011, arts. 83 y 84; Ley 80, art. 40");
Q("m6l3",2,"k","Para vigilar un contrato de implantación de una plataforma de gestión de identidades de alta complejidad técnica, la entidad no cuenta con personal con conocimiento especializado en esa tecnología. La figura de vigilancia adecuada es",
["la interventoría, contratada con una persona natural o jurídica especializada.","la supervisión, a cargo de cualquier funcionario de la oficina jurídica de la entidad.","la auditoría de la Oficina de Control Interno durante la ejecución.","la autoevaluación del contratista mediante informes mensuales."],
["La supervisión es para cuando no se requiere conocimiento especializado.","Control interno no ejerce la vigilancia contractual.","El contratista no puede vigilarse a sí mismo."],
"Interventoría por conocimiento especializado o complejidad.","Ley 1474 de 2011, art. 83");
Q("m6l3",3,"k","El interventor de un contrato evidencia que el contratista no está cumpliendo el cronograma de entrega de equipos y que existe riesgo de que el proyecto se paralice. De acuerdo con sus deberes, el interventor debe",
["informar a la entidad por escrito, con la evidencia, para que esta adopte las medidas.","imponer directamente al contratista la multa prevista en el contrato y descontarla del pago.","ampliar el plazo del contrato para evitar que se configure el incumplimiento.","esperar al vencimiento del plazo para verificar si el contratista se pone al día con las entregas."],
["La multa la impone la entidad con debido proceso.","El interventor no puede modificar el plazo.","Omitir informar oportunamente lo hace responsable."],
"Deber de información del interventor.","Ley 1474 de 2011, art. 84");
Q("m6l3",3,"k","Para imponer una multa a un contratista por el incumplimiento de los niveles de servicio, la entidad debe",
["citar a audiencia al contratista y al garante, oír descargos y decidir con resolución motivada.","descontar la multa directamente del siguiente pago, con la sola certificación del supervisor y del interventor.","declarar la caducidad, porque toda multa supone un incumplimiento grave de las obligaciones pactadas.","solicitar al juez del contrato que imponga la multa y ordene su pago."],
["Descontar sin procedimiento viola el debido proceso.","La caducidad exige incumplimiento grave que amenace la paralización.","La entidad tiene la facultad de imponerla en sede administrativa."],
"Procedimiento del art. 86 de la Ley 1474.","Ley 1474 de 2011, art. 86; Ley 1150, art. 17");
Q("m6l3",2,"k","El contrato de suministro de equipos de seguridad se firmó ayer y el proveedor quiere iniciar hoy la instalación. Aún no se ha aprobado la garantía ni se ha expedido el registro presupuestal. El supervisor debe",
["indicar que no puede iniciar hasta aprobar la garantía y expedir el registro presupuestal.","permitir el inicio, porque con la firma el contrato quedó perfeccionado y obliga a las dos partes.","permitir el inicio si el proveedor firma un compromiso de entregar la garantía esa semana ante el supervisor.","permitir solo la instalación física de los equipos y no su configuración."],
["Perfeccionamiento no es ejecución.","Un compromiso no sustituye los requisitos legales.","Cualquier actividad contractual es ejecución."],
"Requisitos de ejecución (Ley 80, art. 41).","Ley 80 de 1993, art. 41");
Q("m6l3",2,"c","Los contratos estatales no pueden adicionarse en un valor superior a",
["el 50 % de su valor inicial, expresado en salarios mínimos mensuales.","el 30 % de su valor inicial, expresado en pesos corrientes del año de la firma.","el 100 % de su valor inicial, si existe disponibilidad presupuestal en la vigencia.","el valor que autorice el supervisor según la necesidad."],
["El porcentaje es 50 % y se expresa en SMMLV.","La disponibilidad no amplía el límite.","El supervisor no adiciona contratos."],
"Ley 80, art. 40, parágrafo.","Ley 80 de 1993, art. 40");
Q("m6l3",3,"k","Un contratista de mantenimiento de la infraestructura del centro de datos incumple de forma grave y reiterada sus obligaciones, lo que afecta directamente la ejecución y evidencia que el contrato puede paralizarse. La medida que permite a la entidad darlo por terminado y ordenar su liquidación en el estado en que se encuentre es",
["la declaratoria de caducidad.","la terminación por mutuo acuerdo.","la imposición de multas sucesivas.","la cesión del contrato a otro proveedor."],
["El mutuo acuerdo no es una sanción.","Las multas conminan, no terminan el contrato.","La cesión requiere autorización y no responde al incumplimiento."],
"Caducidad (Ley 80, art. 18).","Ley 80 de 1993, art. 18");
Q("m6l3",2,"c","La diferencia entre la multa y la cláusula penal pecuniaria consiste en que",
["la multa busca que el contratista cumpla; la cláusula penal tasa por anticipado los perjuicios.","la multa solo se aplica al final del contrato; la cláusula penal, durante la ejecución y varias veces.","la multa la impone el juez del contrato; la cláusula penal la impone la entidad en audiencia con el contratista.","no existe diferencia: son nombres distintos de la misma sanción."],
["La multa opera durante la ejecución.","Ambas pueden imponerse en sede administrativa con debido proceso.","Tienen finalidades distintas."],
"Multa conminatoria frente a cláusula penal.","Ley 1150 de 2007, art. 17");
Q("m6l3",3,"k","Un contrato complejo cuenta con interventoría externa para los aspectos técnicos. La entidad quiere además que un funcionario haga el seguimiento administrativo, financiero y jurídico. Esto es",
["posible: la entidad puede dividir la vigilancia y precisar en el contrato qué le corresponde al interventor.","imposible: la supervisión y la interventoría nunca pueden coexistir en un mismo contrato, por mandato de la ley.","obligatorio en todos los contratos de tecnología cuyo valor supere la menor cuantía de la entidad.","posible solo si el interventor renuncia por escrito a la vigilancia técnica."],
["La ley permite dividir la vigilancia.","No es obligatorio en todos los contratos.","No exige que el interventor renuncie a lo técnico."],
"Ley 1474, art. 83: división de la vigilancia.","Ley 1474 de 2011, art. 83");

/* ===== 6.4 Equilibrio y liquidación ===== */
Q("m6l4",3,"k","La entidad adelanta la liquidación bilateral de un contrato de suministro de equipos. El contratista firma el acta sin dejar salvedades. Días después radica una reclamación por mayores costos de transporte durante la ejecución. Frente a esta reclamación, la entidad debe considerar que",
["en principio es improcedente: al no dejar salvedades, quedó a paz y salvo sobre lo liquidado.","procede, porque el contratista tiene dos años para reclamar después de firmada la liquidación bilateral.","debe expedirse una liquidación unilateral que analice la reclamación y la resuelva de fondo en el mismo acto.","procede si el supervisor la avala por escrito y hay presupuesto."],
["Los dos años son para liquidar, no para reclamar después de una liquidación sin salvedades.","La unilateral no procede sobre lo ya acordado.","El aval del supervisor no revive lo liquidado."],
"Salvedades en la liquidación (Ley 1150, art. 11).","Ley 1150 de 2007, art. 11");
Q("m6l4",3,"k","Durante la liquidación bilateral de un contrato de soporte, el supervisor certifica horas adicionales de soporte que fueron indispensables y que no estaban en el contrato ni en ningún modificatorio. Para reconocerlas en la liquidación, la entidad debe",
["expedir antes la disponibilidad y el registro presupuestal, y analizar la responsabilidad por lo ocurrido.","reconocerlas en el acta sin respaldo presupuestal, porque se trata de un hecho cumplido.","expedir la disponibilidad y el registro después de firmar el acta, pues el acta es el título que obliga el pago.","suscribir ahora un contrato adicional para un contrato que ya terminó."],
["El reconocimiento sin respaldo presupuestal viola el régimen presupuestal.","El respaldo presupuestal es previo al compromiso.","No se adiciona un contrato vencido."],
"Respaldo presupuestal previo a reconocer obligaciones.","Decreto 111 de 1996, art. 71; Ley 1150, art. 11");
Q("m6l4",2,"c","Si el contrato no fija un plazo y el contratista no se presenta a la liquidación de mutuo acuerdo, la entidad puede liquidar unilateralmente dentro de",
["los dos meses siguientes al vencimiento del plazo de la bilateral.","los quince días hábiles siguientes a la terminación del contrato.","el año siguiente a la firma del contrato, sin prórroga posible.","cualquier tiempo, porque la ley no fija un límite."],
["No es el plazo legal.","Se cuenta desde el vencimiento de la bilateral, no desde la firma.","Existe el límite adicional de dos años."],
"Ley 1150, art. 11: bilateral 4 meses, unilateral 2 meses, luego 2 años.","Ley 1150 de 2007, art. 11");
Q("m6l4",3,"k","La teoría del hecho del príncipe se diferencia del hecho de la administración porque en el hecho del príncipe",
["la alteración proviene de un acto general que la entidad contratante expide en otra de sus funciones.","la alteración proviene de una orden de la entidad dentro del contrato, como una modificación unilateral.","la alteración proviene de un hecho de la naturaleza, imprevisible y ajeno a las dos partes del contrato.","la alteración proviene del incumplimiento del propio contratista."],
["Eso es hecho de la administración.","Eso se analiza como imprevisión o fuerza mayor.","El incumplimiento del contratista no le da derecho al restablecimiento."],
"Hecho del príncipe: acto general de la misma entidad.","Ley 80, art. 27; jurisprudencia del Consejo de Estado");
Q("m6l4",3,"k","En un contrato de suministro de equipos importados, la matriz de riesgos asignó al contratista el riesgo de variación de la tasa de cambio dentro de rangos normales. La tasa sube dentro de esos rangos y el contratista solicita restablecer el equilibrio. La entidad debe",
["negar la solicitud, porque es un riesgo previsible que se asignó al contratista.","reconocer el mayor valor, por la teoría de la imprevisión y la buena fe contractual.","reconocer el mayor valor, por tratarse de un hecho del príncipe ajeno al contratista.","declarar la terminación unilateral del contrato por excesiva onerosidad."],
["Lo previsto y asignado no es imprevisible.","No hay acto general de la entidad.","No hay causal de terminación."],
"Riesgo previsible asignado no da restablecimiento.","Ley 80, art. 27; matriz de riesgos");
Q("m6l4",2,"k","Antes de suscribir la liquidación de un contrato de servicios gestionados de seguridad, el supervisor, desde la perspectiva de seguridad de la información, debe verificar",
["la revocación de los accesos y la devolución o destrucción segura de la información.","que el proveedor renueve automáticamente el servicio, para no perder la visibilidad de los eventos.","que el proveedor conserve una copia de los registros para atender futuras auditorías de la entidad.","que se publiquen los informes técnicos del servicio en el sitio web."],
["La liquidación no renueva el servicio.","El proveedor no debe conservar información sin base contractual.","Los informes técnicos pueden contener información reservada."],
"Cierre seguro del contrato de TI.","ISO/IEC 27001:2022, controles 5.19 a 5.23 y 8.10");

/* ===== 6.5 Proyectos e indicadores ===== */
Q("m6l5",2,"k","Al formular un proyecto para reducir la exposición de los sistemas misionales a incidentes, el equipo identifica como causas los parches tardíos y la falta de monitoreo 24/7, y como efectos la interrupción de términos y la fuga de datos. Este análisis corresponde a",
["el árbol de problemas de la metodología de marco lógico.","la matriz de riesgos previsibles del contrato estatal.","el análisis del sector que exige la contratación pública.","la ficha técnica del indicador de resultado."],
["La matriz de riesgos del contrato es otra herramienta.","El análisis del sector estudia el mercado.","La ficha describe un indicador."],
"Árbol de problemas: causas y efectos.","DNP, MGA y marco lógico");
Q("m6l5",3,"k","El indicador de un proyecto de seguridad se definió como 'número de reuniones del comité de seguridad realizadas'. Para medir el resultado del proyecto, el asesor debe recomendar",
["cambiarlo por el porcentaje de vulnerabilidades críticas cerradas a tiempo, con línea base y meta.","mantenerlo, porque las reuniones demuestran el compromiso de la dirección con la seguridad de la entidad.","reemplazarlo por el número y el valor de los contratos de seguridad firmados durante el proyecto.","eliminar los indicadores y presentar un informe narrativo de los avances."],
["Las reuniones son actividades, no resultados.","Los contratos firmados son insumos o actividades.","Sin indicadores no hay seguimiento medible."],
"Indicadores de resultado frente a actividad.","Cadena de valor DNP; ISO/IEC 27004");
Q("m6l5",3,"k","Se comparan dos soluciones de detección y respuesta en endpoints. La A tiene licencias más baratas pero requiere dos analistas adicionales; la B cuesta más en licencias e incluye el servicio gestionado. Para recomendar una alternativa, el asesor debe",
["comparar el costo total de propiedad de cada una y la reducción de riesgo que logra.","escoger la A, por tener el menor precio de compra y liberar recursos para otros proyectos.","escoger la B, porque los servicios gestionados siempre son mejores que los propios de la entidad.","escoger la que tenga más funcionalidades, sin considerar costos."],
["El precio de compra no refleja el costo real.","No es una regla absoluta.","Ignorar costos no es una evaluación."],
"Comparación por TCO.","Evaluación financiera de proyectos");
Q("m6l5",2,"c","Un proyecto con valor presente neto positivo a la tasa de descuento definida indica que",
["los beneficios descontados superan los costos y la inversión a esa tasa.","la tasa interna de retorno es igual a cero en el horizonte de evaluación.","el proyecto recupera toda la inversión durante el primer año de operación.","la relación beneficio/costo es menor que uno a la misma tasa."],
["Si el VPN es positivo, la TIR supera la tasa de descuento.","El VPN no indica el periodo de recuperación.","Con VPN positivo, la relación B/C es mayor que uno."],
"Interpretación del VPN.","Evaluación financiera");
Q("m6l5",3,"k","La oficina quiere un indicador que alerte con anticipación sobre el aumento de la exposición al riesgo, por ejemplo cuando crezca el número de cuentas privilegiadas sin autenticación multifactor. Este tipo de indicador es un",
["KRI (indicador clave de riesgo).","KPI de eficacia del proyecto.","indicador de producto de la cadena de valor.","indicador de eficiencia presupuestal."],
["El KPI mide el logro de objetivos.","El producto mide lo entregado.","La eficiencia relaciona resultados y recursos."],
"KRI: alerta temprana de exposición.","Gestión de riesgos; ISO/IEC 27004");
Q("m6l5",3,"k","Para el seguimiento del SGSI, el asesor mide el porcentaje de funcionarios que completaron la capacitación y, por separado, la tasa de clic en simulaciones de phishing. Según ISO/IEC 27004, estas medidas corresponden, respectivamente, a",
["una medida de desempeño y una medida de eficacia.","una medida de eficacia y una medida de desempeño.","dos medidas de eficacia.","dos indicadores de impacto."],
["El orden está invertido.","La capacitación completada mide ejecución, no efecto.","No miden impacto de largo plazo."],
"Desempeño (se ejecuta) frente a eficacia (logra el efecto).","ISO/IEC 27004:2016");
Q("m6l5",2,"c","En la ficha técnica de un indicador, el valor que tiene el indicador al iniciar la medición y contra el cual se compara el avance se denomina",
["línea base.","meta.","umbral de alerta.","fuente de datos."],
["La meta es el valor esperado.","El umbral dispara acciones.","La fuente indica de dónde salen los datos."],
"Línea base.","Guías de indicadores de Función Pública");
Q("m6l5",2,"k","En la matriz de marco lógico de un proyecto de seguridad se registra que 'el proveedor de nube mantiene la disponibilidad pactada'. Esta condición externa, necesaria para el éxito del proyecto y fuera del control del equipo, corresponde a la columna de",
["supuestos.","indicadores.","medios de verificación.","actividades."],
["Los indicadores miden el logro.","Los medios de verificación son las fuentes de evidencia.","Las actividades son las acciones del proyecto."],
"Supuestos en la matriz de marco lógico.","Metodología de marco lógico");

/* ===== Bloque de caso: SOC ===== */
Q("m6l1",3,"k","En la estructuración del proceso, un integrante del equipo propone contratar directamente con la empresa que hoy presta el servicio, porque ya conoce la infraestructura y cambiar de proveedor implica riesgos de transición. Usted debe recomendar",
["adelantar el proceso competitivo que corresponda y prever un periodo de empalme en los estudios previos.","aceptar la contratación directa por inexistencia de pluralidad de oferentes, con un informe que la sustente.","prorrogar el contrato actual por periodos sucesivos, para evitar los riesgos de la transición.","declarar la urgencia manifiesta por el riesgo de quedar sin el servicio durante la transición."],
["Hay varias empresas que prestan el servicio.","Las prórrogas también exigen justificación y tienen límites.","El riesgo de transición es previsible y planeable."],
"Pluralidad de oferentes y planeación del empalme.","Ley 1150 de 2007, art. 2","soc");
Q("m6l2",3,"k","Al redactar el anexo técnico del servicio de monitoreo, el asesor quiere asegurar que el pago dependa del desempeño real del proveedor. La mejor forma de lograrlo es",
["definir niveles de servicio medibles, con su fuente de evidencia y consecuencias.","pedir al proveedor un informe mensual de actividades, sin métricas definidas de antemano.","pagar contra la cantidad de alertas generadas por el SOC.","delegar en el proveedor la definición de los niveles de servicio durante la ejecución."],
["Sin métricas no hay base objetiva para pagar ni para sancionar.","Más alertas no significan mejor servicio.","Los ANS se fijan en la planeación, no se delegan al contratista."],
"ANS medibles en los estudios previos.","Decreto 1082, estudios previos; ISO/IEC 27004","soc");
Q("m6l3",3,"k","En el tercer mes de ejecución, el proveedor incumple de forma reiterada el tiempo de notificación de incidentes críticos pactado. Como supervisor, su actuación correcta es",
["documentar los incumplimientos, requerir por escrito al contratista e informar a la entidad.","descontar del pago mensual el porcentaje que considere razonable según la gravedad del retraso.","tolerar los retrasos mientras no haya un incidente, para no afectar la relación con el proveedor.","ampliar el tiempo de notificación pactado para que el proveedor pueda cumplir."],
["El supervisor no impone sanciones ni descuentos.","Tolerar el incumplimiento viola su deber de informar.","El supervisor no puede modificar el contrato."],
"Deberes del supervisor y procedimiento del art. 86.","Ley 1474 de 2011, arts. 84 y 86","soc");
Q("m6l4",3,"k","Al terminar el contrato, el proveedor solicita firmar la liquidación de mutuo acuerdo. El supervisor tiene pendiente confirmar que se revocaron las cuentas del proveedor en la consola del SIEM y que se entregaron los casos abiertos. Lo adecuado es",
["completar y documentar esas verificaciones antes de firmar, porque la firma implica paz y salvo.","firmar la liquidación para cumplir el plazo y verificar los accesos después, con un acta complementaria.","dejar que el proveedor conserve sus accesos como soporte posterior, sin contrato y sin costo para la entidad.","liquidar unilateralmente, para evitar la demora de la verificación."],
["Firmar primero deja sin respaldo las verificaciones.","Accesos sin contrato son un riesgo y no tienen base.","La unilateral procede solo si no hay acuerdo o el contratista no se presenta."],
"Cierre seguro antes de la liquidación.","Ley 1150, art. 11; ISO/IEC 27001:2022, control 5.19","soc");
Q("m6l5",3,"k","Para informar a la dirección si el nuevo servicio de monitoreo cumplió su propósito, el indicador más apropiado es",
["la variación del tiempo medio de detección y respuesta frente a la línea base.","el número de informes mensuales entregados por el proveedor dentro del plazo pactado.","el porcentaje del presupuesto del contrato ejecutado y pagado al cierre de la vigencia.","la cantidad de reuniones de seguimiento realizadas."],
["Mide entregables, no resultados.","Mide ejecución presupuestal, no el efecto buscado.","Mide actividad."],
"Indicador de resultado con línea base.","Cadena de valor; ISO/IEC 27004","soc");

})();
