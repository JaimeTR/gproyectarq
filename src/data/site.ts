// Contenido del sitio. Editar aquí textos, proyectos y datos de contacto.
const img = (p: string) => '/' + encodeURI(p);

export const contacto = {
  whatsapp: '51924974888',
  whatsappTexto: 'Hola GProyectArq, quiero cotizar un proyecto.',
  celular: '924 974 888',
  fijo: '01 438 3531',
  correo: 'gproyectarq@gmail.com',
  direccion: 'Chorrillos, Lima, Perú',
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

export const servicios = [
  {
    id: 'interiores',
    titulo: 'Diseño de interiores',
    resumen: 'Proyectamos tus ideas de forma profesional, con experiencia en distintos usos y escalas: oficinas, retail, clínicas y vivienda.',
    puntos: ['Diseño personalizado', 'Asesoramiento profesional', 'Gestión integral del proyecto'],
    imagen: img('assets/images/Proyectos/proyecto 4.jpeg'),
  },
  {
    id: 'identidad',
    titulo: 'Identidad corporativa',
    resumen: 'Diseño e implementación de espacios de marca para centros comerciales, oficinas y clínicas: counters, letreros y fachadas.',
    puntos: ['Especialización sectorial', 'Implementación llave en mano', 'Innovación y tendencias'],
    imagen: img('assets/images/Proyectos/proyecto 5.jpeg'),
  },
  {
    id: 'muebles',
    titulo: 'Muebles a medida',
    resumen: 'Fabricación personalizada y en serie en nuestra propia fábrica, con trato directo y calidad al mejor precio.',
    puntos: ['Producción en serie o unitaria', 'Materiales y acabados actuales', 'Instalación profesional'],
    imagen: img('assets/images/Proyectos/proyecto 1.jpg'),
  },
];

export type Categoria = 'interiores' | 'identidad' | 'muebles';
export const categorias: Record<Categoria, string> = {
  interiores: 'Diseño de interiores',
  identidad: 'Identidad corporativa',
  muebles: 'Muebles a medida',
};

export const proyectos: { cliente: string; trabajo: string; cat: Categoria; imagen: string }[] = [
  { cliente: 'Grupo Mathiesen', trabajo: 'Mobiliario de oficinas', cat: 'muebles', imagen: img('assets/images/Proyectos/proyecto 1.jpg') },
  { cliente: 'SANNA', trabajo: 'Counter de ingreso', cat: 'identidad', imagen: img('assets/images/Proyectos/proyecto 7.JPG') },
  { cliente: 'Plaza San Miguel', trabajo: 'Zona de descanso', cat: 'interiores', imagen: img('assets/images/Proyectos/proyecto 4.jpeg') },
  { cliente: 'Crisol Tacna', trabajo: 'Mobiliario de tienda', cat: 'muebles', imagen: img('assets/images/Proyectos/proyecto 2.jpg') },
  { cliente: 'JNE', trabajo: 'Zona de ingreso', cat: 'interiores', imagen: img('assets/images/Proyectos/proyecto 3.jpg') },
  { cliente: 'FIL Lima 2023', trabajo: 'Stands de feria', cat: 'muebles', imagen: img('assets/images/Proyectos/proyecto 8.jpeg') },
  { cliente: 'Plaza San Miguel', trabajo: 'Logo de portada', cat: 'identidad', imagen: img('assets/images/Proyectos/proyecto 5.jpeg') },
  { cliente: 'SANNA', trabajo: 'Counter de informes', cat: 'identidad', imagen: img('assets/images/Proyectos/proyecto 9.jpg') },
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
