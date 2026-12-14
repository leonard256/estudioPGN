/* Procuraduría Master Academy — datos rectores (convocatoria, módulos, calendario).
   Todo lo marcado MANUAL proviene literalmente del Formato de Convocatoria No. 51-2026 v3 (TH-F-211),
   de la Resolución 076 de 2026 y de la Resolución 133 de 2026 (archivos aportados por el aspirante). */
window.PGN = window.PGN || {};

PGN.fuentes = [
  { id: "conv51", nombre: "Formato de Convocatoria No. 51-2026, versión 3 (TH-F-211), fijada el 24-mar-2026, Resolución 212 de 2026", tipo: "MANUAL" },
  { id: "r076", nombre: "Resolución 076 del 24-mar-2026, reglas del proceso de selección (arts. 4, 5, 18 a 23, 27 a 29, 33)", tipo: "MANUAL" },
  { id: "r133", nombre: "Resolución 133 del 20-may-2026, modifica arts. 11, 12, 19, 27, 28 y 29 de la Res. 076", tipo: "MANUAL" },
  { id: "guia", nombre: "Guía de Orientación al Aspirante (inscripción, cargue de documentos, accesibilidad). No trae ejes temáticos de la prueba escrita.", tipo: "MANUAL" },
  { id: "r108", nombre: "Compilado de convocatorias versión 2 (Res. 108 del 23-abr-2026). La convocatoria 51 está en la pág. 296 del PDF; es anterior a la versión 3 y coincide en funciones, conocimientos, competencias y pruebas. Diferencias: solo ingeniería de sistemas en el título y fechas de inscripción de junio.", tipo: "MANUAL" },
  { id: "dl262", nombre: "Decreto Ley 262 de 2000 actualizado con el DL 1851 de 2021 (Gestor Normativo) y organigrama de la PGN", tipo: "NORMA" },
  { id: "dic", nombre: "Diccionario de Competencias Comportamentales de la PGN (5-jul-2012)", tipo: "MANUAL" },
  { id: "ti", nombre: "Política de TI TI-PO-15 v2 (29-dic-2025) y PETI (TI-PL-01)", tipo: "MANUAL" },
  { id: "pei", nombre: "Plan Estratégico Institucional 2025-2028 y Código de Integridad (Res. 444)", tipo: "MANUAL" },
  { id: "doc", nombre: "PGD DO-PR-01 v3 (2026), manuales DO-M-01 v6 (2026) y DO-M-04 v1 (2025), Protocolo de Servicio a la Ciudadanía (2024)", tipo: "MANUAL" },
  { id: "cgr", nombre: "Cuadernillo CGR-PRO-124 del concurso de la Contraloría 2024-2026 (Universidad de Antioquia): referencia de formato y estilo; no se reproducen sus preguntas.", tipo: "COMPLEMENTO" }
];

PGN.manual = {
  identificacion: [
    ["Denominación", "Asesor"],
    ["Código y grado", "1AS - 19"],
    ["Nivel jerárquico", "Asesor"],
    ["Asignación básica", "$10.403.514 (vigencia 2025)"],
    ["Dependencia inicial", "Oficina de Tecnología, Innovación y Transformación Digital"],
    ["Proceso", "Tecnología de la Información"],
    ["Ubicación inicial", "Planta global. Bogotá (3), o donde se ubique el cargo"],
    ["Número de cargos", "3"],
    ["Convocatoria", "No. 51-2026, versión 3, Resolución 212 de 2026"],
    ["Inscripciones", "7 al 18 de septiembre de 2026 (art. 11 Res. 076, modificado por art. 1 Res. 133)"]
  ],
  requisitos: {
    estudio: "Título de formación universitaria en disciplina académica en ingeniería de sistemas, ingeniería telemática. Título de posgrado en áreas relacionadas con las funciones del cargo. Tarjeta profesional en los casos reglamentados por la ley.",
    experiencia: "Un (1) año de experiencia profesional o docente.",
    equivalencias: "En el análisis de los requisitos se tendrán en cuenta las equivalencias entre estudios y experiencia contempladas en el artículo 20 del Decreto Ley 263 de 2000.",
    acreditacion: "Los documentos se acreditan conforme al artículo 9 de la Resolución 076 de 2026."
  },
  proposito: "Asesorar en el análisis, definición e implementación del modelo, políticas y servicios tecnológicos de administración y gestión de seguridad informática y de ciberseguridad; así como, en el uso de los activos de información que la conforman, de acuerdo con las directrices definidas por la entidad, las mejores prácticas y las normas vigentes.",
  funciones: [
    "Asesorar en la formulación, ejecución y coordinación de políticas, planes, programas y proyectos que contribuyan a cumplir la misión encomendada a la dependencia, en concordancia con la planeación estratégica de la entidad.",
    "Asesorar en la elaboración, actualización y/o seguimiento a los modelos y políticas de seguridad informática y de ciberseguridad, atendiendo los lineamientos legales vigentes y las directrices de la entidad.",
    "Brindar asesoría en la evaluación, selección e implementación de servicios y herramientas tecnológicas, enfocadas a la administración y gestión de seguridad informática y de ciberseguridad de la entidad.",
    "Diseñar y aplicar el análisis de vulnerabilidades, plan de mitigación y pruebas de seguridad respectivos, correspondientes a la seguridad de la información, de acuerdo con las necesidades la entidad.",
    "Elaborar, actualizar, implementar y hacer seguimiento al plan de recuperación de desastres, matriz y plan de riesgos, plan de pruebas y procedimientos asociados a la seguridad informática y ciberseguridad.",
    "Liderar la identificación, actualización y seguimiento del inventario de activos de información de la entidad.",
    "Gestionar y apoyar todo lo relacionado con la infraestructura de la plataforma de seguridad informática, de acuerdo con criterios de calidad, seguridad y oportunidad establecidos.",
    "Implementar, ejecutar y hacer seguimiento a las soluciones informáticas, para la continuidad de los servicios que prestan las plataformas de la entidad.",
    "Adelantar acciones de identificación de necesidades y ejecución de procesos de contratación, en la adquisición de insumos, equipos y servicios necesarios para el funcionamiento de la plataforma de seguridad informática, de acuerdo con los lineamientos establecidos y las normas vigentes.",
    "Estructurar, ajustar y mantener los procedimientos, metodologías, políticas, cartillas, manuales y demás documentos correspondientes a la seguridad informática y ciberseguridad.",
    "Atender solicitudes, consultas y brindar orientación a los usuarios internos y externos, de acuerdo con la competencia de la dependencia, los lineamientos establecidos y las normas vigentes.",
    "Liderar el desarrollo de programas y proyectos en virtud de la competencia de la dependencia.",
    "Gestionar el registro de las actuaciones, la presentación de informes, indicadores, eventos e incidentes relacionados con seguridad informática y ciberseguridad, así como fallas, soluciones y acciones de mejora, en los sistemas de información de la entidad.",
    "Brindar sensibilización y garantizar el uso y apropiación del plan de comunicaciones en seguridad informática, asignadas conforme a los lineamientos establecidos.",
    "Orientar la implementación, seguimiento y consolidación de los sistemas de gestión de la Entidad, de acuerdo con los procedimientos internos.",
    "Desempeñar las demás funciones establecidas por la ley, los estatutos o reglamentaciones internas o las que le sean asignadas, delegadas o encargadas por instancia competente para ello, que estén acordes con el nivel, tipo, grado y propósito del cargo."
  ],
  // Agrupación pedagógica (no oficial) de las 16 funciones por proceso
  gruposFunciones: [
    { grupo: "Gobierno y política de seguridad", funcs: [1, 2, 10, 12], modulos: [1, 6] },
    { grupo: "Riesgo, vulnerabilidades y pruebas", funcs: [4, 5, 6], modulos: [1] },
    { grupo: "Plataforma y continuidad", funcs: [3, 7, 8], modulos: [1, 2, 3, 4] },
    { grupo: "Contratación y gestión de proyectos", funcs: [9, 12], modulos: [6] },
    { grupo: "Registro, indicadores e incidentes", funcs: [13], modulos: [1, 6] },
    { grupo: "Cultura y comunicación", funcs: [14], modulos: [1] },
    { grupo: "Servicio al usuario", funcs: [11], modulos: [12] },
    { grupo: "Sistemas de gestión", funcs: [15], modulos: [10] },
    { grupo: "Cláusula general", funcs: [16], modulos: [9] }
  ],
  conocimientosEspecificos: [
    "Redes informáticas.", "Seguridad informática y ciberseguridad", "Sistemas operativos.",
    "Formulación y Evaluación de proyectos tecnológicos.", "Tecnologías de la información y las comunicaciones - TIC.",
    "Diseño y análisis de arquitectura de sistemas de información.", "Manejo de herramientas para gestión de indicadores y métricas de evaluación.",
    "Sistemas Operativos LINUX, WINDOWS SERVER.", "Esquemas de almacenamiento cloud (Azure, AWS, entre otros).", "Conocimientos específicos del área disciplinar."
  ],
  conocimientosComunes: [
    "Herramientas ofimáticas.", "Atención al usuario.", "Elaboración de documentos de oficina.",
    "Estructura y funciones de la Procuraduría General de la Nación.", "Sistemas de gestión.", "Gestión documental.", "Gestión pública y funcionamiento del Estado."
  ],
  competencias: [
    { nombre: "Responsabilidad con la organización", tipo: "Transversal", nivel: "B" },
    { nombre: "Organización del trabajo", tipo: "Transversal", nivel: "B" },
    { nombre: "Investigación", tipo: "Por perfil", nivel: "B" },
    { nombre: "Pensamiento conceptual", tipo: "Por perfil", nivel: "A" },
    { nombre: "Orientación a resultados", tipo: "Por perfil", nivel: "A" },
    { nombre: "Cumplimiento de parámetros de trabajo", tipo: "Por perfil", nivel: "B" },
    { nombre: "Creatividad e innovación", tipo: "Por perfil", nivel: "C" }
  ],
  notaCompetencias: "La convocatoria remite al Diccionario de Competencias Comportamentales de la PGN. Sus definiciones, niveles A a D y conductas están en el Módulo 13 (lección 13.1), tomadas del diccionario aportado. El diccionario la llama 'Organización en el trabajo'.",
  pruebas: [
    { prueba: "Conocimientos", caracter: "Eliminatoria", minimo: "65 / 100", peso: 70, nota: "Dos núcleos: general y específico (art. 19 Res. 076)." },
    { prueba: "Competencias comportamentales", caracter: "Clasificatoria", minimo: "No aplica", peso: 20, nota: "Escrita. Resultados solo para quien supere la de conocimientos (art. 20)." },
    { prueba: "Análisis de antecedentes", caracter: "Clasificatoria", minimo: "No aplica", peso: 10, nota: "Educación formal adicional (máx. 50) y experiencia profesional o docente adicional (máx. 50) (arts. 28-29, mod. Res. 133)." }
  ],
  reglas: [
    "Las pruebas de conocimientos y competencias son escritas, se aplican el mismo día, en la capital de departamento escogida en la inscripción, y se califican de 0 a 100 (art. 18 y 21 Res. 076).",
    "Se califican por lectura óptica y se valoran estadísticamente para obtener la calificación normal estándar (art. 18). Esto significa que tu puntaje no es simplemente el porcentaje de aciertos.",
    "Calificación con dos enteros y dos decimales truncados (art. 18).",
    "Puntaje final = suma ponderada: conocimientos × 70 % + competencias × 20 % + antecedentes × 10 % (art. 18).",
    "Lista de elegibles: solo quienes obtengan un puntaje final igual o superior al 70 % del máximo posible (art. 18 Res. 076; art. 216 DL 262 de 2000).",
    "Fechas de prueba no se reprograman por situaciones particulares, caso fortuito ni fuerza mayor (art. 18 par. 2 y art. 21 par.).",
    "Identificación: cédula física o digital, o contraseña de la Registraduría con foto y huella (art. 21).",
    "El material de pruebas es reservado (art. 18 par. 1; art. 208 DL 262 de 2000).",
    "Reclamaciones contra resultados: dentro de los 2 días hábiles siguientes a la publicación, solo por el módulo electrónico, ante el Jefe de la Oficina de Selección y Carrera, que resuelve en única instancia (art. 23; art. 212 DL 262).",
    "Reclamaciones contra la lista de no admitidos: 2 días hábiles; apelación ante la Comisión de Carrera a más tardar el día hábil siguiente al fin de la publicación (art. 17; art. 202 DL 262)."
  ],
  antecedentes: {
    educacion: [
      ["Título de doctorado adicional relacionado", "50 puntos"],
      ["Título de maestría adicional relacionado", "25 puntos"],
      ["Título de especialización adicional relacionado", "10 puntos"],
      ["Título de formación profesional adicional relacionado", "4 puntos"]
    ],
    experiencia: [
      ["Cada año adicional completo de experiencia profesional relacionada", "10 puntos"],
      ["Docente adicional relacionada: 24 a 42 meses / 43 a 60 / 61 a 78 / 79 a 96 / 97 o más", "10 / 15 / 20 / 25 / 30 puntos"]
    ],
    notas: [
      "Máximo 50 puntos en educación formal y 50 en experiencia. No se califican más de dos especializaciones y una maestría como formación adicional.",
      "Para el nivel asesor ya no se puntúa educación para el trabajo ni educación informal (Res. 133 de 2026).",
      "La docencia solo cuenta en pregrado o posgrado universitario, en temas relacionados, y a partir del título exigido.",
      "Ojo: uno de tus posgrados se usa para cumplir el requisito mínimo; solo los adicionales suman. La tabla del PDF escaneado está desalineada: confirma los valores en el texto oficial de la Res. 133."
    ]
  },
  noConfundir: [
    ["Funciones del cargo (16)", "Están en la convocatoria 51-2026. Son las que preguntará el examen como aplicación al cargo."],
    ["Funciones de la Oficina de Tecnología (8)", "Art. 16 del DL 262 de 2000, modificado por el art. 6 del DL 1851 de 2021. Son de la dependencia, no del asesor."],
    ["Funciones de la PGN y del Procurador", "Arts. 277 y 278 de la Constitución y art. 7 del DL 262 de 2000. Son de la entidad y de su jefe."]
  ]
};

/* Módulos del plan. weight = peso sugerido dentro del plan (no es ponderación oficial). */
PGN.modulos = [
  { n: 1, nucleo: "E", titulo: "Seguridad informática y ciberseguridad", corto: "Seguridad", weight: 18, estado: "listo", funcs: [2,3,4,5,6,7,8,10,13,14] },
  { n: 2, nucleo: "E", titulo: "Redes informáticas", corto: "Redes", weight: 6, estado: "pendiente", funcs: [7] },
  { n: 3, nucleo: "E", titulo: "Sistemas operativos: Linux y Windows Server", corto: "Sist. operativos", weight: 6, estado: "pendiente", funcs: [7,8] },
  { n: 4, nucleo: "E", titulo: "Nube y almacenamiento", corto: "Nube", weight: 5, estado: "pendiente", funcs: [3,8] },
  { n: 5, nucleo: "E", titulo: "Arquitectura de sistemas de información", corto: "Arquitectura", weight: 4, estado: "pendiente", funcs: [1,3] },
  { n: 6, nucleo: "E", titulo: "Proyectos tecnológicos, contratación TI e indicadores", corto: "Proyectos y contratación", weight: 12, estado: "listo", funcs: [1,9,12,13], prioridad: true },
  { n: 7, nucleo: "E", titulo: "TIC y Gobierno Digital", corto: "Gobierno Digital", weight: 5, estado: "pendiente", funcs: [1,2] },
  { n: 8, nucleo: "G", titulo: "Constitución y estructura del Estado", corto: "Constitución", weight: 8, estado: "pendiente", funcs: [16] },
  { n: 9, nucleo: "G", titulo: "Procuraduría General de la Nación", corto: "PGN", weight: 9, estado: "listo", funcs: [11,16] },
  { n: 10, nucleo: "G", titulo: "Gestión pública y sistemas de gestión", corto: "Gestión pública", weight: 7, estado: "pendiente", funcs: [15] },
  { n: 11, nucleo: "G", titulo: "Gestión documental", corto: "Gestión documental", weight: 5, estado: "listo", parcial: true, funcs: [6,13] },
  { n: 12, nucleo: "G", titulo: "Atención al usuario, documentos de oficina y ofimática", corto: "Atención y ofimática", weight: 7, estado: "listo", parcial: true, funcs: [11] },
  { n: 13, nucleo: "C", titulo: "Competencias comportamentales", corto: "Competencias", weight: 8, estado: "listo", funcs: [] }
];
/* Pesos revisados el 13-dic-2026 con la referencia del examen de la Contraloría (mismo operador):
   bloque general ≈ un tercio, contratación estatal con peso alto y ofimática Microsoft 365. */

/* Temario previsto de los módulos pendientes (estructura lista para siguientes entregas). */
PGN.temarioPendiente = {
  2: ["OSI y TCP/IP", "IPv4, subredes y VLSM", "IPv6", "VLAN y enrutamiento", "NAT, DNS y DHCP", "Puertos y protocolos", "WiFi y VPN", "Segmentación, DMZ y confianza cero", "Monitoreo de red"],
  3: ["Procesos, memoria, sistemas de archivos y virtualización", "Linux: permisos, usuarios, servicios, registros, cortafuegos, endurecimiento", "Windows Server: AD, GPO, Kerberos, DNS/DHCP, NTFS, PowerShell, endurecimiento"],
  4: ["Definición NIST SP 800-145, modelos de servicio y despliegue", "Responsabilidad compartida", "Objetos, bloques y archivos: Azure Blob/Disk/Files frente a AWS S3/EBS/EFS", "Redundancia, cifrado, respaldo, ciclo de vida", "ISO/IEC 27017 y 27018", "Acuerdos marco de Colombia Compra Eficiente"],
  5: ["Marco de Referencia de Arquitectura Empresarial (MinTIC)", "TOGAF", "Patrones de arquitectura", "Interoperabilidad", "ISO/IEC 25010", "Desarrollo seguro"],
  6: [],
  7: ["Ley 1341 de 2009 y Ley 1978 de 2019", "Decreto 1078 de 2015", "Decreto 767 de 2022 (Política de Gobierno Digital)", "ITIL 4", "COBIT 2019"],
  8: ["Principios constitucionales", "Ramas del poder", "Órganos de control y autónomos", "Función administrativa (art. 209)", "Función pública", "Tutela, petición, acciones populares y de grupo"],
  10: ["Ley 489 de 1998", "Ley 1437 de 2011", "Control interno (Ley 87 de 1993)", "Transparencia y anticorrupción", "MIPG y MECI", "PHVA y normas ISO de sistemas de gestión", "[COMPLEMENTO] Régimen disciplinario general (Ley 1952 de 2019 mod. Ley 2094 de 2021)"],
  11: ["Pendiente: documento y expediente electrónico en detalle (Acuerdos AGN)", "Pendiente: preservación digital a largo plazo"],
  12: ["Pendiente: documentos de oficina (GTC 185: carta, memorando, circular, acta, informe)", "Pendiente: recursos administrativos (CPACA arts. 74 a 82)", "Pendiente: lenguaje claro"],
  13: []
};

/* Calendario base: 22 semanas, lunes 16-nov-2026 a domingo 18-abr-2027. */
PGN.calendarioBase = [
  { fase: 1, titulo: "PGN I: Ministerio Público, Procurador y funciones", mod: 9, tareas: ["Lecciones 9.1, 9.2 y 9.3", "Flashcards y repaso de cada lección", "Quiz diario (5 días)", "Modo carro: podcast y preguntas orales M9"] },
  { fase: 1, titulo: "PGN II: estructura, órganos de control y carrera", mod: 9, tareas: ["Lecciones 9.4, 9.5 y 9.6", "Examen del Módulo 9 (20 preguntas)", "Repaso espaciado de fallos", "Modo carro: clase larga M9"] },
  { fase: 1, titulo: "Seguridad I: SGSI, MSPI y CSF 2.0", mod: 1, tareas: ["Lecciones 1.1 y 1.2", "Lección 1.3 (políticas y sensibilización)", "Quiz diario", "Modo carro: podcast M1"] },
  { fase: 1, titulo: "Seguridad II: activos y riesgos + Simulacro 1", mod: 1, tareas: ["Lecciones 1.4 y 1.5", "Simulacro 1 de 50 preguntas", "Analizar fallos del simulacro"], simulacro: true },
  { fase: 1, titulo: "Seguridad III: vulnerabilidades, continuidad e incidentes", mod: 1, tareas: ["Lecciones 1.6, 1.7 y 1.8", "Casos de asesoría con el tutor", "Quiz diario", "Lecciones 13.1 y 13.2 (competencias)", "Práctica comportamental (20 ítems)"] },
  { fase: 1, titulo: "Seguridad IV: plataforma, criptografía, marco legal y documentos PGN", mod: 1, tareas: ["Lecciones 1.9, 1.10 y 1.11", "Lecciones 1.12 (TI-PO-15 y PETI) y 1.13 (lógica de la clave)", "Examen del Módulo 1 (20 preguntas)", "Práctica comportamental (20 ítems)"] },
  { fase: 1, titulo: "PGN III y derecho de petición", mod: 9, tareas: ["Lecciones 9.7 (funciones por dependencia) y 9.8 (PEI e integridad)", "Lección 12.1 (derecho de petición)", "Módulo 8 Constitución (cuando se publique)", "Práctica comportamental (10 ítems)"] },
  { fase: 1, titulo: "Contratación estatal de TI I + Simulacro 2", mod: 6, tareas: ["Módulo 6: lecciones 6.1 a 6.3 (modalidades, planeación, urgencia manifiesta, ejecución y supervisión)", "Simulacro completo 90 + 40 con tiempo", "Analizar fallos por bloque"], simulacro: true },
  { fase: 1, titulo: "Contratación II, proyectos e indicadores", mod: 6, tareas: ["Módulo 6: lección 6.4 (equilibrio económico y liquidación) y bloque de caso del SOC", "Módulo 6: lección 6.5 (proyectos, MGA e indicadores) y examen del módulo (20 preguntas)", "Práctica comportamental (10 ítems)"] },
  { fase: 1, titulo: "Redes informáticas", mod: 2, tareas: ["Módulo 2", "Repaso espaciado"] },
  { fase: 1, titulo: "Sistemas operativos: Linux y Windows Server", mod: 3, tareas: ["Módulo 3", "Repaso espaciado"] },
  { fase: 1, titulo: "Nube, almacenamiento y arquitectura + Simulacro 3", mod: 4, tareas: ["Módulo 4", "Módulo 5", "Simulacro completo 90 + 40"], simulacro: true },
  { fase: 1, titulo: "TIC, Gobierno Digital y gestión pública I", mod: 7, tareas: ["Módulo 7", "Módulo 10 (primera parte)", "Práctica comportamental (10 ítems)"] },
  { fase: 1, titulo: "Gestión pública y sistemas de gestión", mod: 10, tareas: ["Módulo 10", "Repaso espaciado"] },
  { fase: 1, titulo: "Gestión documental y ofimática", mod: 11, tareas: ["Lecciones 11.1 y 11.2", "Lección 12.3 (Microsoft 365)", "Repaso espaciado"] },
  { fase: 1, titulo: "Atención al usuario + Simulacro 4", mod: 12, tareas: ["Lección 12.2 (protocolo de servicio)", "Repaso del Módulo 9", "Simulacro completo 90 + 40"], simulacro: true },
  { fase: 1, titulo: "Competencias comportamentales y repaso general", mod: 13, tareas: ["Simulacro comportamental de 40", "Repaso de los 5 temas más débiles"] },
  { fase: 2, titulo: "Ejes temáticos del operador", mod: null, tareas: ["Cruzar ejes de la Universidad de Antioquia con el temario", "Marcar temas nuevos o con mayor peso"] },
  { fase: 2, titulo: "Cierre de brechas", mod: null, tareas: ["Repasar los 5 temas más débiles del tablero", "Simulacro completo 90 + 40 con cronómetro"], simulacro: true },
  { fase: 2, titulo: "Competencias y simulacro", mod: 13, tareas: ["Juicio situacional", "Simulacro de 50"], simulacro: true },
  { fase: 2, titulo: "Simulacro en tiempo real", mod: null, tareas: ["Simulacro completo 90 + 40 en condiciones reales", "Análisis de errores"], simulacro: true },
  { fase: 2, titulo: "Examen final y repaso ligero", mod: null, tareas: ["Examen final acumulativo", "Repaso oral ligero y descanso antes de la prueba"], simulacro: true }
];
PGN.calendarioInicio = "2026-11-16";
PGN.calendarioFin = "2027-04-18";
