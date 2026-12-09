/**
 * Datos institucionales y estado de reconocimiento del OEC.
 * Para publicar el reconocimiento: cambia `reconocido` a true y completa `reconocimiento`.
 */
export const site = {
  razonSocial: 'CAPACITACIÓN E INNOVACIONES INNOVATEACH S.A.',
  nombreCorto: 'INNOVATEACH',
  ruc: '0993028673001',
  direccion: 'Av. Jaime Roldós N.° 309 y Trece de Abril, Milagro, Guayas',
  telefono: '098 907 8026',
  telefonoE164: '+593989078026',
  correo: 'marlaluzuriaga@hotmail.com',
  horario: 'Lunes a viernes, 08:00 a 17:00',
  mapaQuery: 'Av. Jaime Roldós y Trece de Abril, Milagro, Guayas, Ecuador',

  /** Mientras sea false, el sitio NO puede afirmar que el OEC está reconocido. */
  reconocido: false,
  reconocimiento: {
    numero: '',
    fecha: '',
    vigencia: '',
    enlaceVerificacion: '',
  },
} as const

export const estado = site.reconocido
  ? {
      linea: 'Organismo Evaluador de la Conformidad reconocido por el Ministerio del Trabajo',
      corto: 'OEC reconocido por el Ministerio del Trabajo',
      esquemas: 'Esquemas reconocidos',
    }
  : {
      linea: 'OEC en proceso de reconocimiento',
      corto: 'OEC en proceso de reconocimiento',
      esquemas: 'Esquemas solicitados',
    }

export const whatsappUrl = (mensaje?: string) =>
  `https://wa.me/${site.telefonoE164.replace('+', '')}${
    mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''
  }`

export const telUrl = `tel:${site.telefonoE164}`
export const mailUrl = (asunto?: string) =>
  `mailto:${site.correo}${asunto ? `?subject=${encodeURIComponent(asunto)}` : ''}`
export const mapaEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapaQuery)}&output=embed`
export const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapaQuery)}`

export const nav = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#esquemas', label: 'Esquemas' },
  { href: '#proceso', label: 'Proceso de certificación' },
  { href: '#contacto', label: 'Contacto' },
] as const
