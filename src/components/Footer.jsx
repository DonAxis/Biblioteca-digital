import { MENU, PRIVACIDAD } from '../lugares'
import { Enlace } from './Enlace'

export const Footer = () => (
  <footer className="font-inter bg-hall-noche text-[#c3c9d8] mt-auto">
    <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:px-16 py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
      <div>
        <p className="font-serif font-bold text-2xl tracking-wider text-[#d8b95c]">HALL</p>
        <p className="text-sm mt-1">© {new Date().getFullYear()} HALL. Todos los derechos reservados.</p>
      </div>
      <ul className="flex flex-wrap gap-x-7">
        {[...MENU, { nombre: 'Aviso de privacidad', a: PRIVACIDAD }].map((m) => (
          <li key={m.nombre}><Enlace a={m.a} className="block py-2 hover:text-hall-gold transition-colors">{m.nombre}</Enlace></li>
        ))}
      </ul>
    </div>
  </footer>
)
