import {
  Activity,
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Layers,
  PackageCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BorrowedRegisterTable from '../components/admin/BorrowedRegisterTable'
import CategoryCardsGrid from '../components/admin/CategoryCardsGrid'
import CategoryComponentGallery from '../components/admin/CategoryComponentGallery'
import ComponentFormModal from '../components/admin/ComponentFormModal'
import ConfirmDeleteModal from '../components/admin/ConfirmDeleteModal'
import DataTable from '../components/admin/DataTable'
import SectionCard from '../components/admin/SectionCard'
import StatCard from '../components/admin/StatCard'
import BorrowingTrendsChart from '../components/analytics/BorrowingTrendsChart'
import EquipmentAvailabilityChart from '../components/analytics/EquipmentAvailabilityChart'
import RequestStatusChart from '../components/analytics/RequestStatusChart'
import { useAdminData } from '../context/useAdminData'
import { useAuth } from '../context/useAuth'
import { IOT_CATEGORIES } from '../data/adminNavigation'
import {
  getBorrowingTrends,
  getEquipmentCategoryDistribution,
  getRequestStatusDistribution,
} from '../services/analyticsService'

const ACTIVITY_DOT_MAP = {
  Borrowing: 'bg-blue-600',
  Inventory: 'bg-amber-500',
  Resources: 'bg-emerald-600',
  Alert: 'bg-rose-600',
}

/**
 * Direct IoT Department ERP Dashboard for Admin.
 */
function AdminDashboardPage() {
  const { user } = useAuth()
  const {
    departmentInfo,
    components,
    categorySummaries,
    borrowingRecords,
    pendingRequests,
    borrowedComponents,
    activities,
    summaryStats,
    storageWarning,
    addComponent,
    updateComponent,
    getDeleteSafety,
    deleteComponent,
    updateBorrowingStatus,
  } = useAdminData()

  const [actionError, setActionError] = useState('')
  const [manageNotice, setManageNotice] = useState('')
  const [manageError, setManageError] = useState('')
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [componentModalOpen, setComponentModalOpen] = useState(false)
  const [editingComponent, setEditingComponent] = useState(null)
  const [deletingComponent, setDeletingComponent] = useState(null)

  const actorLabel = user ? `${user.name} (${user.id})` : 'Admin ERP'
  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)
  const adminTrends = getBorrowingTrends(borrowingRecords)
  const adminStatusDist = getRequestStatusDistribution(borrowingRecords)
  const adminCategoryDist = getEquipmentCategoryDistribution(components)

  function handleDecision(requestId, status) {
    const res = updateBorrowingStatus(requestId, status, actorLabel)
    if (!res.ok) {
      setActionError(res.error)
      return
    }
    setActionError('')
  }

  function handleSaveComponent(values) {
    if (editingComponent) {
      const res = updateComponent(editingComponent.id, {
        ...values,
        actor: actorLabel,
      })
      if (res.ok) {
        setManageNotice(`Updated component "${values.name.trim()}".`)
        setManageError('')
      }
      return res
    }

    const res = addComponent({ ...values, actor: actorLabel })
    if (res.ok) {
      setManageNotice(
        `Added "${res.component.name}" to ${res.component.category}.`,
      )
      setManageError('')
    }
    return res
  }

  function handleRequestDelete(component) {
    const safety = getDeleteSafety(component.id)
    if (!safety.canDelete) {
      setManageError(safety.reason)
      setManageNotice('')
      return
    }
    setManageError('')
    setDeletingComponent(component)
  }

  function handleConfirmDelete() {
    if (!deletingComponent) return
    const res = deleteComponent(deletingComponent.id, actorLabel)
    if (!res.ok) {
      setManageError(res.error)
    } else {
      setManageNotice(`Deleted component "${deletingComponent.name}".`)
      setManageError('')
    }
    setDeletingComponent(null)
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      {/* Department Identity Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface px-5 py-3.5 shadow-xs">
        <div>
          <span className="inline-block rounded bg-primary px-2 py-0.5 font-mono text-xs font-semibold text-on-primary">
            {departmentInfo.code} DEPARTMENT
          </span>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-text">
            {departmentInfo.name} — Admin Dashboard
          </h2>
        </div>
        <p className="text-xs text-muted">
          HOD: <strong className="text-text">{departmentInfo.hod}</strong> ·{' '}
          {departmentInfo.block}
        </p>
      </div>

      {/* 1. IoT Department Summary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          label="Component Categories"
          value={summaryStats.totalCategories}
          caption="Sensors, Actuators, MCUs, Other"
          icon={Layers}
          tone="navy"
        />
        <StatCard
          label="Total Components"
          value={summaryStats.totalComponents}
          caption={`${summaryStats.totalItems} component types`}
          icon={Cpu}
          tone="slate"
        />
        <StatCard
          label="Available Units"
          value={summaryStats.availableComponents}
          caption="Ready for student issue"
          icon={PackageCheck}
          tone="emerald"
        />
        <StatCard
          label="Currently Borrowed"
          value={summaryStats.currentlyBorrowed}
          caption={`${summaryStats.activeBorrowedRecords} active loans`}
          icon={ClipboardCheck}
          tone="blue"
        />
        <StatCard
          label="Damaged Units"
          value={summaryStats.damagedComponents}
          caption="Excluded from available stock"
          icon={AlertTriangle}
          tone="indigo"
        />
        <StatCard
          label="Pending Requests"
          value={summaryStats.pendingBorrowRequests}
          caption="Awaiting approval"
          icon={Clock}
          tone="amber"
        />
      </div>

      {/* 2. Four IoT Component Categories */}
      <SectionCard
        title="IoT Component Categories"
        subtitle="Select a category to inspect component availability and manage inventory"
        action={
          <Link
            to="/admin/components"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            View All Components
          </Link>
        }
      >
        <CategoryCardsGrid
          categorySummaries={categorySummaries}
          basePath="/admin/components"
        />
      </SectionCard>

      {/* 3. Manage Components Section */}
      <SectionCard
        title="Manage Components"
        subtitle="Add new components with uploaded images, update quantities, edit details, or safely remove unused items (persisted locally in this browser prototype)"
        action={
          <button
            type="button"
            onClick={() => {
              setEditingComponent(null)
              setComponentModalOpen(true)
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
          >
            <span>+ Add New Component</span>
          </button>
        }
      >
        {storageWarning && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-800"
          >
            {storageWarning}
          </div>
        )}

        {manageNotice && (
          <div
            role="status"
            className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{manageNotice}</span>
          </div>
        )}

        {manageError && (
          <div
            role="alert"
            className="mb-4 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
          >
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{manageError}</span>
          </div>
        )}

        <div className="mb-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeCategory === 'ALL'
                ? 'bg-primary text-on-primary'
                : 'border border-border bg-surface-muted text-text hover:bg-surface-muted'
            }`}
          >
            All ({components.length})
          </button>
          {IOT_CATEGORIES.map((cat) => {
            const count = components.filter((c) => c.category === cat.id).length
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-primary text-on-primary'
                    : 'border border-border bg-surface-muted text-text hover:bg-surface-muted'
                }`}
              >
                {cat.label} ({count})
              </button>
            )
          })}
        </div>

        <CategoryComponentGallery
          components={components}
          activeCategory={activeCategory}
          detailBasePath="/admin/components"
          canEdit
          canDelete
          onEdit={(cmp) => {
            setEditingComponent(cmp)
            setComponentModalOpen(true)
          }}
          onDelete={handleRequestDelete}
        />
      </SectionCard>

      {/* 4. Interactive Analytics & Recent System Activities */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <BorrowingTrendsChart data={adminTrends} />
        </div>
        <div className="xl:col-span-5">
          <RequestStatusChart
            data={adminStatusDist}
            total={borrowingRecords.length}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <EquipmentAvailabilityChart data={adminCategoryDist} />
        </div>

        <SectionCard
          title="Recent System Activities"
          subtitle="Latest IoT inventory & borrowing events"
          action={
            <Link
              to="/admin/reports"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline-offset-4 hover:underline"
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Full Analytics</span>
            </Link>
          }
          className="xl:col-span-4"
        >
          <ul className="divide-y divide-border">
            {activities.slice(0, 6).map((item) => (
              <li
                key={item.id}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    ACTIVITY_DOT_MAP[item.category] ?? 'bg-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium leading-snug text-text">
                    {item.action}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {item.actor} · {item.timestamp}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      {/* 5. Pending Student Borrowing Requests */}
      <SectionCard
        title="Pending Student Borrowing Requests"
        subtitle="Approving updates available and borrowed quantities automatically and adds the record to Borrowed Components"
        action={
          <Link
            to="/admin/borrowing"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            All Borrowing Records
          </Link>
        }
      >
        {actionError && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
          >
            {actionError}
          </div>
        )}

        <DataTable
          rows={pendingRequests}
          searchKeys={['id', 'borrowerName', 'borrowerId', 'componentName']}
          searchPlaceholder="Search pending requests..."
          filters={[
            {
              key: 'category',
              label: 'Category',
              options: categoryOptions,
            },
          ]}
          emptyMessage="All pending student borrowing requests have been processed."
          columns={[
            {
              key: 'id',
              label: 'Request ID',
              render: (row) => (
                <span className="font-mono text-xs font-semibold text-text">
                  {row.id}
                </span>
              ),
            },
            {
              key: 'borrowerName',
              label: 'Student',
              render: (row) => (
                <div>
                  <p className="font-medium text-text">
                    {row.borrowerName}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    {row.borrowerId}
                  </p>
                </div>
              ),
            },
            {
              key: 'componentName',
              label: 'Component',
              render: (row) => (
                <div>
                  <p className="font-medium text-text">
                    {row.componentName}
                  </p>
                  <p className="text-xs text-muted">{row.category}</p>
                </div>
              ),
            },
            { key: 'quantity', label: 'Qty', align: 'right' },
            { key: 'requestDate', label: 'Requested' },
            {
              key: 'expectedReturnDate',
              label: 'Expected Return',
              render: (row) => row.expectedReturnDate ?? row.dueDate,
            },
            {
              key: 'actions',
              label: 'Action',
              align: 'right',
              render: (row) => (
                <div className="inline-flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleDecision(row.id, 'Issued')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDecision(row.id, 'Rejected')}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reject</span>
                  </button>
                </div>
              ),
            },
          ]}
        />
      </SectionCard>

      {/* 6. Borrowed Components Register */}
      <SectionCard
        title="Borrowed Components Register"
        subtitle="Currently issued IoT components with student details, issue date, and expected return date"
        action={
          <Link
            to="/admin/borrowed"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Open Full Register
          </Link>
        }
      >
        <BorrowedRegisterTable
          rows={borrowedComponents}
          canManage
          onMarkReturned={(requestId) => handleDecision(requestId, 'Returned')}
        />
      </SectionCard>

      <ComponentFormModal
        isOpen={componentModalOpen}
        initialComponent={editingComponent}
        onClose={() => setComponentModalOpen(false)}
        onSave={handleSaveComponent}
      />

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
    </div>
  )
}

export default AdminDashboardPage
