import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryComponentGallery from '../../components/admin/CategoryComponentGallery'
import ComponentFormModal from '../../components/admin/ComponentFormModal'
import ConfirmDeleteModal from '../../components/admin/ConfirmDeleteModal'
import SectionCard from '../../components/admin/SectionCard'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { IOT_CATEGORIES } from '../../data/adminNavigation'

/**
 * IoT Component Explorer & Category Catalog for Admin and Faculty.
 */
function ComponentsPage() {
  const { user } = useAuth()
  const {
    components,
    storageWarning,
    addComponent,
    updateComponent,
    getDeleteSafety,
    deleteComponent,
  } = useAdminData()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = searchParams.get('category') ?? 'ALL'
  const role = user?.role ?? 'faculty'
  const canEdit = role === 'admin' || role === 'faculty'
  const canDelete = role === 'admin'
  const detailBasePath = `/${role}/components`
  const actorLabel = user ? `${user.name} (${user.id})` : 'IoT Dept ERP'

  const [modalOpen, setModalOpen] = useState(false)
  const [editingComponent, setEditingComponent] = useState(null)
  const [deletingComponent, setDeletingComponent] = useState(null)
  const [notice, setNotice] = useState('')
  const [errorBanner, setErrorBanner] = useState('')

  function handleSave(values) {
    if (editingComponent) {
      const res = updateComponent(editingComponent.id, {
        ...values,
        actor: actorLabel,
      })
      if (res.ok) {
        setNotice(`Updated component "${values.name.trim()}".`)
        setErrorBanner('')
      }
      return res
    }
    const res = addComponent({ ...values, actor: actorLabel })
    if (res.ok) {
      setNotice(`Added "${res.component.name}" to ${res.component.category}.`)
      setErrorBanner('')
    }
    return res
  }

  function handleRequestDelete(cmp) {
    const safety = getDeleteSafety(cmp.id)
    if (!safety.canDelete) {
      setErrorBanner(safety.reason)
      setNotice('')
      return
    }
    setErrorBanner('')
    setDeletingComponent(cmp)
  }

  function handleConfirmDelete() {
    if (!deletingComponent) return
    const res = deleteComponent(deletingComponent.id, actorLabel)
    if (!res.ok) {
      setErrorBanner(res.error)
    } else {
      setNotice(`Deleted component "${deletingComponent.name}".`)
      setErrorBanner('')
    }
    setDeletingComponent(null)
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs">
        <div
          role="tablist"
          aria-label="IoT Component Categories"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'ALL'}
            onClick={() => setSearchParams({})}
            className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeCategory === 'ALL'
                ? 'bg-primary text-on-primary'
                : 'border border-border bg-surface-muted text-text hover:bg-surface-muted'
            }`}
          >
            All Categories ({components.length})
          </button>

          {IOT_CATEGORIES.map((cat) => {
            const count = components.filter((c) => c.category === cat.id).length
            const selected = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSearchParams({ category: cat.id })}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'border border-border bg-surface-muted text-text hover:bg-surface-muted'
                }`}
              >
                {cat.label} ({count})
              </button>
            )
          })}
        </div>

        {canEdit && (
          <button
            type="button"
            onClick={() => {
              setEditingComponent(null)
              setModalOpen(true)
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
          >
            <span>+ Add New Component</span>
          </button>
        )}
      </div>

      {storageWarning && (
        <div
          role="alert"
          className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-800"
        >
          {storageWarning}
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
        >
          <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorBanner}</span>
        </div>
      )}

      <SectionCard
        title={
          activeCategory === 'ALL'
            ? 'IoT Component Explorer'
            : `${activeCategory} Catalog`
        }
        subtitle="Click any component card to view full specifications, working principle, applications, and live inventory"
      >
        <CategoryComponentGallery
          components={components}
          activeCategory={activeCategory}
          detailBasePath={detailBasePath}
          canEdit={canEdit}
          canDelete={canDelete}
          onEdit={(cmp) => {
            setEditingComponent(cmp)
            setModalOpen(true)
          }}
          onDelete={handleRequestDelete}
        />
      </SectionCard>

      <ComponentFormModal
        isOpen={modalOpen}
        initialComponent={editingComponent}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />

      {canDelete && (
        <ConfirmDeleteModal
          isOpen={Boolean(deletingComponent)}
          title="Delete Component"
          itemName={
            deletingComponent
              ? `${deletingComponent.name} (${deletingComponent.sku})`
              : ''
          }
          warningText="This removes the component permanently from the local prototype catalog."
          onCancel={() => setDeletingComponent(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  )
}

export default ComponentsPage
