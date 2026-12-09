/**
 * Esquemas de certificación. Fuente: "INFO ESQUEMAS.docx" (fichas 1 a 6).
 * Los nombres deben coincidir literalmente con el documento de reconocimiento.
 * Los prerrequisitos son transcripción textual del esquema: no reescribirlos.
 * No publicar certificados personales, hojas de vida, bancos de preguntas ni documentos internos.
 */
export type EmblemaId =
  | 'soldadura'
  | 'seguridad'
  | 'electrica'
  | 'neurodesarrollo'
  | 'facilitacion'
  | 'contabilidad'

export interface Prerrequisito {
  rubro: string
  texto: string
  /** Sub-ítems de la transcripción (p. ej. evidencias aceptadas). */
  items?: string[]
}

export interface Esquema {
  id: EmblemaId
  nombre: string
  /** Descripción breve para la lista (documento de estructura web). */
  descripcion: string
  /** Descripción para publicación (ficha). */
  descripcionFicha: string
  codigo: string
  version: string
  perfil: string
  vigencia: string
  alcance: string
  competencias: string[]
  prerrequisitos: Prerrequisito[]
  documentos: string[]
  lugar: string
}

/** Común a los seis esquemas. */
export const evaluacion = {
  teorica: 'Banco de preguntas, con calificación mínima del 70 %.',
  practica:
    'Casos o ejercicios prácticos; se requiere el cumplimiento del 100 % de los criterios establecidos.',
  resultado:
    'El examinador recomendará “competente” o “no competente” y el Comité de Certificación adoptará la decisión correspondiente.',
}

export const esquemas: Esquema[] = [
  {
    id: 'soldadura',
    nombre: 'Gestión de Soldadura',
    descripcion:
      'Competencias relacionadas con la planificación, coordinación y control de actividades de soldadura.',
    descripcionFicha:
      'Este esquema permite evaluar y reconocer las competencias de las personas que realizan operaciones de soldadura y controlan la preparación, ejecución y calidad de los trabajos conforme a procedimientos técnicos y de seguridad.',
    codigo: 'FPEM-GS-201704',
    version: 'V-001',
    perfil: 'Gestión de Soldadura',
    vigencia: '5 años',
    alcance:
      'La certificación comprende el perfil completo y todas sus unidades de competencia, incluidas las operaciones de soldadura por arco con diferentes procesos y posiciones de trabajo.',
    competencias: [
      'Preparar equipos, accesorios, materiales y áreas de trabajo.',
      'Ejecutar operaciones de soldadura conforme a procedimientos y especificaciones técnicas.',
      'Interpretar simbología, planos y procedimientos de soldadura.',
      'Aplicar controles de calidad, prevención de riesgos laborales y gestión ambiental.',
    ],
    prerrequisitos: [
      { rubro: 'Nivel de Formación', texto: 'Bachiller' },
      {
        rubro: 'Experiencia',
        texto: '',
        items: [
          'Para Bachiller técnico: Título de Bachiller Técnico a fin al perfil',
          'Para Bachiller: 3 años de experiencia en actividades afines',
        ],
      },
      { rubro: 'Capacitación', texto: 'No aplica' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Título de Bachiller Técnico afín, cuando corresponda.',
      'Para Bachiller: certificado(s) laboral(es) que acrediten tres años de experiencia y describan actividades, cargo y tiempo.',
    ],
    lugar:
      'Aula para el examen teórico y taller de soldadura verificado para la evaluación práctica.',
  },
  {
    id: 'seguridad',
    nombre: 'Asistencia en Seguridad Industrial',
    descripcion:
      'Competencias para apoyar la aplicación de medidas de seguridad y prevención de riesgos en ambientes laborales.',
    descripcionFicha:
      'Este esquema permite evaluar competencias para apoyar la aplicación de normas de seguridad industrial, registrar información, verificar controles y comunicar novedades relacionadas con las condiciones de seguridad de personas, equipos e instalaciones.',
    codigo: 'ATS-ASI-201704',
    version: 'V-001',
    perfil: 'Asistencia en Seguridad Industrial',
    vigencia: '5 años',
    alcance:
      'La certificación se realiza con base en el perfil completo y todas sus unidades de competencia.',
    competencias: [
      'Apoyar la aplicación de normas de seguridad del personal.',
      'Registrar información y acciones preventivas o correctivas.',
      'Revisar hojas de control de equipos, máquinas y herramientas.',
      'Apoyar inspecciones y reportar condiciones o actos inseguros.',
    ],
    prerrequisitos: [
      { rubro: 'Nivel de Formación', texto: 'Bachiller' },
      {
        rubro: 'Experiencia',
        texto: '',
        items: [
          'Para Bachiller técnico: Título de Bachiller Técnico a fin al perfil',
          'Para Bachiller: 2 años de experiencia en actividades afines',
        ],
      },
      { rubro: 'Capacitación', texto: 'No aplica' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Título de Bachiller Técnico afín, cuando corresponda.',
      'Para Bachiller: certificado(s) laboral(es) que acrediten dos años de experiencia y describan actividades, cargo y tiempo.',
    ],
    lugar:
      'Aula para el examen teórico y taller o ambiente industrial verificado para la evaluación práctica.',
  },
  {
    id: 'electrica',
    nombre: 'Prevención de Riesgos Laborales en Actividades de Alto Riesgo: Energía Eléctrica',
    descripcion:
      'Competencias para prevenir riesgos relacionados con actividades e instalaciones eléctricas.',
    descripcionFicha:
      'Este esquema permite evaluar competencias para revisar y ejecutar actividades de alto riesgo relacionadas con energía eléctrica, aplicando procedimientos de trabajo seguro, controles preventivos y normativa de seguridad y salud en el trabajo.',
    codigo: 'ATS-PRLAAR-PRLAAREE-001',
    version: '001',
    perfil: 'Prevención de Riesgos Laborales en Actividades de Alto Riesgo',
    vigencia: '4 años',
    alcance: 'La certificación se realiza con base en el perfil completo.',
    competencias: [
      'Revisar el área de trabajo y la actividad eléctrica asignada.',
      'Identificar peligros y comunicar riesgos no controlados.',
      'Verificar equipos, herramientas, maquinaria y dispositivos de seguridad.',
      'Aplicar procedimientos de trabajo seguro y participar en la prevención y respuesta ante emergencias.',
    ],
    prerrequisitos: [
      {
        rubro: 'a) Educación formal o Instrucción formal',
        texto:
          'Educación General Básica media (hasta 7 de básica), o su equivalente o examen de lecto-escritura',
      },
      {
        rubro: 'b) Experiencia',
        texto:
          'Un año de experiencia en actividades concernientes en energía eléctrica de acuerdo con el artículo 29 del REGLAMENTO DE SEGURIDAD DEL TRABAJO CONTRA RIESGOS EN INSTALACIONES DE ENERGÍA ELÉCTRICA evidenciadas a través de:',
        items: [
          'Copias de certificado/s de trabajo que conste las actividades, tiempo y cargo que desempeña, o',
          'Copia del RUC con las copias de facturas con el desglose la actividad, el tiempo de ejecución de la obra, o',
          'Copias de contratos de trabajo que conste las actividades, tiempo y cargo que desempeña',
        ],
      },
      { rubro: 'c) Capacitación', texto: 'N/A' },
      { rubro: 'd) Otro', texto: 'N/A' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Documento de escolaridad o aprobación del examen de lectoescritura.',
      'Certificados laborales que indiquen actividades, tiempo y cargo; o RUC con facturas que detallen la actividad y tiempo de ejecución; o contratos de trabajo con actividades, tiempo y cargo.',
    ],
    lugar:
      'Aula para el examen teórico y ambiente eléctrico real o simulado, controlado y previamente verificado para la evaluación práctica.',
  },
  {
    id: 'neurodesarrollo',
    nombre: 'Neurodesarrollo y Necesidades Educativas Especiales en el Periodo Infantojuvenil',
    descripcion:
      'Competencias relacionadas con el acompañamiento de niños y adolescentes con necesidades educativas especiales.',
    descripcionFicha:
      'Este esquema permite evaluar competencias para planificar y desarrollar actividades de atención e intervención relacionadas con el neurodesarrollo y las necesidades educativas especiales en niños, adolescentes y jóvenes.',
    codigo: 'ATS-ANAJNEE-NNEEPI-001',
    version: '001',
    perfil: 'Atención de Niños, Adolescentes y Jóvenes con Necesidades Educativas Especiales',
    vigencia: '3 años',
    alcance: 'La certificación se realiza con base en el perfil completo.',
    competencias: [
      'Planificar actividades de atención de acuerdo con las necesidades identificadas.',
      'Aplicar estrategias de atención e intervención en contextos educativos o de salud.',
      'Reconocer características y trastornos del neurodesarrollo.',
      'Participar en procesos de evaluación y rehabilitación neurocognitiva dentro de su ámbito de competencia.',
    ],
    prerrequisitos: [
      {
        rubro: 'a) Educación formal o Instrucción formal',
        texto: '',
        items: [
          'Aprobación y/o estar cursando mínimo 4to semestre de Universidad en carreras afines (Si no se cuenta con experiencia laboral).',
          'Bachillerato para personal de salud o educación que ya estuvieran o hubiese ejerciendo funciones en instituciones públicas o privadas.',
        ],
      },
      {
        rubro: 'b) Experiencia',
        texto:
          'Mínimo un año acumulable en el cargo o funciones en centros educativos (docentes) o personal del DECE, en la práctica profesional pública o privada, ONGs, clínicas, hospitales. Con certificados de prácticas o pasantías pre profesionales.',
      },
      {
        rubro: 'c) Capacitación',
        texto:
          'Cursos de aprobación, presenciales o virtuales de 40 horas mínimas en temas afines en el campo de la educación o salud mental. Con una vigencia máxima de 3 años en relación a la fecha en que se busca la certificación.',
      },
      { rubro: 'd) Otro', texto: 'Certificado de honorabilidad.' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Documento de estudios universitarios o título de Bachiller, según corresponda.',
      'Certificados de experiencia, prácticas o pasantías que acrediten un año acumulable.',
      'Certificado(s) de capacitación afín de mínimo 40 horas y vigencia máxima de tres años.',
      'Certificado de honorabilidad.',
    ],
    lugar:
      'Aula o espacio de simulación/observación con recursos para desarrollar casos y actividades prácticas del esquema.',
  },
  {
    id: 'facilitacion',
    nombre: 'Facilitación en Actividades de Capacitación',
    descripcion: 'Competencias para preparar, desarrollar y evaluar actividades de capacitación.',
    descripcionFicha:
      'Este esquema permite evaluar competencias para diagnosticar necesidades, formular procesos de enseñanza-aprendizaje, facilitar actividades de capacitación y evaluar los resultados del aprendizaje.',
    codigo: 'AE-FAC-FAC-003',
    version: '001',
    perfil: 'Facilitación en Actividades de Capacitación',
    vigencia: '5 años',
    alcance: 'La certificación se realiza con base en el perfil completo.',
    competencias: [
      'Diagnosticar características y necesidades del grupo objetivo.',
      'Formular el diseño de enseñanza-aprendizaje.',
      'Preparar y facilitar actividades de capacitación con metodologías adecuadas.',
      'Evaluar el aprendizaje y sistematizar resultados.',
    ],
    prerrequisitos: [
      {
        rubro: 'a) Educación formal',
        texto: 'Título de Tercer Nivel registrado en la entidad reguladores de la educación',
      },
      {
        rubro: 'b) Experiencia',
        texto:
          '1 año como educador debidamente comprobado mediante contrato de trabajo, certificación laboral y/o copia del RUC con la actividad de educador o capacitador. Los evidenciables deben tener como mínimo el tiempo de trabajo y la actividad que realiza.',
      },
      {
        rubro: 'c) Capacitación',
        texto:
          '60 horas de capacitación en temática relacionada con el perfil de cualificación de FACILITACIÓN EN ACTIVIDADES DE CAPACITACIÓN.',
      },
      { rubro: 'd) Otro', texto: 'N/A' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Título de tercer nivel y registro correspondiente.',
      'Contrato, certificado laboral o RUC que acredite un año como educador o capacitador.',
      'Certificado(s) de capacitación relacionada con el perfil por un total mínimo de 60 horas.',
    ],
    lugar:
      'Aula equipada para la exposición, facilitación, aplicación de instrumentos y evaluación práctica.',
  },
  {
    id: 'contabilidad',
    nombre: 'Asistencia de Contabilidad',
    descripcion:
      'Competencias relacionadas con el registro, organización y apoyo en procesos contables.',
    descripcionFicha:
      'Este esquema permite evaluar competencias para asistir en el registro y cálculo de información financiera y contable en empresas e instituciones públicas o privadas, conforme a la normativa aplicable.',
    codigo: 'SF-AC-201707',
    version: 'V-001',
    perfil: 'Asistencia de Contabilidad',
    vigencia: '5 años',
    alcance:
      'La certificación comprende el perfil completo y todas sus unidades de competencia.',
    competencias: [
      'Apoyar la ejecución del proceso contable y la elaboración de estados financieros.',
      'Calcular impuestos derivados de transacciones comerciales.',
      'Apoyar actividades de nómina, control de bienes y archivo documental.',
      'Registrar movimientos contables mediante sistemas informáticos.',
      'Calcular costos y márgenes de utilidad en procesos de producción y venta.',
    ],
    prerrequisitos: [
      { rubro: 'Nivel de Formación', texto: 'Bachiller' },
      {
        rubro: 'Experiencia',
        texto: '',
        items: [
          'Para Bachiller técnico: Título de Bachiller Técnico a fin al perfil',
          'Para Bachiller: 2 años de experiencia en actividades afines',
        ],
      },
      { rubro: 'Capacitación', texto: 'n/a' },
    ],
    documentos: [
      'Cédula de ciudadanía o pasaporte.',
      'Título de Bachiller Técnico afín, cuando corresponda.',
      'Para Bachiller: certificado(s) laboral(es) que acrediten dos años de experiencia y describan actividades, cargo y tiempo.',
    ],
    lugar:
      'Aula o laboratorio de computación con software y documentación contable para la evaluación práctica.',
  },
]
