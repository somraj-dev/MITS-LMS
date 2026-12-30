import {
  Box,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { getEquipment3DConfig } from '../../data/equipment3dRegistry'
import { useTheme } from '../../context/useTheme'
import ComponentImage from '../admin/ComponentImage'
import ErrorBoundary from '../common/ErrorBoundary'

const Equipment3DCanvas = lazy(() => import('./Equipment3DCanvas'))

function isWebGLSupported() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')),
    )
  } catch {
    return false
  }
}

/**
 * Reusable interactive 3D hardware viewer for IoT components.
 * Supports 360-degree drag rotation, scroll/pinch zoom, reset camera,
 * auto-rotate toggle, fullscreen viewing, and graceful image fallback.
 */
export default function Equipment3DViewer({ component, className = '' }) {
  const containerRef = useRef(null)
  const [autoRotate, setAutoRotate] = useState(true)
  const [resetCounter, setResetCounter] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [webglAvailable] = useState(() => isWebGLSupported())

  const { theme } = useTheme()
  const canvasBg = theme === 'dark' ? '#171B22' : '#F2F4F7'
  const config = getEquipment3DConfig(component)

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === containerRef.current)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  function handleToggleFullscreen() {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement === el) {
      document.exitFullscreen?.().catch(() => {})
    } else {
      el.requestFullscreen?.().catch(() => {})
    }
  }

  function handleResetCamera() {
    setResetCounter((prev) => prev + 1)
  }

  const fallbackView = (
    <div className="flex h-full w-full flex-col items-center justify-center bg-surface-muted p-6 text-center">
      <div className="max-w-sm overflow-hidden rounded-lg border border-border bg-surface shadow-xs">
        <ComponentImage
          component={component}
          className="h-48 w-full object-cover"
        />
      </div>
      <p className="mt-3 text-xs font-medium text-muted">
        Interactive 3D view unavailable on this device. Showing reference
        component image.
      </p>
    </div>
  )

  return (
    <div
      ref={containerRef}
      className={`flex flex-col overflow-hidden rounded-lg border border-border bg-surface ${className}`}
    >
      {/* Viewer Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted px-3.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <Box className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
          <span className="truncate text-xs font-medium text-text">
            {config.glbUrl
              ? 'GLB/GLTF 3D Model'
              : config.hasDedicatedModel
                ? 'Interactive 3D Hardware Model'
                : 'Procedural Fallback Model'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            title={autoRotate ? 'Pause rotation' : 'Auto-rotate'}
            aria-label={autoRotate ? 'Pause auto rotation' : 'Start auto rotation'}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-surface px-2 py-1 text-xs font-medium text-text transition-colors hover:bg-surface-muted"
          >
            {autoRotate ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {autoRotate ? 'Pause' : 'Rotate'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetCamera}
            title="Reset camera view"
            aria-label="Reset camera view"
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-surface px-2 py-1 text-xs font-medium text-text transition-colors hover:bg-surface-muted"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen viewer'}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-surface px-2 py-1 text-xs font-medium text-text transition-colors hover:bg-surface-muted"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div
        className={`relative w-full bg-surface-muted ${
          isFullscreen ? 'flex-1' : 'h-[320px] sm:h-[380px]'
        }`}
      >
        {webglAvailable ? (
          <ErrorBoundary fallback={fallbackView}>
            <Suspense
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-surface-muted">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary" />
                  <p className="text-xs font-medium text-muted">
                    Loading 3D hardware model...
                  </p>
                </div>
              }
            >
              <Equipment3DCanvas
                modelKey={config.modelKey}
                glbUrl={config.glbUrl}
                cameraPosition={config.cameraPosition}
                cameraTarget={config.cameraTarget}
                autoRotate={autoRotate}
                resetCounter={resetCounter}
                bgColor={canvasBg}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          fallbackView
        )}
      </div>

      {/* Viewer Footer Attribution & Interaction Hint */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-muted px-3.5 py-2 text-xs text-muted">
        <span>Drag to rotate · Scroll to zoom</span>
        <span className="truncate">{config.assetSource}</span>
      </div>
    </div>
  )
}
