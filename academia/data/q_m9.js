/* Banco de preguntas originales — Módulo 9 (núcleo general). No son preguntas oficiales.
   Formato: o[0] es la correcta (la app baraja las opciones); w[i] explica por qué falla o[i+1].
   lv: 1 básico, 2 intermedio, 3 avanzado, 4 experto. t: c conceptual, n normativa, k caso, s situación administrativa. */
window.PGN = window.PGN || {};
PGN.preguntas = PGN.preguntas || [];
(function(){ const Q = (l, lv, t, q, o, w, j, s) => PGN.preguntas.push({ l, lv, t, q, o, w, j, s });

/* 9.1 */
Q("m9l1",1,"n","Según el artículo 117 de la Constitución, son órganos de control:",
["El Ministerio Público y la Contraloría General de la República","La Procuraduría, la Fiscalía y la Contraloría","La Contraloría, la Defensoría y la Registraduría","El Ministerio Público, la Fiscalía y el Consejo Nacional Electoral"],
["La Fiscalía pertenece a la rama judicial.","La Registraduría es organización electoral, no órgano de control; la Defensoría hace parte del Ministerio Público.","Fiscalía y CNE no son órganos de control."],
"El art. 117 señala expresamente al Ministerio Público y a la Contraloría General de la República como órganos de control.","C.P. art. 117");
Q("m9l1",1,"n","¿Cuál de los siguientes NO ejerce el Ministerio Público según el artículo 118 de la Constitución?",
["El Fiscal General de la Nación","El Defensor del Pueblo de Colombia","Los personeros municipales y distritales","Los procuradores delegados"],
["El Defensor está expresamente mencionado en el art. 118.","Los personeros están mencionados en el art. 118.","Los procuradores delegados están mencionados en el art. 118."],
"El Fiscal pertenece a la rama judicial y ejerce la acción penal; no está entre quienes ejercen el Ministerio Público.","C.P. arts. 118 y 249");
Q("m9l1",1,"c","Al Ministerio Público le corresponde, según el artículo 118:",
["La guarda de los derechos humanos, la protección del interés público y la vigilancia de la conducta oficial","El control fiscal posterior y selectivo sobre las entidades y los particulares que manejan recursos públicos","La investigación de los delitos y la acusación de los responsables ante los jueces penales","La organización de las elecciones, su dirección y su vigilancia, y la identidad de las personas"],
["Es función de la Contraloría (art. 267).","Es función de la Fiscalía (art. 250).","Es función de la organización electoral."],
"Son las tres funciones que el art. 118 asigna al Ministerio Público.","C.P. art. 118");
Q("m9l1",2,"c","Desde el punto de vista de la organización del Estado, la Procuraduría General de la Nación es:",
["Un órgano autónomo de control y máximo organismo del Ministerio Público","Una entidad de la rama ejecutiva del orden nacional con funciones de control","Un organismo de la rama judicial con funciones disciplinarias","Una entidad técnica adscrita al Congreso de la República"],
["No pertenece a la rama ejecutiva aunque su presupuesto haga parte del Presupuesto General.","No pertenece a la rama judicial; actúa ante ella como Ministerio Público.","Su titular lo elige el Senado, pero no está adscrita al Congreso."],
"Arts. 113 y 117 C.P. y art. 1 del DL 262 de 2000: órgano de control autónomo, con autonomía administrativa, financiera y presupuestal.","C.P. arts. 113, 117; DL 262/2000 art. 1");
Q("m9l1",2,"n","¿Qué artículo constitucional establece que el Procurador General es el supremo director del Ministerio Público?",
["Artículo 275","Artículo 118","Artículo 277","Artículo 281"],
["El 118 dice quiénes ejercen el Ministerio Público.","El 277 enumera funciones del Procurador.","El 281 trata del Defensor del Pueblo."],
"El art. 275 dispone que el Procurador General de la Nación es el supremo director del Ministerio Público.","C.P. art. 275");
Q("m9l1",2,"n","El artículo 284 de la Constitución permite al Procurador y al Defensor del Pueblo:",
["Requerir a las autoridades la información necesaria, sin que se les oponga reserva, salvo las excepciones constitucionales y legales","Ordenar la captura de los servidores públicos investigados cuando exista riesgo de que oculten o destruyan las pruebas","Suspender de manera provisional los actos administrativos que consideren ilegales, mientras el juez toma la decisión definitiva","Acceder a cualquier información privada de los particulares, sin límite alguno, cuando la consideren útil para sus funciones"],
["La PGN no ordena capturas.","La suspensión de actos administrativos corresponde a la jurisdicción contenciosa.","El art. 284 se refiere a autoridades y admite excepciones legales."],
"Literalmente, el art. 284 habilita a requerir información a las autoridades sin reserva oponible, salvo excepciones constitucionales y legales.","C.P. art. 284");
Q("m9l1",3,"k","Un servidor de la Oficina de Tecnología afirma que el Defensor del Pueblo ejerce sus funciones bajo la suprema dirección del Procurador General, porque ambos integran el Ministerio Público. ¿Es correcto?",
["No: desde el Acto Legislativo 2 de 2015 actúa de manera autónoma, aunque sigue en el Ministerio Público","Sí: el art. 281 vigente dispone que el Defensor actúa bajo la suprema dirección del Procurador General","No: con el Acto Legislativo 2 de 2015 la Defensoría dejó de hacer parte del Ministerio Público","Sí: la Defensoría es una dependencia interna de la Procuraduría, sin autonomía administrativa"],
["Ese era el texto original del art. 281; el art. 24 del AL 2 de 2015 lo modificó y eliminó la suprema dirección del Procurador.","El art. 118 no se modificó: el Defensor del Pueblo sigue mencionado entre quienes ejercen el Ministerio Público.","La Defensoría es una entidad distinta, con autonomía administrativa y presupuestal; no es dependencia de la PGN."],
"El art. 281 vigente, modificado por el art. 24 del Acto Legislativo 2 de 2015 y declarado exequible en la Sentencia C-029 de 2018, dice que el Defensor del Pueblo ejerce sus funciones de manera autónoma y que lo elige la Cámara de Representantes, para un período institucional de cuatro años, de terna del Presidente. El art. 118 lo mantiene dentro del Ministerio Público.","C.P. arts. 118 y 281 (mod. AL 2 de 2015, art. 24)");
Q("m9l1",3,"c","¿Por qué es incorrecto afirmar que 'Ministerio Público' y 'Procuraduría' son sinónimos?",
["Porque también lo ejercen la Defensoría del Pueblo, los personeros y otros funcionarios que determine la ley","Porque el Ministerio Público es un organismo de la rama judicial y la Procuraduría es de la rama ejecutiva","Porque la Procuraduría solo ejerce funciones disciplinarias y el Ministerio Público solo las preventivas","Porque el Ministerio Público fue suprimido por la Constitución de 1991 y lo reemplazó la Procuraduría"],
["El Ministerio Público no es rama judicial.","La Procuraduría también ejerce funciones preventivas y de intervención.","La Constitución de 1991 lo regula en los arts. 118 y 275 a 284."],
"La Procuraduría es el máximo organismo del Ministerio Público, pero este es más amplio (art. 118).","C.P. art. 118; DL 262 art. 1");
Q("m9l1",3,"n","Los agentes del Ministerio Público que actúan ante los jueces tienen, según la Constitución:",
["Las mismas calidades, categoría y remuneración de los jueces de mayor jerarquía ante quienes actúan","Las mismas calidades, categoría y remuneración que la Constitución exige al Procurador General","Una categoría inferior a la del juez ante quien actúan, porque son sujetos procesales y no deciden","Las calidades y la remuneración que defina cada Procurador General mediante resolución"],
["Las calidades del Procurador no se predican de cada agente.","El art. 280 los equipara, no los subordina.","Las fija la Constitución, no el Procurador discrecionalmente."],
"Art. 280 de la Constitución.","C.P. art. 280");
Q("m9l1",4,"k","En la clasificación de activos de la PGN, un analista propone dar 'baja criticidad' a la base de información recibida de otras entidades en ejercicio del art. 284, porque 'no es información propia'. ¿Cuál es la mejor objeción?",
["La PGN responde por la información que obtiene en sus funciones: su exposición puede afectar derechos, reservas y la misión","La información de terceros siempre es pública, por eso no requiere protección ni un nivel de criticidad propio","La criticidad se define por el costo del hardware que la almacena, y ese costo no aparece en el análisis","Solo la entidad de origen puede clasificar esa información; la PGN debe pedirle que la califique y no tiene deberes sobre ella"],
["La información obtenida por la PGN puede ser clasificada o reservada (Ley 1712, arts. 18 y 19).","La criticidad se define por el impacto en confidencialidad, integridad y disponibilidad, no por el costo del equipo.","Quien recibe y trata información asume deberes de custodia y protección."],
"La misión constitucional y el art. 284 hacen que la PGN concentre información sensible de terceros; su protección es parte del cumplimiento de la función.","C.P. art. 284; Ley 1712 arts. 18-19");

/* 9.2 */
Q("m9l2",1,"n","El Procurador General de la Nación es elegido por:",
["El Senado, de terna con candidatos del Presidente, la Corte Suprema y el Consejo de Estado","La Cámara de Representantes, de terna elaborada por el Presidente de la República en ejercicio","El Congreso en pleno, de lista de elegibles conformada por convocatoria pública","La Corte Suprema de Justicia, de terna enviada por el Presidente de la República"],
["Así se elige al Defensor del Pueblo.","Así se elige al Contralor General.","Así se elige al Fiscal General."],
"Art. 276 de la Constitución.","C.P. art. 276");
Q("m9l2",1,"n","El período del Procurador General de la Nación es de:",
["Cuatro años","Ocho años","Cinco años","Igual al del Presidente que lo postula"],
["Ocho años es el período de los magistrados de altas cortes.","No es cinco años.","No coincide con el período presidencial por definición; lo elige el Senado de terna mixta."],
"Art. 276: período de cuatro años.","C.P. art. 276");
Q("m9l2",1,"n","¿Cuál de las siguientes funciones ejerce el Procurador DIRECTAMENTE según el artículo 278?",
["Rendir concepto en los procesos de control de constitucionalidad","Defender los intereses colectivos, en especial el ambiente","Velar por el ejercicio diligente y eficiente de las funciones administrativas","Rendir anualmente informe de su gestión al Congreso"],
["Es función del art. 277 num. 4, delegable.","Es función del art. 277 num. 5, delegable.","Es función del art. 277 num. 8."],
"Art. 278 num. 5.","C.P. art. 278");
Q("m9l2",2,"n","La facultad de ejercer preferentemente el poder disciplinario está consagrada en:",
["El numeral 6 del artículo 277 de la Constitución","El numeral 1 del artículo 278 de la Constitución","El artículo 284 de la Constitución","El artículo 118 de la Constitución"],
["El 278-1 es la desvinculación previa audiencia por faltas específicas.","El 284 trata del acceso a la información.","El 118 define el Ministerio Público en general."],
"Art. 277 num. 6: vigilancia superior de la conducta oficial, poder disciplinario preferente, investigaciones y sanciones.","C.P. art. 277 num. 6");
Q("m9l2",2,"n","Según el artículo 278 de la Constitución, el Procurador puede desvincular del cargo a un funcionario público, previa audiencia y mediante decisión motivada, cuando:",
["Obstaculice en forma grave las investigaciones de la Procuraduría o de otra autoridad","Incurra en cualquier falta leve durante el ejercicio de sus funciones o fuera de ellas","Sea denunciado penalmente por un particular o por otro servidor de la entidad","Su entidad obtenga bajo puntaje en el FURAG durante dos vigencias seguidas"],
["El 278-1 enumera faltas graves específicas, no cualquier falta leve.","Una denuncia no es causal de desvinculación.","El FURAG mide gestión institucional, no es causal constitucional."],
"Art. 278 num. 1: infringir manifiestamente la Constitución o la ley, derivar indebido provecho patrimonial, obstaculizar gravemente investigaciones, manifiesta negligencia en investigar faltas o denunciar delitos.","C.P. art. 278 num. 1");
Q("m9l2",2,"n","El Acto Legislativo 02 de 2015 estableció respecto del Procurador General:",
["Que quien haya ejercido el cargo en propiedad no podrá ser reelegido","Que su período pasa de cuatro a seis años, sin posibilidad de prórroga","Que será elegido por voto popular el mismo día de las elecciones de Congreso","Que debe ser abogado penalista con experiencia en la rama judicial"],
["El período sigue siendo de cuatro años.","Sigue siendo elegido por el Senado.","No existe ese requisito."],
"El art. 126 C.P., modificado por el AL 02 de 2015, prohíbe la reelección en cargos como el de Procurador.","C.P. art. 126 (AL 02/2015)");
Q("m9l2",3,"k","La PGN solicita a una empresa privada que opera el sistema de nómina de un municipio la información de pagos a contratistas, y la empresa se niega alegando que es un particular. ¿Qué fundamento constitucional respalda la solicitud?",
["El artículo 277, numeral 9, que le permite exigir información a funcionarios y a particulares","El artículo 278, numeral 6, que permite al Procurador nombrar y remover a los empleados de su dependencia","El artículo 281, que regula las funciones y la elección del Defensor del Pueblo","El artículo 117, que define al Ministerio Público y a la Contraloría como órganos de control"],
["El 278-6 trata del personal de la PGN.","El 281 trata del Defensor.","El 117 no confiere esa facultad concreta."],
"Art. 277 num. 9.","C.P. art. 277 num. 9");
Q("m9l2",3,"n","¿Qué numeral del artículo 7 del Decreto Ley 262 de 2000, citado en la convocatoria 51-2026, permite que tu cargo sea reubicado en otra dependencia o sede?",
["El numeral 34, sobre distribución de los cargos de la planta global","El numeral 40, sobre la dirección del sistema especial de carrera","El numeral 7, sobre expedición de actos administrativos, órdenes y directivas","El numeral 15, sobre el ejercicio del poder disciplinario preferente"],
["El 40 trata la dirección del sistema de carrera.","El 7 trata la facultad de expedir actos, órdenes y directivas.","El 15 no trata la planta."],
"La convocatoria (notas generales) invoca el numeral 34 del art. 7 del DL 262 de 2000 para distribuir y reubicar los cargos de la planta globalizada.","Convocatoria 51-2026, num. 9; DL 262 art. 7 num. 34");
Q("m9l2",3,"c","¿Cuál de estas afirmaciones sobre la vigilancia superior que ejerce la PGN es correcta?",
["Permite advertir y recomendar a las entidades, sin tomar las decisiones que les corresponden","Autoriza a la PGN a reemplazar al jefe de una entidad cuando su gestión es deficiente o tardía","Es una forma de control fiscal concomitante sobre los contratos en ejecución","Solo se ejerce sobre los servidores de elección popular y sus delegados"],
["La PGN no coadministra ni reemplaza a los jefes de entidad.","El control fiscal corresponde a la Contraloría.","Se ejerce sobre todos los que desempeñan funciones públicas."],
"La vigilancia superior no implica coadministración.","C.P. art. 277 nums. 1, 5 y 6");
Q("m9l2",4,"k","Un delegado preventivo quiere expedir por sí mismo un proyecto de ley de la PGN sobre ciberseguridad en entidades públicas y radicarlo en el Congreso. ¿Cuál es la respuesta correcta?",
["No puede: esa iniciativa la ejerce directamente el Procurador (art. 278 num. 3); el delegado puede apoyar la preparación","Puede presentarlo, porque toda función del Procurador es delegable en los procuradores delegados mediante resolución","Puede presentarlo, porque el art. 277 num. 7 le permite intervenir ante las autoridades, y el Congreso es una de ellas","No puede, porque la PGN carece de iniciativa legislativa y solo puede enviar conceptos al Gobierno nacional"],
["El art. 278 enumera funciones de ejercicio directo, no delegables.","Intervenir no equivale a ejercer iniciativa legislativa.","La PGN sí tiene iniciativa en materias de su competencia (art. 278 num. 3)."],
"Art. 278 num. 3: presentar proyectos de ley sobre materias relativas a su competencia, función directa del Procurador.","C.P. art. 278 num. 3");

/* 9.3 */
Q("m9l3",1,"c","Las tres funciones misionales de la Procuraduría General de la Nación son:",
["Preventiva, de intervención y disciplinaria","De control fiscal, penal y disciplinaria","Legislativa, preventiva y de decisión judicial","De acusación, de juzgamiento y de ejecución de sanciones"],
["Fiscal es de la Contraloría y penal de la Fiscalía y los jueces.","La PGN no legisla ni juzga como rama judicial.","Son etapas de otros procesos, no funciones misionales."],
"La PGN se identifica por sus funciones preventiva, de intervención y disciplinaria.","C.P. art. 277; DL 262 arts. 23 y ss.");
Q("m9l3",1,"n","El Código General Disciplinario vigente está contenido en:",
["La Ley 1952 de 2019, modificada por la Ley 2094 de 2021","La Ley 734 de 2002, sin modificaciones posteriores","La Ley 1437 de 2011, modificada por la Ley 2080 de 2021","La Ley 909 de 2004, modificada por la Ley 1960 de 2019"],
["La Ley 734 de 2002 fue derogada por la Ley 1952 de 2019.","La 1437 es el CPACA.","La 909 regula el empleo público y la carrera."],
"Ley 1952 de 2019, modificada por la Ley 2094 de 2021.","Ley 1952/2019; Ley 2094/2021");
Q("m9l3",1,"c","La función que consiste en anticiparse a la vulneración de derechos o a la mala gestión mediante alertas, seguimiento y vigilancia de la gestión se denomina:",
["Función preventiva","Función de intervención","Función disciplinaria","Función fiscal"],
["La intervención se ejerce dentro de procesos y actuaciones.","La disciplinaria investiga y sanciona faltas ya cometidas.","La fiscal es de la Contraloría."],
"La función preventiva actúa antes del daño.","DL 262 arts. 23-24");
Q("m9l3",2,"c","¿Qué cambio introdujo la Ley 2094 de 2021 en la estructura disciplinaria de la PGN?",
["Separó la instrucción y el juzgamiento para que los ejerzan funcionarios distintos","Trasladó a la Contraloría la función disciplinaria sobre los gestores fiscales","Eliminó la segunda instancia disciplinaria para agilizar las decisiones de fondo","Asignó el juzgamiento disciplinario a la Fiscalía y dejó la instrucción en la PGN"],
["La Contraloría no ejerce función disciplinaria.","No eliminó la segunda instancia.","La Fiscalía no juzga disciplinariamente."],
"La Ley 2094 de 2021 separó instrucción y juzgamiento; por eso la estructura del DL 1851 de 2021 tiene dependencias de instrucción y de juzgamiento.","Ley 2094/2021; DL 262 art. 2");
Q("m9l3",2,"n","La intervención de la PGN en procesos judiciales y actuaciones administrativas tiene como finalidad, según el artículo 277 numeral 7:",
["La defensa del orden jurídico, del patrimonio público o de los derechos fundamentales","La representación judicial de los servidores investigados que no tengan apoderado","La defensa de los intereses particulares de la parte más débil del proceso","La sustitución del juez en sus decisiones cuando se aparte de la jurisprudencia"],
["La PGN no representa a investigados.","Defiende intereses generales, no particulares.","No sustituye al juez."],
"Art. 277 num. 7.","C.P. art. 277 num. 7");
Q("m9l3",2,"n","En el Decreto Ley 262 de 2000, las funciones de intervención de las procuradurías delegadas ante las distintas autoridades se desarrollan principalmente en:",
["Los artículos 27 a 36","Los artículos 1 a 5","Los artículos 183 a 217","Los artículos 62 a 65"],
["Los primeros artículos tratan naturaleza y estructura.","Esos tratan la carrera y el concurso.","Esos tratan la Secretaría General y sus divisiones."],
"Arts. 27 a 36: intervención ante autoridades administrativas, judiciales, penales, contencioso-administrativas, civiles, de familia, laborales, ante la Comisión de Disciplina Judicial y ante el Congreso.","DL 262 arts. 27-36");
Q("m9l3",3,"k","Una procuraduría regional detecta que una alcaldía no ha publicado su plan anual de adquisiciones y le envía un requerimiento para que lo haga, con recomendaciones. Esta actuación corresponde a:",
["La función preventiva","La función de intervención judicial","La función disciplinaria en etapa de juzgamiento","El control fiscal concomitante"],
["No hay proceso judicial en curso.","No se está juzgando una falta.","El control fiscal es de la Contraloría."],
"Requerir y recomendar para evitar incumplimientos es función preventiva.","DL 262 art. 24");
Q("m9l3",3,"c","¿Por qué la Oficina de Tecnología, Innovación y Transformación Digital NO ejerce funciones misionales?",
["Porque es una dependencia de apoyo que habilita con tecnología el cumplimiento de la misión","Porque pertenece a la Secretaría General, que solo tiene funciones administrativas y financieras","Porque es una dependencia del nivel territorial y la misión se ejerce desde el nivel central","Porque sus servidores no son de carrera y por eso no pueden cumplir funciones misionales"],
["Está adscrita al Despacho del Procurador (1.1.4).","Es del nivel central.","Sus cargos son de carrera, como el que concursas."],
"Las funciones del art. 16 del DL 262 son de asesoría, gestión de TI, seguridad e innovación, no preventivas, de intervención ni disciplinarias.","DL 262 arts. 2 y 16");
Q("m9l3",3,"n","Según la Ley 1712 de 2014, la información de una investigación disciplinaria puede ser reservada:",
["Mientras no se formule pliego de cargos","Por un término indefinido","Solo si el investigado es servidor de elección popular","Únicamente durante la etapa de juzgamiento"],
["La reserva tiene límites temporales y máximo legal de 15 años.","No depende de la clase de servidor.","El límite es el pliego de cargos, que precede al juzgamiento."],
"Art. 19 lit. d de la Ley 1712: prevención, investigación y persecución de faltas disciplinarias mientras no se formule pliego de cargos. Concuerda con el art. 115 del Código General Disciplinario, que extiende la reserva hasta el archivo definitivo cuando no hay pliego de cargos.","Ley 1712 art. 19");
Q("m9l3",4,"k","Por los mismos hechos, un supervisor de un contrato de software certificó entregas inexistentes y la entidad pagó. ¿Qué afirmación es correcta?",
["Pueden concurrir la responsabilidad disciplinaria, la fiscal y la penal, que son independientes","Solo puede haber una responsabilidad: la que se declare primero excluye a las demás por los mismos hechos","La responsabilidad fiscal excluye la disciplinaria, porque ya se resarció el daño causado","La PGN debe esperar el fallo penal para iniciar la actuación disciplinaria por esos hechos y no antes"],
["Las responsabilidades son autónomas.","No se excluyen entre sí.","La actuación disciplinaria es autónoma y no depende del proceso penal."],
"Las responsabilidades disciplinaria, fiscal y penal protegen bienes jurídicos distintos y pueden concurrir.","C.P. arts. 267, 277, 250");

/* 9.4 */
Q("m9l4",1,"n","La Oficina de Tecnología, Innovación y Transformación Digital de la PGN depende de:",
["El Despacho del Procurador General","La Secretaría General","El Despacho del Viceprocurador General","La Oficina de Planeación"],
["La Secretaría General tiene las divisiones de Gestión Humana, Administrativa y Financiera.","Del Viceprocurador dependen otras divisiones, como la de Seguridad.","Planeación es otra oficina del Despacho del Procurador, al mismo nivel."],
"Es el numeral 1.1.4 del art. 2 del DL 262 de 2000, modificado por el DL 1851 de 2021.","DL 262 art. 2 (mod. DL 1851/2021)");
Q("m9l4",1,"n","La estructura orgánica vigente de la PGN fue modificada por:",
["El Decreto Ley 1851 de 2021","La Ley 1952 de 2019, modificada en 2021","El Decreto 1083 de 2015","La Ley 2094 de 2021"],
["La Ley 1952 es el Código General Disciplinario.","El 1083 es el Decreto Único de Función Pública.","La Ley 2094 modificó el régimen disciplinario, no la estructura."],
"El art. 1 del DL 1851 de 2021 modificó el art. 2 del DL 262 de 2000.","DL 1851/2021 art. 1");
Q("m9l4",1,"n","¿Qué artículo del Decreto Ley 262 de 2000 contiene las funciones de la Oficina de Tecnología, Innovación y Transformación Digital?",
["Artículo 16","Artículo 12","Artículo 62","Artículo 7"],
["El 12 corresponde a la Oficina de Selección y Carrera.","El 62 corresponde a la Secretaría General.","El 7 corresponde al Procurador General."],
"Art. 16, modificado por el art. 6 del DL 1851 de 2021.","DL 262 art. 16");
Q("m9l4",2,"c","¿Cuál de las siguientes es función de la Oficina de Tecnología según el Decreto Ley 262 de 2000 y NO una función del cargo de asesor de la convocatoria 51-2026?",
["Dirigir las políticas de seguridad informática y ciberseguridad que defina la Procuraduría","Liderar la identificación, actualización y seguimiento del inventario de activos de información","Diseñar y aplicar el análisis de vulnerabilidades","Brindar sensibilización en seguridad informática"],
["Es la función 6 del cargo.","Es la función 4 del cargo.","Es la función 14 del cargo."],
"Dirigir políticas es función de la oficina (art. 16 num. 4); el asesor asesora su elaboración y seguimiento (función 2).","DL 262 art. 16; Convocatoria 51-2026");
Q("m9l4",2,"n","En la estructura vigente, la División de Seguridad pertenece a:",
["El Despacho del Viceprocurador General","La Oficina de Tecnología, Innovación y Transformación Digital","La Secretaría General","La Veeduría"],
["La oficina de tecnología no tiene una 'División de Seguridad' en el art. 2.","La Secretaría tiene Gestión Humana, Administrativa y Financiera.","La Veeduría es dependencia autónoma del nivel central."],
"Art. 2 num. 1.2.4 del DL 262 (mod. DL 1851 de 2021).","DL 262 art. 2");
Q("m9l4",2,"n","¿Qué ley dispuso la transformación del Instituto de Estudios del Ministerio Público en Universidad del Ministerio Público?",
["Ley 2553 de 2025","Ley 2418 de 2024","Ley 1851 de 2021","Ley 909 de 2004"],
["La 2418 de 2024 trata la reserva de plazas para personas con discapacidad.","1851 de 2021 es un decreto ley de estructura.","La 909 regula el empleo público."],
"La Res. 076 y la Res. 133 de 2026 citan la Ley 2553 de 2025.","Ley 2553/2025; Res. 133/2026");
Q("m9l4",3,"c","¿Cuál de las siguientes dependencias del nivel central NO está adscrita al Despacho del Procurador General?",
["La División de Relacionamiento con el Ciudadano","La Oficina de Control Interno","La Oficina de Selección y Carrera","La Procuraduría Auxiliar para Asuntos Constitucionales"],
["Control Interno es 1.1.7 del Despacho del Procurador.","Selección y Carrera es 1.1.6.","Es 1.1.1."],
"La División de Relacionamiento con el Ciudadano es 1.2.2, del Despacho del Viceprocurador.","DL 262 art. 2");
Q("m9l4",3,"c","En el nivel territorial, la estructura vigente de la PGN incluye:",
["Procuradurías regionales, distritales y provinciales, de instrucción y de juzgamiento","Procuradurías departamentales y municipales, apoyadas en las personerías de cada municipio","Únicamente procuradurías regionales, una por cada departamento del país","Contralorías territoriales y procuradurías judiciales de cada distrito"],
["Las personerías no son dependencias de la PGN.","También hay distritales y provinciales.","Las contralorías no son de la PGN."],
"Art. 2 num. 2 del DL 262 (mod. DL 1851 de 2021).","DL 262 art. 2");
Q("m9l4",3,"k","El jefe de la Oficina de Tecnología pide al asesor 'dirigir' la política de seguridad ante el comité directivo. En términos estrictos de funciones, ¿qué corresponde al asesor?",
["Asesorar su elaboración y seguimiento (función 2) y estructurar el documento (función 10); la dirección es de la oficina","Aprobar la política como máxima autoridad de seguridad de la PGN, porque es quien tiene el conocimiento especializado","Expedir la política mediante resolución firmada por él, después de presentarla ante el comité directivo","Delegar la política en la Oficina de Control Interno, para garantizar la independencia de quien la formula"],
["La aprobación corresponde a la alta dirección.","Un asesor no expide resoluciones institucionales.","Control interno evalúa, no formula la política."],
"Distinción entre funciones de la dependencia (art. 16 DL 262) y del cargo (convocatoria).","DL 262 art. 16; Convocatoria 51-2026 funciones 2 y 10");
Q("m9l4",4,"k","Al diseñar el alcance del plan de sensibilización en seguridad, ¿cuál es el error más grave?",
["Limitarlo al nivel central, cuando gran parte de los usuarios y sistemas misionales está en el territorio","Incluir a los contratistas que acceden a los sistemas, aunque no sean servidores de la planta global","Medir la tasa de reporte de phishing antes y después de cada campaña, por dependencia y por sede","Coordinar los mensajes con la Oficina de Prensa para que tengan un tono institucional"],
["Los contratistas con acceso deben incluirse.","Es una buena métrica.","Es buena práctica, especialmente en crisis."],
"La estructura nacional y territorial de la PGN exige cobertura completa (función 14).","DL 262 art. 2; Convocatoria función 14");

/* 9.5 */
Q("m9l5",1,"c","La responsabilidad fiscal es declarada por:",
["La Contraloría General de la República","La Procuraduría General de la Nación","La Defensoría del Pueblo","La Fiscalía General de la Nación"],
["La PGN declara responsabilidad disciplinaria.","La Defensoría no sanciona.","La Fiscalía investiga delitos."],
"La Contraloría ejerce el control fiscal y adelanta los procesos de responsabilidad fiscal.","C.P. art. 267-268");
Q("m9l5",1,"n","El Defensor del Pueblo es elegido por:",
["La Cámara de Representantes, de terna elaborada por el Presidente","El Senado de la República, de terna elaborada por las altas cortes","El Procurador General, como supremo director del Ministerio Público","El Congreso en pleno, de lista de elegibles"],
["Así se elige al Procurador.","El Procurador dirige el Ministerio Público pero no elige al Defensor.","Así se elige al Contralor."],
"Art. 281 de la Constitución.","C.P. art. 281");
Q("m9l5",1,"c","La Fiscalía General de la Nación pertenece a:",
["La rama judicial","Los órganos de control","El Ministerio Público","La rama ejecutiva"],
["No es órgano de control.","No está en el art. 118.","No pertenece al ejecutivo."],
"Título VIII, capítulo 6 de la Constitución: la Fiscalía forma parte de la rama judicial.","C.P. arts. 116, 249");
Q("m9l5",2,"n","La función de organizar y dirigir la defensoría pública corresponde a:",
["El Defensor del Pueblo","El Procurador General","El Fiscal General","El Ministro de Justicia"],
["El Procurador no dirige la defensoría pública.","La Fiscalía acusa, no defiende.","El Ministerio de Justicia no organiza la defensoría pública."],
"Art. 282 de la Constitución.","C.P. art. 282");
Q("m9l5",2,"c","Tras el Acto Legislativo 04 de 2019, el control fiscal:",
["Es posterior y selectivo, y puede ser además preventivo y concomitante, sin coadministrar","Se volvió exclusivamente previo, con aprobación de los contratos antes de su firma","Pasó a ser ejercido por la Procuraduría, junto con la vigilancia de la conducta oficial","Desapareció para los particulares que manejan recursos públicos, sometidos solo al juez"],
["No es exclusivamente previo.","Sigue en cabeza de la Contraloría.","Los particulares que manejan fondos públicos siguen sujetos a él."],
"Art. 267 C.P., modificado por el AL 04 de 2019.","C.P. art. 267 (AL 04/2019)");
Q("m9l5",2,"n","La vigilancia de la gestión fiscal de las contralorías corresponde a:",
["La Auditoría General de la República","La Procuraduría General de la Nación","El Senado","La Contraloría General"],
["La PGN vigila conducta, no gestión fiscal de contralorías.","El Senado no ejerce ese control.","La Contraloría General es vigilada por la Auditoría."],
"Art. 274 de la Constitución.","C.P. art. 274");
Q("m9l5",3,"k","Un ciudadano detenido arbitrariamente necesita que se invoque el hábeas corpus a su favor. Según la Constitución, ¿qué autoridad del Ministerio Público tiene esa función expresa?",
["El Defensor del Pueblo","El Contralor General de la República","El Fiscal General de la Nación","La Auditoría General"],
["El Contralor no es Ministerio Público.","La Fiscalía no es Ministerio Público.","La Auditoría vigila contralorías."],
"Art. 282 num. 3: invocar el derecho de hábeas corpus e interponer acciones de tutela.","C.P. art. 282");
Q("m9l5",3,"c","¿Qué tienen en común la Procuraduría y la personería municipal?",
["Ambas ejercen Ministerio Público, aunque la personería no es parte de la planta de la PGN","Ambas pertenecen a la rama ejecutiva, una en el orden nacional y otra en el municipal","Ambas declaran la responsabilidad fiscal de los servidores que causan daño al patrimonio","Ambas son elegidas por el Senado, de ternas que presentan distintas autoridades"],
["Ninguna es rama ejecutiva.","Ninguna declara responsabilidad fiscal.","El personero lo elige el concejo."],
"Art. 118 C.P.","C.P. art. 118");
Q("m9l5",3,"k","En una entidad se pierde un servidor con información de procesos por falta de respaldo y se pagan $500 millones a un tercero para reconstruirla. ¿Qué tipo de responsabilidad se origina directamente en el detrimento patrimonial?",
["Fiscal","Disciplinaria","Penal","Civil extracontractual de la PGN"],
["La disciplinaria se origina en el incumplimiento de deberes, no en el detrimento en sí.","La penal requiere un delito.","No es responsabilidad de la PGN."],
"El daño patrimonial al Estado por una gestión fiscal irregular origina responsabilidad fiscal.","C.P. arts. 267-268");
Q("m9l5",4,"k","¿Cuál de las siguientes combinaciones es correcta (organismo – titular elegido por – responsabilidad que declara)?",
["Procuraduría – Senado – disciplinaria","Contraloría – Senado – fiscal","Defensoría – Senado – disciplinaria","Fiscalía – Congreso en pleno – penal"],
["El Contralor lo elige el Congreso en pleno.","El Defensor lo elige la Cámara y no declara responsabilidades.","El Fiscal lo elige la Corte Suprema y la responsabilidad penal la declara el juez."],
"Solo la primera combinación es correcta.","C.P. arts. 249, 267, 276, 281");

/* 9.6 */
Q("m9l6",1,"n","El mínimo aprobatorio de la prueba de conocimientos para los empleos del nivel asesor en el concurso de la PGN 2026 es:",
["65 puntos sobre 100","70 puntos sobre 100","60 puntos sobre 100","No tiene mínimo porque es clasificatoria"],
["70 es el porcentaje para la lista de elegibles.","60 no corresponde.","Es eliminatoria."],
"Art. 19 Res. 076 de 2026 y convocatoria 51-2026.","Res. 076/2026 art. 19");
Q("m9l6",1,"n","En el concurso para el nivel asesor, el peso porcentual de la prueba de competencias comportamentales es:",
["20 %","10 %","30 %","70 %"],
["10 % es análisis de antecedentes.","No es 30 %.","70 % es conocimientos."],
"Art. 18 y 20 Res. 076 de 2026.","Res. 076/2026 art. 20");
Q("m9l6",1,"n","La vigencia de la lista de elegibles es de:",
["Dos años contados a partir de su publicación","Un año","Cuatro años","Hasta que se provean todas las vacantes, sin límite"],
["No es un año.","No es cuatro años.","Tiene término fijo."],
"Art. 33 Res. 076 de 2026.","Res. 076/2026 art. 33");
Q("m9l6",2,"n","El régimen de carrera de la PGN se rige por:",
["El Decreto Ley 262 de 2000, como sistema especial; la Ley 909 de 2004 es supletoria","La Ley 909 de 2004 como norma principal; el Decreto Ley 262 de 2000 llena sus vacíos","El Decreto 1083 de 2015, de manera exclusiva, como todas las entidades del Estado","La Ley 1952 de 2019, en su capítulo sobre el ingreso y el retiro"],
["La 909 solo llena vacíos.","El 1083 regula el sistema general.","La 1952 es disciplinaria."],
"Res. 076 (considerandos): DL 262 de 2000 regula el sistema especial; Ley 909 art. 3 num. 2 supletoria.","DL 262/2000; Ley 909/2004 art. 3");
Q("m9l6",2,"n","Las equivalencias entre estudios y experiencia para los cargos de la PGN están en:",
["El artículo 20 del Decreto Ley 263 de 2000","El artículo 216 del Decreto Ley 262 de 2000","El artículo 125 de la Constitución","El artículo 18 de la Resolución 076 de 2026"],
["El 216 trata la lista de elegibles.","El 125 trata la carrera en general.","El 18 trata las pruebas."],
"La convocatoria remite al art. 20 del DL 263 de 2000.","Convocatoria 51-2026; DL 263/2000 art. 20");
Q("m9l6",2,"n","El término para presentar reclamaciones contra los resultados de las pruebas escritas es:",
["Dos días hábiles siguientes a la publicación de los resultados","Cinco días hábiles siguientes a la publicación de los resultados","Diez días calendario siguientes a la publicación de los resultados","Un mes contado desde la publicación de los resultados"],
["No son cinco días.","No son días calendario.","No es un mes."],
"Art. 23 Res. 076 de 2026.","Res. 076/2026 art. 23");
Q("m9l6",3,"k","Un aspirante obtiene 66 en conocimientos, 70 en competencias y 50 en antecedentes. ¿Integra la lista de elegibles?",
["No, porque su puntaje final es 65,2, inferior a 70","Sí, porque superó el mínimo de 65 en conocimientos","Sí, porque el promedio simple de las tres pruebas es 62","No, porque la prueba de antecedentes exige mínimo 60"],
["Aprobar la eliminatoria no basta para la lista.","El promedio simple no es la regla y además daría menos de 70.","Antecedentes no tiene mínimo."],
"0,70×66 + 0,20×70 + 0,10×50 = 46,2 + 14 + 5 = 65,2 < 70.","Res. 076/2026 arts. 18 y 33");
Q("m9l6",3,"n","El período de prueba de quien es nombrado en el concurso de la PGN 2026 dura:",
["Cuatro meses","Seis meses","Un año","Dos meses"],
["No son seis meses.","No es un año.","No son dos meses."],
"Art. 39 Res. 076 de 2026.","Res. 076/2026 art. 39");
Q("m9l6",3,"c","Según el art. 18 de la Res. 076, ¿cómo se califican las pruebas escritas?",
["Con valoración estadística, para obtener una calificación normal estándar de 0 a 100","Por el porcentaje bruto de respuestas correctas, sin ningún ajuste estadístico posterior","Con una entrevista posterior que confirma el puntaje obtenido en la lectura óptica de las respuestas","Mediante calificación manual por un jurado designado por la universidad"],
["Se transforma estadísticamente.","No hay entrevista.","Se califican por lectura óptica."],
"Art. 18 Res. 076 de 2026.","Res. 076/2026 art. 18");
Q("m9l6",4,"k","Dos aspirantes empatan en el puntaje total. Ninguno acredita condición de víctima. ¿Qué criterio se aplica a continuación para el desempate?",
["Mayor puntaje en la prueba de conocimientos","Mayor experiencia profesional relacionada con el cargo","Mayor edad, según el documento de identidad","Sorteo público ante los aspirantes empatados"],
["No es el segundo criterio.","No es criterio de desempate en ese orden.","El sorteo, si existe, es un criterio final."],
"Art. 35 Res. 076: 1) víctima; 2) mayor puntaje en conocimientos; 3) certificado de votación; 4) discapacidad, entre otros.","Res. 076/2026 art. 35");

/* Casos integradores M9 */
Q("m9l4",4,"k","Llega a la Oficina de Tecnología un derecho de petición de un ciudadano que pide la lista de firewalls, direcciones IP y versiones de software de la PGN. ¿Cuál es la respuesta adecuada?",
["Responder en término, negar con fundamento legal lo reservado o clasificado por seguridad y entregar lo que sea público","Entregar toda la información dentro del término, porque la Ley 1712 establece la máxima publicidad sin excepciones","Ignorar la solicitud, porque las peticiones de contenido técnico no son derechos de petición y no obligan a responder","Trasladarla a la Fiscalía por tratarse de un posible ataque y suspender la respuesta hasta que haya decisión"],
["La máxima publicidad admite excepciones (arts. 18 y 19).","Toda solicitud respetuosa es petición y debe responderse.","No hay indicio suficiente de delito; debe responderse."],
"La negativa debe ser motivada con el fundamento legal (Ley 1712, arts. 19 y 28), respondiendo en término; aplica a la función 11 del cargo.","Ley 1712 arts. 19, 28; Ley 1755/2015");
Q("m9l6",4,"c","¿Por qué la calificación normal estándar de la prueba de conocimientos debe influir en tu estrategia de estudio?",
["Porque el puntaje depende del desempeño relativo al grupo: fallar en el núcleo general también te resta ventaja","Porque garantiza que el 65 % de aciertos equivale a 65 puntos, así que basta con asegurar ese porcentaje de aciertos","Porque elimina el efecto de las preguntas difíciles, de modo que conviene estudiar solo los temas básicos","Porque solo cuenta el núcleo específico, y por eso conviene dedicarle todo el tiempo de estudio"],
["Precisamente no hay equivalencia directa entre aciertos y puntos.","No elimina la dificultad.","Ambos núcleos componen la prueba."],
"Art. 18 Res. 076: valoración estadística para obtener calificación normal estándar.","Res. 076/2026 art. 18");
})();
