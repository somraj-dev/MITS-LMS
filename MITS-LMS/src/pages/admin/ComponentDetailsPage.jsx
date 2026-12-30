import {
  AlertTriangle,
  ArrowLeft,
  Box,
  CheckCircle2,
  Image as ImageIcon,
  Pencil,
  Send,
  Trash2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BorrowRequestModal from '../../components/admin/BorrowRequestModal'
import ComponentFormModal from '../../components/admin/ComponentFormModal'
import ComponentImage from '../../components/admin/ComponentImage'
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal'
import StatusBadge from '../../components/admin/StatusBadge'
import EmptyState from '../../components/common/EmptyState'
import Equipment3DViewer from '../../components/equipment3d/Equipment3DViewer'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { getEquipment3DConfig } from '../../data/equipment3dRegistry'

function parseSpecifications(specString) {
  if (!specString || !specString.trim()) return []
  return specString
    .split('|')
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const idx = entry.indexOf(':')
      if (idx === -1) return { key: 'Parameter', value: entry }
      return {
        key: entry.slice(0, idx).trim(),
        value: entry.slice(idx + 1).trim() || 'Not provided',
      }
    })
}

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'specs', label: 'Technical Specifications' },
  { id: 'history', label: 'Borrowing History' },
  { id: 'safety', label: 'Safety & Handling' },
]

/**
 * Equipment Detail Page featuring interactive 3D hardware visualization,
 * structured technical specifications, live inventory metrics, and borrowing history.
 */
function ComponentDetailsPage() {
  const { componentId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    components,
    borrowingRecords,
    updateComponent,
    getDeleteSafety,
    deleteComponent,
    submitBorrowRequest,
  } = useAdminData()

  const role = user?.role ?? 'student'
  const baseComponentsPath = `/${role}/components`
  const canEdit = role === 'admin' || role === 'faculty'
  const canDelete = role === 'admin'
  const isStudent = role === 'student'
  const actorLabel = user ? `${user.name} (${user.id})` : 'IoT Dept ERP'

  const [mediaMode, setMediaMode] = useState('3d')
  const [activeTab, setActiveTab] = useState('overview')
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [borrowModalOpen, setBorrowModalOpen] = useState(false)
  const [notice, setNotice] = useState('')
  const [errorBanner, setErrorBanner] = useState('')

  const component = components.find((c) => c.id === componentId)

  const specRows = useMemo(
    () => parseSpecifications(component?.specifications),
    [component?.specifications],
  )

  const componentHistory = useMemo(() => {
    if (!component) return []
    return borrowingRecords.filter((rec) => rec.componentId === component.id)
  }, [borrowingRecords, component])

  if (!component) {
    return (
      <div className="mx-auto max-w-2xl">
        <EmptyState
          title="Equipment Not Found"
          description="The requested IoT component record could not be found or was removed from inventory."
          action={
            <Link
              to={baseComponentsPath}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-on-primary hover:bg-primary-hover"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Back to Equipment Catalog</span>
            </Link>
          }
        />
      </div>
    )
  }

  const deleteSafety = getDeleteSafety(component.id)
  const modelConfig = getEquipment3DConfig(component)

  function handleSaveEdit(values) {
    const res = updateComponent(component.id, { ...values, actor: actorLabel })
    if (res.ok) {
      setNotice('Component details and inventory updated.')
      setErrorBanner('')
    }
    return res
  }

  function handleConfirmDelete() {
    const res = deleteComponent(component.id, actorLabel)
    setDeleteModalOpen(false)
    if (!res.ok) {
      setErrorBanner(res.error)
      return
    }
    navigate(baseComponentsPath, { replace: true })
  }

  function handleSubmitBorrow(payload) {
    const res = submitBorrowRequest(payload)
    if (res.ok) {
      setNotice(
        `Borrowing request ${res.request.id} submitted for ${res.request.componentName} (Qty: ${res.request.quantity}).`,
      )
      setErrorBanner('')
    }
    return res
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`${baseComponentsPath}?category=${encodeURIComponent(
            component.category,
          )}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text hover:bg-surface-muted"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to {component.category}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {canEdit && (
            <button
              type="button"
              onClick={() => setEditModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text hover:bg-surface-muted"
            >
              <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Edit Equipment</span>
            </button>
          )}

          {canDelete && (
            <button
              type="button"
              onClick={() => {
                if (!deleteSafety.canDelete) {
                  setErrorBanner(deleteSafety.reason)
                  return
                }
                setErrorBanner('')
                setDeleteModalOpen(true)
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-danger-border bg-danger-bg px-3 py-1.5 text-xs font-medium text-danger hover:opacity-85"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Delete</span>
            </button>
          )}

          {isStudent && (
            <button
              type="button"
              disabled={component.availableQty <= 0}
              onClick={() => setBorrowModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-1.5 text-xs font-medium text-on-primary hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-border disabled:text-muted"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Request Equipment</span>
            </button>
          )}
        </div>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-md border border-success-border bg-success-bg px-4 py-2.5 text-xs font-medium text-success"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{notice}</span>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-md border border-danger-border bg-danger-bg px-4 py-2.5 text-xs font-medium text-danger"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{errorBanner}</span>
        </div>
      )}

      {/* Main Split View: 3D Viewer (Left) + Hardware Metadata & Stock (Right) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex rounded-md border border-border-strong bg-surface p-0.5">
              <button
                type="button"
                onClick={() => setMediaMode('3d')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  mediaMode === '3d'
                    ? 'bg-primary text-on-primary'
                    : 'text-muted hover:text-text'
                }`}
              >
                <Box className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>3D Hardware View</span>
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('image')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  mediaMode === 'image'
                    ? 'bg-primary text-on-primary'
                    : 'text-muted hover:text-text'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Reference Image</span>
              </button>
            </div>

            <span className="hidden text-xs text-muted sm:inline">
              {modelConfig.hasDedicatedModel
                ? 'Dedicated hardware assembly'
                : 'Generic fallback model'}
            </span>
          </div>

          {mediaMode === '3d' ? (
            <Equipment3DViewer component={component} />
          ) : (
            <div className="overflow-hidden rounded-lg border border-border bg-surface-muted">
              <div className="aspect-[16/10] w-full">
                <ComponentImage
                  component={component}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-border bg-surface-muted px-4 py-2 text-xs text-muted">
                Reference illustration for {component.name} ({component.sku})
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded border border-border bg-surface-muted px-2 py-0.5 text-xs font-medium text-secondary">
                {component.category}
              </span>
              <span className="rounded border border-border bg-surface-muted px-2 py-0.5 font-mono text-xs text-muted">
                {component.sku}
              </span>
              <StatusBadge status={component.status} />
            </div>

            <h2 className="mt-3 text-xl font-semibold tracking-tight text-text sm:text-2xl">
              {component.name}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {component.description || 'Not provided.'}
            </p>

            {/* Structured Inventory Breakdown */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-md border border-border bg-surface-muted p-3">
                <p className="text-xs text-muted">Total Quantity</p>
                <p className="mt-0.5 text-xl font-semibold text-text tabular-nums">
                  {component.totalQty}
                </p>
              </div>
              <div className="rounded-md border border-success-border bg-success-bg p-3">
                <p className="text-xs text-success">Available</p>
                <p className="mt-0.5 text-xl font-semibold text-success tabular-nums">
                  {component.availableQty}
                </p>
              </div>
              <div className="rounded-md border border-info-border bg-info-bg p-3">
                <p className="text-xs text-info">Borrowed</p>
                <p className="mt-0.5 text-xl font-semibold text-info tabular-nums">
                  {component.borrowedQty}
                </p>
              </div>
              <div className="rounded-md border border-warning-border bg-warning-bg p-3">
                <p className="text-xs text-warning">Damaged</p>
                <p className="mt-0.5 text-xl font-semibold text-warning tabular-nums">
                  {component.damagedQty}
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-6 divide-y divide-border border-t border-border text-xs">
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Department</dt>
              <dd className="font-medium text-text">
                Internet of Things (IoT)
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Last Audited</dt>
              <dd className="font-medium text-text tabular-nums">
                {component.lastAudited || 'Not provided'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">3D Model Asset</dt>
              <dd className="font-medium text-text">
                {modelConfig.glbUrl ? 'GLB/GLTF' : 'Procedural Fallback'}
              </dd>
            </div>
            <div className="flex items-center justify-between py-2.5">
              <dt className="text-muted">Minimum Threshold</dt>
              <dd className="font-medium text-text tabular-nums">
                {component.minThreshold ?? 'Not provided'}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Tabbed Technical Information */}
      <div className="overflow-hidden rounded-lg border border-border bg-surface">
        <div
          role="tablist"
          aria-label="Equipment information tabs"
          className="flex overflow-x-auto border-b border-border bg-surface-muted px-4"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer border-b-2 px-4 py-3 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted hover:text-text'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="p-5 sm:p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-text">
                  Working Principle
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {component.workingPrinciple || 'Not provided.'}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text">
                  Typical Laboratory Applications
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {component.applications || 'Not provided.'}
                </p>
              </div>
              <div className="md:col-span-2 rounded-md border border-border bg-surface-muted px-4 py-3 text-xs text-muted">
                <strong className="font-semibold text-text">
                  3D Visualization Note:{' '}
                </strong>
                {modelConfig.note}
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div>
              {specRows.length === 0 ? (
                <p className="text-sm text-muted">Not provided.</p>
              ) : (
                <div className="overflow-x-auto rounded-md border border-border">
                  <table className="min-w-full divide-y divide-border text-sm">
                    <tbody className="divide-y divide-border bg-surface">
                      {specRows.map((row) => (
                        <tr key={`${row.key}-${row.value}`}>
                          <th
                            scope="row"
                            className="w-56 bg-surface-muted px-4 py-2.5 text-left text-xs font-semibold text-text"
                          >
                            {row.key}
                          </th>
                          <td className="px-4 py-2.5 text-xs text-muted sm:text-sm">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              {componentHistory.length === 0 ? (
                <EmptyState
                  title="No borrowing records yet"
                  description="Issued, pending, and returned requests for this equipment item will appear here."
                />
              ) : (
                <div className="erp-table-scroll overflow-x-auto rounded-md border border-border">
                  <table className="min-w-full divide-y divide-border text-left text-sm">
                    <thead className="bg-surface-muted">
                      <tr>
                        <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                          Request ID
                        </th>
                        <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                          Borrower
                        </th>
                        <th className="px-4 py-2.5 text-right text-xs font-semibold text-muted">
                          Qty
                        </th>
                        <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                          Requested
                        </th>
                        <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                          Expected Return
                        </th>
                        <th className="px-4 py-2.5 text-xs font-semibold text-muted">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-surface">
                      {componentHistory.map((rec) => (
                        <tr key={rec.id}>
                          <td className="px-4 py-2.5 font-mono text-xs font-medium text-text">
                            {rec.id}
                          </td>
                          <td className="px-4 py-2.5 text-xs text-text">
                            {rec.borrowerName}{' '}
                            <span className="text-muted">
                              ({rec.borrowerId})
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-right text-xs tabular-nums text-text">
                            {rec.quantity}
                          </td>
                          <td className="px-4 py-2.5 text-xs tabular-nums text-muted">
                            {rec.requestDate}
                          </td>
                          <td className="px-4 py-2.5 text-xs tabular-nums text-muted">
                            {rec.expectedReturnDate ?? rec.dueDate ?? '—'}
                          </td>
                          <td className="px-4 py-2.5">
                            <StatusBadge status={rec.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'safety' && (
            <div className="space-y-3 text-sm text-muted">
              <p>
                Verify operating voltage and pin polarity against the
                manufacturer datasheet and your laboratory manual before
                energizing the circuit.
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed sm:text-sm">
                <li>
                  Disconnect power sources before modifying breadboard wiring or
                  swapping modules.
                </li>
                <li>
                  Inspect pins, connectors, and insulation for damage prior to
                  use and report faulty units immediately to the lab
                  coordinator.
                </li>
                <li>
                  Return components to the designated ESD-safe storage tray
                  after completing the experiment.
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {canEdit && (
        <ComponentFormModal
          isOpen={editModalOpen}
          initialComponent={component}
          onClose={() => setEditModalOpen(false)}
          onSave={handleSaveEdit}
        />
      )}

      {canDelete && (
        <ConfirmDeleteModal
          isOpen={deleteModalOpen}
          title="Delete Component"
          itemName={`${component.name} (${component.sku})`}
          warningText="This removes the component permanently from the local prototype catalog."
          onCancel={() => setDeleteModalOpen(false)}
          onConfirm={handleConfirmDelete}
        />
      )}

      {isStudent && (
        <BorrowRequestModal
          isOpen={borrowModalOpen}
          studentUser={user}
          components={components}
          initialComponent={component}
          onClose={() => setBorrowModalOpen(false)}
          onSubmitRequest={handleSubmitBorrow}
        />
      )}
    </div>
  )
}

export default ComponentDetailsPage
