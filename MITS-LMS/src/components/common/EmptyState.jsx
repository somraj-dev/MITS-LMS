/**
 * Clean, neutral empty state for filtered tables, catalogs, and panels.
 */
function EmptyState({ title = 'No records found', description, action }) {
  return (
    <div className="rounded-lg border border-dashed border-border-strong bg-surface-muted px-6 py-10 text-center">
      <p className="text-sm font-semibold text-text">{title}</p>
      {description && (
        <p className="mx-auto mt-1 max-w-md text-xs text-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

export default EmptyState
