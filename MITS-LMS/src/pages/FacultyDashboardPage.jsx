import {
  Activity,
  AlertTriangle,
  Check,
  ClipboardCheck,
  Clock,
  Cpu,
  Layers,
  PackageCheck,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BorrowedRegisterTable from '../components/admin/BorrowedRegisterTable'
import CategoryCardsGrid from '../components/admin/CategoryCardsGrid'
import DataTable from '../components/admin/DataTable'
import SectionCard from '../components/admin/SectionCard'
import StatCard from '../components/admin/StatCard'
import BorrowingTrendsChart from '../components/analytics/BorrowingTrendsChart'
import MostBorrowedChart from '../components/analytics/MostBorrowedChart'
import RequestStatusChart from '../components/analytics/RequestStatusChart'
import StudentActivityChart from '../components/analytics/StudentActivityChart'
import { useAdminData } from '../context/useAdminData'
import { useAuth } from '../context/useAuth'
import { IOT_CATEGORIES } from '../data/adminNavigation'
import {
  getBorrowingTrends,
  getMostBorrowedEquipment,
  getRequestStatusDistribution,
  getStudentActivity,
} from '../services/analyticsService'

const ACTIVITY_DOT_MAP = {
  Borrowing: 'bg-blue-600',
  Inventory: 'bg-amber-500',
  Resources: 'bg-emerald-600',
  Alert: 'bg-rose-600',
}

/**
 * Direct IoT Department ERP Dashboard for Faculty.
 */
function FacultyDashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    departmentInfo,
    components,
    categorySummaries,
    borrowingRecords,
    studentsList,
    pendingRequests,
    borrowedComponents,
    activities,
    summaryStats,
    updateBorrowingStatus,
  } = useAdminData()

  const facultyTrends = getBorrowingTrends(borrowingRecords)
  const facultyStatusDist = getRequestStatusDistribution(borrowingRecords)
  const topEquipment = getMostBorrowedEquipment(borrowingRecords, components, 5)
  const studentActivity = getStudentActivity(studentsList, borrowingRecords)

  const [actionError, setActionError] = useState('')
  const actorLabel = user ? `${user.name} (${user.id})` : 'Faculty ERP'
  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)

  function handleDecision(requestId, status) {
    const res = updateBorrowingStatus(requestId, status, actorLabel)
    if (!res.ok) {
      setActionError(res.error)
      return
    }
    setActionError('')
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
            {departmentInfo.name} — Faculty Dashboard
          </h2>
        </div>
        <p className="text-xs text-muted">
          Faculty Coordinator:{' '}
          <strong className="text-text">{user?.name ?? 'Faculty'}</strong>{' '}
          · {departmentInfo.block}
        </p>
      </div>

      {/* KPI Cards */}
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
          caption="Ready for issue"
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
          caption="Needs faculty review"
          icon={Clock}
          tone="amber"
        />
      </div>

      {/* 4 Component Categories */}
      <SectionCard
        title="IoT Component Categories"
        subtitle="Browse components by category or open Inventory Management to update stock"
        action={
          <Link
            to="/faculty/inventory"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Manage Inventory
          </Link>
        }
      >
        <CategoryCardsGrid
          categorySummaries={categorySummaries}
          basePath="/faculty/components"
        />
      </SectionCard>

      {/* Pending Requests */}
      <SectionCard
        title="Pending Student Borrowing Requests"
        subtitle="Approve or reject student component requests (inventory updates automatically)"
        action={
          <Link
            to="/faculty/borrowing"
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Full Borrowing Log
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
          emptyMessage="No pending student borrowing requests right now."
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

      {/* Interactive Faculty Analytics */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <BorrowingTrendsChart
            data={facultyTrends}
            title="Borrowing Activity Trends"
            subtitle="Daily student requests, approvals, and returns"
          />
        </div>
        <div className="xl:col-span-5">
          <RequestStatusChart
            data={facultyStatusDist}
            total={borrowingRecords.length}
            title="Request Status Distribution"
            subtitle="Current status of all recorded requests"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <MostBorrowedChart
            data={topEquipment}
            title="Most Requested Equipment"
            subtitle="Click a bar to inspect equipment details"
            onSelectComponent={(componentId) =>
              navigate(`/faculty/components/${componentId}`)
            }
          />
        </div>
        <div className="xl:col-span-6">
          <StudentActivityChart data={studentActivity} />
        </div>
      </div>

      {/* Recent Activities */}
      <SectionCard
        title="Recent Activities"
        subtitle="Latest IoT inventory and approval updates"
        action={
          <Activity className="h-4 w-4 text-muted" aria-hidden="true" />
        }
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

      {/* Borrowed Components Register */}
      <SectionCard
        title="Borrowed Components Register"
        subtitle="Active student loans and return verification"
        action={
          <Link
            to="/faculty/borrowed"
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
    </div>
  )
}

export default FacultyDashboardPage
