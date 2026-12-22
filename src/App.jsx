import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Home }        from './pages/Home'
import { Browse }      from './pages/Browse'
import { Document }    from './pages/Document'
import { Login }       from './pages/Login'
import { Admin }       from './pages/Admin'
import { Orientacion } from './pages/Orientacion'
import { Biblioteca }  from './pages/Biblioteca'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/"              element={<Home />} />
              <Route path="/login"         element={<Login />} />
              <Route path="/orientacion"   element={<Orientacion />} />
              <Route path="/biblioteca"    element={<Biblioteca />} />
              {/* Buscar y ver fichas es libre; leer y descargar pide cuenta gratis (ver Document) */}
              <Route path="/browse"        element={<Browse />} />
              <Route path="/document/:id"  element={<Document />} />
              <Route path="/admin"         element={<ProtectedRoute><Admin /></ProtectedRoute>} />
              <Route path="*"              element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
