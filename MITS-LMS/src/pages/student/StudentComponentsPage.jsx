import { CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BorrowRequestModal from '../../components/admin/BorrowRequestModal'
import CategoryComponentGallery from '../../components/admin/CategoryComponentGallery'
import SectionCard from '../../components/admin/SectionCard'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { IOT_CATEGORIES } from '../../data/adminNavigation'

/**
 * Student read-only Component Catalog with category tabs, image cards, and borrow requests.
 */
function StudentComponentsPage() {
  const { user } = useAuth()
  const { components, submitBorrowRequest } = useAdminData()
  const [searchParams, setSearchParams] = useSearchParams()

  const activeCategory = searchParams.get('category') ?? 'ALL'
  const [borrowModalOpen, setBorrowModalOpen] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState(null)
  const [requestNotice, setRequestNotice] = useState('')

  function handleSubmitRequest(payload) {
    const res = submitBorrowRequest(payload)
    if (res.ok) {
      setRequestNotice(
        `Request ${res.request.id} submitted for ${res.request.componentName} (Qty: ${res.request.quantity}).`,
      )
    }
    return res
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-4 shadow-xs">
        <button
          type="button"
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

      {requestNotice && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{requestNotice}</span>
        </div>
      )}

      <SectionCard
        title={
          activeCategory === 'ALL'
            ? 'IoT Department Component Catalog'
            : `${activeCategory} Catalog`
        }
        subtitle="Click any component card for full specifications and details, or submit a borrowing request"
      >
        <CategoryComponentGallery
          components={components}
          activeCategory={activeCategory}
          detailBasePath="/student/components"
          canRequest
          onRequest={(cmp) => {
            setSelectedComponent(cmp)
            setBorrowModalOpen(true)
          }}
        />
      </SectionCard>

      <BorrowRequestModal
        isOpen={borrowModalOpen}
        studentUser={user}
        components={components}
        initialComponent={selectedComponent}
        onClose={() => setBorrowModalOpen(false)}
        onSubmitRequest={handleSubmitRequest}
      />
    </div>
  )
}

export default StudentComponentsPage
