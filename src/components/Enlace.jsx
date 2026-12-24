import { Link, useNavigate } from 'react-router-dom'
import { preparar, salir } from '../transicion'

// Un enlace a cualquier parte: rutas propias ("/biblioteca") o sitios de afuera ("https://…").
// Con `salida` cambia de página con el acercamiento: { zona, imagen, tarjeta }. `salida={{}}` solo oscurece.
export const Enlace = ({ a, salida, children, ...props }) => {
  const navegar = useNavigate()
  const eventos = salida && {
    onClick: (e) => salir(e, a, { ...salida, imagen: salida.imagen?.(e), navegar }),
    onPointerEnter: () => preparar(a),
  }
  if (a.startsWith('/')) return <Link to={a} {...eventos} {...props}>{children}</Link>
  return <a href={a} {...eventos} {...props}>{children}</a>
}
