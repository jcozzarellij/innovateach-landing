export interface Paso {
  titulo: string
  /** Etiqueta corta para el mapa de la ruta. */
  corto: string
  texto: string
}

export const pasos: Paso[] = [
  {
    titulo: 'Solicitud',
    corto: 'Solicitud',
    texto: 'El aspirante completa y firma la solicitud y adjunta los documentos requeridos.',
  },
  {
    titulo: 'Revisión documental',
    corto: 'Revisión documental',
    texto: 'El OEC verifica que la solicitud esté completa y que se cumplan los prerrequisitos.',
  },
  {
    titulo: 'Aceptación',
    corto: 'Aceptación',
    texto: 'El aspirante recibe la comunicación de aceptación o no aceptación de su solicitud.',
  },
  {
    titulo: 'Examinación',
    corto: 'Examinación',
    texto: 'El candidato realiza la evaluación teórica y práctica correspondiente.',
  },
  {
    titulo: 'Revisión de resultados',
    corto: 'Resultados',
    texto: 'El examinador registra los resultados y recomienda “competente” o “no competente”.',
  },
  {
    titulo: 'Decisión',
    corto: 'Decisión',
    texto: 'El Comité de Certificación revisa el expediente y adopta la decisión de certificación.',
  },
  {
    titulo: 'Notificación',
    corto: 'Notificación',
    texto: 'El candidato recibe formalmente el resultado del proceso.',
  },
  {
    titulo: 'Emisión',
    corto: 'Emisión',
    texto: 'Si la decisión es favorable, se emite el certificado con su alcance.',
  },
]
