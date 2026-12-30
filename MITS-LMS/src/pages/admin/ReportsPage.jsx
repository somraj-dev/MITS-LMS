import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  GraduationCap,
  Package,
  Printer,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import StatCard from '../../components/admin/StatCard'
import StatusBadge from '../../components/admin/StatusBadge'
import AnalyticsFilters from '../../components/analytics/AnalyticsFilters'
import BorrowingTrendsChart from '../../components/analytics/BorrowingTrendsChart'
import EquipmentAvailabilityChart from '../../components/analytics/EquipmentAvailabilityChart'
import MostBorrowedChart from '../../components/analytics/MostBorrowedChart'
import RequestStatusChart from '../../components/analytics/RequestStatusChart'
import StudentActivityChart from '../../components/analytics/StudentActivityChart'
import { useAdminData } from '../../context/useAdminData'
import {
  exportRowsToCsv,
  filterComponents,
  filterRecords,
  getBorrowingTrends,
  getEquipmentCategoryDistribution,
  getEquipmentUtilization,
  getMostBorrowedEquipment,
  getOverdueBorrowings,
  getOverviewStatistics,
  getRequestStatusDistribution,
  getStudentActivity,
} from '../../services/analyticsService'

/**
 * Full Admin Analytics & Reports Dashboard driven by live MITS-LMS records.
 */
function ReportsPage() {
  const navigate = useNavigate()
  const { components, borrowingRecords, studentsList, facultyList } =
    useAdminData()

  const [dateRange, setDateRange] = useState('ALL')
  const [category, setCategory] = useState('ALL')
  const [status, setStatus] = useState('ALL')
  const [topLimit, setTopLimit] = useState('5')

  const categories = useMemo(
    () => Array.from(new Set(components.map((c) => c.category))),
    [components],
  )

  const filteredComponents = useMemo(
    () => filterComponents({ components, category }),
    [components, category],
  )

  const filteredRecords = useMemo(
    () => filterRecords({ borrowingRecords, dateRange, category, status }),
    [borrowingRecords, dateRange, category, status],
  )

  const stats = useMemo(
    () =>
      getOverviewStatistics({
        components: filteredComponents,
        borrowingRecords: filteredRecords,
        studentsList,
        facultyList,
      }),
    [filteredComponents, filteredRecords, studentsList, facultyList],
  )

  const trends = useMemo(
    () => getBorrowingTrends(filteredRecords),
    [filteredRecords],
  )

  const statusDist = useMemo(
    () => getRequestStatusDistribution(filteredRecords),
    [filteredRecords],
  )

  const categoryDist = useMemo(
    () => getEquipmentCategoryDistribution(filteredComponents),
    [filteredComponents],
  )

  const mostBorrowed = useMemo(
    () => getMostBorrowedEquipment(filteredRecords, components, topLimit),
    [filteredRecords, components, topLimit],
  )

  const studentActivity = useMemo(
    () => getStudentActivity(studentsList, filteredRecords),
    [studentsList, filteredRecords],
  )

  const overdueList = useMemo(
    () => getOverdueBorrowings(filteredRecords),
    [filteredRecords],
  )

  const utilization = useMemo(
    () => getEquipmentUtilization(filteredRecords),
    [filteredRecords],
  )

  function handleResetFilters() {
    setDateRange('ALL')
    setCategory('ALL')
    setStatus('ALL')
  }

  function handleExportCsv() {
    exportRowsToCsv(
      `mits-lms-analytics-${dateRange.toLowerCase()}.csv`,
      [
        'Request ID',
        'Student Name',
        'Enrollment ID',
        'Equipment',
        'Category',
        'Quantity',
        'Request Date',
        'Issue Date',
        'Expected Return',
        'Return Date',
        'Status',
      ],
      filteredRecords.map((r) => [
        r.id,
        r.borrowerName,
        r.borrowerId,
        r.componentName,
        r.category,
        r.quantity,
        r.requestDate,
        r.issueDate ?? '',
        r.expectedReturnDate ?? '',
        r.returnDate ?? '',
        r.status,
      ]),
    )
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      {/* Header Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <h2 className="text-lg font-semibold text-text">
            Laboratory Analytics & Reports
          </h2>
          <p className="text-xs text-muted">
            All charts reflect actual recorded inventory and borrowing data. No
            historical growth or synthetic activity is fabricated.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-text hover:bg-surface-muted"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-on-primary hover:bg-primary-hover"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Unified Filters */}
      <div className="print:hidden">
        <AnalyticsFilters
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          status={status}
          onStatusChange={setStatus}
          onReset={handleResetFilters}
        />
      </div>

      {/* Overview KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard
          label="Registered Students"
          value={stats.totalStudents}
          caption="Active records"
          icon={Users}
        />
        <StatCard
          label="Faculty Members"
          value={stats.totalFaculty}
          caption="Department coordinators"
          icon={GraduationCap}
        />
        <StatCard
          label="Available Units"
          value={stats.availableEquipmentUnits}
          caption={`${stats.availabilityRate}% of ${stats.totalEquipmentUnits} units`}
          icon={Package}
        />
        <StatCard
          label="Pending Requests"
          value={stats.pendingRequests}
          caption={`${stats.totalRequests} total filtered`}
          icon={ClipboardList}
        />
        <StatCard
          label="Overdue / Damaged"
          value={`${stats.overdueBorrowings} / ${stats.damagedEquipmentUnits}`}
          caption="Overdue loans / damaged units"
          icon={AlertTriangle}
        />
      </div>

      {/* Secondary Lifecycle Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Approved Requests"
          value={stats.approvedRequests}
          caption="Issued, overdue, or returned"
          icon={CheckCircle2}
        />
        <StatCard
          label="Rejected Requests"
          value={stats.rejectedRequests}
          caption="Declined in filtered range"
          icon={Clock}
        />
        <StatCard
          label="Currently Borrowed"
          value={stats.borrowedEquipmentUnits}
          caption={`${stats.activeBorrowings} active transactions`}
          icon={BarChart3}
        />
        <StatCard
          label="Avg. Borrowing Duration"
          value={
            utilization.completedLoansCount > 0
              ? `${utilization.averageBorrowingDays} days`
              : 'N/A'
          }
          caption={
            utilization.completedLoansCount > 0
              ? `Borrowing-based (${utilization.completedLoansCount} returned)`
              : 'Insufficient returned loan data'
          }
          icon={Clock}
        />
      </div>

      {/* Trends + Request Distribution */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <BorrowingTrendsChart data={trends} />
        </div>
        <div className="xl:col-span-5">
          <RequestStatusChart
            data={statusDist}
            total={stats.totalRequests}
            onSelectStatus={(selected) =>
              setStatus((prev) => (prev === selected ? 'ALL' : selected))
            }
          />
        </div>
      </div>

      {/* Inventory Availability + Most Borrowed */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-6">
          <EquipmentAvailabilityChart
            data={categoryDist}
            onSelectCategory={(selected) =>
              setCategory((prev) => (prev === selected ? 'ALL' : selected))
            }
          />
        </div>
        <div className="xl:col-span-6">
          <MostBorrowedChart
            data={mostBorrowed}
            limit={topLimit}
            onLimitChange={setTopLimit}
            onSelectComponent={(componentId) =>
              navigate(`/admin/components/${componentId}`)
            }
          />
        </div>
      </div>

      {/* Student Activity Chart */}
      <StudentActivityChart data={studentActivity} />

      {/* Searchable Student Activity Table */}
      <SectionCard
        title="Student Borrowing Activity Summary"
        subtitle="Transaction counts per student (not an indicator of academic performance)"
      >
        <DataTable
          rows={studentActivity}
          rowKey="id"
          searchKeys={['id', 'name', 'semester']}
          searchPlaceholder="Search student by name or enrollment ID..."
          columns={[
            {
              key: 'name',
              label: 'Student',
              render: (row) => (
                <div>
                  <p className="font-medium text-text">{row.name}</p>
                  <p className="font-mono text-xs text-muted">{row.id}</p>
                </div>
              ),
            },
            { key: 'semester', label: 'Semester' },
            { key: 'requestsSubmitted', label: 'Requests', align: 'right' },
            { key: 'approvedRequests', label: 'Approved', align: 'right' },
            { key: 'activeBorrowings', label: 'Active Loans', align: 'right' },
            { key: 'returnedCount', label: 'Returned', align: 'right' },
            {
              key: 'overdueCount',
              label: 'Overdue',
              align: 'right',
              render: (row) => (
                <span
                  className={
                    row.overdueCount > 0
                      ? 'font-semibold text-danger'
                      : 'text-muted'
                  }
                >
                  {row.overdueCount}
                </span>
              ),
            },
            {
              key: 'eligibility',
              label: 'Eligibility',
              render: (row) => <StatusBadge status={row.eligibility} />,
            },
          ]}
        />
      </SectionCard>

      {/* Overdue Monitoring Action Table */}
      <SectionCard
        title="Overdue Equipment Monitoring"
        subtitle="Borrowing records currently past their expected return date"
      >
        <DataTable
          rows={overdueList}
          rowKey="id"
          searchKeys={['id', 'borrowerName', 'borrowerId', 'componentName']}
          searchPlaceholder="Search overdue items..."
          emptyMessage="No overdue equipment found for the active filters."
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
              label: 'Equipment',
              render: (row) => (
                <div>
                  <p className="font-medium text-text">{row.componentName}</p>
                  <p className="text-xs text-muted">{row.category}</p>
                </div>
              ),
            },
            { key: 'quantity', label: 'Qty', align: 'right' },
            { key: 'expectedReturnDate', label: 'Due Date' },
            {
              key: 'daysOverdue',
              label: 'Days Overdue',
              align: 'right',
              render: (row) => (
                <span className="font-semibold text-danger tabular-nums">
                  {row.daysOverdue}d
                </span>
              ),
            },
            {
              key: 'status',
              label: 'Status',
              render: (row) => <StatusBadge status={row.status} />,
            },
          ]}
        />
      </SectionCard>
    </div>
  )
}

export default ReportsPage
