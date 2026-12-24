import { useState } from 'react'
import { Enlace } from './Enlace'

// El dibujo (public/escuela/escuela.svg) es fijo y sale de scripts/escena.mjs.
// Encima van las cuatro zonas: al señalar una, el resto de la escuela se apaga.
// Las esquinas usan la misma proyección que el dibujo.
const P = (x, y, z = 0) => [440 + (x - y) * 40, 170 + (x + y) * 20 - z * 40]
const trazo = (puntos) => `M${puntos.map((p) => p.join(' ')).join('L')}Z`

const EDIFICIO = trazo([
  P(0, 12), P(0, 12, 3.5), P(-0.3, 12, 3.5), P(-0.3, 12, 3.64), P(-0.3, -0.3, 3.64), P(17, -0.3, 3.64), P(17, 0, 3.5), P(17, 0), // muros
  P(17.3, -0.3), P(17.3, -0.3, -0.55), P(17.3, 12.3, -0.55), P(7.8, 12.3, -0.55), // base
  P(7.8, 13.1, -0.55), P(4.2, 13.1, -0.55), P(4.2, 13.1, -0.39), P(4.2, 12.7, -0.23), P(4.2, 12.62, -0.23), // escalones
  P(-0.3, 12.3, -0.55), P(-0.3, 12.3),
])

const ZONAS = {
  noticias: {
    forma: trazo([P(0, 12, 3.5), P(0, 7, 3.5), P(0, 7), P(8, 7), P(8, 12), P(0, 12)]),
    guia: [P(0, 9.6, 3), [46, 110]],
    letrero: { left: '2.2%', top: '7.2%' },
  },
  campus: {
    forma: trazo([P(0, 7, 3.5), P(0, 0, 3.5), P(8, 0, 3.5), P(8, 0), P(8, 7), P(0, 7)]),
    guia: [P(5.4, 0, 3.05), [716, 60]],
    letrero: { left: '55.9%', top: '2.5%' },
  },
  biblioteca: {
    forma: trazo([P(8, 0, 3.5), P(17, 0, 3.5), P(17, 0), P(17, 7.2), P(8, 7.2), P(8, 0)]),
    guia: [P(13, 0.2, 3.2), [1070, 190]],
    letrero: { right: '3%', top: '16.8%' },
  },
  orientacion: {
    forma: trazo([P(8, 7.2), P(17, 7.2), P(17, 12), P(8, 12)]),
    guia: [P(16.1, 10.75), [1080, 785]],
    letrero: { right: '1.5%', top: '84.5%' },
  },
}

export const Escuela = ({ lugares }) => {
  const [activa, setActiva] = useState(null)
  const senalar = (id) => ({
    onMouseEnter: () => setActiva(id),
    onMouseLeave: () => setActiva(null),
    onFocus: () => setActiva(id),
    onBlur: () => setActiva(null),
  })

  return (
    <div className="relative">
      <img
        src="/escuela/escuela.svg"
        width="1270"
        height="890"
        alt="Escuela vista desde arriba: vestíbulo con la gaceta en el muro, salón de clases, biblioteca y una oficina de orientación."
        className="block w-full h-auto"
      />

      <svg viewBox="-70 0 1270 890" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path d={EDIFICIO} className="escuela-luces fill-hall-dark pointer-events-none" />
        {lugares.map(({ id }) => (
          <path
            key={id}
            d={EDIFICIO + ZONAS[id].forma}
            fillRule="evenodd"
            className={`fill-hall-dark pointer-events-none transition-opacity duration-300 ease-out ${activa === id ? 'opacity-60' : 'opacity-0'}`}
          />
        ))}
        <g className="hidden md:block">
          {lugares.map(({ id }) => {
            const [[x1, y1], [x2, y2]] = ZONAS[id].guia
            return (
              <g key={id} className="stroke-[#f4e3a8] fill-[#f4e3a8]">
                <path d={`M${x1} ${y1}L${x2} ${y2}`} strokeWidth="2.2" />
                <circle cx={x1} cy={y1} r="5.5" stroke="none" />
              </g>
            )
          })}
        </g>
        {lugares.map((l) => (
          <Enlace key={l.id} a={l.a} tabIndex={-1} {...senalar(l.id)}>
            <path d={ZONAS[l.id].forma} fill="transparent" className="cursor-pointer" />
          </Enlace>
        ))}
      </svg>

      {lugares.map((l) => (
        <Enlace
          key={l.id}
          a={l.a}
          {...senalar(l.id)}
          style={ZONAS[l.id].letrero}
          className={`hidden md:block absolute rounded-md px-3.5 py-2 text-hall-navy leading-tight transition-colors duration-200 ${activa === l.id ? 'bg-hall-gold' : 'bg-[#fffaf0]'}`}
        >
          <span className="block font-serif font-bold text-lg">{l.nombre}</span>
          <span className="block text-sm">{l.lema}</span>
        </Enlace>
      ))}
    </div>
  )
}
