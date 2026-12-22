import {
  getStorage,
  ref,
  uploadBytesResumable,
  getBlob,
  deleteObject,
} from 'firebase/storage'
import { app } from './config'

export const storage = getStorage(app)

export const uploadPDF = (file, onProgress) => {
  const fileName = `${crypto.randomUUID()}-${file.name.replace(/\s+/g, '_')}`
  const storageRef = ref(storage, `documents/${fileName}`)
  const task = uploadBytesResumable(storageRef, file)

  return new Promise((resolve, reject) => {
    task.on(
      'state_changed',
      snapshot => {
        const pct = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
        onProgress?.(pct)
      },
      reject,
      () => resolve({ storagePath: `documents/${fileName}` })
    )
  })
}

export const deletePDF = (storagePath) =>
  deleteObject(ref(storage, storagePath))

// Descarga el PDF con la sesión del usuario: las reglas de Storage (storage.rules)
// lo revisan en cada petición. No se guarda ningún enlace público en la ficha,
// porque las fichas se pueden leer sin cuenta.
export const getPDF = async (storagePath) => {
  const blob = await getBlob(ref(storage, storagePath))
  return URL.createObjectURL(blob)
}
