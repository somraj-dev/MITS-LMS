import { ImagePlus, RotateCcw, Upload } from 'lucide-react'
import { useState } from 'react'
import { IOT_CATEGORIES } from '../../data/adminNavigation'
import { resolveComponentImage } from '../../data/componentImages'
import { processComponentImageFile } from '../../utils/imageUpload'
import ModalDialog from './ModalDialog'

function ComponentFormFields({ initialComponent, onClose, onSave }) {
  const isEdit = Boolean(initialComponent)

  const [name, setName] = useState(initialComponent?.name ?? '')
  const [sku, setSku] = useState(initialComponent?.sku ?? '')
  const [category, setCategory] = useState(
    initialComponent?.category ?? IOT_CATEGORIES[0].id,
  )
  const [image, setImage] = useState(initialComponent?.image ?? '')
  const [description, setDescription] = useState(
    initialComponent?.description ?? '',
  )
  const [specifications, setSpecifications] = useState(
    initialComponent?.specifications ?? '',
  )
  const [workingPrinciple, setWorkingPrinciple] = useState(
    initialComponent?.workingPrinciple ?? '',
  )
  const [applications, setApplications] = useState(
    initialComponent?.applications ?? '',
  )
  const [totalQty, setTotalQty] = useState(
    String(initialComponent?.totalQty ?? 20),
  )
  const [damagedQty, setDamagedQty] = useState(
    String(initialComponent?.damagedQty ?? 0),
  )
  const [minThreshold, setMinThreshold] = useState(
    String(initialComponent?.minThreshold ?? 5),
  )
  const [imageError, setImageError] = useState('')
  const [isProcessingImage, setIsProcessingImage] = useState(false)
  const [error, setError] = useState('')

  const borrowedQty = initialComponent?.borrowedQty ?? 0
  const parsedTotal = Number(totalQty)
  const parsedDamaged = Number(damagedQty)
  const previewAvailable =
    Number.isFinite(parsedTotal) && Number.isFinite(parsedDamaged)
      ? parsedTotal - borrowedQty - parsedDamaged
      : 0

  const previewSrc = resolveComponentImage({
    sku: sku || initialComponent?.sku,
    category,
    image,
  })

  async function handleImageChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setImageError('')
    setIsProcessingImage(true)
    const result = await processComponentImageFile(file)
    setIsProcessingImage(false)

    if (!result.ok) {
      setImageError(result.error)
      return
    }

    setImage(result.dataUrl)
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!name.trim()) {
      setError('Component name is required.')
      return
    }

    const result = onSave({
      sku,
      name,
      category,
      image,
      description:
        description.trim() || `${name.trim()} for IoT Department practicals.`,
      specifications: specifications.trim(),
      workingPrinciple: workingPrinciple.trim(),
      applications: applications.trim(),
      totalQty: Number(totalQty),
      damagedQty: Number(damagedQty),
      minThreshold: Number(minThreshold),
    })

    if (!result.ok) {
      setError(result.error)
      return
    }

    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label
            htmlFor="cmp-name"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Component Name *
          </label>
          <input
            id="cmp-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
            placeholder="e.g. BMP280 Barometric Pressure Sensor"
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="cmp-category"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Component Category *
          </label>
          <select
            id="cmp-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          >
            {IOT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Component Image Upload & Live Preview */}
      <div className="rounded-xl border border-border bg-surface-muted p-3.5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="h-24 w-36 shrink-0 overflow-hidden rounded-lg border border-border bg-slate-900">
            <img
              src={previewSrc}
              alt={name || 'Component preview'}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <p className="text-xs font-semibold tracking-wider text-text uppercase">
                Component Image Upload
              </p>
              <p className="text-xs text-muted">
                Upload PNG, JPG, WEBP, GIF, or SVG (max 5 MB). Stored locally in
                your browser as a persistent preview.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="cmp-image-upload"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 py-1.5 text-xs font-semibold text-text hover:bg-surface-muted"
              >
                {image ? (
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {isProcessingImage
                    ? 'Processing...'
                    : image
                      ? 'Replace Image'
                      : 'Upload Image'}
                </span>
              </label>
              <input
                id="cmp-image-upload"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                onChange={handleImageChange}
                className="sr-only"
              />

              {image && (
                <button
                  type="button"
                  onClick={() => {
                    setImage('')
                    setImageError('')
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted hover:bg-surface-muted"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Use Default Image</span>
                </button>
              )}
            </div>

            {imageError && (
              <p role="alert" className="text-xs font-medium text-rose-600">
                {imageError}
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor="cmp-description"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Component Description
        </label>
        <textarea
          id="cmp-description"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short overview of the component and what it measures or controls..."
          className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
      </div>

      <div>
        <label
          htmlFor="cmp-specifications"
          className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
        >
          Technical Specifications
        </label>
        <textarea
          id="cmp-specifications"
          rows={2}
          value={specifications}
          onChange={(e) => setSpecifications(e.target.value)}
          placeholder="Operating voltage, current, range, pinout, communication interface..."
          className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cmp-principle"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Working Principle
          </label>
          <textarea
            id="cmp-principle"
            rows={2}
            value={workingPrinciple}
            onChange={(e) => setWorkingPrinciple(e.target.value)}
            placeholder="How the component operates physically or electronically..."
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="cmp-applications"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Applications
          </label>
          <textarea
            id="cmp-applications"
            rows={2}
            value={applications}
            onChange={(e) => setApplications(e.target.value)}
            placeholder="Real-world IoT systems, lab experiments, and project uses..."
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div>
          <label
            htmlFor="cmp-total"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Total Quantity *
          </label>
          <input
            id="cmp-total"
            type="number"
            min={borrowedQty}
            step="1"
            value={totalQty}
            onChange={(e) => {
              setTotalQty(e.target.value)
              if (error) setError('')
            }}
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="cmp-damaged"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Damaged Qty
          </label>
          <input
            id="cmp-damaged"
            type="number"
            min="0"
            step="1"
            value={damagedQty}
            onChange={(e) => {
              setDamagedQty(e.target.value)
              if (error) setError('')
            }}
            required
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="cmp-threshold"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Low-Stock Alert
          </label>
          <input
            id="cmp-threshold"
            type="number"
            min="0"
            step="1"
            value={minThreshold}
            onChange={(e) => setMinThreshold(e.target.value)}
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>

        <div>
          <label
            htmlFor="cmp-sku"
            className="mb-1 block text-xs font-semibold tracking-wider text-muted uppercase"
          >
            Part Code
          </label>
          <input
            id="cmp-sku"
            type="text"
            value={sku}
            onChange={(e) => {
              setSku(e.target.value)
              if (error) setError('')
            }}
            placeholder="Auto if blank"
            className="w-full rounded-lg border border-border-strong px-3 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface-muted px-3.5 py-2.5 text-xs text-text">
        <span>
          Formula: <strong>Available = Total - Borrowed - Damaged</strong>
        </span>
        <span className="ml-2 font-semibold text-text tabular-nums">
          (Borrowed: {borrowedQty} · Calculated Available:{' '}
          <span
            className={
              previewAvailable < 0 ? 'text-rose-600' : 'text-emerald-700'
            }
          >
            {previewAvailable}
          </span>
          )
        </span>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
        >
          {error}
        </p>
      )}

      <div className="flex items-center justify-end gap-2.5 border-t border-border pt-4">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-text hover:bg-surface-muted"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isProcessingImage}
          className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary hover:bg-primary-hover disabled:opacity-60"
        >
          {isEdit ? 'Save Component' : 'Add Component'}
        </button>
      </div>
    </form>
  )
}

/**
 * Modal for Admin & Faculty to add or edit IoT components with image upload.
 */
function ComponentFormModal({ isOpen, initialComponent, onClose, onSave }) {
  const isEdit = Boolean(initialComponent)

  return (
    <ModalDialog
      isOpen={isOpen}
      maxWidthClass="max-w-2xl"
      title={isEdit ? 'Edit IoT Component' : 'Add New IoT Component'}
      subtitle={
        isEdit
          ? 'Update component details, replace image, or adjust inventory quantities'
          : 'Register a new component in the IoT Department catalog'
      }
      onClose={onClose}
    >
      {isOpen && (
        <ComponentFormFields
          key={initialComponent?.id ?? 'new-cmp'}
          initialComponent={initialComponent}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </ModalDialog>
  )
}

export default ComponentFormModal
