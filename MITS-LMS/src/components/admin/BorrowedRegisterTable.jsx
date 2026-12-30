import { RotateCcw } from 'lucide-react'
import { IOT_CATEGORIES } from '../../data/adminNavigation'
import DataTable from './DataTable'
import StatusBadge from './StatusBadge'

/**
 * Active Borrowed Components register table with optional return verification.
 */
function BorrowedRegisterTable({ rows = [], canManage = false, onMarkReturned }) {
  const categoryOptions = IOT_CATEGORIES.map((c) => c.id)

  const columns = [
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
          <p className="font-medium text-text">{row.borrowerName}</p>
          <p className="font-mono text-xs text-muted">{row.borrowerId}</p>
        </div>
      ),
    },
    {
      key: 'componentName',
      label: 'Component',
      render: (row) => (
        <div>
          <p className="font-medium text-text">{row.componentName}</p>
          <p className="text-xs text-muted">{row.category}</p>
        </div>
      ),
    },
    { key: 'quantity', label: 'Qty', align: 'right' },
    {
      key: 'issueDate',
      label: 'Issued On',
      render: (row) => row.issueDate ?? row.requestDate ?? '—',
    },
    {
      key: 'expectedReturnDate',
      label: 'Expected Return',
      render: (row) => row.expectedReturnDate ?? row.dueDate ?? '—',
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
  ]

  if (canManage) {
    columns.push({
      key: 'actions',
      label: 'Action',
      align: 'right',
      render: (row) =>
        row.status === 'Issued' || row.status === 'Overdue' ? (
          <button
            type="button"
            onClick={() => onMarkReturned?.(row.id)}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-border-strong bg-surface-muted px-2.5 py-1 text-xs font-medium text-text transition-colors hover:border-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Mark Returned</span>
          </button>
        ) : (
          <span className="text-xs text-muted">—</span>
        ),
    })
  }

  return (
    <DataTable
      rows={rows}
      searchKeys={['id', 'borrowerName', 'borrowerId', 'componentName']}
      searchPlaceholder="Search borrowed components..."
      filters={[
        {
          key: 'category',
          label: 'Category',
          options: categoryOptions,
        },
        {
          key: 'status',
          label: 'Status',
          options: ['Issued', 'Overdue', 'Returned'],
        },
      ]}
      emptyMessage="No borrowed component records found."
      columns={columns}
    />
  )
}

export default BorrowedRegisterTable
