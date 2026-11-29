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
  brochure: '/brochure', // visor online
  brochurePdf: '/brochuregproyectarq.pdf',
  brochurePaginas: 39,
};

export const waLink = (texto = contacto.whatsappTexto) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`;

// Menú del botón flotante de WhatsApp: mismo número, mensaje distinto por tema.
export type WaTema = { t: string; d: string; msg: string; ic?: 'send' | 'sofa' | 'badge' | 'hammer' | 'factory' | 'message' };
export const whatsappTemas: WaTema[] = [
  { ic: 'send', t: 'Cotizar un proyecto', d: 'Recibe una primera propuesta', msg: 'Hola GProyectArq, quiero cotizar un proyecto.' },
  { ic: 'sofa', t: 'Diseño de interiores', d: 'Oficinas, tiendas, clínicas, vivienda', msg: 'Hola GProyectArq, quiero información sobre diseño de interiores.' },
  { ic: 'badge', t: 'Identidad corporativa', d: 'Counters, letreros, fachadas', msg: 'Hola GProyectArq, quiero información sobre identidad corporativa para mi local.' },
  { ic: 'hammer', t: 'Muebles a medida', d: 'Piezas únicas o en serie', msg: 'Hola GProyectArq, quiero cotizar muebles a medida.' },
  { ic: 'factory', t: 'Visitar la fábrica', d: 'Agenda una visita en Chorrillos', msg: 'Hola GProyectArq, quisiera agendar una visita a su fábrica en Chorrillos.' },
  { ic: 'message', t: 'Otra consulta', d: 'Escríbenos lo que necesites', msg: 'Hola GProyectArq, tengo una consulta.' },
];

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
// Datos (año, superficie, ubicación) tomados del brochure. El primero es la tarjeta grande del inicio (foto horizontal).
export type Proyecto = {
  slug: string; cliente: string; trabajo: string; cat: Categoria; imagen: string;
  galeria: { src: string; alt: string }[]; resumen: string; descripcion: string[];
  sector: string; ubicacion: string; alcance: string[]; anio?: string; superficie?: string;
};
// Fotos sacadas del brochure (versionadas en public/img/proyectos/<slug>/).
const foto = (slug: string, n: number) => `/img/proyectos/${slug}/${n}.jpg`;
const galeria = (slug: string, alts: string[]) => alts.map((alt, i) => ({ src: foto(slug, i + 1), alt }));

export const proyectos: Proyecto[] = [
  {
    slug: 'sanna-counters', cliente: 'SANNA', trabajo: 'Counters de atención e informes', cat: 'identidad', sector: 'Salud', ubicacion: 'Clínica San Borja, Lima', anio: '2017 – 2023',
    imagen: img('assets/images/galeriaproyectos/sanna ingreso.JPG'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/sanna ingreso.JPG'), alt: 'Counter de ingreso SANNA con logo iluminado' },
      { src: img('assets/images/galeriaproyectos/sanna counter de informes.jpg'), alt: 'Counter de informes SANNA' },
      ...galeria('sanna-counters', [
        'Counter de atención curvo con luz lineal en el ingreso de la clínica SANNA San Borja',
        'Counter de informes con logo SANNA sobre revestimiento de madera',
        'Detalle del counter de informes SANNA con letras corpóreas verdes',
        'Counter SANNA de la zona de ginecología terminado',
        'Equipo instalando el counter de la zona de ginecología',
        'Montaje del counter SANNA en sede',
        'Logo SANNA tallado en el frente del counter',
      ]),
    ],
    resumen: 'Counters de atención, informes y ginecología con la identidad de la clínica SANNA San Borja.',
    descripcion: [
      'Fabricamos los counters del área de ingreso de la clínica SANNA San Borja: el counter de informes (2017), el counter de atención (2021) y el counter de la zona de ginecología (2023).',
      'Todos siguen la identidad de SANNA: superficies blancas, formas curvas, logo corpóreo y luz lineal. Las piezas se produjeron en nuestra fábrica y se instalaron en sede, sin interrumpir la operación de la clínica.',
    ],
    alcance: ['Diseño del mobiliario', 'Fabricación', 'Iluminación integrada', 'Instalación'],
  },
  {
    slug: 'crisol-librerias', cliente: 'Crisol', trabajo: 'Mobiliario para librerías', cat: 'muebles', sector: 'Retail', ubicacion: 'Lima y Tacna', anio: '2017 – 2023',
    imagen: img('assets/images/Proyectos/proyecto 2.jpg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 2.jpg'), alt: 'Fachada de librería Crisol' },
      ...galeria('crisol-librerias', [
        'Crisol Centro Cívico: salón con estanterías perimetrales y mesas de exhibición',
        'Crisol Centro Cívico: pasillo de estanterías y góndolas',
        'Crisol Plaza San Miguel: zona de niños con estantería en forma de barco',
        'Crisol Plaza San Miguel: estantería curva de la zona de niños',
        'Crisol Plaza Norte: muebles cubo para juguetes y juegos',
        'Crisol Plaza Norte: mesa de exhibición y estanterías de madera oscura',
        'Crisol Salaverry: obra en proceso de instalación',
        'Crisol Salaverry: montaje de estanterías',
        'Crisol Tacna: estantería tipo árbol en la zona infantil',
        'Crisol Tacna: estanterías en proceso de instalación',
        'Crisol Plaza San Miguel (2017): caja y estanterías de la tienda',
        'Crisol Plaza San Miguel (2017): salón infantil con estanterías de colores',
        'Módulo Crisol Comic en Centro Cívico durante la instalación',
        'Módulo Crisol Comic en Centro Cívico',
      ]),
    ],
    resumen: 'Estanterías, zonas infantiles y módulos para siete proyectos de librerías Crisol.',
    descripcion: [
      'Fabricamos e instalamos el mobiliario de varias librerías Crisol: Centro Cívico (168 m², 2023), zona de niños de Plaza San Miguel (2023), Plaza Norte (216 m², 2022), Salaverry (263 m², 2021), Tacna (205 m², 2021) y Plaza San Miguel (280 m², 2017), además del módulo Crisol Comic de Centro Cívico (25 m², 2018).',
      'Estanterías perimetrales, góndolas, muebles para juguetes y zonas infantiles temáticas, producidos en serie para mantener el mismo estándar en cada tienda.',
    ],
    alcance: ['Estanterías y góndolas', 'Zonas infantiles', 'Módulo comercial', 'Producción en serie', 'Instalación en tienda'],
  },
  {
    slug: 'plaza-san-miguel', cliente: 'Plaza San Miguel', trabajo: 'Zona de descanso y portada', cat: 'interiores', sector: 'Centro comercial', ubicacion: 'San Miguel, Lima', anio: '2023',
    imagen: img('assets/images/galeriaproyectos/zonadescanso.jpeg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/zonadescanso.jpeg'), alt: 'Zona de descanso con jardín vertical en Plaza San Miguel' },
      ...galeria('plaza-san-miguel', [
        'Zona de descanso con pufs, barra de madera y plantas colgantes',
        'Barra alta con taburetes junto al revestimiento de madera',
        'Asientos y pufs sobre alfombra morada en la zona de descanso',
      ]),
      { src: img('assets/images/Proyectos/proyecto 5.jpeg'), alt: 'Logo corpóreo en la portada de Plaza San Miguel' },
    ],
    resumen: 'Mobiliario para la zona de descanso de visitantes y logo corpóreo de portada.',
    descripcion: [
      'Fabricamos e instalamos el mobiliario de la zona de descanso del centro comercial: barra con taburetes, pufs, asientos y revestimientos de madera, con plantas colgantes.',
      'También fabricamos e instalamos el logo de portada, un trabajo de identidad corporativa a gran escala.',
    ],
    alcance: ['Mobiliario', 'Revestimientos', 'Logo corpóreo de portada', 'Instalación'],
  },
  {
    slug: 'jne-zona-de-ingreso', cliente: 'JNE', trabajo: 'Zona de ingreso, sede Jr. Cuzco', cat: 'identidad', sector: 'Sector público', ubicacion: 'Jr. Cuzco, Lima', anio: '2023',
    imagen: img('assets/images/galeriaproyectos/jne.jpg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/jne.jpg'), alt: 'Letras corpóreas y revestimiento en la zona de ingreso del JNE' },
      ...galeria('jne-zona-de-ingreso', [
        'Letras volumétricas "#Más rápido más fácil" frente a los paneles decorativos',
        'Instalación de las letras volumétricas en la zona de ingreso',
        'Montaje de los paneles decorativos calados',
        'Equipo instalando los paneles y las letras',
        'Paneles calados instalados en la sede Jr. Cuzco',
      ]),
    ],
    resumen: 'Paneles decorativos y letras volumétricas para el área de ingreso de la sede Jr. Cuzco.',
    descripcion: [
      'Fabricamos los paneles decorativos y las letras volumétricas del área de ingreso del Jurado Nacional de Elecciones, sede Jr. Cuzco.',
      'Los paneles de diseño calado y las letras de gran formato refuerzan la identidad institucional y reciben al público con una imagen moderna.',
    ],
    alcance: ['Paneles decorativos', 'Letras volumétricas', 'Fabricación', 'Instalación'],
  },
  {
    slug: 'fil-lima-2023', cliente: 'Feria del Libro 2023', trabajo: 'Stands de feria', cat: 'muebles', sector: 'Ferias y eventos', ubicacion: 'Lima', anio: '2023',
    imagen: img('assets/images/Proyectos/proyecto 8.jpeg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 8.jpeg'), alt: 'Stand de Crisol en la Feria Internacional del Libro de Lima' },
      { src: img('assets/images/galeriaproyectos/ferialibros.jpeg'), alt: 'Stand de Inca Books en la Feria del Libro' },
      ...galeria('fil-lima-2023', [
        'Montaje de stands en el recinto de la feria',
        'Estructura del stand de Inca Books durante el montaje',
        'Stand de Crisol terminado en la Feria del Libro 2023',
      ]),
    ],
    resumen: 'Stands para expositores de la Feria del Libro de Lima 2023.',
    descripcion: [
      'Fabricamos e instalamos stands para la Feria del Libro 2023, entre ellos los de Crisol e Inca Books, con estanterías, marca y zonas de atención.',
      'Los stands se prefabricaron en planta para montarlos en el recinto dentro de los plazos de la feria.',
    ],
    alcance: ['Fabricación de stands', 'Estanterías', 'Gráfica y marca', 'Montaje'],
  },
  {
    slug: 'grupo-mathiesen-oficinas', cliente: 'Grupo Mathiesen', trabajo: 'Oficinas administrativas', cat: 'interiores', sector: 'Corporativo', ubicacion: 'Lima', anio: '2021', superficie: '225 m²',
    imagen: img('assets/images/Proyectos/proyecto 1.jpg'),
    galeria: [
      { src: img('assets/images/Proyectos/proyecto 1.jpg'), alt: 'Estaciones de trabajo en oficina abierta' },
      { src: img('assets/images/galeriaproyectos/officinas.jpg'), alt: 'Recepción de oficinas administrativas' },
      ...galeria('grupo-mathiesen-oficinas', [
        'Recepción con logo Mathiesen y counter blanco',
        'Escritorio con divisor y pasacables',
      ]),
    ],
    resumen: 'Mobiliario a medida para 225 m² de oficinas administrativas.',
    descripcion: [
      'Implementamos el mobiliario de las oficinas administrativas del Grupo Mathiesen: recepción con marca, estaciones de trabajo, escritorios y estanterías.',
      'Las estaciones se fabricaron en serie en nuestra planta para entregar en plazo y con el mismo acabado en toda la oficina.',
    ],
    alcance: ['Recepción', 'Estaciones de trabajo', 'Fabricación en serie', 'Instalación'],
  },
  {
    slug: 'consultorio-medico', cliente: 'Arqconsa', trabajo: 'Mobiliario para consultorios médicos', cat: 'interiores', sector: 'Salud', ubicacion: 'Lima', anio: '2023', superficie: '58 m²',
    imagen: img('assets/images/galeriaproyectos/Consultorio Medico.jpg'),
    galeria: [
      { src: img('assets/images/galeriaproyectos/Consultorio Medico.jpg'), alt: 'Recepción de consultorio médico con revestimiento de madera' },
      ...galeria('consultorio-medico', [
        'Counter de recepción blanco con frente de madera',
        'Camilla y muebles altos del consultorio',
        'Sofá de la sala de espera junto al revestimiento de madera',
        'Escritorio del consultorio',
      ]),
    ],
    resumen: 'Recepción, sala de espera y muebles para 58 m² de consultorios médicos.',
    descripcion: [
      'Implementamos el mobiliario de los consultorios médicos: counter de recepción, sala de espera, camillas empotradas, muebles altos y escritorios.',
      'Usamos revestimientos de madera y superficies blancas fáciles de limpiar, pensadas para el uso diario en un espacio de salud.',
    ],
    alcance: ['Counter de recepción', 'Mobiliario de consultorio', 'Revestimientos', 'Instalación'],
  },
  {
    slug: 'sanna-fachada', cliente: 'SANNA', trabajo: 'Diseño de fachada de clínica', cat: 'interiores', sector: 'Salud', ubicacion: 'Lima', anio: '2023', superficie: '115 m²',
    imagen: foto('sanna-fachada', 1),
    galeria: galeria('sanna-fachada', [
      'Render de la fachada propuesta para la clínica SANNA',
      'Render de la sala de espera con jardín vertical',
      'Render del pasillo de ingreso con listones de madera',
    ]),
    resumen: 'Propuesta de diseño arquitectónico para la fachada de una clínica SANNA.',
    descripcion: [
      'Desarrollamos la propuesta de diseño arquitectónico para la fachada de una clínica SANNA, de 115 m².',
      'Las vistas muestran la fachada con la marca, el pasillo de ingreso con listones de madera y una sala de espera con jardín vertical.',
    ],
    alcance: ['Diseño arquitectónico', 'Vistas 3D'],
  },
  {
    slug: 'sanna-centro-obstetrico', cliente: 'SANNA', trabajo: 'Diseño de centro obstétrico', cat: 'interiores', sector: 'Salud', ubicacion: 'Lima', anio: '2021', superficie: '192 m²',
    imagen: foto('sanna-centro-obstetrico', 1),
    galeria: galeria('sanna-centro-obstetrico', [
      'Render del counter de obstetricia con techo de listones iluminados',
      'Render de una habitación con cama y sofá',
      'Render de la recepción de obstetricia en tonos rosa y madera',
      'Render de un pasillo del centro obstétrico',
    ]),
    resumen: 'Propuesta de diseño para el centro obstétrico de la clínica SANNA.',
    descripcion: [
      'Desarrollamos la propuesta de diseño arquitectónico para el centro obstétrico de la clínica SANNA, de 192 m².',
      'Las vistas muestran la recepción con counter y techo de listones iluminados, el muro de marca, los pasillos y las habitaciones.',
    ],
    alcance: ['Diseño arquitectónico', 'Diseño de interiores', 'Vistas 3D'],
  },
  {
    slug: 'plaza-san-miguel-modulos-totem', cliente: 'Plaza San Miguel', trabajo: 'Módulos informativos y tótem de ingreso', cat: 'identidad', sector: 'Centro comercial', ubicacion: 'San Miguel, Lima', anio: '2023',
    imagen: foto('plaza-san-miguel-modulos-totem', 1),
    galeria: galeria('plaza-san-miguel-modulos-totem', [
      'Módulo de informes con mampara de vidrio y logo de Plaza San Miguel',
      'Módulo informativo con counter curvo y logo del centro comercial',
      'Módulo informativo instalado en un pasillo del centro comercial',
      'Tótem de ingreso vehicular terminado',
      'Instalación del revestimiento del tótem',
      'Estructura del tótem de ingreso',
    ]),
    resumen: 'Módulos de información y tótem de ingreso vehicular con la marca del centro comercial.',
    descripcion: [
      'Fabricamos e instalamos los módulos de información de Plaza San Miguel: counters curvos con el logo del centro comercial y mamparas de vidrio.',
      'También fabricamos el tótem de ingreso vehicular, desde la estructura hasta el revestimiento con la gráfica de la marca.',
    ],
    alcance: ['Módulos de información', 'Tótem de ingreso', 'Fabricación', 'Instalación'],
  },
  {
    slug: 'megaplaza-carritos-feria', cliente: 'Megaplaza', trabajo: 'Carritos para feria', cat: 'muebles', sector: 'Centro comercial', ubicacion: 'Lima', anio: '2021',
    imagen: foto('megaplaza-carritos-feria', 1),
    galeria: galeria('megaplaza-carritos-feria', [
      'Carritos para feria de madera con estructura metálica en forma de casa',
      'Carrito para feria con ruedas y estructura negra',
      'Carrito para feria terminado',
    ]),
    resumen: 'Carritos para feria con estructura metálica y madera para el centro comercial Megaplaza.',
    descripcion: [
      'Fabricamos carritos para feria para el centro comercial Megaplaza.',
      'Cada carrito combina un mueble de madera con ruedas y una estructura metálica negra en forma de casa.',
    ],
    alcance: ['Diseño del mueble', 'Estructura metálica', 'Fabricación en serie'],
  },
  {
    slug: 'edifica-caseta-de-ventas', cliente: 'Edifica', trabajo: 'Caseta de ventas inmobiliaria', cat: 'muebles', sector: 'Inmobiliario', ubicacion: 'Lima', anio: '2018', superficie: '50 m²',
    imagen: foto('edifica-caseta-de-ventas', 1),
    galeria: galeria('edifica-caseta-de-ventas', [
      'Sala de estar con sillones amarillos y muro de madera iluminado',
      'Mesa de atención con sillas de cuero en la caseta de ventas',
      'Mueble con pantalla y muro de listones iluminado',
      'Sala con mueble bajo de madera',
      'Recepción blanca de la caseta de ventas',
      'Exhibición de muestras de acabados',
    ]),
    resumen: 'Mobiliario para la caseta informativa de una promoción inmobiliaria de Edifica.',
    descripcion: [
      'Implementamos el mobiliario de la caseta informativa de una promoción inmobiliaria de Edifica, de 50 m².',
      'Recepción, mesas de atención, sala de estar, mueble para pantalla y exhibición de acabados, con muros de madera iluminados.',
    ],
    alcance: ['Recepción', 'Mesas de atención', 'Sala de estar', 'Instalación'],
  },
  {
    slug: 'sanna-oficinas-javier-prado', cliente: 'SANNA', trabajo: 'Oficinas del anexo Javier Prado', cat: 'muebles', sector: 'Salud', ubicacion: 'Javier Prado, Lima', anio: '2023', superficie: '60 m²',
    imagen: foto('sanna-oficinas-javier-prado', 1),
    galeria: galeria('sanna-oficinas-javier-prado', [
      'Estaciones de trabajo blancas con cajoneras',
      'Escritorios lineales junto a las ventanas',
      'Escritorio con tablero de vidrio y cajonera',
      'Escritorio con tablero de vidrio junto a la ventana',
    ]),
    resumen: 'Mobiliario de oficina para 60 m² en el anexo Javier Prado de SANNA.',
    descripcion: [
      'Fabricamos e instalamos el mobiliario de las oficinas SANNA sede Javier Prado, de 60 m².',
      'Estaciones de trabajo blancas, escritorios lineales y cajoneras, con divisores de vidrio.',
    ],
    alcance: ['Estaciones de trabajo', 'Cajoneras', 'Fabricación', 'Instalación'],
  },
  {
    slug: 'ghl-hoteles-oficinas', cliente: 'GHL Hoteles', trabajo: 'Diseño de oficinas', cat: 'interiores', sector: 'Corporativo', ubicacion: 'Lima', anio: '2023', superficie: '25 m²',
    imagen: foto('ghl-hoteles-oficinas', 1),
    galeria: galeria('ghl-hoteles-oficinas', [
      'Render de la oficina con estaciones de trabajo en L',
      'Render de las estaciones de trabajo junto a la ventana',
      'Render del muro con muebles altos y escritorios',
    ]),
    resumen: 'Propuesta de diseño para 25 m² de oficinas de GHL Hoteles.',
    descripcion: [
      'Desarrollamos la propuesta de diseño de oficinas para GHL Hoteles, de 25 m².',
      'Las vistas muestran estaciones de trabajo continuas en madera, muebles altos y piso de madera para aprovechar al máximo el espacio.',
    ],
    alcance: ['Diseño de interiores', 'Diseño de mobiliario', 'Vistas 3D'],
  },
  {
    slug: 'muebles-para-el-hogar', cliente: 'Clientes residenciales', trabajo: 'Muebles para el hogar y dormitorio principal', cat: 'muebles', sector: 'Residencial', ubicacion: 'Lima',
    imagen: foto('muebles-para-el-hogar', 1),
    galeria: galeria('muebles-para-el-hogar', [
      'Render de dormitorio principal con escritorio flotante y repisas iluminadas',
      'Dormitorio principal terminado con cabecera y repisas de madera',
    ]),
    resumen: 'Diseño y fabricación de dormitorios, escritorios, centros de entretenimiento y cocinas.',
    descripcion: [
      'Diseñamos y fabricamos muebles para el hogar: dormitorios, escritorios, muebles de TV, centros de entretenimiento y cocinas.',
      'En el dormitorio principal integramos la cabecera, el escritorio flotante y repisas con iluminación, del diseño en 3D a la instalación.',
    ],
    alcance: ['Diseño 3D', 'Fabricación a medida', 'Instalación'],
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
