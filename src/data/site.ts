// Datos generales del sitio (SEO, contacto y redes).
// Publicado en GitHub Pages: https://ismaelsantanar.github.io/eshdei/

/** Prefijo de base de Astro (p. ej. `/eshdei/` en GitHub Pages). */
export function withBase(path = '/') {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  if (!path || path === '/') return base;
  if (path.startsWith('#') || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:') || path.startsWith('tel:')) {
    return path;
  }
  return `${base}${path.replace(/^\//, '')}`;
}

/** URL absoluta respetando el `base` del proyecto. */
export function absoluteUrl(path = '/') {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalized = path.startsWith(base) ? path : withBase(path);
  return new URL(normalized, 'https://ismaelsantanar.github.io').href;
}

export const site = {
  nombre: 'Eshdei',
  nombreCompleto: 'Eshdei · Escuela Humanista de Educación Integral',
  descripcion:
    'Escuela Eshdei en Magdalena Contreras, CDMX: Grupo Transitorio, Pre y Maternal, Preescolar y Primaria bilingües. Talleres, club e instalaciones seguras.',
  keywords: [
    'Eshdei',
    'escuela Magdalena Contreras',
    'escuela San Jerónimo Aculco',
    'preescolar bilingüe CDMX',
    'primaria bilingüe CDMX',
    'Grupo Transitorio',
    'escuela humanista',
    'educación integral',
  ],
  url: 'https://ismaelsantanar.github.io/eshdei',
  locale: 'es_MX',
  frase: 'La normalidad es un camino pavimentado: Es cómodo para caminar, pero no crecen flores en él.',
  direccion: 'Emiliano Zapata No 63, Col. San Jerónimo Aculco, Magdalena Contreras',
  direccionPostal: {
    calle: 'Emiliano Zapata No 63',
    colonia: 'Col. San Jerónimo Aculco',
    alcaldia: 'Magdalena Contreras',
    ciudad: 'Ciudad de México',
    codigoPostal: '',
    pais: 'MX',
  },
  mapa: 'https://www.google.com.mx/maps/place/Eshdei/@19.3210717,-99.2243612,18z/data=!4m5!3m4!1s0x0:0xb1213c60abf409d5!8m2!3d19.320708!4d-99.224776',
  coordenadas: { lat: 19.320708, lng: -99.224776 },
  telefonos: [
    { texto: '55 1520 - 1074', tel: '+525515201074' },
    { texto: '55 1520 - 1075', tel: '+525515201075' },
    { texto: '55 5652 - 3815', tel: '+525556523815' },
  ],
  email: 'eshdeisecr@outlook.com',
  redes: {
    facebook: 'https://www.facebook.com/eshdei.escuelahumanistadeeducacionintegral',
    youtube: 'https://www.youtube.com/channel/UCheT3NbKng08C54pZhhhGWg',
  },
  ogImage: '/og-image.jpg',
};

export const navegacion = [
  { href: '/', label: 'Inicio' },
  { href: '/modelo-educativo/', label: 'Modelo Educativo' },
  { href: '/instalaciones/', label: 'Instalaciones' },
  { href: '/club/', label: 'Club' },
  { href: '/egresados/', label: 'Egresados' },
  { href: '/promociones/', label: 'Promociones' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contacto/', label: 'Contacto' },
];
