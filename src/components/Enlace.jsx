import { Link } from 'react-router-dom'

// Un enlace a cualquier parte: rutas propias ("/biblioteca") o sitios de afuera ("https://…").
// La gaceta vive en otro dominio, así que se abre en otra pestaña.
export const Enlace = ({ a, children, ...props }) => {
  if (a.startsWith('/')) return <Link to={a} {...props}>{children}</Link>
  const otroSitio = !a.includes('digitalhall.com.mx')
  return (
    <a href={a} {...(otroSitio && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
      {children}
    </a>
  )
}
