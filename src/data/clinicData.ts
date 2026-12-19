export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  shortDesc: string;
  highlights: string[];
  badge?: string;
}

export interface HolidayPack {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  features: string[];
  whatsappMessage: string;
  featured?: boolean;
}

export interface DaySchedule {
  day: string;
  hours: string;
  open: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const CLINIC_INFO = {
  name: 'Alfa Odontología',
  tagline: 'Clínica Dental & Laboratorio Protésico',
  address: 'Carlos Gardel 69, B1824 Lanús Oeste',
  city: 'Provincia de Buenos Aires',
  landmark: 'A metros de Estación Lanús (Línea Roca)',
  whatsappRaw: '5491181151877',
  whatsappDisplay: '011 8115-1877',
  landlineDisplay: '011 4241-2126',
  rating: '5.0',
  reviewCount: 14,
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Carlos+Gardel+69+Lanus+Buenos+Aires',
};

export const SCHEDULE: DaySchedule[] = [
  { day: 'Lunes', hours: '10:00 – 18:00 hs', open: true },
  { day: 'Martes', hours: '10:00 – 18:00 hs', open: true },
  { day: 'Miércoles', hours: '12:00 – 19:00 hs', open: true },
  { day: 'Jueves', hours: '09:00 – 17:00 hs', open: true },
  { day: 'Viernes', hours: '09:00 – 17:00 hs', open: true },
  { day: 'Sábado', hours: 'Cerrado', open: false },
  { day: 'Domingo', hours: 'Cerrado', open: false },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'protesis',
    title: 'Prótesis Dentales & Mecánica Dental',
    category: 'Especialidad de la Casa',
    duration: 'Laboratorio propio',
    badge: 'Más solicitado',
    shortDesc:
      'Diseño, confección y reparación rápida de prótesis fijas, removibles, flexibles y coronas con ajuste anatómico preciso.',
    highlights: [
      'Prótesis flexibles estéticas sin ganchos metálicos',
      'Reparaciones y rebasados en tiempos reducidos',
      'Ajuste funcional y mordida confortable',
    ],
  },
  {
    id: 'blanqueamiento',
    title: 'Blanqueamiento Dental Fiestas',
    category: 'Estética Dental',
    duration: '45 – 60 min',
    badge: 'Especial Navidad',
    shortDesc:
      'Aclaramiento seguro en consultorio con protección gingival para lucir una sonrisa más luminosa en las reuniones de fin de año.',
    highlights: [
      'Resultados visibles desde la primera sesión',
      'Gel desensibilizante incluido',
      'Evaluación previa de esmalte sin cargo',
    ],
  },
  {
    id: 'limpieza',
    title: 'Limpieza Ultrasónica & Control',
    category: 'Odontología Preventiva',
    duration: '35 min',
    shortDesc:
      'Eliminación de sarro y manchas superficiales con ultrasonido + pulido clínico y diagnóstico integral completo.',
    highlights: [
      'Cuidado profundo de encías sin molestia',
      'Pulido con pasta profiláctica',
      'Plan de prevención personalizado',
    ],
  },
  {
    id: 'general',
    title: 'Odontología General & Restauradora',
    category: 'Salud Bucal',
    duration: '30 – 45 min',
    shortDesc:
      'Arreglos estéticos con resinas de última generación del color exacto de tu diente, endodoncia y atención de caries.',
    highlights: [
      'Resinas compuestas de alta estética',
      'Endodoncia y alivio de dolor agudo',
      'Atención cálida y explicada paso a paso',
    ],
  },
  {
    id: 'ortodoncia',
    title: 'Ortodoncia & Estética de Sonrisa',
    category: 'Alineación Dental',
    duration: 'Control mensual',
    shortDesc:
      'Diagnóstico de mordida y alineación con seguimiento personalizado para adolescentes y adultos.',
    highlights: [
      'Brackets estéticos y metálicos',
      'Seguimiento digital de evolución',
      'Planes adaptados a cada paciente',
    ],
  },
  {
    id: 'urgencias',
    title: 'Urgencias & Reparación Express',
    category: 'Atención Prioritaria',
    duration: 'En el día',
    shortDesc:
      'Atención rápida ante dolor dental, coronas descementadas o rotura accidental de prótesis antes de las fiestas.',
    highlights: [
      'Turnos prioritarios por WhatsApp',
      'Solución inmediata para prótesis fracturadas',
      'A pasos de la Estación Lanús',
    ],
  },
];

export const HOLIDAY_PACKS: HolidayPack[] = [
  {
    id: 'pack-sonrisa',
    title: 'Pack Sonrisa Brillante Fiestas',
    subtitle: 'Ideal para llegar impecable a Navidad y Año Nuevo',
    tag: 'Más elegido en Diciembre',
    featured: true,
    features: [
      'Limpieza ultrasónica completa + pulido',
      'Sesión de blanqueamiento estético en consultorio',
      'Control general de encías y piezas dentales',
      'Prioridad de agenda antes del 24/12 y 31/12',
    ],
    whatsappMessage:
      'Hola Alfa Odontología! Vi su web y quiero consultar por el Pack Sonrisa Brillante de Fiestas y disponibilidad de turno.',
  },
  {
    id: 'pack-protesis',
    title: 'Puesta a Punto de Prótesis',
    subtitle: 'Para comer y brindar con total comodidad en las fiestas',
    tag: 'Laboratorio propio',
    features: [
      'Revisión completa de ajuste y mordida',
      'Limpieza clínica profesional de prótesis',
      'Rebasado o reparación rápida si hace falta',
      'Evaluación sin cargo para prótesis nuevas',
    ],
    whatsappMessage:
      'Hola Alfa Odontología! Quisiera consultar por revisión / ajuste rápido de prótesis antes de las fiestas.',
  },
  {
    id: 'pack-chequeo',
    title: 'Chequeo Preventivo Fin de Año',
    subtitle: 'Control integral para empezar el 2027 sin molestias',
    tag: 'Turno rápido',
    features: [
      'Diagnóstico completo de salud bucal',
      'Detección temprana de caries y desgaste',
      'Presupuesto claro sin compromiso',
      'Asesoramiento de higiene y cuidado diario',
    ],
    whatsappMessage:
      'Hola Alfa Odontología! Quiero pedir un turno para Chequeo Preventivo de Fin de Año en Carlos Gardel 69.',
  },
];

export const TESTIMONIALS = [
  {
    author: 'Valeria M.',
    zone: 'Lanús Oeste',
    text: 'Excelente atención y súper puntuales. Me repararon una prótesis en el día y quedó perfecta. Muy recomendables.',
    treatment: 'Prótesis Dental',
  },
  {
    author: 'Martín G.',
    zone: 'Valentín Alsina',
    text: 'Fui por recomendación y se nota la experiencia. Me hicieron limpieza y un arreglo sin nada de dolor. 5 estrellas merecidas.',
    treatment: 'Limpieza & Estética',
  },
  {
    author: 'Silvina R.',
    zone: 'Banfield / Lanús',
    text: 'Muy buena ubicación a la vuelta de la estación. Te explican todo claro desde la primera consulta.',
    treatment: 'Control Integral',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: '¿Cómo solicito un turno en Alfa Odontología?',
    a: 'Puedes reservar directamente desde nuestro turnero en esta web eligiendo tratamiento y día, o escribiéndonos por WhatsApp al 011 8115-1877. También atendemos llamadas al 011 4241-2126.',
  },
  {
    q: '¿Hacen reparaciones rápidas de prótesis dentales?',
    a: 'Sí. Contamos con experiencia especializada en mecánica protésica dental, lo que nos permite resolver ajustes, rebasados y reparaciones con mucha mayor rapidez que un consultorio convencional.',
  },
  {
    q: '¿Dónde están ubicados exactamente?',
    a: 'Estamos en Carlos Gardel 69, Lanús Oeste, a pocos metros de la Estación Lanús (Línea Roca) y con múltiples líneas de colectivos en la zona.',
  },
  {
    q: '¿Atienden en días festivos o tienen horarios especiales en diciembre?',
    a: 'Nuestro horario habitual es de Lunes a Viernes (Lun y Mar 10–18 hs, Mié 12–19 hs, Jue y Vie 9–17 hs). Recomendamos reservar con anticipación por WhatsApp para asegurar lugar antes del 24 y 31 de diciembre.',
  },
];
