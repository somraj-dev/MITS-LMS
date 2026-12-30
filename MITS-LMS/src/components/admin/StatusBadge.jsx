const STATUS_STYLES = {
  Active: 'bg-success-bg text-success border-success-border',
  Operational: 'bg-success-bg text-success border-success-border',
  Available: 'bg-success-bg text-success border-success-border',
  Eligible: 'bg-success-bg text-success border-success-border',
  Returned: 'bg-surface-muted text-muted border-border',
  Issued: 'bg-info-bg text-info border-info-border',
  Pending: 'bg-warning-bg text-warning border-warning-border',
  'Low Stock': 'bg-warning-bg text-warning border-warning-border',
  Maintenance: 'bg-warning-bg text-warning border-warning-border',
  'On Leave': 'bg-surface-muted text-muted border-border',
  Inactive: 'bg-surface-muted text-muted border-border',
  Overdue: 'bg-danger-bg text-danger border-danger-border',
  'Out of Stock': 'bg-danger-bg text-danger border-danger-border',
  Restricted: 'bg-danger-bg text-danger border-danger-border',
  Rejected: 'bg-danger-bg text-danger border-danger-border',
}

/**
 * Uniform institutional ERP status pill badge.
 */
function StatusBadge({ status }) {
  const classes =
    STATUS_STYLES[status] ?? 'bg-surface-muted text-text border-border'

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${classes}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
