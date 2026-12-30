import { Check, RotateCcw, X } from 'lucide-react'
import { useState } from 'react'
import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { IOT_CATEGORIES } from '../../data/adminNavigation'

/**
 * Full IoT Department borrowing requests and transaction ledger for Admin and Faculty.
 */
function BorrowingPage() {
  const { user } = useAuth()
  const { borrowingRecords, updateBorrowingStatus } = useAdminData()
  const [actionError, setActionError] = useState('')

  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)
  const actorLabel = user ? `${user.name} (${user.id})` : 'IoT Dept ERP'

  function handleDecision(requestId, status) {
    const res = updateBorrowingStatus(requestId, status, actorLabel)
    if (!res.ok) {
      setActionError(res.error)
      return
    }
    setActionError('')
  }

  return (
    <div className="mx-auto max-w-[1440px]">
      <SectionCard
        title="IoT Department Borrowing Requests & History"
        subtitle="Approve or reject student requests and process returns with automatic stock updates"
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
          rows={borrowingRecords}
          searchKeys={['id', 'borrowerName', 'borrowerId', 'componentName']}
          searchPlaceholder="Search by request ID, student name, enrollment number, or component..."
          filters={[
            {
              key: 'status',
              label: 'Status',
              options: ['Pending', 'Issued', 'Returned', 'Overdue', 'Rejected'],
            },
            {
              key: 'category',
              label: 'Category',
              options: categoryOptions,
            },
          ]}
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
            {
              key: 'actions',
              label: 'Action',
              align: 'right',
              render: (row) => {
                if (row.status === 'Pending') {
                  return (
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
                  )
                }

                if (row.status === 'Issued' || row.status === 'Overdue') {
                  return (
                    <button
                      type="button"
                      onClick={() => handleDecision(row.id, 'Returned')}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface-muted px-2.5 py-1 text-xs font-semibold text-text hover:bg-surface-muted"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mark Returned</span>
                    </button>
                  )
                }

                return (
                  <span className="text-xs text-muted">
                    {row.returnDate ? `Returned ${row.returnDate}` : 'Completed'}
                  </span>
                )
              },
            },
          ]}
        />
      </SectionCard>
    </div>
  )
}

export default BorrowingPage
