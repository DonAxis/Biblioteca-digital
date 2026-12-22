import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getDocument, incrementDownloads } from '../firebase/firestore'
import { PDFViewer } from '../components/PDFViewer'
import { getPDF } from '../firebase/storage'
import { SECTIONS, DOCUMENT_TYPES, LICENSES } from '../constants'

const formatSize = (bytes) => {
  if (!bytes) return ''
  const mb = bytes / (1024 * 1024)
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`
}

export const Document = () => {
  const { id }   = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser } = useAuth()
  const [doc, setDoc]           = useState(null)
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)
  const [showViewer, setShowViewer] = useState(false)
  const [pdfUrl, setPdfUrl]         = useState(null)   // copia local del PDF, solo con sesión
  const [pdfError, setPdfError]     = useState(null)
  const [pdfLoading, setPdfLoading] = useState(false)

  // Libera la copia local al salir de la página
  useEffect(() => () => { if (pdfUrl) URL.revokeObjectURL(pdfUrl) }, [pdfUrl])

  const cargarPDF = async () => {
    if (pdfUrl) return pdfUrl
    setPdfLoading(true)
    setPdfError(null)
    try {
      const url = await getPDF(doc.storagePath)
      setPdfUrl(url)
      return url
    } catch {
      setPdfError('No se pudo abrir el PDF. Revisa tu conexión o vuelve a iniciar sesión.')
      return null
    } finally {
      setPdfLoading(false)
    }
  }

  useEffect(() => {
    getDocument(id)
      .then(setDoc)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  // Si contar la descarga falla, la descarga no se pierde.
  const handleDownload = async () => {
    const url = await cargarPDF()
    if (!url) return
    const a = window.document.createElement('a')
    a.href = url
    a.download = `${doc.title}.pdf`
    a.click()
    incrementDownloads(id).catch(() => {})
  }

  const handleViewer = async () => {
    if (showViewer) return setShowViewer(false)
    if (await cargarPDF()) setShowViewer(true)
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-24" />
          <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-4">
            <div className="h-6 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
            <div className="h-24 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
        <button onClick={() => navigate(-1)} className="text-primary-700 hover:underline text-sm">
          ← Volver
        </button>
      </div>
    )
  }

  const sectionLabel  = SECTIONS.find(s => s.id === doc.section)?.label ?? doc.section
  const docTypeLabel  = DOCUMENT_TYPES.find(t => t.id === doc.docType)?.label ?? ''
  const licenseLabel  = LICENSES.find(l => l.id === doc.license)?.label ?? ''

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="text-primary-700 hover:underline text-sm mb-6 flex items-center gap-1"
      >
        ← Volver a resultados
      </button>

      {/* Metadata */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-xs font-medium text-hall-navy bg-hall-cream px-3 py-1 rounded-full border border-hall-gold/30">
            {sectionLabel}
          </span>
          {docTypeLabel && (
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {docTypeLabel}
            </span>
          )}
          <span className="text-xs text-gray-400">{doc.year}</span>
        </div>

        <h1 className="text-2xl font-serif font-bold text-gray-900 mb-2 leading-snug">
          {doc.title}
        </h1>
        <p className="text-lg text-gray-600 mb-6">{doc.author}</p>

        {doc.abstract && (
          <div className="mb-5">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Resumen</h2>
            <p className="text-gray-700 leading-relaxed text-sm">{doc.abstract}</p>
          </div>
        )}

        {doc.keywords?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Palabras clave</h2>
            <div className="flex flex-wrap gap-1.5">
              {doc.keywords.map(kw => (
                <span key={kw} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Info legal y procedencia */}
        {(licenseLabel || doc.doi || doc.source) && (
          <div className="mb-5 bg-gray-50 rounded-lg p-4 space-y-1.5">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Derechos y procedencia</h2>
            {licenseLabel && (
              <p className="text-xs text-gray-600">
                <span className="font-medium">Licencia:</span> {licenseLabel}
              </p>
            )}
            {doc.doi && (
              <p className="text-xs text-gray-600 font-mono">
                <span className="font-sans font-medium">DOI/ISBN:</span> {doc.doi}
              </p>
            )}
            {doc.source && (
              <p className="text-xs text-gray-600">
                <span className="font-medium">Fuente:</span> {doc.source}
              </p>
            )}
          </div>
        )}

        <div className="flex items-center gap-3 text-xs text-gray-400 border-t pt-4">
          {doc.fileSize && <span>📄 {formatSize(doc.fileSize)}</span>}
          <span>·</span>
          <span>⬇️ {doc.downloads ?? 0} descargas</span>
        </div>
      </div>

      {/* Acciones: leer y descargar piden una cuenta gratis */}
      {!currentUser && doc.storagePath && (
        <div className="mb-6 bg-hall-cream border border-hall-gold/40 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-700">Para leer o descargar este documento, inicia sesión. La cuenta es gratis.</p>
          <Link
            to="/login"
            state={{ from: location }}
            className="bg-primary-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-800 transition-colors"
          >
            Iniciar sesión
          </Link>
        </div>
      )}
      {currentUser && doc.storagePath && (
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleViewer}
          disabled={pdfLoading}
          className="bg-primary-700 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary-800 transition-colors flex items-center gap-2"
        >
          {showViewer ? '✕ Cerrar visor' : pdfLoading ? 'Abriendo…' : '👁 Leer en línea'}
        </button>
        <button
          onClick={handleDownload}
          disabled={pdfLoading}
          className="border border-primary-700 text-primary-700 px-5 py-2.5 rounded-lg font-medium hover:bg-primary-50 transition-colors flex items-center gap-2"
        >
          ⬇️ Descargar PDF
        </button>
      </div>
      )}

      {pdfError && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{pdfError}</div>
      )}

      {currentUser && showViewer && pdfUrl && (
        <div className="mb-8">
          <PDFViewer fileUrl={pdfUrl} />
        </div>
      )}
    </div>
  )
}
