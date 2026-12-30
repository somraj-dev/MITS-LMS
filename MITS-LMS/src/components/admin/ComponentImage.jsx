import { useState } from 'react'
import {
  getDefaultCategoryImage,
  resolveComponentImage,
} from '../../data/componentImages'

/**
 * Renders a component image with graceful fallback if the source fails to load.
 */
function ComponentImage({ component, className = '' }) {
  const primarySrc = resolveComponentImage(component)
  const fallbackSrc = getDefaultCategoryImage(component?.category)
  const [failedSrc, setFailedSrc] = useState(null)

  const displaySrc = failedSrc === primarySrc ? fallbackSrc : primarySrc

  return (
    <img
      src={displaySrc}
      alt={component?.name ?? 'IoT Component'}
      onError={() => setFailedSrc(primarySrc)}
      className={className}
    />
  )
}

export default ComponentImage
