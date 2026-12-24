// Cambios de página desde la portada: la cámara se acerca al lugar elegido y termina en negro.
// Sin imagen de la escuela a la vista (menú, textos), solo se oscurece.
import { CAMPUS } from './lugares'

// Opción preparada, sin usar: entrar al salón de Campus sin pasar por negro. Necesita que Campus publique
// su entrada.js (cursitos/administracion/PARA-CAMPUS-transicion.md); entonces se pone en true.
const CAMPUS_LISTO = false
export const SIN_NEGRO = CAMPUS_LISTO || import.meta.env.VITE_TRANSICION === '1'

const ESCUELA = { x: -70, y: 0, w: 1270, h: 890 } // el viewBox del dibujo

// cuadro: centro y tamaño de lo que llena la pantalla al final. tarjeta: esquina y ancho de su recorte (scripts/recortes.py).
const ZONAS = {
  campus: { cuadro: [470, 232, 360, 225], tarjeta: [350, 90, 400] },
  orientacion: { cuadro: [690, 640, 300, 188], tarjeta: [500, 535, 390] },
  noticias: { cuadro: [66, 290, 190, 119], tarjeta: [-62, 215, 330] },
  biblioteca: { cuadro: [915, 365, 300, 188], tarjeta: [735, 215, 400] },
}

let capa = null
const listas = new Set()

const quitar = () => {
  capa?.remove()
  capa = null
}

const agregar = (padre, css) => {
  const d = document.createElement('div')
  d.style.cssText = `position:absolute;inset:0;${css}`
  padre.append(d)
  return d
}

// Al acercar el cursor o el dedo se va descargando la página siguiente.
export const preparar = (a) => {
  if (a.startsWith('/') || listas.has(a)) return
  listas.add(a)
  const pista = document.createElement('link')
  pista.rel = 'prefetch'
  pista.href = a
  document.head.append(pista)
}

// `imagen`: la escuela, o la foto de la tarjeta si `tarjeta` es true. `navegar`: para las páginas de este mismo sitio.
export const salir = (e, a, { zona, imagen, tarjeta = false, navegar }) => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (a === window.location.pathname) return
  e.preventDefault()
  if (capa) return

  const directo = SIN_NEGRO && zona === 'campus' && imagen
  const destino = directo ? `${CAMPUS}/?entrada` : a
  const tiempo = imagen ? 850 : 300
  const vuelo = { duration: tiempo, easing: 'cubic-bezier(.6,0,.25,1)', fill: 'both' }

  capa = document.createElement('div')
  capa.style.cssText = 'position:fixed;inset:0;z-index:50;overflow:hidden'
  document.body.append(capa)

  if (imagen) {
    const r = imagen.getBoundingClientRect()
    const [cx, cy, cw, ch] = ZONAS[zona].cuadro
    const [ox, oy, ow] = tarjeta ? ZONAS[zona].tarjeta : [ESCUELA.x, ESCUELA.y, ESCUELA.w]
    const u = r.width / ow // px por unidad del dibujo, ahora
    const k = Math.max(innerWidth / cw, innerHeight / ch) // y al final
    const izq = innerWidth / 2 - (cx - ESCUELA.x) * k
    const arr = innerHeight / 2 - (cy - ESCUELA.y) * k
    const x = r.left + (ESCUELA.x - ox) * u - izq
    const y = r.top + (ESCUELA.y - oy) * u - arr

    const fondo = agregar(capa, 'background:#131d36')
    if (tarjeta) {
      capa.animate({ clipPath: [`inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`, 'inset(0px)'] }, vuelo)
    } else {
      fondo.animate([{ opacity: 0 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }], vuelo)
    }
    const dibujo = new Image()
    dibujo.alt = ''
    dibujo.src = '/escuela/escuela.svg'
    // Tiene ya su tamaño final y empieza reducido: así se ve nítido todo el camino.
    dibujo.style.cssText = `position:absolute;max-width:none;transform-origin:0 0;left:${izq}px;top:${arr}px;width:${ESCUELA.w * k}px;height:${ESCUELA.h * k}px`
    capa.append(dibujo)
    dibujo.animate({ transform: [`translate(${x}px,${y}px) scale(${u / k})`, 'none'] }, vuelo)
  }

  const negro = agregar(capa, 'background:#000;opacity:0')
  const final = directo
    ? negro.animate({ opacity: [0, 0] }, { duration: tiempo })
    : negro.animate({ opacity: [0, 1] }, { duration: imagen ? 400 : tiempo, delay: imagen ? tiempo - 400 : 0, easing: 'ease-in', fill: 'both' })

  final.finished.then(() => {
    if (!destino.startsWith('/')) return window.location.assign(destino)
    navegar(destino)
    window.scrollTo(0, 0)
    capa?.animate({ opacity: [1, 0] }, { duration: 350, delay: 60, easing: 'ease-out', fill: 'both' }).finished.then(quitar)
  })
}

// Al volver con "atrás", la portada aparece normal.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) quitar()
})
