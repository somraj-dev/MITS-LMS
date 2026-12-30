const ALLOWED_IMAGE_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'image/svg+xml',
])

const MAX_RAW_FILE_BYTES = 5 * 1024 * 1024
const MAX_DIMENSION = 900

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('Failed to read image file.'))
    reader.readAsDataURL(file)
  })
}

function optimizeRasterDataUrl(dataUrl, mimeType) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const { width, height } = img
      if (!width || !height) {
        resolve(dataUrl)
        return
      }

      const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height))
      const targetWidth = Math.round(width * scale)
      const targetHeight = Math.round(height * scale)

      if (scale === 1 && dataUrl.length < 350_000) {
        resolve(dataUrl)
        return
      }

      const canvas = document.createElement('canvas')
      canvas.width = targetWidth
      canvas.height = targetHeight
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve(dataUrl)
        return
      }
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

      const outputType = mimeType === 'image/png' ? 'image/png' : 'image/jpeg'
      const compressed = canvas.toDataURL(outputType, 0.84)
      resolve(compressed.length < dataUrl.length ? compressed : dataUrl)
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}

/**
 * Validates an uploaded image file and converts it into a persistent Data URL
 * (never a temporary blob URL) safe for browser storage across page refreshes.
 */
export async function processComponentImageFile(file) {
  if (!file) {
    return { ok: false, error: 'No image file selected.' }
  }

  const mimeType = (file.type || '').toLowerCase()
  if (!ALLOWED_IMAGE_TYPES.has(mimeType)) {
    return {
      ok: false,
      error:
        'Unsupported file type. Please upload a PNG, JPG, WEBP, GIF, or SVG image.',
    }
  }

  if (file.size > MAX_RAW_FILE_BYTES) {
    return {
      ok: false,
      error: 'Image file is too large. Maximum allowed size is 5 MB.',
    }
  }

  try {
    const rawDataUrl = await readFileAsDataUrl(file)
    if (mimeType === 'image/svg+xml' || mimeType === 'image/gif') {
      return { ok: true, dataUrl: rawDataUrl }
    }
    const optimized = await optimizeRasterDataUrl(rawDataUrl, mimeType)
    return { ok: true, dataUrl: optimized }
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'Unable to process the selected image.',
    }
  }
}
