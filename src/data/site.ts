// Contenido del sitio. Editar aquí textos, proyectos y datos de contacto.
const img = (p: string) => '/' + encodeURI(p);

export const contacto = {
  whatsapp: '51924974888',
  whatsappTexto: 'Hola GProyectArq, quiero cotizar un proyecto.',
  celular: '924 974 888',
  fijo: '01 438 3531',
  correo: 'gproyectarq@gmail.com',
  direccion: 'Av. Vista Alegre de Villa, Chorrillos, Lima',
  mapaEmbed: 'https://www.google.com/maps?q=Av.%20Vista%20Alegre%20de%20Villa%2C%20Chorrillos%2C%20Lima&output=embed',
  mapa: 'https://maps.app.goo.gl/3UtT1ERbmaQDUdib8',
  horario: [
    ['Lunes a viernes', '9:00 a. m. – 5:00 p. m.'],
    ['Sábados', '9:00 a. m. – 1:00 p. m.'],
  ],
  brochure: '/brochuregproyectarq.pdf',
};

export const waLink = (texto = contacto.whatsappTexto) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;

export const redes = [
  { nombre: 'Facebook', url: 'https://www.facebook.com/people/Gproyectarq/100043685478976/' },
  { nombre: 'Instagram', url: 'https://www.instagram.com/gproyect_arq/' },
  { nombre: 'TikTok', url: 'https://www.tiktok.com/@gproyectarq' },
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/gproyect-arq-0832202a0/' },
];

export const logo = img('assets/images/LOGO GPROYECT 1.png');
export const heroVideo = img('assets/videos/video.mp4');

export type Categoria = 'interiores' | 'identidad' | 'muebles';

export const servicios: {
  id: Categoria; titulo: string; tituloLargo: string; resumen: string; intro: string[];
  puntos: string[]; destacados: { t: string; d: string }[]; incluye: string[]; imagen: string; portada: string;
}[] = [
  {
    id: 'interiores',
    titulo: 'Diseño de interiores',
    tituloLargo: 'Diseño profesional de interiores',
    resumen: 'Proyectamos tus ideas de forma profesional, con experiencia en distintos usos y escalas: oficinas, retail, clínicas y vivienda.',
    intro: [
      'Transformamos tus ideas en espacios funcionales y con carácter. Cada propuesta parte de cómo se usa el lugar: el flujo de personas, la luz, la marca y el presupuesto.',
      'Tenemos experiencia en oficinas, tiendas, clínicas, centros comerciales y vivienda, y como fabricamos nosotros mismos, el diseño se piensa desde el inicio para poder construirse bien.',
    ],
    puntos: ['Diseño personalizado', 'Asesoramiento profesional', 'Gestión integral del proyecto'],
    destacados: [
      { t: 'Diseño personalizado', d: 'Propuestas hechas para tu espacio, tu marca y tu forma de trabajar.' },
      { t: 'Experiencia integral', d: 'Oficinas, retail, clínicas y vivienda, en distintas escalas.' },
      { t: 'Innovación y tendencias', d: 'Materiales, acabados e iluminación actuales.' },
      { t: 'Asesoramiento profesional', d: 'Arquitectos y diseñadores te acompañan en cada decisión.' },
      { t: 'Gestión integral', d: 'Un solo responsable del diseño a la entrega.' },
      { t: 'Sostenibilidad', d: 'Uso eficiente de materiales y soluciones duraderas.' },
    ],
    incluye: ['Visita y medición del espacio', 'Distribución y planos', 'Vistas 3D del proyecto', 'Selección de materiales y acabados', 'Presupuesto detallado', 'Ejecución e instalación'],
    imagen: img('assets/images/Proyectos/proyecto 4.jpeg'),
    portada: img('assets/images/Diseno interiores.jpg'),
  },
  {
    id: 'identidad',
    titulo: 'Identidad corporativa',
    tituloLargo: 'Identidad corporativa en tus espacios',
    resumen: 'Diseño e implementación de espacios de marca para centros comerciales, oficinas y clínicas: counters, letreros y fachadas.',
    intro: [
      'Llevamos tu marca al espacio físico. Diseñamos e implementamos counters, recepciones, letreros, fachadas y elementos de marca para centros comerciales, oficinas y clínicas.',
      'Cuidamos que cada pieza respete tu manual de marca y que se replique igual en todos tus locales, desde la conceptualización hasta la instalación.',
    ],
    puntos: ['Especialización sectorial', 'Implementación llave en mano', 'Innovación y tendencias'],
    destacados: [
      { t: 'Diseño personalizado', d: 'Piezas de marca hechas a la medida de cada local.' },
      { t: 'Gestión integral', d: 'Conceptualización, fabricación e instalación con un solo equipo.' },
      { t: 'Especialización sectorial', d: 'Experiencia en salud, retail, centros comerciales y sector público.' },
      { t: 'Innovación y tendencias', d: 'Iluminación, letras corpóreas y acabados de alto impacto.' },
      { t: 'Réplica en serie', d: 'Producimos en serie para mantener la marca igual en cada sede.' },
      { t: 'Sostenibilidad', d: 'Materiales durables que reducen reposiciones.' },
    ],
    incluye: ['Counters y recepciones', 'Letreros y letras corpóreas', 'Fachadas y portadas', 'Señalética interior', 'Mobiliario con marca', 'Instalación en sede'],
    imagen: img('assets/images/Proyectos/proyecto 5.jpeg'),
    portada: img('assets/images/identidad-corporativa.jpg'),
  },
  {
    id: 'muebles',
    titulo: 'Muebles a medida',
    tituloLargo: 'Muebles a medida de calidad',
    resumen: 'Fabricación personalizada y en serie en nuestra propia fábrica, con trato directo y calidad al mejor precio.',
    intro: [
      'Fabricamos mobiliario que se adapta a tu espacio y a tu uso: estaciones de trabajo, recepciones, estanterías, exhibidores, stands y muebles residenciales.',
      'Al producir en nuestra fábrica de Chorrillos controlamos la calidad, los tiempos y el precio, tanto para una pieza única como para producción en serie.',
    ],
    puntos: ['Producción en serie o unitaria', 'Materiales y acabados actuales', 'Instalación profesional'],
    destacados: [
      { t: 'Diseño personalizado', d: 'Medidas, materiales y acabados según tu espacio.' },
      { t: 'A medida y en serie', d: 'Desde una pieza única hasta cientos de unidades.' },
      { t: 'Trato personalizado', d: 'Hablas directamente con quien diseña y fabrica.' },
      { t: 'Calidad al mejor precio', d: 'Precios de fábrica, sin intermediarios.' },
      { t: 'Instalación profesional', d: 'Nuestro equipo arma e instala en tu local.' },
      { t: 'Sostenibilidad', d: 'Optimizamos cortes y materiales en planta.' },
    ],
    incluye: ['Mobiliario de oficina', 'Muebles para tiendas y exhibición', 'Stands para ferias', 'Recepciones y counters', 'Muebles residenciales', 'Montaje e instalación'],
    imagen: img('assets/images/Proyectos/proyecto 1.jpg'),
    portada: img('assets/images/fabricacion-muebles-a-medida.jpeg'),
  },
];

export const categorias: Record<Categoria, string> = {
  interiores: 'Diseño de interiores',
  identidad: 'Identidad corporativa',
  muebles: 'Muebles a medida',
};

// Proyectos: cada uno genera su página en /proyectos/<slug>.
// Textos de referencia: revisarlos con el cliente (año, alcance exacto, ubicación).
export type Proyecto = {
  slug: string; cliente: string; trabajo: string; cat: Categoria; imagen: string;
  galeria: { src: string; alt: string }[]; resumen: string; descripcion: string[];
  sector: string; ubicacion: string; alcance: string[]; anio?: string;
};
export const proyectos: Proyecto[] = [
  {
    slug: 'sanna-counters', cliente: 'SANNA', trabajo: 'Counters de ingreso e informes', cat: 'identidad', sector: 'Salud', ubicacion: 'Lima',
    imagen: img('assets/images/galeriaproyectos/sanna ingreso.JPG'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/sanna ingreso.JPG'), alt: 'Counter de ingreso SANNA con logo iluminado' },
      { src: img('assets/images/galeriaproyectos/sanna counter de informes.jpg'), alt: 'Counter de informes SANNA' },
    ],
    resumen: 'Counters con identidad de marca para la red de clínicas SANNA.',
    descripcion: [
      'Diseñamos y fabricamos los counters de ingreso e informes siguiendo la identidad de SANNA: superficies blancas, formas curvas, logo corpóreo y luz lineal que guía al paciente.',
      'Las piezas se produjeron en nuestra fábrica y se instalaron en sede, cuidando los acabados y la convivencia con la operación de la clínica.',
    ],
    alcance: ['Diseño del mobiliario', 'Fabricación', 'Iluminación integrada', 'Instalación'],
  },
  {
    slug: 'grupo-mathiesen-oficinas', cliente: 'Grupo Mathiesen', trabajo: 'Oficinas administrativas', cat: 'interiores', sector: 'Corporativo', ubicacion: 'Lima',
    imagen: img('assets/images/Proyectos/proyecto 1.jpg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 1.jpg'), alt: 'Estaciones de trabajo en oficina abierta' },
      { src: img('assets/images/galeriaproyectos/officinas.jpg'), alt: 'Recepción de oficinas administrativas' },
    ],
    resumen: 'Oficinas administrativas con recepción y estaciones de trabajo a medida.',
    descripcion: [
      'Proyecto de interiorismo y mobiliario para oficinas administrativas: recepción con marca, zonas de trabajo abiertas y mobiliario fabricado a medida.',
      'Trabajamos la distribución para aprovechar la luz y ordenar las circulaciones, y fabricamos las estaciones de trabajo en serie para entregar en plazo.',
    ],
    alcance: ['Diseño de interiores', 'Estaciones de trabajo', 'Recepción', 'Instalación'],
  },
  {
    slug: 'plaza-san-miguel', cliente: 'Plaza San Miguel', trabajo: 'Zona de descanso y portada', cat: 'interiores', sector: 'Centro comercial', ubicacion: 'San Miguel, Lima',
    imagen: img('assets/images/galeriaproyectos/zonadescanso.jpeg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/zonadescanso.jpeg'), alt: 'Zona de descanso con jardín vertical en Plaza San Miguel' },
      { src: img('assets/images/Proyectos/proyecto 5.jpeg'), alt: 'Logo corpóreo en la portada de Plaza San Miguel' },
    ],
    resumen: 'Zona de descanso para visitantes y logo corpóreo de portada.',
    descripcion: [
      'Diseñamos una zona de descanso para el centro comercial con revestimientos de madera, jardín vertical y mobiliario cómodo para el público.',
      'También fabricamos e instalamos el logo de portada, un trabajo de identidad corporativa a gran escala.',
    ],
    alcance: ['Diseño de interiores', 'Mobiliario', 'Logo corpóreo de portada', 'Instalación'],
  },
  {
    slug: 'crisol-librerias', cliente: 'Crisol', trabajo: 'Mobiliario para librerías', cat: 'muebles', sector: 'Retail', ubicacion: 'Lima y Tacna',
    imagen: img('assets/images/Proyectos/proyecto 2.jpg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 2.jpg'), alt: 'Fachada de librería Crisol' },
      { src: img('assets/images/galeriaproyectos/crisol.jpeg'), alt: 'Estanterías de exhibición en librería Crisol' },
      { src: img('assets/images/galeriaproyectos/Crisol - Salaverry.jpg'), alt: 'Mobiliario de Crisol Salaverry' },
    ],
    resumen: 'Estanterías, exhibidores y fachada para tiendas Crisol.',
    descripcion: [
      'Fabricamos el mobiliario de exhibición para varias tiendas Crisol: estanterías perimetrales, góndolas y muebles para juguetes y libros, además de la fachada con marca.',
      'La producción en serie nos permitió replicar el mismo estándar en locales como Salaverry, Plaza Norte y Tacna.',
    ],
    alcance: ['Estanterías y góndolas', 'Fachada con marca', 'Producción en serie', 'Instalación en tienda'],
  },
  {
    slug: 'fil-lima-2023', cliente: 'FIL Lima 2023', trabajo: 'Stands de feria', cat: 'muebles', sector: 'Ferias y eventos', ubicacion: 'Lima', anio: '2023',
    imagen: img('assets/images/Proyectos/proyecto 8.jpeg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 8.jpeg'), alt: 'Stand de Crisol en la Feria Internacional del Libro de Lima' },
      { src: img('assets/images/galeriaproyectos/ferialibros.jpeg'), alt: 'Stand de Inca Books en la Feria del Libro' },
    ],
    resumen: 'Stands para expositores en la Feria Internacional del Libro de Lima.',
    descripcion: [
      'Diseñamos y construimos stands para expositores de la Feria Internacional del Libro de Lima 2023, con estanterías, marca iluminada y zonas de atención.',
      'Los stands se prefabricaron en planta para montarlos en pocas horas y cumplir con los plazos de la feria.',
    ],
    alcance: ['Diseño de stand', 'Fabricación modular', 'Gráfica y marca', 'Montaje y desmontaje'],
  },
  {
    slug: 'jne-zona-de-ingreso', cliente: 'JNE', trabajo: 'Zona de ingreso', cat: 'identidad', sector: 'Sector público', ubicacion: 'Lima',
    imagen: img('assets/images/galeriaproyectos/jne.jpg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/jne.jpg'), alt: 'Letras corpóreas y revestimiento en la zona de ingreso del JNE' },
    ],
    resumen: 'Letras corpóreas y revestimiento decorativo para la zona de ingreso.',
    descripcion: [
      'Implementamos la zona de ingreso del Jurado Nacional de Elecciones con letras corpóreas de gran formato y un muro de madera con diseño calado.',
      'El resultado es un espacio que refuerza la identidad institucional y recibe al público con una imagen moderna.',
    ],
    alcance: ['Letras corpóreas', 'Revestimiento decorativo', 'Fabricación', 'Instalación'],
  },
  {
    slug: 'consultorio-medico', cliente: 'Consultorio médico', trabajo: 'Recepción y sala de espera', cat: 'interiores', sector: 'Salud', ubicacion: 'Lima',
    imagen: img('assets/images/galeriaproyectos/Consultorio Medico.jpg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/Consultorio Medico.jpg'), alt: 'Recepción de consultorio médico con revestimiento de madera' },
    ],
    resumen: 'Recepción cálida y funcional para un consultorio médico.',
    descripcion: [
      'Diseñamos la recepción y sala de espera de un consultorio médico con revestimientos de madera, iluminación cálida y un counter a medida.',
      'Buscamos un ambiente que transmita confianza al paciente y sea fácil de mantener en el día a día.',
    ],
    alcance: ['Diseño de interiores', 'Counter de recepción', 'Revestimientos', 'Instalación'],
  },
];

export const clientes = Array.from({ length: 22 }, (_, i) => img(`assets/images/clientes/cliente ${i + 1}.png`));

export const pilares = [
  { titulo: 'Personal calificado', texto: 'Arquitectos, diseñadores, constructores y carpinteros en un solo equipo.' },
  { titulo: 'Calidad', texto: 'Productos de calidad con montaje profesional y acabados cuidados.' },
  { titulo: 'Competitividad', texto: 'Fábrica propia: mejores precios y materiales en constante actualización.' },
  { titulo: 'Trato excelente', texto: 'Te escuchamos y te acompañamos de la idea a la instalación.' },
];

export const proceso = [
  { paso: 'Diseño', texto: 'Escuchamos tu necesidad, medimos el espacio y proponemos el diseño y presupuesto.' },
  { paso: 'Producción', texto: 'Fabricamos en nuestra planta de Chorrillos con control de calidad en cada pieza.' },
  { paso: 'Ensamblaje', texto: 'Preparamos y ensamblamos para reducir tiempos en obra.' },
  { paso: 'Instalación', texto: 'Instalamos y entregamos el espacio listo para usar.' },
];

export const fabricaImg = img('assets/images/fabrica-de-muebles.jpeg');
export const nosotrosImg = img('assets/images/nosotros - gproyectarq.jpeg');

export const equipo = [
  { rol: 'Gerente general', texto: 'Coordina la fábrica, los tiempos y los detalles de cada proyecto con precisión.', foto: img('assets/images/gerente 1.jpg') },
  { rol: 'Gerente de proyectos', texto: 'Impulsa el crecimiento de la empresa y hace realidad las ideas de cada cliente.', foto: img('assets/images/gerente.jpg') },
  { rol: 'Gerente administrativa', texto: 'Organiza los procesos internos y acompaña la evolución constante de la empresa.', foto: img('assets/images/admin.jpg') },
  { rol: 'Arquitecta', texto: 'Capta lo que el cliente busca y lo convierte en un diseño a su medida.', foto: img('assets/images/arquitecta.jpg') },
];

export const historia = [
  { anio: '2014', titulo: 'Fundación', texto: 'Padre e hijo se unen y fundan GProyectArq.' },
  { anio: 'Crecimiento', titulo: 'Fábrica propia', texto: 'Inauguramos una fábrica moderna en Chorrillos.' },
  { anio: 'Equipo', titulo: 'Nuevos profesionales', texto: 'Se suman arquitectos, diseñadores, técnicos e instaladores.' },
  { anio: 'Hoy', titulo: '+20 marcas', texto: 'Proyectos culminados para retail, salud, oficinas y sector público.' },
];

export const valores = [
  { titulo: 'Exclusividad garantizada', texto: 'Cada proyecto es único y refleja tu estilo.' },
  { titulo: 'Flexibilidad de producción', texto: 'Desde proyectos pequeños hasta producción a gran escala.' },
  { titulo: 'Atención personalizada', texto: 'Nos enfocamos en tus necesidades en cada etapa.' },
  { titulo: 'Calidad-precio', texto: 'Alta calidad y durabilidad a precios de fábrica.' },
];

export const nav = [
  { t: 'Inicio', h: '/' },
  { t: 'Nosotros', h: '/nosotros' },
  { t: 'Servicios', h: '/servicios' },
  { t: 'Proyectos', h: '/proyectos' },
  { t: 'Fábrica', h: '/fabrica' },
  { t: 'Contacto', h: '/contacto' },
];
