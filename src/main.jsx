import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Antes el sitio usaba direcciones con # (digitalhall.com.mx/#/biblioteca).
// Los enlaces viejos se convierten a la dirección nueva sin #, conservando todo lo demás.
if (window.location.hash.startsWith('#/')) {
  const nueva = window.location.hash.slice(1)
  window.history.replaceState(null, '', nueva)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
