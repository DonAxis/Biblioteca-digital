import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Enlace } from '../components/Enlace'
import { Escuela } from '../components/Escuela'
import { SECTIONS } from '../constants'
import { LUGARES } from '../lugares'

const porId = Object.fromEntries(LUGARES.map((l) => [l.id, l]))
const ancho = 'max-w-[1440px] mx-auto px-5 md:px-10 xl:px-16'
const subrayado = 'inline-block font-semibold border-b-2 border-hall-gold pb-0.5 hover:border-hall-navy transition-colors'

const Tarjeta = ({ l }) => (
  <Enlace
    a={l.a}
    salida={{ zona: l.id, tarjeta: true, imagen: (e) => e.currentTarget.querySelector('img') }}
    className="block rounded-[10px] overflow-hidden bg-hall-cream text-hall-navy"
  >
    <img src={`/escuela/${l.id}.webp`} width="760" height="365" alt="" loading="lazy" className="block w-full h-auto" />
    <span className="block px-[18px] pt-4 pb-[18px]">
      <span role="heading" aria-level="2" className="block font-serif font-bold text-2xl">{l.nombre}</span>
      <span className="block mt-1 mb-3.5">{l.descripcion}</span>
      <span className="block rounded bg-hall-navy text-white font-semibold text-center py-3.5">{l.accion}</span>
    </span>
  </Enlace>
)

const Seccion = ({ l, children }) => (
  <div>
    <h2 className="font-serif font-bold text-[2.125rem] leading-tight">{l.nombre}</h2>
    <p className="mt-2.5 mb-5">{l.descripcion}</p>
    <Enlace a={l.accionA ?? l.a} salida={{}} className={subrayado}>{l.accion}</Enlace>
    {children}
  </div>
)

const Buscador = () => {
  const navigate = useNavigate()
  const [texto, setTexto] = useState('')
  const buscar = (e) => {
    e.preventDefault()
    const q = texto.trim()
    navigate(q ? `/browse?q=${encodeURIComponent(q)}` : '/browse')
  }
  return (
    <form onSubmit={buscar} role="search" className="flex">
      <input
        type="search"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        aria-label="Buscar en la biblioteca"
        placeholder="Tema, autor o título"
        className="flex-1 min-w-0 rounded-l border border-r-0 border-[#94896f] bg-white px-4 py-3.5 text-hall-navy placeholder:text-[#5a6172]"
      />
      <button type="submit" className="rounded-r bg-hall-navy text-white font-semibold px-5 md:px-6 hover:bg-[#263c66] transition-colors">Buscar</button>
    </form>
  )
}

export const Home = () => (
  <div className="font-inter text-[1.0625rem] leading-relaxed text-hall-navy bg-hall-noche">
    <section className="portada-noche overflow-hidden">
      <div className="max-w-[1440px] mx-auto xl:grid xl:grid-cols-[minmax(0,372px)_minmax(0,1fr)] xl:items-center md:pb-8 xl:pb-6">
        <div className="relative z-10 text-hall-cream px-5 md:px-10 xl:pl-16 xl:pr-0 pt-5 md:pt-10 xl:pt-0">
          <h1 className="font-serif font-bold leading-[1.1] text-[2.375rem] md:text-[3.25rem] xl:text-[3.5rem] text-balance">Tu sala de estudio digital</h1>
          <p className="mt-3 xl:mt-5 md:text-lg text-[#d5d9e4] max-w-[34rem]">Cursos en línea, noticias y documentos académicos en un mismo lugar.</p>
        </div>
        <Escuela lugares={LUGARES} />
      </div>
    </section>

    <section aria-label="Lugares de HALL" className="md:hidden px-5 pt-3 pb-9 grid gap-4">
      {LUGARES.map((l) => <Tarjeta key={l.id} l={l} />)}
    </section>

    <section aria-label="Lugares de HALL" className="hidden md:block bg-hall-cream">
      <div className={`${ancho} py-16 grid grid-cols-[1.25fr_1fr_1fr] gap-10 xl:gap-14`}>
        <Seccion l={porId.campus}>
          <p className="mt-6 pt-4 border-t border-[#d3c6a8]">
            <strong className="font-semibold">Orientación.</strong> {porId.orientacion.descripcion}{' '}
            <Enlace a={porId.orientacion.a} salida={{}} className={subrayado}>{porId.orientacion.accion}</Enlace>
          </p>
        </Seccion>
        <Seccion l={porId.noticias} />
        <Seccion l={porId.biblioteca} />
      </div>
    </section>

    <section className="bg-white">
      <div className={`${ancho} py-10 md:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-[72px]`}>
        <div>
          <h2 className="font-serif font-bold text-[1.75rem] md:text-[2.125rem] leading-tight">Consulta el acervo</h2>
          <p className="mt-2.5 mb-5">Buscar es libre. Para leer el PDF, crea tu cuenta gratis.</p>
          <Buscador />
        </div>
        <ul className="sm:columns-2 gap-10">
          {SECTIONS.map((s) => (
            <li key={s.id} className="break-inside-avoid border-b border-[#d9d4c7]">
              <Link to={`/browse?section=${s.id}`} className="block py-3 hover:bg-hall-cream transition-colors">{s.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </div>
)
