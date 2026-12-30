import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  PackageCheck,
  Send,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BorrowRequestModal from '../components/admin/BorrowRequestModal'
import CategoryCardsGrid from '../components/admin/CategoryCardsGrid'
import CategoryComponentGallery from '../components/admin/CategoryComponentGallery'
import DataTable from '../components/admin/DataTable'
import SectionCard from '../components/admin/SectionCard'
import StatCard from '../components/admin/StatCard'
import StatusBadge from '../components/admin/StatusBadge'
import BorrowingTrendsChart from '../components/analytics/BorrowingTrendsChart'
import RequestStatusChart from '../components/analytics/RequestStatusChart'
import { useAdminData } from '../context/useAdminData'
import { useAuth } from '../context/useAuth'
import {
  getBorrowingTrends,
  getRequestStatusDistribution,
} from '../services/analyticsService'

/**
 * Direct IoT Department Dashboard for Students (read-only inventory + borrow requests).
 */
function StudentDashboardPage() {
  const { user } = useAuth()
  const {
    departmentInfo,
    components,
    categorySummaries,
    borrowingRecords,
    summaryStats,
    submitBorrowRequest,
  } = useAdminData()

  const [borrowModalOpen, setBorrowModalOpen] = useState(false)
  const [selectedComponent, setSelectedComponent] = useState(null)
  const [requestNotice, setRequestNotice] = useState('')

  const myRecords = borrowingRecords.filter(
    (r) => r.borrowerId.toLowerCase() === (user?.id ?? '').toLowerCase(),
  )
  const myPendingCount = myRecords.filter((r) => r.status === 'Pending').length
  const myBorrowedUnits = myRecords
    .filter((r) => r.status === 'Issued' || r.status === 'Overdue')
    .reduce((sum, r) => sum + r.quantity, 0)
  const myTrends = getBorrowingTrends(myRecords)
  const myStatusDist = getRequestStatusDistribution(myRecords)

  function handleOpenBorrow(component = null) {
    setSelectedComponent(component)
    setBorrowModalOpen(true)
  }

  function handleSubmitRequest(payload) {
    const res = submitBorrowRequest(payload)
    if (res.ok) {
      setRequestNotice(
        `Borrowing request ${res.request.id} submitted for ${res.request.componentName} (Qty: ${res.request.quantity}). Pending faculty/admin approval.`,
      )
    }
    return res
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
            {departmentInfo.name} — Student Dashboard
          </h2>
        </div>

        <button
          type="button"
          onClick={() => handleOpenBorrow(null)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Request Component</span>
        </button>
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

      {/* Student Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="IoT Categories"
          value={summaryStats.totalCategories}
          caption="Sensors, Actuators, MCUs, Other"
          icon={Layers}
          tone="navy"
        />
        <StatCard
          label="Available IoT Units"
          value={summaryStats.availableComponents}
          caption={`Across ${summaryStats.totalItems} component types`}
          icon={PackageCheck}
          tone="emerald"
        />
        <StatCard
          label="My Pending Requests"
          value={myPendingCount}
          caption="Awaiting faculty/admin approval"
          icon={Clock}
          tone="amber"
        />
        <StatCard
          label="My Borrowed Units"
          value={myBorrowedUnits}
          caption="Currently issued to your enrollment ID"
          icon={ClipboardCheck}
          tone="blue"
        />
      </div>

      {/* Personal Student Analytics (Scoped strictly to current student) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <BorrowingTrendsChart
            data={myTrends}
            title="My Borrowing Activity"
            subtitle="Your personal requests, approvals, and returns over time"
          />
        </div>
        <div className="xl:col-span-5">
          <RequestStatusChart
            data={myStatusDist}
            total={myRecords.length}
            title="My Request Status"
            subtitle="Lifecycle status of your submitted borrowing requests"
          />
        </div>
      </div>

      {/* 4 Component Categories */}
      <SectionCard
        title="IoT Component Categories"
        subtitle="Explore Sensors, Actuators, Microcontrollers, and Other Components available in the IoT Department"
        action={
          <Link
            to="/student/components"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Full Catalog
          </Link>
        }
      >
        <CategoryCardsGrid
          categorySummaries={categorySummaries}
          basePath="/student/components"
        />
      </SectionCard>

      {/* Component Cards & Availability */}
      <SectionCard
        title="IoT Component Catalog & Availability"
        subtitle="Click any component card for full details or submit a borrowing request"
        action={
          <Link
            to="/student/components"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Browse by Category
          </Link>
        }
      >
        <CategoryComponentGallery
          components={components}
          detailBasePath="/student/components"
          canRequest
          onRequest={(cmp) => handleOpenBorrow(cmp)}
        />
      </SectionCard>

      {/* Student's Borrowing Requests & Borrowed Components */}
      <SectionCard
        title="My Borrowing Requests & Borrowed Components"
        subtitle={`Records linked to enrollment number ${user?.id ?? ''}`}
        action={
          <Link
            to="/student/requests"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            View All My Requests
          </Link>
        }
      >
        <DataTable
          rows={myRecords}
          searchKeys={['id', 'componentName', 'category']}
          searchPlaceholder="Search your requests..."
          filters={[
            {
              key: 'status',
              label: 'Status',
              options: ['Pending', 'Issued', 'Returned', 'Overdue', 'Rejected'],
            },
          ]}
          emptyMessage="You have not submitted any borrowing requests yet."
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
              key: 'issueDate',
              label: 'Issue Date',
              render: (row) => row.issueDate ?? '—',
            },
            {
              key: 'expectedReturnDate',
              label: 'Expected Return',
              render: (row) => row.expectedReturnDate ?? row.dueDate,
            },
            {
              key: 'status',
              label: 'Status',
              render: (row) => <StatusBadge status={row.status} />,
            },
          ]}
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

export default StudentDashboardPage
