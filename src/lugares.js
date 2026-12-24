// Los lugares de la escuela: lo usan la portada, el menú y el pie.
export const CAMPUS = 'https://campus.digitalhall.com.mx'

export const LUGARES = [
  {
    id: 'campus',
    nombre: 'Campus',
    lema: 'Cursos en línea',
    descripcion: 'Cursos en línea con video, ejercicios y certificado HALL.',
    accion: 'Ver los cursos',
    a: `${CAMPUS}/`,
    accionA: `${CAMPUS}/cursos`, // el botón de texto va directo a la lista
  },
  {
    id: 'orientacion',
    nombre: 'Orientación',
    lema: '¿Qué curso tomar?',
    descripcion: 'Haz un ejercicio breve y descubre qué curso te conviene tomar.',
    accion: 'Hacer el ejercicio',
    a: `${CAMPUS}/#que-curso`,
  },
  {
    id: 'noticias',
    nombre: 'Noticias',
    lema: 'La gaceta de HALL',
    descripcion: 'La gaceta de HALL: avisos, artículos y actualidad.',
    accion: 'Leer la gaceta',
    a: 'https://gaceta.ilbcontrol.mx/',
  },
  {
    id: 'biblioteca',
    nombre: 'Biblioteca',
    lema: 'Consulta e investiga',
    descripcion: 'Artículos, tesis y revistas para consultar e investigar.',
    accion: 'Entrar a la biblioteca',
    a: '/biblioteca',
  },
]

// En el menú, Orientación no aparece: es parte de Campus.
export const MENU = [
  { nombre: 'Campus', a: `${CAMPUS}/` },
  { nombre: 'Noticias', a: 'https://gaceta.ilbcontrol.mx/' },
  { nombre: 'Biblioteca', a: '/biblioteca' },
]

export const PRIVACIDAD = `${CAMPUS}/privacidad`
