import { CheckCircle2, Send } from 'lucide-react'
import { useState } from 'react'
import BorrowRequestModal from '../../components/admin/BorrowRequestModal'
import DataTable from '../../components/admin/DataTable'
import SectionCard from '../../components/admin/SectionCard'
import StatusBadge from '../../components/admin/StatusBadge'
import { useAdminData } from '../../context/useAdminData'
import { useAuth } from '../../context/useAuth'
import { IOT_CATEGORIES } from '../../data/adminNavigation'

/**
 * Student view of submitted borrowing requests and active borrowed components.
 */
function StudentRequestsPage() {
  const { user } = useAuth()
  const { components, borrowingRecords, submitBorrowRequest } = useAdminData()

  const [borrowModalOpen, setBorrowModalOpen] = useState(false)
  const [requestNotice, setRequestNotice] = useState('')

  const myRecords = borrowingRecords.filter(
    (r) => r.borrowerId.toLowerCase() === (user?.id ?? '').toLowerCase(),
  )
  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)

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
        title="My Borrowing Requests & Borrowed Components"
        subtitle={`Student: ${user?.name ?? ''} · Enrollment No: ${user?.id ?? ''}`}
        action={
          <button
            type="button"
            onClick={() => setBorrowModalOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            <span>New Request</span>
          </button>
        }
      >
        <DataTable
          rows={myRecords}
          searchKeys={['id', 'componentName', 'category', 'purpose']}
          searchPlaceholder="Search by request ID, component, or purpose..."
          filters={[
            {
              key: 'category',
              label: 'Category',
              options: categoryOptions,
            },
            {
              key: 'status',
              label: 'Status',
              options: ['Pending', 'Issued', 'Returned', 'Overdue', 'Rejected'],
            },
          ]}
          emptyMessage="You have no borrowing requests yet."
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
        onClose={() => setBorrowModalOpen(false)}
        onSubmitRequest={handleSubmitRequest}
      />
    </div>
  )
}

export default StudentRequestsPage
