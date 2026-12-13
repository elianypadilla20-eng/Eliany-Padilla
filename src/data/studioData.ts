export type PortfolioCategory =
  | 'Todos'
  | 'Camisetas Gráficas'
  | 'Deportivas'
  | 'DTF y Estampados'
  | 'Mockups 3D'
  | 'Colecciones';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'Todos'>;
  technique: string;
  dimensions: string;
  resolution: string;
  formats: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  highlighted?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  output: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PrintZoneSpec {
  id: 'chest-left' | 'chest-full' | 'back-full' | 'sleeve';
  label: string;
  placement: string;
  dimensionsBySize: Record<'S' | 'M' | 'L' | 'XL' | 'XXL', string>;
  note: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Todos',
  'Camisetas Gráficas',
  'Deportivas',
  'DTF y Estampados',
  'Mockups 3D',
  'Colecciones',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'streetwear-soul-city',
    title: 'Serie Oversize — Gráfica Urbana Morado y Rosa',
    category: 'Camisetas Gráficas',
    technique: 'DTF Matte / Serigrafía de alta opacidad',
    dimensions: '32 × 42 cm (Espalda completa)',
    resolution: '300 DPI · Escala real 1:1',
    formats: 'AI, EPS, PNG transparente',
    description:
      'Ilustración editorial de alto contraste en rosa vibrante y morado profundo diseñada para camisetas oversize blancas y bicolores de 240 g.',
    image: '/src/assets/images/hero_purple_pink_tee_1797122002024.jpg',
    alt: 'Camiseta oversize blanca y morada con estampado gráfico rosa y violeta en la espalda',
    featured: true,
  },
  {
    id: 'athletic-velocity-kit',
    title: 'Equipación Deportiva — Línea Wildcats',
    category: 'Deportivas',
    technique: 'Sublimación integral + Numeración vectorial',
    dimensions: 'Patrón completo XS a XXL',
    resolution: '300 DPI · Vector escalable',
    formats: 'AI, PDF/X-4, SVG',
    description:
      'Conjunto de camisetas técnicas de malla transpirable en morado intenso con líneas geométricas dinámicas en rosa y dorsales blancos de alta visibilidad.',
    image: '/src/assets/images/sport_jersey_purple_pink_1797122003595.jpg',
    alt: 'Camisetas deportivas moradas personalizadas con detalles en rosa y números blancos',
  },
  {
    id: 'dtf-speed-crew',
    title: 'Lámina DTF de Alta Densidad — Rosa & Ciruela',
    category: 'DTF y Estampados',
    technique: 'Transfer DTF con base blanca calibrada',
    dimensions: '28 × 36 cm (Frente)',
    resolution: '300 DPI · Perfil CMYK + canal blanco',
    formats: 'PNG 16-bit, TIFF, PDF',
    description:
      'Preparación de arte limpio sin halos ni bordes residuales, optimizado para planchado térmico sobre textiles blancos y morados con máxima saturación rosa.',
    image: '/src/assets/images/dtf_print_purple_pink_1797122005988.jpg',
    alt: 'Láminas DTF y camisetas morada y blanca estampadas con gráficos en rosa y violeta',
  },
  {
    id: 'mockup-urban-collective',
    title: 'Presentación Dual — Frente y Espalda 3D',
    category: 'Mockups 3D',
    technique: 'Visualización realista + Guía de ubicación',
    dimensions: '9 × 9 cm (Pecho) · 30 × 38 cm (Espalda)',
    resolution: '4K presentación + 300 DPI prensa',
    formats: 'JPG presentación, AI, PNG',
    description:
      'Mockup profesional de camiseta morado profundo boxy fit para validación previa del cliente, combinando emblema blanco frontal y tipografía rosa en espalda.',
    image: '/src/assets/images/mockup_front_back_purple_1797122004659.jpg',
    alt: 'Mockup de camiseta morada mostrando diseño delantero blanco y trasero gráfico rosa',
  },
  {
    id: 'brand-capsule-collection',
    title: 'Cápsula Textil — Colección para Marca',
    category: 'Colecciones',
    technique: 'Sistema gráfico multiprenda (Camisetas + Hoodies)',
    dimensions: 'Adaptado a 5 tallas y rollos DTF',
    resolution: '300 DPI · Pliegos armados por metro',
    formats: 'AI, PDF multipágina, PNG',
    description:
      'Desarrollo completo de línea de prendas personalizadas para clientes comerciales, incluyendo sudaderas moradas, camisetas blancas con estampado rosa y rollos DTF.',
    image: '/src/assets/images/client_apparel_purple_pink_1797122005306.jpg',
    alt: 'Colección de sudaderas moradas, camisetas blancas y rollos DTF con gráficos rosas',
  },
  {
    id: 'studio-art-direction',
    title: 'Dirección de Arte y Separación Cromática',
    category: 'DTF y Estampados',
    technique: 'Vectorización técnica y calibración de color',
    dimensions: 'Escala multi-formato',
    resolution: '300 DPI · Tintas planas y DTF',
    formats: 'AI, EPS, PDF, PNG',
    description:
      'Proceso de ilustración digital, limpieza de trazos y prueba cromática en estudio en tonos morado, rosa y blanco para garantizar fidelidad exacta en prensa.',
    image: '/src/assets/images/designer_studio_purple_1797122004967.jpg',
    alt: 'Diseñadora gráfica trabajando en computadora con diseños de camisetas en morado y rosa',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Diseño gráfico personalizado',
    description:
      'Creamos ilustraciones originales, tipografía a medida e identidad visual pensada desde cero para lucir impactante sobre tela.',
    deliverable: 'Concepto original + Archivo vectorial editable',
    highlighted: true,
  },
  {
    number: '02',
    title: 'Preparación de archivos para DTF',
    description:
      'Limpiamos fondos, ajustamos transparencia alfa, eliminamos semi-opacidades problemáticas y entregamos a 300 DPI reales listos para RIP.',
    deliverable: 'PNG transparente 300 DPI / PDF listo para prensa',
    highlighted: true,
  },
  {
    number: '03',
    title: 'Personalización de camisetas',
    description:
      'Diseños exclusivos para marcas emergentes, equipos deportivos, eventos corporativos y emprendimientos de indumentaria.',
    deliverable: 'Gráficas frente, espalda, manga y etiqueta',
  },
  {
    number: '04',
    title: 'Mockups y visualización 3D',
    description:
      'Montajes hiperrealistas con caída natural de tela, iluminación de estudio y vistas delanteras y traseras para vender o aprobar antes de imprimir.',
    deliverable: 'Renders comerciales en alta resolución',
  },
  {
    number: '05',
    title: 'Adaptación de diseños a diferentes medidas',
    description:
      'Reescalamos y reubicamos proporcionalmente cada arte desde talla infantil o S hasta XXL, cuidando lectura y equilibrio visual.',
    deliverable: 'Set de archivos calibrados por talla y zona',
  },
  {
    number: '06',
    title: 'Asesoría de diseño y presentación',
    description:
      'Te orientamos sobre contraste sobre telas oscuras o claras, tamaño óptimo de estampado y técnica ideal entre DTF, serigrafía o sublimación.',
    deliverable: 'Ficha técnica y guía de aplicación textil',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'El cliente comparte su idea',
    description:
      'Nos cuentas tu concepto, referencias visuales, tipo de prenda, colores de tela y la técnica de estampado que vas a utilizar.',
    output: 'Brief creativo y definición de medidas',
  },
  {
    step: '02',
    title: 'Se prepara la propuesta de diseño',
    description:
      'Desarrollamos la gráfica personalizada y la montamos sobre mockups profesionales para que visualices cómo se verá en la prenda real.',
    output: 'Propuesta visual + Mockup frente/espalda',
  },
  {
    step: '03',
    title: 'El cliente revisa y aprueba',
    description:
      'Evaluamos juntos proporciones, tipografías, paleta de color y ubicación. Aplicamos ajustes puntuales hasta lograr tu aprobación total.',
    output: 'Ronda de ajustes y visto bueno final',
  },
  {
    step: '04',
    title: 'Se prepara el arte final',
    description:
      'Exportamos los archivos finales a tamaño real en 300 DPI con fondo transparente y versiones vectoriales listas para DTF o taller de impresión.',
    output: 'Paquete de archivos listos para imprimir',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-formatos',
    question: '¿En qué formatos entregan los diseños y artes finales?',
    answer:
      'Entregamos tus artes en PNG con fondo completamente transparente a 300 DPI en tamaño real (cm), además de archivos vectoriales editables en AI, EPS o PDF según el servicio contratado, para que cualquier taller de impresión o plotter DTF pueda procesarlos sin pérdida de calidad.',
  },
  {
    id: 'faq-dtf',
    question: '¿Cómo preparan los archivos específicamente para impresión DTF?',
    answer:
      'El DTF exige bordes limpios sin píxeles semitransparentes que generen halos blancos al aplicar la base de tinta blanca. Calibramos el contraste, verificamos grosores mínimos de línea (mínimo 0.5 mm en trazos finos) y ajustamos el perfil cromático para que los naranjas, blancos y sombras resalten sobre tela negra o de color.',
  },
  {
    id: 'faq-medidas',
    question: '¿Qué medidas estándar manejan y adaptan el arte para distintas tallas?',
    answer:
      'Trabajamos con medidas estándar textiles: escudo o pecho izquierdo (9 × 9 cm a 11 × 11 cm), frente completo (26 × 32 cm a 29 × 38 cm), espalda completa (30 × 40 cm a 34 × 45 cm) y manga (7 × 7 cm a 9 × 25 cm). Si tu producción incluye varias tallas (de S a XXL o infantiles), adaptamos el escalado proporcional para que el estampado no se vea pequeño en tallas grandes ni desbordado en tallas chicas.',
  },
  {
    id: 'faq-revisiones',
    question: '¿Cuántas revisiones incluye cada diseño antes del arte final?',
    answer:
      'Cada proyecto incluye hasta 2 rondas de revisiones sobre la propuesta inicial para ajustar colores, textos, proporciones o ubicación en el mockup antes de generar los archivos definitivos para prensa. Cambios estructurales de concepto se cotizan aparte.',
  },
  {
    id: 'faq-cotizacion',
    question: '¿Cómo se calcula una cotización y qué necesito enviar?',
    answer:
      'El presupuesto depende de la complejidad de la ilustración o diseño gráfico, el número de ubicaciones por prenda (frente, espalda, mangas), si requieres mockups 3D y la cantidad de adaptaciones de medida. Solo envíanos tu idea, referencias y cantidad aproximada mediante el formulario o WhatsApp y te respondemos con una propuesta clara.',
  },
  {
    id: 'faq-solo-archivo',
    question: '¿Entregan únicamente el diseño digital o también asesoran para mandar a imprimir?',
    answer:
      'Nos especializamos en el diseño gráfico, mockups y preparación técnica de archivos listos para producción. Además, incluimos asesoría de presentación y ficha técnica con temperaturas o recomendaciones de ubicación para que al llevar tu archivo a tu impresor DTF o taller textil obtengas un resultado impecable.',
  },
];

export const PRINT_ZONES: PrintZoneSpec[] = [
  {
    id: 'chest-left',
    label: 'Pecho izquierdo',
    placement: 'Emblema / Logotipo compacto',
    dimensionsBySize: {
      S: '8.5 × 8.5 cm',
      M: '9.5 × 9.5 cm',
      L: '10 × 10 cm',
      XL: '11 × 11 cm',
      XXL: '11.5 × 11.5 cm',
    },
    note: 'Ideal para identidad de marca, clubes deportivos y frentes minimalistas combinados con espalda protagonista.',
  },
  {
    id: 'chest-full',
    label: 'Pecho completo',
    placement: 'Gráfica central frontal',
    dimensionsBySize: {
      S: '24 × 30 cm',
      M: '26 × 33 cm',
      L: '28 × 35 cm',
      XL: '30 × 37 cm',
      XXL: '31 × 39 cm',
    },
    note: 'Proporción equilibrada a 6–8 cm debajo del cuello. Funciona tanto en DTF de alta densidad como en serigrafía.',
  },
  {
    id: 'back-full',
    label: 'Espalda completa',
    placement: 'Impacto principal oversize',
    dimensionsBySize: {
      S: '28 × 36 cm',
      M: '30 × 39 cm',
      L: '32 × 42 cm',
      XL: '34 × 44 cm',
      XXL: '35 × 46 cm',
    },
    note: 'Nuestro formato estrella para streetwear y colecciones gráficas. Máxima lectura y presencia visual.',
  },
  {
    id: 'sleeve',
    label: 'Manga lateral',
    placement: 'Detalle de marca / Dorsal',
    dimensionsBySize: {
      S: '7 × 7 cm',
      M: '7.5 × 7.5 cm',
      L: '8 × 8 cm',
      XL: '8.5 × 8.5 cm',
      XXL: '9 × 9 cm',
    },
    note: 'Aporta acabado profesional en uniformes deportivos y colecciones de marca propia.',
  },
];
