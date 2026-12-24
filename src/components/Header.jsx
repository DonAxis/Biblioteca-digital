import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { logout } from '../firebase/auth'
import { MENU } from '../lugares'
import { Enlace } from './Enlace'
import { Marca } from './Marca'

const claseEnlace = 'block py-3 md:py-2 text-hall-cream hover:text-hall-gold transition-colors'
const claseBoton = 'inline-block rounded bg-hall-gold text-hall-dark font-semibold px-[18px] py-2.5 hover:bg-[#d8b95c] transition-colors'

export const Header = () => {
  const { currentUser, isAdmin } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [abierto, setAbierto] = useState(false)

  useEffect(() => setAbierto(false), [pathname])

  const salir = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="font-inter bg-hall-noche text-hall-cream">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:px-16 py-4 flex flex-wrap items-center justify-between gap-x-6">
        <Link to="/" aria-label="HALL, inicio"><Marca /></Link>

        <div className="flex items-center gap-2 md:order-last">
          {currentUser ? (
            <button onClick={salir} className="rounded border border-hall-cream/40 px-4 py-2.5 hover:border-hall-gold hover:text-hall-gold transition-colors">
              Salir
            </button>
          ) : (
            <Link to="/login" className={claseBoton}>Entrar</Link>
          )}
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden p-2.5 -mr-2.5"
          >
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={abierto ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18'} />
            </svg>
          </button>
        </div>

        <nav id="menu" aria-label="Principal" className={`${abierto ? 'block' : 'hidden'} md:block basis-full md:basis-auto md:ml-auto pt-3 md:pt-0`}>
          <ul className="md:flex md:items-center md:gap-8">
            {MENU.map((m) => (
              <li key={m.nombre}><Enlace a={m.a} salida={{}} className={claseEnlace}>{m.nombre}</Enlace></li>
            ))}
            {isAdmin && <li><Link to="/admin" className={claseEnlace}>Admin</Link></li>}
            {currentUser && (
              <li className="py-3 md:py-2 text-sm text-hall-cream/75 max-w-[180px] truncate" title={currentUser.email}>{currentUser.email}</li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
